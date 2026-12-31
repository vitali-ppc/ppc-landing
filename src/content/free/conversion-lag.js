/**
 * Conversion Lag: a free Google Ads script by kampaio.com
 *
 * What it does: shows how many days after the ad interaction your
 * conversions arrive, for the whole account and for each campaign. It reads
 * conversions and conversion value split by Google's "days to conversion"
 * buckets (segments.conversion_lag_bucket) and writes one Google Sheet:
 * a "Summary" tab with, per campaign, the share of conversions that came
 * the same day, within 3, 7, 14 and 30 days, and the number of days until
 * 50%, 90% and 95% of them had arrived; and a "Buckets" tab with every
 * bucket, its share and the running total. Optionally it emails you the
 * summary.
 *
 * Why it matters: Google Ads reports a conversion on the date of the click,
 * not on the date of the purchase. So the last days in your account still
 * grow for a while: cost is complete, conversions are not. The "90% within"
 * number tells you how many recent days to leave out before you judge CPA,
 * ROAS or a change you made.
 *
 * The period ends END_DAYS_AGO days ago (Google's own advice: at least 30),
 * so that recent clicks, whose late conversions have not come yet, do not
 * make the lag look shorter than it is.
 *
 * What it changes in your account: nothing. It only reads conversion
 * stats, writes to a spreadsheet and, if you want, sends an email. It never
 * touches bids, targets or conversion settings. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // optional: where to send the summary (comma-separate several); empty = no email, sheet only
var EMAIL_ONLY_WHEN_SLOW = false;     // false = email on every run; true = email only when the account or a campaign needs more than SLOW_DAYS to reach 90%
var DAYS = 90;                        // how many days of clicks to read (rule of thumb, not a Google number)
var END_DAYS_AGO = 30;                // the period ends this many days ago; Google: at least 30, longer if your conversion window is longer
var SLOW_DAYS = 14;                   // mark a campaign as "slow" when 90% of its conversions take longer than this (rule of thumb, not a Google number)
var MIN_CONVERSIONS = 30;             // campaigns with fewer conversions in the period are shown but not judged (rule of thumb, not a Google number)
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

// Google's buckets, in order. "to" = the bucket ends before this many days (Google: "0 day is included, 1 day is not").
var BUCKETS = [
  { key: 'LESS_THAN_ONE_DAY', num: 2, label: 'under 1 day', to: 1 },
  { key: 'ONE_TO_TWO_DAYS', num: 3, label: '1 to 2 days', to: 2 },
  { key: 'TWO_TO_THREE_DAYS', num: 4, label: '2 to 3 days', to: 3 },
  { key: 'THREE_TO_FOUR_DAYS', num: 5, label: '3 to 4 days', to: 4 },
  { key: 'FOUR_TO_FIVE_DAYS', num: 6, label: '4 to 5 days', to: 5 },
  { key: 'FIVE_TO_SIX_DAYS', num: 7, label: '5 to 6 days', to: 6 },
  { key: 'SIX_TO_SEVEN_DAYS', num: 8, label: '6 to 7 days', to: 7 },
  { key: 'SEVEN_TO_EIGHT_DAYS', num: 9, label: '7 to 8 days', to: 8 },
  { key: 'EIGHT_TO_NINE_DAYS', num: 10, label: '8 to 9 days', to: 9 },
  { key: 'NINE_TO_TEN_DAYS', num: 11, label: '9 to 10 days', to: 10 },
  { key: 'TEN_TO_ELEVEN_DAYS', num: 12, label: '10 to 11 days', to: 11 },
  { key: 'ELEVEN_TO_TWELVE_DAYS', num: 13, label: '11 to 12 days', to: 12 },
  { key: 'TWELVE_TO_THIRTEEN_DAYS', num: 14, label: '12 to 13 days', to: 13 },
  { key: 'THIRTEEN_TO_FOURTEEN_DAYS', num: 15, label: '13 to 14 days', to: 14 },
  { key: 'FOURTEEN_TO_TWENTY_ONE_DAYS', num: 16, label: '14 to 21 days', to: 21 },
  { key: 'TWENTY_ONE_TO_THIRTY_DAYS', num: 17, label: '21 to 30 days', to: 30 },
  { key: 'THIRTY_TO_FORTY_FIVE_DAYS', num: 18, label: '30 to 45 days', to: 45 },
  { key: 'FORTY_FIVE_TO_SIXTY_DAYS', num: 19, label: '45 to 60 days', to: 60 },
  { key: 'SIXTY_TO_NINETY_DAYS', num: 20, label: '60 to 90 days', to: 90 }
];
var CHANNEL = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max', DISPLAY: 'Display',
  VIDEO: 'Video', DEMAND_GEN: 'Demand Gen', MULTI_CHANNEL: 'App', SMART: 'Smart', LOCAL: 'Local', HOTEL: 'Hotel' };
var CHANNEL_NUM = { 2: 'SEARCH', 3: 'DISPLAY', 4: 'SHOPPING', 5: 'HOTEL', 6: 'VIDEO', 7: 'MULTI_CHANNEL', 8: 'LOCAL', 9: 'SMART', 10: 'PERFORMANCE_MAX', 14: 'DEMAND_GEN' };
var ACCOUNT = 'All campaigns (account)';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - (END_DAYS_AGO + DAYS - 1) * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - END_DAYS_AGO * DAY), tz, 'yyyy-MM-dd');

  // 1. Conversions and value per campaign and "days to conversion" bucket, for clicks in the period.
  var groups = {};   // name -> { name, type, conv[19], value[19], unknown }
  var all = group(groups, ACCOUNT, '');
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, segments.conversion_lag_bucket, metrics.conversions, " +
    "metrics.conversions_value FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.conversions > 0");
  var read = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    var g = group(groups, String(r.campaign.name), channel(r.campaign.advertisingChannelType));
    var i = bucketIndex(r.segments.conversionLagBucket);
    var c = Number(r.metrics.conversions) || 0;
    var v = Number(r.metrics.conversionsValue) || 0;
    [all, g].forEach(function (x) {
      if (i < 0) { x.unknown += c; return; }
      x.conv[i] += c;
      x.value[i] += v;
    });
  }

  Logger.log('Clicks from ' + from + ' to ' + to + ' (' + DAYS + ' days, ending ' + END_DAYS_AGO + ' days ago). Rows read: ' + read + '.');
  var camps = Object.keys(groups).filter(function (n) { return n !== ACCOUNT; }).map(function (n) { return summary(groups[n]); })
    .sort(function (a, b) { return b.conv - a.conv; });
  var acc = summary(all);

  // 2. The spreadsheet: Summary and Buckets.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Conversion lag: ' + account.getName());
  var info = [['Conversion lag: ' + account.getName() + ' (' + account.getCustomerId() + ')'],
    ['Clicks from ' + from + ' to ' + to + '. Conversions are counted on the date of the click, by days from the ad interaction to the conversion. Currency ' + cur + '.']];
  var head = ['Campaign', 'Type', 'Conversions', 'Conversion value (' + cur + ')', 'Same day (under 1 day)', 'Within 3 days', 'Within 7 days',
    'Within 14 days', 'Within 30 days', '50% within (days)', '90% within (days)', '95% within (days)', '90% of value within (days)', 'Note'];
  var lines = [acc].concat(camps).map(function (x) {
    return [x.name, x.type, r2(x.conv), r2(x.val), pct(x.within[1]), pct(x.within[3]), pct(x.within[7]), pct(x.within[14]), pct(x.within[30]),
      x.d50, x.d90, x.d95, x.v90, x.note];
  });
  if (!acc.conv) lines = [['No conversions in this period' + (CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN ? ' for the campaigns your name filter keeps' : ''),
    '', '', '', '', '', '', '', '', '', '', '', '', '']];
  write(ss, 'Summary', info, head, lines);

  var bhead = ['Campaign', 'Days to conversion', 'Conversions', 'Share', 'Running total', 'Conversion value (' + cur + ')', 'Value share', 'Value running total'];
  var blines = [];
  [acc].concat(camps).forEach(function (x) {
    if (!x.conv) return;
    var run = 0, vrun = 0;
    BUCKETS.forEach(function (b, k) {
      run += x.g.conv[k];
      vrun += x.g.value[k];
      blines.push([x.name, b.label, r2(x.g.conv[k]), pct(x.g.conv[k] / x.conv), pct(run / x.conv), r2(x.g.value[k]),
        x.val ? pct(x.g.value[k] / x.val) : '', x.val ? pct(vrun / x.val) : '']);
    });
  });
  if (!blines.length) blines = [['No conversions in this period', '', '', '', '', '', '', '']];
  write(ss, 'Buckets', info, bhead, blines);
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!acc.conv) {
    Logger.log('No conversions from clicks in this period: nothing to measure. No email.');
    return;
  }
  var slow = camps.filter(function (x) { return x.slow; });
  Logger.log('Account: ' + r2(acc.conv) + ' conversions. ' + pct(acc.within[1]) + ' the same day; 50% within ' + days(acc.d50) + ', 90% within ' +
    days(acc.d90) + ', 95% within ' + days(acc.d95) + '. Campaigns slower than ' + SLOW_DAYS + ' days to 90%: ' + slow.length + '.');

  // 3. Optional email.
  if (!EMAIL) return;
  if (EMAIL_ONLY_WHEN_SLOW && !acc.slow && !slow.length) {
    Logger.log('OK: the account and every judged campaign reach 90% within ' + SLOW_DAYS + ' days. No email.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Clicks from ' + from + ' to ' + to + ' (the period ends ' + END_DAYS_AGO + ' days ago, so late conversions had time to arrive).\n\n' +
    'Whole account: ' + r2(acc.conv) + ' conversions, ' + cur + ' ' + r2(acc.val) + ' value.\n' +
    '  ' + pct(acc.within[1]) + ' came the same day, ' + pct(acc.within[7]) + ' within 7 days, ' + pct(acc.within[30]) + ' within 30 days.\n' +
    '  50% within ' + days(acc.d50) + ', 90% within ' + days(acc.d90) + ', 95% within ' + days(acc.d95) + '.\n' +
    '  In practice: the last ' + days(acc.d90) + ' in your account are still missing more than 10% of their conversions.\n\n' +
    'Campaigns, most conversions first (days until 50% / 90% / 95%):\n' +
    camps.slice(0, 15).map(function (x) {
      return '  ' + x.name + ' (' + x.type + '): ' + r2(x.conv) + ' conv., ' + x.d50 + ' / ' + x.d90 + ' / ' + x.d95 + ' days' + (x.note ? ' - ' + x.note : '');
    }).join('\n') + '\n\n' +
    'Full tables: ' + ss.getUrl() + '\nNothing was changed in the account.\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Conversion lag in ' + account.getName() + ': 90% of conversions within ' + days(acc.d90), body);
}

function group(groups, name, type) {
  return groups[name] || (groups[name] = { name: name, type: type, conv: zeros(), value: zeros(), unknown: 0 });
}

/** Totals, "within N days" shares and the days until 50/90/95% for one campaign (or the account). */
function summary(g) {
  var x = { g: g, name: g.name, type: g.type, conv: sum(g.conv), val: sum(g.value), within: {} };
  [1, 3, 7, 14, 30].forEach(function (d) {
    var s = 0;
    BUCKETS.forEach(function (b, k) { if (b.to <= d) s += g.conv[k]; });
    x.within[d] = x.conv ? s / x.conv : null;
  });
  x.d50 = daysTo(g.conv, 0.5);
  x.d90 = daysTo(g.conv, 0.9);
  x.d95 = daysTo(g.conv, 0.95);
  x.v90 = daysTo(g.value, 0.9);
  var notes = [];
  var judged = x.conv >= MIN_CONVERSIONS;
  x.slow = judged && x.d90 !== '' && x.d90 > SLOW_DAYS;
  if (!judged) notes.push('under ' + MIN_CONVERSIONS + ' conversions: too few to judge');
  if (x.slow) notes.push('slow: 90% takes more than ' + SLOW_DAYS + ' days');
  if (g.unknown > 0) notes.push(r2(g.unknown) + ' conv. without a known lag, left out');
  x.note = notes.join('; ');
  return x;
}

/** The end (in days) of the first bucket where the running total reaches the share p. '' = nothing to count. */
function daysTo(arr, p) {
  var total = sum(arr);
  if (total <= 0) return '';
  var run = 0;
  for (var k = 0; k < BUCKETS.length; k++) {
    run += arr[k];
    if (run >= p * total - 1e-9) return BUCKETS[k].to;
  }
  return BUCKETS[BUCKETS.length - 1].to;
}

/** Scripts usually return enum names as text; numbers are handled too. -1 = UNKNOWN or UNSPECIFIED. */
function bucketIndex(v) {
  var s = String(v);
  for (var k = 0; k < BUCKETS.length; k++) {
    if (BUCKETS[k].key === s || String(BUCKETS[k].num) === s) return k;
  }
  return -1;
}

function channel(t) {
  var s = String(t);
  if (CHANNEL_NUM[s]) s = CHANNEL_NUM[s];
  return CHANNEL[s] || s;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function write(ss, name, info, head, lines) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  var w = head.length;
  var pad = function (row) { var o = row.slice(); while (o.length < w) o.push(''); return o; };
  var data = info.map(pad).concat([pad([''])], [head], lines);
  sh.getRange(1, 1, data.length, w).setValues(data);
  sh.setFrozenRows(info.length + 2);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function zeros() {
  var a = [];
  for (var k = 0; k < BUCKETS.length; k++) a.push(0);
  return a;
}

function sum(a) {
  var s = 0;
  for (var k = 0; k < a.length; k++) s += a[k];
  return s;
}

function days(n) {
  return n === 1 ? '1 day' : n + ' days';
}

function pct(x) {
  return x === null || x === undefined ? '' : Math.round(x * 1000) / 10 + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
