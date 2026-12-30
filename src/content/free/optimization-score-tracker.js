/**
 * Optimization Score Tracker: a free Google Ads script by kampaio.com
 *
 * What it does: every run saves today's optimization score of the account
 * and of each enabled campaign to a "History" tab in a Google Sheet. A
 * "Latest" tab shows the change since the last run and since 7 and 30 days
 * ago, and a "Recommendations" tab lists the open (not dismissed)
 * recommendations by type, with Google's estimate of what each would change
 * where Google gives one. It can email you when the account score drops by
 * more than DROP_ALERT points.
 *
 * A higher score is not a goal by itself. Google raises the score both when
 * you apply a recommendation and when you dismiss it. Judge each
 * recommendation by what it does to cost and conversions, not by the points.
 *
 * What it changes in your account: nothing. It never applies or dismisses a
 * recommendation. It only reads, writes to a spreadsheet and sends an email.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (Weekly also works; the 7 and 30 day comparisons then use the nearest earlier run).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send drop alerts (comma-separate several); empty = no email
var DROP_ALERT = 5;                   // email when the account score fell by more than this many points (out of 100) since the last run
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var ACCOUNT = '(Account)';
var HEAD = ['Date', 'Level', 'Name', 'Channel', 'Optimization score (%)', 'Score weight'];

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  var day7 = Utilities.formatDate(new Date(now.getTime() - 7 * DAY), tz, 'yyyy-MM-dd');
  var day30 = Utilities.formatDate(new Date(now.getTime() - 30 * DAY), tz, 'yyyy-MM-dd');

  var acc = readAccount();
  var camps = readCampaigns();
  var recs = readRecommendations(camps.byResource);

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Optimization score history: ' + account.getName());

  // History: keep earlier days, replace today's rows if the script runs twice a day.
  var hist = ss.getSheetByName('History') || ss.insertSheet('History');
  hist.getRange('A:A').setNumberFormat('@');
  var old = hist.getLastRow() > 1 ? hist.getRange(2, 1, hist.getLastRow() - 1, HEAD.length).getValues() : [];
  old.forEach(function (r) { r[0] = asDate(r[0], tz); });
  var firstToday = -1;
  for (var i = 0; i < old.length; i++) if (old[i][0] === today) { firstToday = i; break; }
  if (firstToday >= 0) {
    hist.deleteRows(firstToday + 2, old.length - firstToday);
    old = old.slice(0, firstToday);
  }
  if (!old.length) {
    hist.clear();
    hist.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
    hist.setFrozenRows(1);
  }
  var todayRows = [[today, 'Account', ACCOUNT, '', pct(acc.score), acc.weight === null ? '' : r2(acc.weight)]];
  camps.list.forEach(function (c) {
    todayRows.push([today, 'Campaign', c.name, c.channel, pct(c.score), '']);
  });
  hist.getRange(hist.getLastRow() + 1, 1, todayRows.length, HEAD.length).setValues(todayRows);

  // Earlier scores by name: the last run before today, and the nearest run on or before 7 and 30 days ago.
  var prevDate = latestDate(old, today, false);
  var date7 = latestDate(old, day7, true);
  var date30 = latestDate(old, day30, true);
  var at = function (d) {
    var m = {};
    if (!d) return m;
    old.forEach(function (r) { if (r[0] === d && r[4] !== '') m[r[2]] = Number(r[4]); });
    return m;
  };
  var prev = at(prevDate), s7 = at(date7), s30 = at(date30);

  var lines = [{ name: ACCOUNT, channel: '', score: pct(acc.score) }].concat(camps.list.map(function (c) {
    return { name: c.name, channel: c.channel, score: pct(c.score) };
  }));
  var latest = [['Name', 'Channel', 'Score today (%)',
    'Change since last run (' + (prevDate || 'none') + ')',
    'Change vs 7 days ago (' + (date7 || 'no data yet') + ')',
    'Change vs 30 days ago (' + (date30 || 'no data yet') + ')',
    'Open recommendations']];
  lines.forEach(function (l) {
    latest.push([l.name, l.channel, l.score === '' ? 'not scored' : l.score,
      diff(l.score, prev[l.name]), diff(l.score, s7[l.name]), diff(l.score, s30[l.name]),
      l.name === ACCOUNT ? recs.list.length : (recs.perCampaign[l.name] || 0)]);
  });
  latest.push(['', '', '', '', '', '', '']);
  latest.push(['A higher score is not a goal by itself. Google raises it when you apply a recommendation and also when you dismiss one. Judge each recommendation by its effect on cost and conversions.', '', '', '', '', '', '']);
  write(ss, 'Latest', latest);

  // Recommendations: open ones for the campaigns in this report, grouped by type.
  var recRows = [['Type', 'Campaigns', 'Cost now (' + cur + ')', 'Cost after (' + cur + ')', 'Clicks now', 'Clicks after',
    'Conversions now', 'Conversions after', 'Conv. value now', 'Conv. value after']];
  recs.list.sort(function (a, b) { return a.type < b.type ? -1 : a.type > b.type ? 1 : 0; }).forEach(function (r) {
    var b = r.base, p = r.potential;
    recRows.push([r.type, r.campaigns.join(', '), money(b.cost), money(p.cost), val(b.clicks), val(p.clicks),
      val(b.conversions), val(p.conversions), val(b.value), val(p.value)]);
  });
  if (recRows.length === 1) recRows.push(['No open recommendation for these campaigns.', '', '', '', '', '', '', '', '', '']);
  recRows.push(['', '', '', '', '', '', '', '', '', '']);
  recRows.push(['Empty cell = Google gives no estimate for this metric. "After" is Google\'s estimate if you apply it, not a promise. Nothing here was applied or dismissed.', '', '', '', '', '', '', '', '', '']);
  write(ss, 'Recommendations', recRows);

  var byType = {};
  recs.list.forEach(function (r) { byType[r.type] = (byType[r.type] || 0) + 1; });
  var typeText = Object.keys(byType).sort().map(function (t) { return t + ' x' + byType[t]; }).join(', ');

  Logger.log('Account optimization score: ' + (acc.score === null ? 'not scored' : pct(acc.score) + '%') +
    (prev[ACCOUNT] === undefined ? '' : ', last run ' + prevDate + ': ' + prev[ACCOUNT] + '%') + '.');
  Logger.log('Saved ' + camps.list.length + ' enabled campaigns for ' + today + '.');
  Logger.log('Open recommendations for these campaigns: ' + recs.list.length + (typeText ? ' (' + typeText + ')' : '') +
    '. Left out (only for paused, removed or filtered campaigns): ' + recs.skipped + '.');
  if (!prevDate) Logger.log('First run: nothing to compare with yet. Drops are checked from the next run.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  var nowScore = pct(acc.score);
  var drop = nowScore !== '' && prev[ACCOUNT] !== undefined ? r1(prev[ACCOUNT] - nowScore) : null;
  if (drop === null || drop <= DROP_ALERT) {
    Logger.log('OK: the account score did not drop by more than ' + DROP_ALERT + ' points since the last run.');
    return;
  }

  var campDrops = camps.list.filter(function (c) {
    var p = prev[c.name];
    return p !== undefined && pct(c.score) !== '' && p - pct(c.score) > 0;
  }).map(function (c) { return { name: c.name, from: prev[c.name], to: pct(c.score) }; })
    .sort(function (a, b) { return (b.from - b.to) - (a.from - a.to); });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Optimization score ' + prev[ACCOUNT] + '% on ' + prevDate + ' -> ' + nowScore + '% today (' + today + '): down ' + drop + ' points.\n\n';
  if (campDrops.length) {
    body += 'Campaigns whose score fell:\n' + campDrops.map(function (d) {
      return '  ' + d.name + ': ' + d.from + '% -> ' + d.to + '%';
    }).join('\n') + '\n\n';
  }
  body += 'Open recommendations now: ' + recs.list.length + (typeText ? ' (' + typeText + ')' : '') + '\n\n' +
    'A drop usually means Google added new recommendations, or something changed in the account. ' +
    'It is not a loss of performance by itself. Check the Recommendations tab and Change history, and apply only what helps your cost and conversions.\n\n' +
    'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Optimization score down ' + drop + ' points in ' + account.getName(), body);
}

/** Account score (0 to 1) and weight. Both are empty for a manager account. */
function readAccount() {
  var rows = AdsApp.search('SELECT customer.optimization_score, customer.optimization_score_weight FROM customer');
  var out = { score: null, weight: null };
  if (rows.hasNext()) {
    var c = rows.next().customer || {};
    out.score = num(c.optimizationScore);
    out.weight = num(c.optimizationScoreWeight);
  }
  return out;
}

/** Enabled campaigns that pass the name filters, with their score. */
function readCampaigns() {
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.optimization_score " +
    "FROM campaign WHERE campaign.status = 'ENABLED'");
  var inc = CAMPAIGN_NAME_CONTAINS.toLowerCase();
  var exc = CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase();
  var list = [], byResource = {};
  while (rows.hasNext()) {
    var c = rows.next().campaign;
    var name = String(c.name);
    if (inc && name.toLowerCase().indexOf(inc) < 0) continue;
    if (exc && name.toLowerCase().indexOf(exc) >= 0) continue;
    var item = { name: name, channel: String(c.advertisingChannelType || ''), score: num(c.optimizationScore) };
    list.push(item);
    byResource[String(c.resourceName)] = item;
  }
  list.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
  return { list: list, byResource: byResource };
}

/** Open (not dismissed) recommendations that touch at least one campaign of this report. */
function readRecommendations(byResource) {
  var rows = AdsApp.search(
    'SELECT recommendation.type, recommendation.campaign, recommendation.campaigns, recommendation.impact ' +
    'FROM recommendation WHERE recommendation.dismissed = FALSE');
  var list = [], perCampaign = {}, skipped = 0;
  while (rows.hasNext()) {
    var r = rows.next().recommendation;
    var res = [].concat(r.campaigns || []);
    if (r.campaign && res.indexOf(r.campaign) < 0) res.push(r.campaign);
    var names = [];
    res.forEach(function (x) { if (byResource[String(x)]) names.push(byResource[String(x)].name); });
    if (!names.length) { skipped++; continue; }
    names.forEach(function (n) { perCampaign[n] = (perCampaign[n] || 0) + 1; });
    var imp = r.impact || {};
    list.push({ type: String(r.type), campaigns: names,
      base: metrics(imp.baseMetrics || imp.base_metrics), potential: metrics(imp.potentialMetrics || imp.potential_metrics) });
  }
  return { list: list, perCampaign: perCampaign, skipped: skipped };
}

/** Impact metrics; a metric Google does not estimate stays null, not zero. */
function metrics(m) {
  m = m || {};
  var cost = num(m.costMicros !== undefined ? m.costMicros : m.cost_micros);
  return {
    cost: cost === null ? null : cost / 1e6,
    clicks: num(m.clicks),
    conversions: num(m.conversions),
    value: num(m.conversionsValue !== undefined ? m.conversionsValue : m.conversions_value)
  };
}

/** Latest History date before (or on, if onOrBefore) the given date. */
function latestDate(rows, limit, onOrBefore) {
  var best = '';
  rows.forEach(function (r) {
    var d = r[0];
    if ((onOrBefore ? d <= limit : d < limit) && d > best) best = d;
  });
  return best;
}

function num(v) {
  return v === undefined || v === null || v === '' ? null : Number(v);
}

function pct(score) {
  return score === null ? '' : r1(score * 100);
}

function diff(now, before) {
  if (now === '' || before === undefined) return '';
  var d = r1(now - before);
  return d > 0 ? '+' + d : d;
}

function money(x) {
  return x === null ? '' : r2(x);
}

function val(x) {
  return x === null ? '' : r2(x);
}

function asDate(v, tz) {
  return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v);
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r1(x) {
  return Math.round(x * 10) / 10;
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
