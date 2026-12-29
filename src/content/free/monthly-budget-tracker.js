/**
 * Monthly Budget Tracker: a free Google Ads script by kampaio.com
 *
 * What it does: once a day it adds up what the whole account has spent
 * this month, over every campaign type (Search, Shopping, Performance Max,
 * Demand Gen, Display, Video), and compares it with your monthly budget.
 * It forecasts the month end two ways and emails you when the forecast
 * is more than ALERT_PCT over or under the budget, or when the budget is
 * already used up.
 *
 * What it changes in your account: nothing. It only reads campaign cost
 * and sends one email. It never pauses a campaign: you decide what to do.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the email (comma-separate several)
var MONTHLY_BUDGET = 1000;              // what you plan to spend this month, in the account currency
var ALERT_PCT = 10;                     // email when the forecast is more than this % over or under the budget
var ALWAYS_EMAIL = false;               // true = send the report every day, also when on track
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var RECENT_DAYS = 7; // the forecast uses the average of the last 7 full days

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var now = new Date();

  // month boundaries in the account time zone
  var year = Number(Utilities.formatDate(now, tz, 'yyyy'));
  var month = Number(Utilities.formatDate(now, tz, 'M'));
  var today = Number(Utilities.formatDate(now, tz, 'd'));
  var daysInMonth = new Date(year, month, 0).getDate();
  var elapsed = today - 1;               // full days from the 1st to yesterday
  var daysLeft = daysInMonth - elapsed;  // today and the rest of the month
  var left = daysLeft + (daysLeft === 1 ? ' day' : ' days');

  var todayStr = ymd(year, month, today);
  var firstStr = ymd(year, month, 1);
  var recentFrom = ymd(year, month, today - RECENT_DAYS); // can be last month early in the month
  var recentTo = ymd(year, month, today - 1);
  var from = recentFrom < firstStr ? recentFrom : firstStr;

  var cost = readCost(from, todayStr);

  var spentFull = 0, spentToday = 0, recent = 0, byType = {};
  for (var i = 0; i < cost.length; i++) {
    var c = cost[i];
    if (c.date >= firstStr && c.date < todayStr) spentFull += c.cost;
    if (c.date === todayStr) spentToday += c.cost;
    if (c.date >= recentFrom && c.date <= recentTo) recent += c.cost;
    if (c.date >= firstStr) byType[c.type] = (byType[c.type] || 0) + c.cost;
  }
  var spent = spentFull + spentToday;
  var avgRecent = recent / RECENT_DAYS;
  var forecast = spentFull + avgRecent * daysLeft;
  var runRate = elapsed ? spentFull / elapsed * daysInMonth : null;
  var expected = MONTHLY_BUDGET * elapsed / daysInMonth;
  var needed = Math.max(0, MONTHLY_BUDGET - spentFull) / daysLeft;
  var diff = Math.round((forecast / MONTHLY_BUDGET - 1) * 100);

  var status;
  if (spent >= MONTHLY_BUDGET) status = 'BUDGET USED UP';
  else if (diff > ALERT_PCT) status = 'OVER';
  else if (diff < -ALERT_PCT) status = 'UNDER';
  else status = 'ON TRACK';

  var period = firstStr + ' to ' + todayStr + ' (day ' + today + ' of ' + daysInMonth + ', time zone ' + tz + ')';
  var filter = (CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN)
    ? 'Campaigns: name contains "' + CAMPAIGN_NAME_CONTAINS + '", does not contain "' + CAMPAIGN_NAME_DOES_NOT_CONTAIN + '"'
    : 'Campaigns: all, any status, any type';

  var types = Object.keys(byType).sort(function (a, b) { return byType[b] - byType[a]; });
  var lines = [
    'Status: ' + status + (status === 'OVER' || status === 'UNDER' ? ' (' + (diff > 0 ? '+' : '') + diff + '% against the budget)' : ''),
    '',
    'Monthly budget:              ' + money(MONTHLY_BUDGET, cur),
    'Spent this month so far:     ' + money(spent, cur) + ' (' + Math.round(spent / MONTHLY_BUDGET * 100) + '% of the budget)',
    '  of which today until now:  ' + money(spentToday, cur),
    'Expected by end of yesterday:' + ' ' + money(expected, cur) + ' (budget x ' + elapsed + ' / ' + daysInMonth + ' days)',
    'Spent by end of yesterday:   ' + money(spentFull, cur),
    '',
    'Forecast, last ' + RECENT_DAYS + ' days pace: ' + money(forecast, cur) + ' (' + money(avgRecent, cur) + ' a day x ' + left + ' left, plus spend to yesterday)',
    'Forecast, month pace:        ' + (runRate === null ? 'n/a on the 1st' : money(runRate, cur) + ' (spend to yesterday / ' + elapsed + ' days x ' + daysInMonth + ')'),
    'To land on the budget:       ' + money(needed, cur) + ' a day for the ' + left + ' left' + (spentFull >= MONTHLY_BUDGET ? ' (budget already used up)' : ''),
    '',
    'Spend this month by campaign type:',
    types.length ? types.map(function (t) { return '  ' + t + ': ' + money(byType[t], cur); }).join('\n') : '  (no spend yet)'
  ];

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + period + '\n' + filter + '\n\n' + lines.join('\n') +
    '\n\nThe alert uses the ' + RECENT_DAYS + '-day forecast. Today is not finished, so it is not in the averages.' +
    '\nCost is the Google Ads cost column (click and impression costs), not your invoice.' +
    '\nThis script pauses nothing. Script by kampaio.com';

  if (status === 'ON TRACK' && !ALWAYS_EMAIL) {
    Logger.log('OK: forecast ' + money(forecast, cur) + ' is within ' + ALERT_PCT + '% of the budget ' + money(MONTHLY_BUDGET, cur) + '.\n' + body);
    return;
  }
  Logger.log(body);
  var subject = status === 'BUDGET USED UP'
    ? 'Monthly budget used up: ' + money(spent, cur) + ' of ' + money(MONTHLY_BUDGET, cur)
    : status === 'ON TRACK'
      ? 'Monthly budget on track: forecast ' + money(forecast, cur) + ' of ' + money(MONTHLY_BUDGET, cur)
      : 'Monthly budget ' + status.toLowerCase() + ': forecast ' + money(forecast, cur) + ' (' + (diff > 0 ? '+' : '') + diff + '%)';
  MailApp.sendEmail(EMAIL, subject + ' in ' + account.getName(), body);
}

/** One row per campaign and day, read from the campaign report so every campaign type is included. */
function readCost(from, to) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, segments.date, metrics.cost_micros " +
    "FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.cost_micros > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    out.push({ date: r.segments.date, type: r.campaign.advertisingChannelType, cost: Number(r.metrics.costMicros) / 1e6 });
  }
  return out;
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

/** yyyy-MM-dd for a day of this month; day 0 or below rolls back into last month. */
function ymd(y, m, d) {
  return Utilities.formatDate(new Date(Date.UTC(y, m - 1, d, 12)), 'UTC', 'yyyy-MM-dd');
}

function money(x, cur) {
  return cur + ' ' + x.toFixed(2);
}
