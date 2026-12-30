/**
 * Out of Stock Ads: a free Google Ads script by kampaio.com
 *
 * What it does: finds the products that are out of stock in your Merchant
 * Center right now and still got ad spend in your Shopping and Performance
 * Max campaigns in the last DAYS days. For each product and campaign it
 * shows the cost, clicks and conversions of the whole period and of
 * yesterday alone, so you can see whether the money is still going out or
 * stopped when the product sold out. It emails you the list with the total
 * cost, or stays silent when nothing is found.
 *
 * It reads availability from Google Ads itself (the shopping_product
 * report). No Merchant Center ID, no Merchant Center API, no Advanced APIs.
 * It does not open your product pages: a page that says "sold out" while
 * the feed says "in stock" is not found by this script.
 *
 * What it changes in your account: nothing. It only reads reports and
 * sends one email. It never pauses or excludes products. Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily, in the morning.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var DAYS = 7;                           // spend from the last N days, ending yesterday
var MIN_COST = 5;                       // list a product in a campaign only if it cost at least this much (account currency) in the period; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this text (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this text (empty = skip none)
var MAX_EMAIL_ROWS = 50;                // products listed in the email, most expensive first; the rest is counted
// ------------------------------

var STATUS = { ELIGIBLE: 'eligible', ELIGIBLE_LIMITED: 'eligible (limited)', NOT_ELIGIBLE: 'not eligible' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var campaigns = readCampaigns(from, to);
  var rows = [];
  campaigns.forEach(function (c) {
    var period = readProducts(c, from, to);
    var yesterday = readProducts(c, to, to);
    Object.keys(period).forEach(function (k) {
      var p = period[k];
      var y = yesterday[k] || { cost: 0, clicks: 0, conv: 0 };
      p.yCost = y.cost;
      p.yClicks = y.clicks;
      rows.push(p);
    });
  });

  var all = rows.slice();
  var listed = rows.filter(function (p) { return p.cost >= MIN_COST; });
  listed.sort(function (a, b) { return b.cost - a.cost; });
  var allCost = sum(all, 'cost');
  var listedCost = sum(listed, 'cost');
  var yCost = sum(listed, 'yCost');
  var stillSpending = listed.filter(function (p) { return p.yCost > 0; });

  Logger.log('Period ' + from + ' to ' + to + '. Shopping and Performance Max campaigns with spend checked: ' + campaigns.length + '.');
  Logger.log('Out-of-stock products with any spend: ' + all.length + ' rows, ' + cur + ' ' + r2(allCost) + '.');

  if (!listed.length) {
    Logger.log('OK: no out-of-stock product cost ' + MIN_COST + ' ' + cur + ' or more in one campaign.');
    return;
  }

  var lines = listed.slice(0, MAX_EMAIL_ROWS).map(function (p) {
    return p.title + '\n' +
      '  item ' + p.itemId + (p.feedLabel ? ', feed ' + p.feedLabel : '') + ', campaign ' + p.campaign + '\n' +
      '  Availability: out of stock, ad status: ' + (STATUS[p.status] || p.status) + '\n' +
      '  Last ' + DAYS + ' days: ' + cur + ' ' + r2(p.cost) + ', ' + p.clicks + ' clicks, ' + r2(p.conv) + ' conversions. ' +
      'Yesterday: ' + cur + ' ' + r2(p.yCost) + ', ' + p.yClicks + ' clicks.';
  });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Products that are out of stock now and cost ' + MIN_COST + '+ ' + cur + ' in one campaign, ' + from + ' to ' + to + '.\n\n' +
    'Products listed: ' + listed.length + ' (' + stillSpending.length + ' still had spend yesterday).\n' +
    'Their cost in the period: ' + cur + ' ' + r2(listedCost) + '. Yesterday: ' + cur + ' ' + r2(yCost) + '.\n' +
    'All out-of-stock products together, below the threshold too: ' + cur + ' ' + r2(allCost) + '.\n\n' +
    lines.join('\n\n') +
    (listed.length > MAX_EMAIL_ROWS ? '\n\n...and ' + (listed.length - MAX_EMAIL_ROWS) + ' more.' : '') +
    '\n\nHow to read this:\n' +
    '- Availability is the value in your feed now. Spend in the period may come from days when the product was still in stock. ' +
    'Yesterday\'s numbers show whether the money is still going out.\n' +
    '- Google normally stops showing a product marked out of stock, so spend here usually means the feed was updated late, ' +
    'or availability changed during the day.\n' +
    '- Your product pages were not checked. A page that says "sold out" while the feed says "in stock" is not in this list.\n\n' +
    'Nothing was changed in the account.\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Out of stock ads: ' + listed.length + ' product(s), ' + cur + ' ' + r2(listedCost) + ' in ' + account.getName(), body);
}

/** Shopping and Performance Max campaigns that spent in the period and pass the name filters. */
function readCampaigns(from, to) {
  var out = [];
  var rows = AdsApp.search(
    'SELECT campaign.resource_name, campaign.name, campaign.advertising_channel_type, metrics.cost_micros FROM campaign ' +
    "WHERE campaign.advertising_channel_type IN ('SHOPPING', 'PERFORMANCE_MAX') " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.cost_micros > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    out.push({ resourceName: String(r.campaign.resourceName), name: String(r.campaign.name) });
  }
  return out;
}

/** Out-of-stock products with spend in one campaign, keyed by product. Campaign scope needs an equality filter on shopping_product.campaign. */
function readProducts(c, from, to) {
  var out = {};
  var rows = AdsApp.search(
    'SELECT shopping_product.resource_name, shopping_product.item_id, shopping_product.title, shopping_product.feed_label, ' +
    'shopping_product.availability, shopping_product.status, shopping_product.campaign, ' +
    'metrics.cost_micros, metrics.clicks, metrics.conversions FROM shopping_product ' +
    "WHERE shopping_product.campaign = '" + c.resourceName + "' AND shopping_product.availability = 'OUT_OF_STOCK' " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.cost_micros > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    var sp = r.shoppingProduct;
    var key = String(sp.resourceName);
    var p = out[key] || (out[key] = { itemId: String(sp.itemId), title: String(sp.title || ''), feedLabel: String(sp.feedLabel || ''),
      status: String(sp.status || ''), campaign: c.name, cost: 0, clicks: 0, conv: 0 });
    p.cost += Number(r.metrics.costMicros) / 1e6;
    p.clicks += Number(r.metrics.clicks);
    p.conv += Number(r.metrics.conversions);
  }
  return out;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function sum(list, field) {
  return list.reduce(function (a, x) { return a + x[field]; }, 0);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
