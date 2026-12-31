/**
 * Experiments Tracker: a free Google Ads script by kampaio.com
 *
 * What it does: lists every experiment in the account (Experiments in the
 * Campaigns menu) in one Google Sheet: name, type, status, start and end
 * date, traffic split, the control and the treatment campaign. For each one
 * it adds up the results of both campaigns over the experiment's own dates
 * (impressions, clicks, cost, conversions, conversion value, CTR,
 * conversion rate, CPC, cost per conversion, ROAS) and shows the treatment's
 * difference against the control in %. It reads Google's own p-values for
 * the experiment where the API returns them, and runs one simple test of
 * its own on conversion rate. It flags experiments that ended without being
 * applied, treatment campaigns that still spend after the end date, running
 * experiments with too little data to judge, and failed promotions. If you
 * set EMAIL, you get a short email when something is flagged, an experiment
 * ended, or a status changed since the last run.
 *
 * What it changes in your account: nothing. It only reads experiments and
 * stats, writes to a spreadsheet and sends an email. It never applies, ends
 * or removes an experiment. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (or Weekly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var EMAIL_FLAGS_EVERY_RUN = true;     // true = email every run while something is flagged; false = email only when an experiment ended, is new or changed status
var MIN_DAYS = 28;                    // a running experiment younger than this is marked "too little data"; rule of thumb, not a Google number
var MIN_CONVERSIONS = 30;             // ... and so is one where either campaign has fewer conversions than this; rule of thumb, not a Google number
var INCLUDE_REMOVED = false;          // true = also list experiments you removed
var CAMPAIGN_NAME_CONTAINS = '';      // only experiments whose control campaign name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip experiments whose control campaign name contains this text; empty = skip none
// ------------------------------

var Z_95 = 1.96;       // |z| of 1.96 or more = a gap this big would happen by chance less than 5 times in 100
var MIN_EVENTS = 10;   // our test needs at least 10 conversions in the two campaigns together; rule of thumb, not a Google number
var DECIDED = { PROMOTED: 1, GRADUATED: 1, REMOVED: 1 };
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  var yesterday = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var exps = readExperiments();
  readArms(exps.byName);
  var names = readCampaignNames(exps.list);
  var google = readGoogleStats();

  var list = [];
  exps.list.forEach(function (e) {
    e.control = null; e.treatments = [];
    e.arms.forEach(function (a) {
      a.campaignNames = a.campaigns.map(function (c) { return names[c] || ('campaign ' + idOf(c)); }).join(', ');
      if (a.control) e.control = a; else e.treatments.push(a);
    });
    var base = e.control && e.control.campaigns.length ? e.control.campaignNames : e.name;
    if (wanted(base)) list.push(e);
  });

  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('Experiments tracker: ' + account.getName());
  var before = readState(ss);
  var head = 'Account ' + account.getName() + ', experiments as of ' + today + ', ' + cur;

  var flagged = [], changes = [], running = 0, ended = 0, decided = 0;
  list.forEach(function (e) {
    measure(e, today, yesterday, DAY);
    judge(e, today);
    e.google = google[e.resourceName] || null;
    if (e.state === 'running') running++;
    if (e.state === 'ended') ended++;
    if (DECIDED[e.status]) decided++;
    if (e.flags.length) flagged.push(e);
    var old = before ? before[e.id] : null;
    if (before && !old) changes.push(e.name + ': new experiment (' + e.status + ')');
    if (old && old.status !== e.status) changes.push(e.name + ': status ' + old.status + ' -> ' + e.status);
    if (old && old.ended !== 'yes' && e.endPassed) changes.push(e.name + ': ended on ' + e.end);
  });
  list.sort(function (a, b) { return a.start < b.start ? 1 : a.start > b.start ? -1 : 0; });

  if (!list.length) {
    write(ss, 'Summary', [[head, ''], ['No experiments in this account' + (CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN ? ' after the name filters' : '') + '. Nothing was changed.', '']]);
    saveState(ss, list);
    Logger.log(head);
    Logger.log('OK: no experiments found. Spreadsheet: ' + ss.getUrl());
    return;
  }

  // Experiments tab: one line per treatment arm against the control.
  var W = 23;
  var eRows = [[head].concat(blank(W - 1)),
    ['Treatment against control over the experiment\'s own dates. Volumes (clicks, cost, conversions, value) are scaled to the traffic split. Nothing was changed.'].concat(blank(W - 1)),
    [''].concat(blank(W - 1)),
    ['Experiment', 'ID', 'Type', 'Status', 'Promote status', 'Start', 'End', 'Days with data', 'Control campaign', 'Treatment campaign', 'Split (control / treatment)',
      'Clicks', 'Cost', 'Conversions', 'Conv. value', 'CTR', 'Conv. rate', 'Cost / conv.', 'ROAS',
      'Our test: conversion rate', 'Google p-value: conversions', 'Google p-value: cost / conv.', 'Flags']];
  var eRed = [];
  list.forEach(function (e) {
    var arms = e.treatments.length ? e.treatments : [null];
    arms.forEach(function (t) {
      var c = e.control, d = t && c ? diffs(c, t) : {};
      var g = e.google;
      eRows.push([e.name, e.id, e.type, e.status, e.promote, e.start, e.end || 'no end date', e.days,
        c ? c.campaignNames : '', t ? t.campaignNames : '', c && t ? c.split + '% / ' + t.split + '%' : '',
        pct(d.clicks), pct(d.cost), pct(d.conv), pct(d.value), pct(d.ctr), pct(d.cr), pct(d.cpa), pct(d.roas),
        t && c ? test(c.s, t.s).text : '', g ? pval(g.convP) : 'not returned', g ? pval(g.cpaP) : 'not returned', e.flags.join('; ')]);
      if (e.flags.length) eRed.push(eRows.length);
    });
  });
  eRows[2][0] = 'Experiments: ' + list.length + '. Running: ' + running + '. Ended, not applied: ' + ended + '. Applied or removed: ' + decided + '. Flagged: ' + flagged.length + '.';

  // Arms tab: the raw numbers of every arm.
  var aRows = [[head].concat(blank(16)), ['One line per arm. "After end date" = cost of the arm\'s campaign from the day after the end date to yesterday.'].concat(blank(16)),
    [''].concat(blank(16)),
    ['Experiment', 'Arm', 'Control?', 'Split %', 'Campaign', 'Impressions', 'Clicks', 'Cost', 'Conversions', 'Conv. value',
      'CTR %', 'Conv. rate %', 'Avg. CPC', 'Cost / conv.', 'ROAS', 'Period', 'Cost after end date']];
  list.forEach(function (e) {
    e.arms.forEach(function (a) {
      var s = a.s;
      aRows.push([e.name, a.name, a.control ? 'Control' : 'Treatment', a.split, a.campaignNames, s.impr, s.clicks, r2(s.cost), r2(s.conv), r2(s.value),
        s.impr ? r2(100 * s.clicks / s.impr) : '', s.clicks ? r2(100 * s.conv / s.clicks) : '', s.clicks ? r2(s.cost / s.clicks) : '',
        s.conv ? r2(s.cost / s.conv) : '', s.cost ? r2(s.value / s.cost) : '', e.period || 'no data yet', r2(a.after)]);
    });
  });
  aRows[2][0] = 'Arms: ' + (aRows.length - 4) + '.';

  var sRows = [[head, ''], ['Nothing was changed in the account. The script never applies or ends an experiment.', ''], ['', ''], ['What', 'Count'],
    ['Experiments listed', list.length], ['Running now', running], ['Ended, not applied (no decision yet)', ended],
    ['Applied or removed (PROMOTED, GRADUATED, REMOVED)', decided], ['Flagged', flagged.length],
    ['Changes since last run', before ? changes.length : 'first run: state saved']];
  write(ss, 'Summary', sRows);
  var es = write(ss, 'Experiments', eRows);
  eRed.forEach(function (row) { es.getRange(row, 1, 1, W).setBackground(RED); });
  write(ss, 'Arms', aRows);
  saveState(ss, list);

  Logger.log(head);
  Logger.log(eRows[2][0]);
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flagged.length && !changes.length) {
    Logger.log('OK: no experiment flagged and nothing changed since the last run.');
    return;
  }
  if (!changes.length && !EMAIL_FLAGS_EVERY_RUN) {
    Logger.log('Flagged experiments are in the sheet; no email because nothing changed since the last run (EMAIL_FLAGS_EVERY_RUN = false).');
    return;
  }
  var body = head + '\n\n';
  if (changes.length) body += 'Since the last run:\n  ' + changes.join('\n  ') + '\n\n';
  if (flagged.length) body += 'Experiments to look at:\n\n' + flagged.map(function (e) {
    return e.name + ' (' + e.status + ', ' + e.start + ' to ' + (e.end || 'no end date') + ')\n  ' + e.flags.join('\n  ');
  }).join('\n\n') + '\n\n';
  body += 'Nothing was changed. Apply or end an experiment in Campaigns > Experiments.\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Experiments: ' + (changes.length ? changes.length + ' change' + (changes.length === 1 ? '' : 's') : '') +
    (changes.length && flagged.length ? ', ' : '') + (flagged.length ? flagged.length + ' to look at' : '') + ' in ' + account.getName(), body);
}

/** Every experiment, with its id taken from the resource name (no precision loss). */
function readExperiments() {
  var list = [], byName = {};
  var q = 'SELECT experiment.resource_name, experiment.name, experiment.type, experiment.status, experiment.start_date, experiment.end_date, ' +
    'experiment.promote_status FROM experiment' + (INCLUDE_REMOVED ? '' : " WHERE experiment.status != 'REMOVED'");
  var rows = AdsApp.search(q);
  while (rows.hasNext()) {
    var x = rows.next().experiment;
    var e = { resourceName: String(x.resourceName), id: idOf(x.resourceName), name: String(x.name), type: String(x.type || ''),
      status: String(x.status || ''), start: x.startDate ? String(x.startDate) : '', end: x.endDate ? String(x.endDate) : '',
      promote: x.promoteStatus ? String(x.promoteStatus) : '', arms: [], flags: [] };
    list.push(e);
    byName[e.resourceName] = e;
  }
  return { list: list, byName: byName };
}

/** Control and treatment arms with their campaigns and traffic split. */
function readArms(byName) {
  var rows = AdsApp.search('SELECT experiment_arm.experiment, experiment_arm.name, experiment_arm.control, experiment_arm.traffic_split, ' +
    'experiment_arm.campaigns, experiment_arm.in_design_campaigns FROM experiment_arm');
  while (rows.hasNext()) {
    var x = rows.next().experimentArm;
    var e = byName[String(x.experiment)];
    if (!e) continue;
    var camps = (x.campaigns && x.campaigns.length ? x.campaigns : (x.inDesignCampaigns || [])).map(String);
    e.arms.push({ name: String(x.name), control: x.control === true || String(x.control) === 'true', split: Number(x.trafficSplit) || 0,
      campaigns: camps, s: empty(), after: 0 });
  }
}

function readCampaignNames(list) {
  var all = {}, names = {};
  list.forEach(function (e) { e.arms.forEach(function (a) { a.campaigns.forEach(function (c) { all[c] = 1; }); }); });
  var keys = Object.keys(all);
  if (!keys.length) return names;
  var rows = AdsApp.search('SELECT campaign.resource_name, campaign.name FROM campaign WHERE campaign.resource_name IN (' +
    keys.map(function (k) { return "'" + k + "'"; }).join(',') + ')');
  while (rows.hasNext()) {
    var c = rows.next().campaign;
    names[String(c.resourceName)] = String(c.name);
  }
  return names;
}

/** Google's own p-values per experiment. Not every account or API version returns them; then the columns say "not returned". */
function readGoogleStats() {
  var out = {};
  try {
    var rows = AdsApp.search('SELECT experiment.resource_name, metrics.conversions_absolute_change_p_value, metrics.cost_per_conversion_p_value FROM experiment');
    while (rows.hasNext()) {
      var r = rows.next(), m = r.metrics || {};
      out[String(r.experiment.resourceName)] = { convP: num(m.conversionsAbsoluteChangePValue), cpaP: num(m.costPerConversionPValue) };
    }
  } catch (err) {
    Logger.log('Google p-values not available here: ' + err);
  }
  return out;
}

/** Stats of the arm campaigns from the start date to yesterday, split into "during" and "after the end date". */
function measure(e, today, yesterday, DAY) {
  e.days = 0; e.period = '';
  var ids = [], owner = {};
  e.arms.forEach(function (a) { a.campaigns.forEach(function (c) { ids.push(idOf(c)); owner[idOf(c)] = a; }); });
  e.endPassed = !!e.end && e.end < today;
  if (!ids.length || !e.start || e.start > yesterday) return;
  var last = e.end && e.end < yesterday ? e.end : yesterday;
  e.days = Math.round((Date.parse(last) - Date.parse(e.start)) / DAY) + 1;
  e.period = e.start + ' to ' + last;
  var rows = AdsApp.search('SELECT campaign.id, segments.date, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, ' +
    'metrics.conversions_value FROM campaign WHERE campaign.id IN (' + ids.join(',') + ") AND segments.date BETWEEN '" + e.start + "' AND '" + yesterday + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var a = owner[String(r.campaign.id)];
    if (!a) continue;
    var m = r.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    if (e.end && String(r.segments.date) > e.end) a.after += s.cost;
    else add(a.s, s);
  }
}

/** Flags for one experiment. */
function judge(e, today) {
  var st = e.status;
  e.state = DECIDED[st] ? 'decided' : (st === 'SETUP' || st === 'INITIATED') ? 'setup' : e.endPassed || st === 'HALTED' ? 'ended' : e.start && e.start > today ? 'scheduled' : 'running';
  var c = e.control, t = e.treatments[0];
  if (e.state === 'ended') {
    var ago = e.end ? Math.round((Date.parse(today) - Date.parse(e.end)) / 86400000) : 0;
    e.flags.push(st === 'HALTED' ? 'Ended early (HALTED), not applied' : 'Ended on ' + e.end + ' (' + ago + ' day' + (ago === 1 ? '' : 's') + ' ago), not applied yet: apply it or end it');
  }
  if (e.endPassed && !DECIDED[st]) {
    e.treatments.forEach(function (a) {
      if (a.after > 0) e.flags.push('Treatment campaign ' + a.campaignNames + ' still spent ' + r2(a.after) + ' after the end date');
    });
  }
  if ((e.state === 'running' || e.state === 'ended') && c && t) {
    var lowConv = Math.min(c.s.conv, t.s.conv);
    if (e.days < MIN_DAYS || lowConv < MIN_CONVERSIONS) {
      var why = e.days + ' day' + (e.days === 1 ? '' : 's') + ' of data, conversions control ' + r2(c.s.conv) + ' / treatment ' + r2(t.s.conv) +
        ' (rule of thumb: ' + MIN_DAYS + ' days and ' + MIN_CONVERSIONS + ' per campaign)';
      e.flags.push((e.state === 'running' ? 'Too little data so far: ' : 'Judged on too little data: ') + why);
    }
  }
  if (e.promote === 'FAILED') e.flags.push('Promotion FAILED: the changes were not copied to the original campaign');
}

/** Treatment against control in %. Volumes are divided by the traffic split first, so a 30/70 split compares fairly. */
function diffs(c, t) {
  var cs = c.split || 50, ts = t.split || 50;
  var vol = function (k) { return ch(t.s[k] / ts, c.s[k] / cs); };
  var ratio = function (f) { return ch(f(t.s), f(c.s)); };
  return { clicks: vol('clicks'), cost: vol('cost'), conv: vol('conv'), value: vol('value'),
    ctr: ratio(function (s) { return s.impr ? s.clicks / s.impr : null; }),
    cr: ratio(function (s) { return s.clicks ? s.conv / s.clicks : null; }),
    cpa: ratio(function (s) { return s.conv ? s.cost / s.conv : null; }),
    roas: ratio(function (s) { return s.cost ? s.value / s.cost : null; }) };
}

function ch(a, b) { return a === null || b === null || !b || isNaN(a) || isNaN(b) ? null : (a / b - 1); }
function pct(x) {
  if (x === null || x === undefined) return '';
  var v = Math.round(1000 * x) / 10;
  return (v > 0 ? '+' : '') + v + '%';
}
function pval(p) { return p === null ? 'not returned' : r4(p) + (p < 0.05 ? ' (under 0.05)' : ''); }
function num(x) { return x === undefined || x === null || x === '' ? null : Number(x); }

/**
 * Two-proportion z-test on conversion rate (conversions / clicks), the same
 * test as our Ad Performance script. Not Google's method: Google's scorecard
 * uses jackknife resampling on bucketed data.
 */
function test(a, b) {
  if (!a.clicks || !b.clicks || a.conv + b.conv < MIN_EVENTS) return { real: false, text: 'Too few conversions to test (under ' + MIN_EVENTS + ' together)' };
  var p = (a.conv + b.conv) / (a.clicks + b.clicks);
  var se = Math.sqrt(p * (1 - p) * (1 / a.clicks + 1 / b.clicks));
  var z = se ? (b.conv / b.clicks - a.conv / a.clicks) / se : 0;
  if (Math.abs(z) >= Z_95) return { real: true, z: z, text: 'Likely real (z = ' + r2(z) + ', treatment ' + (z > 0 ? 'higher' : 'lower') + ')' };
  return { real: false, z: z, text: 'Could be chance (z = ' + r2(z) + ', needs 1.96)' };
}

/** State of the last run, kept in a "State" tab: experiment id, status, ended yes/no. Null on the first run. */
function readState(ss) {
  var sh = ss.getSheetByName('State');
  if (!sh || sh.getLastRow() < 2) return null;
  var out = {};
  sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(function (r) { out[String(r[0])] = { status: String(r[1]), ended: String(r[2]) }; });
  return out;
}

function saveState(ss, list) {
  var rows = [['Experiment ID', 'Status', 'Ended']];
  list.forEach(function (e) { rows.push([e.id, e.status, e.endPassed ? 'yes' : 'no']); });
  write(ss, 'State', rows, 1);
}

function idOf(resourceName) { var s = String(resourceName); return s.substring(s.lastIndexOf('/') + 1); }
function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.impr += b.impr; a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function write(ss, name, data, frozen) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(frozen || Math.min(4, data.length));
  var blankSheet = ss.getSheetByName('Sheet1');
  if (blankSheet && ss.getSheets().length > 1 && blankSheet.getLastRow() === 0) ss.deleteSheet(blankSheet);
  return sh;
}

function r2(x) { return Math.round(x * 100) / 100; }
function r4(x) { return Math.round(x * 10000) / 10000; }
