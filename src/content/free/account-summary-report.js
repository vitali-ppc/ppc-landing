/**
 * Account Summary Report: a free Google Ads script by kampaio.com
 *
 * What it does: every morning it emails you yesterday's account totals
 * (cost, impressions, clicks, CTR, CPC, conversions, conversion value, CPA,
 * ROAS and search impression share) next to the same weekday last week, the
 * daily average of the 7 days before and the daily average of the 30 days
 * before. It adds the last 7 days against the 7 days before them, and your
 * top campaigns by cost yesterday. A Google Sheet keeps one row per day, so
 * you build a history of the account.
 *
 * What it changes in your account: nothing. It only reads stats, writes to
 * a spreadsheet and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily, 3 am or later (or Weekly, on Monday, for a weekly email).
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the report (comma-separate several); empty = no email, sheet only
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var CONVERSION_ACTION_NAME = '';      // empty = the Conversions column as in Google Ads; or the exact name of one conversion action to count only that one
var TOP_CAMPAIGNS = 5;                // how many campaigns to list in the top-by-cost table
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var HISTORY_DAYS = 31;  // read yesterday plus the 30 days before it; these days are rewritten in the sheet on every run
var FRESH_DAYS = 3;     // rule of thumb, not a Google number: conversions of the last 3 days usually still grow
var METRICS = ['Cost', 'Impressions', 'Clicks', 'CTR', 'Avg. CPC', 'Conversions', 'Conv. value', 'CPA', 'ROAS', 'Search impr. share'];

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) {
    return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd');
  }
  var dates = [];
  for (var i = HISTORY_DAYS; i >= 1; i--) dates.push(day(i));
  var from = dates[0], yesterday = day(1);
  var filtered = !!(CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN);

  var rows = readCampaignDays(from, yesterday);
  var byDay = {}, byCampaign = {};
  dates.forEach(function (d) { byDay[d] = blank(); });
  rows.forEach(function (r) {
    add(byDay[r.date], r);
    var c = byCampaign[r.campaign] || (byCampaign[r.campaign] = {});
    add(c[r.date] || (c[r.date] = blank()), r);
  });

  // Search impression share comes from Google for the whole account only; with a campaign filter it is left out.
  if (!filtered) {
    var sis = readDailyShare(from, yesterday);
    dates.forEach(function (d) { byDay[d].sis = sis[d] === undefined || !byDay[d].impr ? null : sis[d]; });
  }

  var periods = [
    { key: 'y', label: 'Yesterday ' + yesterday, from: day(1), to: day(1), days: 1 },
    { key: 'w', label: 'Same day last week ' + day(8), from: day(8), to: day(8), days: 1 },
    { key: 'a7', label: 'Daily avg. ' + day(8) + ' to ' + day(2), from: day(8), to: day(2), days: 7 },
    { key: 'a30', label: 'Daily avg. ' + day(31) + ' to ' + day(2), from: day(31), to: day(2), days: 30 },
    { key: 'l7', label: 'Last 7 days ' + day(7) + ' to ' + day(1), from: day(7), to: day(1), days: 7 },
    { key: 'p7', label: 'Previous 7 days ' + day(14) + ' to ' + day(8), from: day(14), to: day(8), days: 7 }
  ];
  var P = {};
  periods.forEach(function (p) {
    var t = blank();
    dates.forEach(function (d) { if (d >= p.from && d <= p.to) add(t, byDay[d]); });
    t.sis = filtered ? null : (p.days === 1 ? byDay[p.from].sis : readShare(p.from, p.to));
    P[p.key] = { p: p, v: values(t, p.days) };
  });

  // Sheet: one row per day; the last 31 days are rewritten, so late conversions are filled in.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Account summary: ' + account.getName());
  var convLabel = CONVERSION_ACTION_NAME ? 'Conversions (' + CONVERSION_ACTION_NAME + ')' : 'Conversions';
  var head = ['Date', 'Cost (' + cur + ')', 'Impressions', 'Clicks', 'CTR %', 'Avg. CPC', convLabel, 'Conv. value', 'CPA', 'ROAS', 'Search impr. share %'];
  var sh = ss.getSheetByName('Daily') || ss.insertSheet('Daily');
  sh.getRange('A:A').setNumberFormat('@');
  var keep = {};
  if (sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues().forEach(function (r) {
      var d = r[0] instanceof Date ? Utilities.formatDate(r[0], tz, 'yyyy-MM-dd') : String(r[0]);
      if (d) keep[d] = r.slice(1);
    });
  }
  dates.forEach(function (d) { keep[d] = sheetRow(values(byDay[d], 1)); });
  var out = [head];
  Object.keys(keep).sort().forEach(function (d) { out.push([d].concat(keep[d])); });
  sh.clear();
  sh.getRange(1, 1, out.length, head.length).setValues(out);
  sh.setFrozenRows(1);
  var blankTab = ss.getSheetByName('Sheet1');
  if (blankTab && ss.getSheets().length > 1 && blankTab.getLastRow() === 0) ss.deleteSheet(blankTab);

  Logger.log('Saved ' + dates.length + ' days (' + from + ' to ' + yesterday + ') to the sheet, ' + (out.length - 1) + ' days in total.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  var y = P.y.v;
  if (!y.impr && !y.cost) {
    Logger.log('No impressions and no cost yesterday (' + yesterday + ') in the campaigns this script reads. No email sent.');
    return;
  }

  // Top campaigns by cost yesterday, with the same day last week.
  var top = Object.keys(byCampaign).map(function (name) {
    return { name: name, y: values(byCampaign[name][day(1)] || blank(), 1), w: values(byCampaign[name][day(8)] || blank(), 1) };
  }).filter(function (c) { return c.y.cost > 0; })
    .sort(function (a, b) { return b.y.cost - a.y.cost; }).slice(0, TOP_CAMPAIGNS);

  var notes = [];
  notes.push('Conversions are counted on the date of the click, so the last ' + FRESH_DAYS + ' days (rule of thumb) can still grow. The sheet rewrites the last ' + HISTORY_DAYS + ' days on every run.');
  if (CONVERSION_ACTION_NAME) notes.push('Conversions = only "' + CONVERSION_ACTION_NAME + '" (from All conversions, so it is counted even if it is a secondary action). Cost cannot be split by conversion action, so CPA and ROAS use the total cost.');
  if (CONVERSION_ACTION_NAME && !rows.some(function (r) { return r.conv > 0; })) notes.push('No conversion named "' + CONVERSION_ACTION_NAME + '" in ' + HISTORY_DAYS + ' days. Check the exact name in Goals > Conversions.');
  if (filtered) notes.push('Campaign filter is on, so search impression share is not shown (Google gives it for the whole account).');
  else notes.push('Search impression share counts Search campaigns only; Google reports anything below 10% as "<10%".');

  var text = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n\n' +
    tableText(['', P.y.p.label, P.w.p.label, 'change', P.a7.p.label, 'change', P.a30.p.label, 'change'],
      METRICS.map(function (m) { return [m, fmt(m, y, cur), fmt(m, P.w.v, cur), pct(m, y, P.w.v), fmt(m, P.a7.v, cur), pct(m, y, P.a7.v), fmt(m, P.a30.v, cur), pct(m, y, P.a30.v)]; })) +
    '\n\n' + tableText(['', P.l7.p.label, P.p7.p.label, 'change'],
      METRICS.map(function (m) { return [m, fmt(m, P.l7.v, cur), fmt(m, P.p7.v, cur), pct(m, P.l7.v, P.p7.v)]; })) +
    '\n\nTop ' + top.length + ' campaigns by cost yesterday:\n' +
    tableText(['Campaign', 'Cost', 'Same day last week', 'change', 'Conversions', 'CPA', 'ROAS'],
      top.map(function (c) { return [c.name, fmt('Cost', c.y, cur), fmt('Cost', c.w, cur), pct('Cost', c.y, c.w), fmt('Conversions', c.y, cur), fmt('CPA', c.y, cur), fmt('ROAS', c.y, cur)]; })) +
    '\n\n' + notes.join('\n') + '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(text);

  if (!EMAIL) return;
  var html = '<p>Account: <b>' + esc(account.getName()) + '</b> (' + account.getCustomerId() + ')</p>' +
    tableHtml(['', P.y.p.label, P.w.p.label, 'change', P.a7.p.label, 'change', P.a30.p.label, 'change'],
      METRICS.map(function (m) { return [m, fmt(m, y, cur), fmt(m, P.w.v, cur), pct(m, y, P.w.v), fmt(m, P.a7.v, cur), pct(m, y, P.a7.v), fmt(m, P.a30.v, cur), pct(m, y, P.a30.v)]; })) +
    '<h3>Last 7 days against the 7 days before</h3>' +
    tableHtml(['', P.l7.p.label, P.p7.p.label, 'change'],
      METRICS.map(function (m) { return [m, fmt(m, P.l7.v, cur), fmt(m, P.p7.v, cur), pct(m, P.l7.v, P.p7.v)]; })) +
    '<h3>Top ' + top.length + ' campaigns by cost yesterday</h3>' +
    tableHtml(['Campaign', 'Cost', 'Same day last week', 'change', 'Conversions', 'CPA', 'ROAS'],
      top.map(function (c) { return [c.name, fmt('Cost', c.y, cur), fmt('Cost', c.w, cur), pct('Cost', c.y, c.w), fmt('Conversions', c.y, cur), fmt('CPA', c.y, cur), fmt('ROAS', c.y, cur)]; })) +
    '<p style="color:#666;font-size:12px">' + notes.map(esc).join('<br>') + '<br>Sheet: <a href="' + ss.getUrl() + '">' + ss.getUrl() + '</a><br>Script by kampaio.com</p>';
  MailApp.sendEmail(EMAIL, 'Google Ads summary ' + yesterday + ': ' + account.getName(), text, { htmlBody: html });
}

/** Daily cost, impressions, clicks and conversions per campaign (all campaigns that had stats). */
function readCampaignDays(from, to) {
  var where = " WHERE segments.date BETWEEN '" + from + "' AND '" + to + "'";
  var stats = {};
  var it = AdsApp.search('SELECT segments.date, campaign.name, metrics.cost_micros, metrics.impressions, metrics.clicks, ' +
    'metrics.conversions, metrics.conversions_value FROM campaign' + where);
  while (it.hasNext()) {
    var r = it.next();
    var k = r.segments.date + '|' + r.campaign.name;
    stats[k] = { date: String(r.segments.date), campaign: String(r.campaign.name), cost: Number(r.metrics.costMicros) / 1e6,
      impr: Number(r.metrics.impressions), clicks: Number(r.metrics.clicks),
      conv: Number(r.metrics.conversions), value: Number(r.metrics.conversionsValue) };
  }
  if (CONVERSION_ACTION_NAME) {
    // Cost cannot be selected together with segments.conversion_action_name, so this is a second query.
    Object.keys(stats).forEach(function (k) { stats[k].conv = 0; stats[k].value = 0; });
    var c = AdsApp.search('SELECT segments.date, campaign.name, segments.conversion_action_name, metrics.all_conversions, ' +
      'metrics.all_conversions_value FROM campaign' + where +
      " AND segments.conversion_action_name = '" + CONVERSION_ACTION_NAME.replace(/'/g, "\\'") + "'");
    while (c.hasNext()) {
      var x = c.next();
      var key = x.segments.date + '|' + x.campaign.name;
      var s = stats[key] || (stats[key] = { date: String(x.segments.date), campaign: String(x.campaign.name), cost: 0, impr: 0, clicks: 0, conv: 0, value: 0 });
      s.conv += Number(x.metrics.allConversions);
      s.value += Number(x.metrics.allConversionsValue);
    }
  }
  var inc = CAMPAIGN_NAME_CONTAINS.toLowerCase(), exc = CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase();
  return Object.keys(stats).map(function (k) { return stats[k]; }).filter(function (s) {
    var n = s.campaign.toLowerCase();
    return (!inc || n.indexOf(inc) >= 0) && (!exc || n.indexOf(exc) < 0);
  });
}

/** Account search impression share per day. */
function readDailyShare(from, to) {
  var out = {};
  var it = AdsApp.search("SELECT segments.date, metrics.search_impression_share FROM customer WHERE segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (it.hasNext()) {
    var r = it.next();
    var v = r.metrics.searchImpressionShare;
    if (v !== undefined && v !== null && v !== '') out[String(r.segments.date)] = Number(v);
  }
  return out;
}

/** Account search impression share for a whole period, as Google computes it (not an average of days). */
function readShare(from, to) {
  var it = AdsApp.search("SELECT metrics.search_impression_share FROM customer WHERE segments.date BETWEEN '" + from + "' AND '" + to + "'");
  if (!it.hasNext()) return null;
  var v = it.next().metrics.searchImpressionShare;
  return v === undefined || v === null || v === '' ? null : Number(v);
}

function blank() {
  return { cost: 0, impr: 0, clicks: 0, conv: 0, value: 0, sis: null };
}

function add(t, r) {
  t.cost += r.cost; t.impr += r.impr; t.clicks += r.clicks; t.conv += r.conv; t.value += r.value;
}

/** Daily average of the counts; the rates come from the sums, not from averaging daily rates. */
function values(t, days) {
  return {
    cost: t.cost / days, impr: t.impr / days, clicks: t.clicks / days, conv: t.conv / days, value: t.value / days,
    ctr: t.impr ? t.clicks / t.impr : null, cpc: t.clicks ? t.cost / t.clicks : null,
    cpa: t.conv ? t.cost / t.conv : null, roas: t.cost ? t.value / t.cost : null, sis: t.sis
  };
}

var FIELD = { 'Cost': 'cost', 'Impressions': 'impr', 'Clicks': 'clicks', 'CTR': 'ctr', 'Avg. CPC': 'cpc', 'Conversions': 'conv',
  'Conv. value': 'value', 'CPA': 'cpa', 'ROAS': 'roas', 'Search impr. share': 'sis' };

function fmt(m, v, cur) {
  var x = v[FIELD[m]];
  if (x === null || x === undefined) return m === 'Search impr. share' ? 'n/a' : '-';
  if (m === 'Cost' || m === 'Avg. CPC' || m === 'CPA' || m === 'Conv. value') return cur + ' ' + x.toFixed(2);
  if (m === 'CTR') return (x * 100).toFixed(2) + '%';
  if (m === 'Search impr. share') return x < 0.1 ? '<10%' : (x * 100).toFixed(1) + '%';
  if (m === 'ROAS') return (x * 100).toFixed(0) + '%';
  if (m === 'Conversions') return (Math.round(x * 10) / 10).toString();
  return Math.round(x).toString();
}

function pct(m, a, b) {
  var x = a[FIELD[m]], y = b[FIELD[m]];
  if (x === null || y === null || x === undefined || y === undefined || !y) return '';
  if (m === 'Search impr. share' && (x < 0.1 || y < 0.1)) return '';
  var p = Math.round((x - y) / y * 100);
  return (p > 0 ? '+' : '') + p + '%';
}

function sheetRow(v) {
  return [r2(v.cost), v.impr, v.clicks, v.ctr === null ? '' : r2(v.ctr * 100), v.cpc === null ? '' : r2(v.cpc),
    r2(v.conv), r2(v.value), v.cpa === null ? '' : r2(v.cpa), v.roas === null ? '' : r2(v.roas),
    v.sis === null ? '' : (v.sis < 0.1 ? '<10' : r2(v.sis * 100))];
}

function tableText(head, rows) {
  return [head].concat(rows).map(function (r) { return r.join(' | '); }).join('\n');
}

function tableHtml(head, rows) {
  var td = 'style="padding:4px 8px;border-bottom:1px solid #ddd;text-align:right"';
  return '<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:13px">' +
    '<tr>' + head.map(function (h) { return '<th ' + td + '>' + esc(h) + '</th>'; }).join('') + '</tr>' +
    rows.map(function (r) {
      return '<tr>' + r.map(function (c, i) {
        return '<td ' + (i === 0 ? td.replace('right', 'left') : td) + '>' + esc(c) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</table>';
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
