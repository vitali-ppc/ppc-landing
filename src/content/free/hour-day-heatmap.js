/**
 * Hour and Day Heatmap: a free Google Ads script by kampaio.com
 *
 * What it does: it adds up cost, clicks, conversions and conversion value of
 * the last 90 days by day of the week and hour of the day, and writes one
 * 7 x 24 grid per metric to a Google Sheet (Cost, Clicks, Conversions,
 * Conv. rate, CPA, ROAS), colored as a heatmap. A "Suggestions" tab lists
 * the days, hours and day-hour cells whose CPA (or ROAS) is much worse or
 * much better than the account average and have enough clicks to judge,
 * each with a bid adjustment you could set by hand in the ad schedule.
 * Optionally it emails you the list.
 *
 * Smart Bidding (Target CPA, Target ROAS, Maximize conversions, Maximize
 * conversion value) and Target impression share ignore ad schedule bid
 * adjustments. The sheet says how much of your cost runs on such strategies.
 *
 * What it changes in your account: nothing. It only reads stats, writes to a
 * spreadsheet and sends an email. It never touches ad schedules or bids.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the suggestions (comma-separate several); empty = no email, sheet only
var DAYS = 90;                        // how many days to add up, ending yesterday
var METRIC = 'CPA';                   // 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost): what the suggestions are based on
var MIN_CLICKS = 100;                 // a day, hour or cell needs at least this many clicks before it gets a suggestion
var GAP = 0.3;                        // suggest only when CPA or ROAS is at least 30% worse or better than the account average
var MAX_ADJUSTMENT = 0.3;             // never suggest more than +30% or less than -30%
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var WEEK = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
var DAY_NAME = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// Bid strategies whose ad schedule bid adjustments Google says are not used (Help: About bid adjustments).
var IGNORES_SCHEDULE = { TARGET_CPA: 1, TARGET_ROAS: 1, MAXIMIZE_CONVERSIONS: 1, MAXIMIZE_CONVERSION_VALUE: 1,
  TARGET_IMPRESSION_SHARE: 1, TARGET_SPEND: 1 };
var GREEN = '#57bb8a', WHITE = '#ffffff', RED = '#e67c73';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var useRoas = String(METRIC).toUpperCase() === 'ROAS';

  var data = readStats(from, to);
  if (!data.total.clicks) {
    Logger.log('No clicks from ' + from + ' to ' + to + ' in the campaigns read. Nothing saved.');
    return;
  }
  var t = data.total;
  var avgCpa = t.conv ? t.cost / t.conv : null;
  var avgRoas = t.cost ? t.value / t.cost : null;
  if (useRoas && !t.value) Logger.log('No conversion value in this period: ROAS suggestions are off.');
  if (!useRoas && !t.conv) Logger.log('No conversions in this period: CPA suggestions are off.');

  // Suggestions: whole days, whole hours, then single day-hour cells.
  var sugg = [];
  for (var d = 0; d < 7; d++) consider(sugg, DAY_NAME[d], 'all hours', sumDay(data.grid, d));
  for (var h = 0; h < 24; h++) consider(sugg, 'every day', hourLabel(h), sumHour(data.grid, h));
  for (d = 0; d < 7; d++) for (h = 0; h < 24; h++) consider(sugg, DAY_NAME[d], hourLabel(h), data.grid[d][h]);

  function consider(list, day, hour, s) {
    if (s.clicks < MIN_CLICKS) return;
    var ratio = null, own = '';
    if (useRoas) {
      if (!avgRoas || !s.cost) return;
      ratio = s.value / s.cost / avgRoas;               // above 1 = better than average
      own = r2(s.value / s.cost);
    } else {
      if (!avgCpa) return;
      ratio = s.conv ? avgCpa / (s.cost / s.conv) : 0;  // above 1 = better than average
      own = s.conv ? r2(s.cost / s.conv) : 'no conversions';
    }
    if (ratio > 1 - GAP && ratio < 1 + GAP) return;
    // Square root softens the jump (as in the Brainlabs heatmap), then the cap applies.
    var adj = ratio > 0 ? Math.sqrt(ratio) - 1 : -MAX_ADJUSTMENT;
    adj = Math.max(-MAX_ADJUSTMENT, Math.min(MAX_ADJUSTMENT, adj));
    list.push({ day: day, hour: hour, s: s, own: own, worse: ratio < 1, adj: Math.round(adj * 100) });
  }

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Hour and day heatmap: ' + account.getName());

  var ignoredShare = t.cost ? data.ignoredCost / t.cost : 0;
  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ', time zone ' + tz + ', ' + cur;
  var note = Math.round(ignoredShare * 100) + '% of cost is in campaigns on Smart Bidding or Target impression share: ' +
    'Google does not use ad schedule bid adjustments there (' + data.ignoredNames.length + ' campaigns). ' +
    'Apply suggestions only to campaigns on Manual CPC.';
  var label = useRoas ? 'ROAS' : 'CPA (' + cur + ')';
  var avgLabel = useRoas ? (avgRoas === null ? 'none' : r2(avgRoas)) : (avgCpa === null ? 'none' : cur + ' ' + r2(avgCpa));

  var rows = [[head, '', '', '', '', '', '', ''], [note, '', '', '', '', '', '', ''],
    ['Account average ' + label + ': ' + avgLabel + '. Suggestions need ' + MIN_CLICKS + '+ clicks and a gap of ' + Math.round(GAP * 100) + '%+. Nothing was changed in the account.', '', '', '', '', '', '', ''],
    ['Day', 'Hour', 'Suggested bid adjustment', label, 'Clicks', 'Cost', 'Conversions', 'Conv. value']];
  var sorted = sugg.slice().sort(function (a, b) { return Math.abs(b.adj) - Math.abs(a.adj) || b.s.cost - a.s.cost; });
  sorted.forEach(function (x) {
    rows.push([x.day, x.hour, (x.adj > 0 ? '+' : '') + x.adj + '%', x.own, x.s.clicks, r2(x.s.cost), r2(x.s.conv), r2(x.s.value)]);
  });
  if (!sorted.length) rows.push(['No day, hour or cell with ' + MIN_CLICKS + '+ clicks is ' + Math.round(GAP * 100) + '% or more away from the average.', '', '', '', '', '', '', '']);
  write(ss, 'Suggestions', rows, null);

  // One heatmap tab per metric. Higher is better, except Cost and CPA, which are only colored.
  grid(ss, 'CPA', data, function (s) { return s.conv ? r2(s.cost / s.conv) : ''; }, true, head);
  grid(ss, 'ROAS', data, function (s) { return s.cost && s.value ? r2(s.value / s.cost) : ''; }, false, head);
  grid(ss, 'Conv. rate %', data, function (s) { return s.clicks ? r2(100 * s.conv / s.clicks) : ''; }, false, head);
  grid(ss, 'Conversions', data, function (s) { return s.conv ? r2(s.conv) : ''; }, false, head);
  grid(ss, 'Cost', data, function (s) { return s.cost ? r2(s.cost) : ''; }, null, head);
  grid(ss, 'Clicks', data, function (s) { return s.clicks || ''; }, null, head);

  Logger.log(head);
  Logger.log('Rows read: ' + data.rows + ', campaigns: ' + data.campaigns + '. Clicks ' + t.clicks + ', cost ' + r2(t.cost) + ', conversions ' + r2(t.conv) + '.');
  Logger.log('Account average ' + label + ': ' + avgLabel + '. Suggestions: ' + sorted.length + '.');
  Logger.log(note);
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!sorted.length) {
    Logger.log('OK: no day or hour far enough from the average with enough clicks.');
    return;
  }
  var body = head + '\n\nAccount average ' + label + ': ' + avgLabel + '\n' + note + '\n\n' +
    'Days and hours ' + Math.round(GAP * 100) + '%+ away from the average, with ' + MIN_CLICKS + '+ clicks (biggest first):\n' +
    sorted.slice(0, 20).map(function (x) {
      return '  ' + x.day + ', ' + x.hour + ': ' + label + ' ' + x.own + ' (' + (x.worse ? 'worse' : 'better') + '), ' +
        x.s.clicks + ' clicks, cost ' + cur + ' ' + r2(x.s.cost) + ' -> suggested ' + (x.adj > 0 ? '+' : '') + x.adj + '%';
    }).join('\n') + (sorted.length > 20 ? '\n  ... and ' + (sorted.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Set adjustments by hand in Campaigns > Ad schedule.\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Hour and day heatmap: ' + sorted.length + ' suggestions for ' + account.getName(), body);
}

/** Sums of the period per day of week (0 = Monday) and hour, plus account totals and Smart Bidding cost. */
function readStats(from, to) {
  var grid = [];
  for (var d = 0; d < 7; d++) { grid.push([]); for (var h = 0; h < 24; h++) grid[d].push(empty()); }
  var total = empty(), ignoredCost = 0, ignored = {}, camps = {}, n = 0;
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.bidding_strategy_type, segments.day_of_week, segments.hour, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  var inc = CAMPAIGN_NAME_CONTAINS.toLowerCase();
  var exc = CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase();
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name);
    if (inc && name.toLowerCase().indexOf(inc) < 0) continue;
    if (exc && name.toLowerCase().indexOf(exc) >= 0) continue;
    var day = WEEK.indexOf(String(r.segments.dayOfWeek));
    var hour = Number(r.segments.hour);
    if (day < 0 || !(hour >= 0 && hour < 24)) continue;
    var m = r.metrics;
    var s = { clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    add(grid[day][hour], s);
    add(total, s);
    n++;
    camps[name] = 1;
    if (IGNORES_SCHEDULE[String(r.campaign.biddingStrategyType)]) { ignoredCost += s.cost; ignored[name] = 1; }
  }
  return { grid: grid, total: total, ignoredCost: ignoredCost, ignoredNames: Object.keys(ignored), campaigns: Object.keys(camps).length, rows: n };
}

function empty() { return { clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
function sumDay(g, d) { var s = empty(); for (var h = 0; h < 24; h++) add(s, g[d][h]); return s; }
function sumHour(g, h) { var s = empty(); for (var d = 0; d < 7; d++) add(s, g[d][h]); return s; }
function hourLabel(h) { return (h < 10 ? '0' : '') + h + ':00-' + (h < 9 ? '0' : '') + (h + 1) + ':00'; }

/** A 7 x 24 tab with a total column and row. lowIsGood: true = green low, false = green high, null = white to red by size. */
function grid(ss, name, data, val, lowIsGood, head) {
  var top = ['Day \\ hour'];
  for (var h = 0; h < 24; h++) top.push(h);
  top.push('All hours');
  var rows = [[head].concat(blank(25)), top];
  for (var d = 0; d < 7; d++) {
    var line = [DAY_NAME[d]];
    for (h = 0; h < 24; h++) line.push(val(data.grid[d][h]));
    line.push(val(sumDay(data.grid, d)));
    rows.push(line);
  }
  var last = ['Every day'];
  for (h = 0; h < 24; h++) last.push(val(sumHour(data.grid, h)));
  last.push(val(data.total));
  rows.push(last);
  var sh = write(ss, name, rows, 2);
  var lo = lowIsGood === null ? WHITE : lowIsGood ? GREEN : RED;
  var hi = lowIsGood === null ? RED : lowIsGood ? RED : GREEN;
  var rule = SpreadsheetApp.newConditionalFormatRule()
    .setGradientMinpoint(lo)
    .setGradientMidpointWithValue(lowIsGood === null ? '#f8d7d4' : WHITE, SpreadsheetApp.InterpolationType.PERCENTILE, '50')
    .setGradientMaxpoint(hi)
    .setRanges([sh.getRange(3, 2, 7, 24)])
    .build();
  sh.setConditionalFormatRules([rule]);
}

function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }

function write(ss, name, data, frozen) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(frozen || 4);
  var blankSheet = ss.getSheetByName('Sheet1');
  if (blankSheet && ss.getSheets().length > 1 && blankSheet.getLastRow() === 0) ss.deleteSheet(blankSheet);
  return sh;
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
