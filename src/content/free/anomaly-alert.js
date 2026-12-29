/**
 * Anomaly Alert: a free Google Ads script by kampaio.com
 *
 * What it does: every morning it compares yesterday's cost, clicks and
 * conversions of each enabled campaign with the average of the same
 * weekday over the 4 weeks before. If a number moved more than you allow,
 * it emails you the campaigns and the numbers.
 *
 * What it changes in your account: nothing. It only reads campaign stats
 * and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily, in the morning.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';  // where to send the alert (comma-separate several)
var COST_PCT = 50;              // alert when cost is this % above or below the usual
var CLICKS_PCT = 50;            // alert when clicks are this % above or below the usual
var CONV_DROP_PCT = 60;         // alert when conversions are this % below the usual
var MIN_COST = 20;              // skip campaigns whose usual daily cost is below this (account currency)
var MIN_CLICKS = 20;            // skip the clicks check when usual daily clicks are below this
var MIN_CONV = 3;               // skip the conversions check when usual daily conversions are below this
// ------------------------------

var WEEKS = 4; // compare with the same weekday in the 4 weeks before

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) {
    return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd');
  }
  var yesterday = day(1);
  var baseDays = [];
  for (var w = 1; w <= WEEKS; w++) baseDays.push(day(1 + 7 * w));

  var stats = readStats(day(1 + 7 * WEEKS), yesterday);
  var alerts = findAlerts(stats, yesterday, baseDays);

  var head = 'Yesterday ' + yesterday + ' compared with the same weekday on ' + baseDays.join(', ') + '.';
  if (!alerts.length) {
    Logger.log('OK: no campaign moved beyond your limits. ' + head);
    return;
  }
  var lines = alerts.map(function (a) {
    return a.name + '\n' + a.items.map(function (i) {
      var fmt = i.metric === 'Cost' ? function (x) { return cur + ' ' + x.toFixed(2); } : function (x) { return (Math.round(x * 10) / 10).toString(); };
      return '  ' + i.metric + ': ' + fmt(i.now) + ' vs usual ' + fmt(i.usual) + ' (' + (i.pct > 0 ? '+' : '') + i.pct + '%)';
    }).join('\n');
  });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    lines.join('\n\n') +
    '\n\nUsual = the average of the same weekday over the ' + WEEKS + ' weeks before.' +
    '\nConversions are counted on the click date: yesterday can still fill in, so a small drop is often just delay.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Anomaly alert: ' + alerts.length + ' campaign(s) moved in ' + account.getName(), body);
}

/** Cost, clicks and conversions per enabled campaign per day. */
function readStats(from, to) {
  var out = {};
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, segments.date, metrics.cost_micros, metrics.clicks, metrics.conversions " +
    "FROM campaign WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = out[r.campaign.resourceName] || (out[r.campaign.resourceName] = { name: r.campaign.name, days: {} });
    c.days[r.segments.date] = {
      cost: Number(r.metrics.costMicros) / 1e6,
      clicks: Number(r.metrics.clicks),
      conv: Number(r.metrics.conversions)
    };
  }
  return out;
}

function findAlerts(stats, yesterday, baseDays) {
  var out = [];
  var ZERO = { cost: 0, clicks: 0, conv: 0 };
  for (var key in stats) {
    var c = stats[key];
    var now = c.days[yesterday] || ZERO; // no row = nothing happened yesterday
    var usual = { cost: 0, clicks: 0, conv: 0 };
    baseDays.forEach(function (d) {
      var x = c.days[d] || ZERO;
      usual.cost += x.cost / baseDays.length;
      usual.clicks += x.clicks / baseDays.length;
      usual.conv += x.conv / baseDays.length;
    });
    if (usual.cost < MIN_COST) continue;
    var items = [];
    check('Cost', now.cost, usual.cost, COST_PCT, true);
    if (usual.clicks >= MIN_CLICKS) check('Clicks', now.clicks, usual.clicks, CLICKS_PCT, true);
    if (usual.conv >= MIN_CONV) check('Conversions', now.conv, usual.conv, CONV_DROP_PCT, false);
    if (items.length) out.push({ name: c.name, items: items, size: Math.max.apply(null, items.map(function (i) { return Math.abs(i.pct); })) });
  }
  return out.sort(function (a, b) { return b.size - a.size; });

  function check(metric, nowValue, usualValue, limit, bothWays) {
    var pct = Math.round((nowValue / usualValue - 1) * 100);
    if (pct < -limit || (bothWays && pct > limit)) items.push({ metric: metric, now: nowValue, usual: usualValue, pct: pct });
  }
}
