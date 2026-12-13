/**
 * Conversion Watchdog: a free Google Ads script by kampaio.com
 *
 * What it does: emails you when a campaign that used to get conversions
 * keeps spending but records zero conversions. That is the usual sign of
 * broken conversion tracking (a removed tag, a changed thank-you page,
 * a consent banner update), not of a "bad day".
 *
 * What it changes in your account: nothing. It only reads campaign stats
 * and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';  // where to send the alert (comma-separate several)
var RECENT_DAYS = 3;            // window to check, ending yesterday
var BASELINE_DAYS = 28;         // the window before it, used as "normal"
var MIN_RECENT_SPEND = 50;      // ignore campaigns that spent less than this (account currency)
var MIN_BASELINE_CONV = 5;      // only flag campaigns that had at least this many conversions before
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();

  function day(offset) {
    return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd');
  }

  // Recent window: yesterday and the days before it (today is incomplete).
  var recent = readCampaigns(day(RECENT_DAYS), day(1));
  // Baseline: the BASELINE_DAYS right before the recent window.
  var baseline = readCampaigns(day(RECENT_DAYS + BASELINE_DAYS), day(RECENT_DAYS + 1));

  var alerts = findAlerts(recent, baseline);

  if (alerts.length === 0) {
    Logger.log('OK: no campaign is spending without conversions.');
    return;
  }

  var currency = account.getCurrencyCode();
  var lines = alerts.map(function (a) {
    return '- ' + a.name + ': spent ' + a.cost.toFixed(2) + ' ' + currency +
      ' in the last ' + RECENT_DAYS + ' days with 0 conversions' +
      ' (had ' + a.baselineConv.toFixed(1) + ' conversions in the ' + BASELINE_DAYS + ' days before).';
  });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n\n' +
    'These campaigns are spending but recording no conversions:\n\n' + lines.join('\n') +
    '\n\nCheck first: Goals > Conversions > Summary, the Status column of your primary actions.' +
    '\nThen open your site and complete a test conversion with Google Tag Assistant.' +
    '\n\nNote: conversions are reported on the click date and can arrive with a delay,' +
    ' so a short gap can be normal for slow-converting businesses.' +
    '\n\nConversion Watchdog by kampaio.com';

  Logger.log(body);
  if (EMAIL && EMAIL.indexOf('@') > 0 && EMAIL !== 'you@example.com') {
    MailApp.sendEmail(EMAIL, 'Google Ads alert: spend with 0 conversions in ' + alerts.length + ' campaign(s)', body);
  } else {
    Logger.log('Set EMAIL at the top of the script to get this by email.');
  }
}

function readCampaigns(from, to) {
  var query =
    'SELECT campaign.id, campaign.name, metrics.cost_micros, metrics.conversions ' +
    'FROM campaign ' +
    "WHERE campaign.status = 'ENABLED' " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "'";
  var rows = AdsApp.search(query);
  var out = {};
  while (rows.hasNext()) {
    var row = rows.next();
    var id = String(row.campaign.id);
    if (!out[id]) out[id] = { name: row.campaign.name, cost: 0, conv: 0 };
    out[id].cost += Number(row.metrics.costMicros || 0) / 1e6;
    out[id].conv += Number(row.metrics.conversions || 0);
  }
  return out;
}

function findAlerts(recent, baseline) {
  var alerts = [];
  Object.keys(recent).forEach(function (id) {
    var r = recent[id];
    var b = baseline[id] || { conv: 0 };
    if (r.cost >= MIN_RECENT_SPEND && r.conv === 0 && b.conv >= MIN_BASELINE_CONV) {
      alerts.push({ name: r.name, cost: r.cost, baselineConv: b.conv });
    }
  });
  return alerts.sort(function (x, y) { return y.cost - x.cost; });
}
