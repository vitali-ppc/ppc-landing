/**
 * Zero-Sale Products: a free Google Ads script by kampaio.com
 *
 * What it does: adds up the last 30 days of every product in your standard
 * Shopping and Performance Max campaigns and lists the products that spent
 * money without a sale: at least MIN_COST cost and MIN_CLICKS clicks, and
 * no conversions (or no more than MAX_CONVERSIONS). Each product comes with
 * its item ID, title, brand, product type, custom attribute 0, feed label, the
 * campaigns it ran in, impressions, clicks, CTR, cost and conversions, most
 * expensive first. A second tab lists products that do sell, but with a
 * ROAS under MIN_ROAS. The Summary tab shows how much of your Shopping and
 * Performance Max cost went to products without sales, per campaign.
 * Optionally it emails you the list.
 *
 * The data comes from the shopping performance view: product-level stats
 * of Shopping and Performance Max campaigns. Performance Max cost that is
 * not tied to a product (for example some Search, YouTube or Display
 * traffic) is not in it, so the product cost can be lower than the
 * campaign cost. The Summary shows both.
 *
 * What it changes in your account: nothing. It only reads stats, writes to
 * a spreadsheet and sends an email. It never excludes products, changes
 * listing groups, bids or the feed. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly (or Monthly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the list (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var MIN_COST = 20;                    // a product must have cost at least this much (account currency) to be listed; rule of thumb, not a Google number
var MIN_CLICKS = 10;                  // ... and at least this many clicks; rule of thumb, not a Google number
var MAX_CONVERSIONS = 0;              // a product with this many conversions or fewer counts as "zero-sale"; 0 = no conversions at all
var MIN_ROAS = 1;                     // "Low ROAS" tab: selling products whose conversion value / cost is under this; 1 = value below cost; 0 = no tab. Rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var CHANNEL_NAME = { SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var where = "WHERE campaign.advertising_channel_type IN ('SHOPPING', 'PERFORMANCE_MAX') AND segments.date BETWEEN '" + from +
    "' AND '" + to + "' AND metrics.cost_micros > 0";

  // 1. Campaign cost, to compare with the product-level cost.
  var camps = {}, campList = [];
  var res = AdsApp.search('SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, metrics.cost_micros FROM campaign ' + where);
  while (res.hasNext()) {
    var r = res.next();
    if (!wanted(r.campaign.name)) continue;
    var c = camp(camps, campList, r.campaign);
    c.cost += (Number(r.metrics.costMicros) || 0) / 1e6;
  }

  // 2. Product rows: one per campaign and product.
  var products = {}, list = [], n = 0, noId = empty();
  res = AdsApp.search('SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, segments.product_item_id, ' +
    'segments.product_title, segments.product_brand, segments.product_type_l1, segments.product_custom_attribute0, segments.product_feed_label, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM shopping_performance_view ' + where);
  while (res.hasNext()) {
    var row = res.next();
    if (!wanted(row.campaign.name)) continue;
    var cc = camp(camps, campList, row.campaign);
    var sg = row.segments || {}, m = row.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    var id = String(sg.productItemId || ''), feed = String(sg.productFeedLabel || '');
    n++;
    if (!id) { add(noId, s); continue; }                    // Performance Max rows without a product: kept out of the product list
    var key = id + '|' + feed;
    var p = products[key];
    if (!p) {
      p = products[key] = { id: id, feed: feed, title: '', brand: '', type: '', label: '', top: -1, s: empty(), byCamp: {}, camps: [] };
      list.push(p);
    }
    if (s.cost > p.top) {                                   // name the product after its most expensive row
      p.top = s.cost;
      p.title = str(sg.productTitle); p.brand = str(sg.productBrand); p.type = str(sg.productTypeL1); p.label = str(sg.productCustomAttribute0);
    }
    add(p.s, s);
    add(cc.prod, s);
    if (!p.byCamp[cc.id]) { p.byCamp[cc.id] = empty(); p.camps.push(cc); }
    add(p.byCamp[cc.id], s);
  }

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur + ', standard Shopping and Performance Max';
  if (!list.length) {
    Logger.log(head);
    Logger.log('No product with cost in the campaigns read. Nothing saved.');
    return;
  }

  var prodTotal = empty(), campCost = 0;
  list.forEach(function (p) { add(prodTotal, p.s); });
  campList.forEach(function (c) { campCost += c.cost; });

  var zero = list.filter(function (p) { return p.s.conv <= MAX_CONVERSIONS && p.s.cost >= MIN_COST && p.s.clicks >= MIN_CLICKS; });
  var zeroAll = list.filter(function (p) { return p.s.conv <= MAX_CONVERSIONS; });
  var low = MIN_ROAS > 0 ? list.filter(function (p) {
    return p.s.conv > MAX_CONVERSIONS && p.s.cost >= MIN_COST && p.s.clicks >= MIN_CLICKS && p.s.value / p.s.cost < MIN_ROAS;
  }) : [];
  byCost(zero); byCost(low);
  var zeroCost = sum(zero), lowCost = sum(low), zeroAllCost = sum(zeroAll);
  var share = prodTotal.cost ? r2(100 * zeroCost / prodTotal.cost) : 0;
  var rule = 'Zero-sale = ' + (MAX_CONVERSIONS ? 'at most ' + MAX_CONVERSIONS + ' conversions' : 'no conversions') + ', cost ' + MIN_COST + '+ and ' +
    MIN_CLICKS + '+ clicks (rule of thumb, not a Google number).';

  // Zero-sale tab.
  var cols = ['Item ID', 'Title', 'Brand', 'Product type (L1)', 'Custom attribute 0', 'Feed label', 'Campaigns', 'Impressions', 'Clicks', 'CTR',
    'Cost', 'Avg. CPC', 'Conversions', 'Conv. value', 'ROAS', 'Share of product cost'];
  var W = cols.length;
  var zeroSheet = [[head].concat(blank(W - 1)),
    [rule + ' Nothing was changed in the account.'].concat(blank(W - 1)),
    ['Products: ' + zero.length + ', cost ' + r2(zeroCost) + ' ' + cur + ' (' + share + '% of the product cost of ' + r2(prodTotal.cost) + ').'].concat(blank(W - 1)),
    cols];
  zero.forEach(function (p) { zeroSheet.push(rowOf(p, prodTotal.cost)); });
  if (!zero.length) zeroSheet.push(['No product passed the limits.'].concat(blank(W - 1)));

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Zero-sale products: ' + account.getName());

  // Summary: totals, then one line per campaign.
  var sumCols = ['Campaign', 'Type', 'Status', 'Campaign cost', 'Product cost', 'Products', 'Zero-sale products', 'Zero-sale cost',
    'Zero-sale share of product cost', 'Low ROAS products', 'Low ROAS cost'];
  var SW = sumCols.length;
  var sumSheet = [[head].concat(blank(SW - 1)),
    [rule + ' Nothing was changed in the account.'].concat(blank(SW - 1)),
    ['Campaign cost ' + r2(campCost) + ' ' + cur + ', of which tied to products ' + r2(prodTotal.cost) + ' (' + (campCost ? r2(100 * prodTotal.cost / campCost) : 0) +
      '%)' + (noId.cost ? ', in rows without an item ID ' + r2(noId.cost) : '') + '. Zero-sale products: ' + zero.length + ', cost ' + r2(zeroCost) + ' (' + share + '% of product cost). All products without sales, any cost: ' +
      zeroAll.length + ', cost ' + r2(zeroAllCost) + '.' + (MIN_ROAS > 0 ? ' Low ROAS (under ' + MIN_ROAS + '): ' + low.length + ', cost ' + r2(lowCost) + '.' : '')].concat(blank(SW - 1)),
    sumCols];
  campList.sort(function (a, b) { return b.cost - a.cost; });
  campList.forEach(function (c) {
    var zc = campPart(zero, c), lc = campPart(low, c), np = 0;
    list.forEach(function (p) { if (p.byCamp[c.id]) np++; });
    sumSheet.push([c.name, CHANNEL_NAME[c.channel] || c.channel, c.status, r2(c.cost), r2(c.prod.cost), np, zc.n, r2(zc.cost),
      c.prod.cost ? r2(100 * zc.cost / c.prod.cost) + '%' : '', MIN_ROAS > 0 ? lc.n : '', MIN_ROAS > 0 ? r2(lc.cost) : '']);
  });
  sumSheet.push(['Total', '', '', r2(campCost), r2(prodTotal.cost), list.length, zero.length, r2(zeroCost), share + '%',
    MIN_ROAS > 0 ? low.length : '', MIN_ROAS > 0 ? r2(lowCost) : '']);
  write(ss, 'Summary', sumSheet);
  write(ss, 'Zero-sale products', zeroSheet);

  if (MIN_ROAS > 0) {
    var lowSheet = [[head].concat(blank(W - 1)),
      ['Products with more than ' + MAX_CONVERSIONS + ' conversions, cost ' + MIN_COST + '+, ' + MIN_CLICKS + '+ clicks and ROAS (conv. value / cost) under ' +
        MIN_ROAS + '. Rule of thumb, not a Google number. Nothing was changed.'].concat(blank(W - 1)),
      ['Products: ' + low.length + ', cost ' + r2(lowCost) + ' ' + cur + '.'].concat(blank(W - 1)), cols];
    low.forEach(function (p) { lowSheet.push(rowOf(p, prodTotal.cost)); });
    if (!low.length) lowSheet.push(['No product passed the limits.'].concat(blank(W - 1)));
    write(ss, 'Low ROAS products', lowSheet);
  }

  Logger.log(head);
  Logger.log('Product rows: ' + n + ', products: ' + list.length + ', campaigns: ' + campList.length + '. Campaign cost ' + r2(campCost) +
    ', product cost ' + r2(prodTotal.cost) + '.');
  Logger.log('Zero-sale products: ' + zero.length + ' (cost ' + r2(zeroCost) + ', ' + share + '% of product cost).' +
    (MIN_ROAS > 0 ? ' Low ROAS: ' + low.length + ' (cost ' + r2(lowCost) + ').' : ''));
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!zero.length) {
    Logger.log('OK: no product with ' + MIN_COST + '+ cost, ' + MIN_CLICKS + '+ clicks and ' + (MAX_CONVERSIONS ? 'at most ' + MAX_CONVERSIONS + ' conversions.' : 'no conversions.'));
    return;
  }
  var body = head + '\n\n' + rule + '\n' +
    'Zero-sale products: ' + zero.length + ', cost ' + cur + ' ' + r2(zeroCost) + ' (' + share + '% of the product cost of ' + cur + ' ' + r2(prodTotal.cost) + '):\n' +
    zero.slice(0, 20).map(function (p) {
      return '  ' + p.id + (p.feed ? ' [' + p.feed + ']' : '') + ' ' + cut(p.title, 70) + ': cost ' + cur + ' ' + r2(p.s.cost) + ', ' + p.s.clicks + ' clicks, ' +
        r2(p.s.conv) + ' conv., in ' + p.camps.map(function (c) { return c.name; }).join(', ');
    }).join('\n') + (zero.length > 20 ? '\n  ... and ' + (zero.length - 20) + ' more in the sheet' : '') + '\n\n' +
    (low.length ? 'Low ROAS products (under ' + MIN_ROAS + '): ' + low.length + ', cost ' + cur + ' ' + r2(lowCost) + '. See the sheet.\n\n' : '') +
    'Nothing was changed. Exclude a product or move it to its own listing group by hand, after checking price, stock and landing page.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Zero-sale products: ' + zero.length + ' products, ' + cur + ' ' + r2(zeroCost) + ' without sales in ' +
    account.getName(), body);
}

function camp(camps, campList, rc) {
  var id = String(rc.id);
  if (!camps[id]) {
    camps[id] = { id: id, name: String(rc.name), status: String(rc.status), channel: String(rc.advertisingChannelType), cost: 0, prod: empty() };
    campList.push(camps[id]);
  }
  return camps[id];
}

/** Count and cost of the listed products inside one campaign. */
function campPart(prods, c) {
  var out = { n: 0, cost: 0 };
  prods.forEach(function (p) { var s = p.byCamp[c.id]; if (s) { out.n++; out.cost += s.cost; } });
  return out;
}

function rowOf(p, prodCost) {
  var s = p.s;
  return [p.id, p.title, p.brand, p.type, p.label, p.feed, p.camps.map(function (c) { return c.name; }).join(', '), s.impr, s.clicks,
    s.impr ? r2(100 * s.clicks / s.impr) + '%' : '', r2(s.cost), s.clicks ? r2(s.cost / s.clicks) : '', r2(s.conv), r2(s.value),
    s.cost && s.value ? r2(s.value / s.cost) : '', prodCost ? r2(100 * s.cost / prodCost) + '%' : ''];
}

function byCost(a) { a.sort(function (x, y) { return y.s.cost - x.s.cost; }); }
function sum(prods) { var t = 0; prods.forEach(function (p) { t += p.s.cost; }); return t; }
function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.impr += b.impr; a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }
function str(x) { return x === undefined || x === null ? '' : String(x); }
function cut(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n - 3) + '...' : t; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(4);
  var blankSheet = ss.getSheetByName('Sheet1');
  if (blankSheet && ss.getSheets().length > 1 && blankSheet.getLastRow() === 0) ss.deleteSheet(blankSheet);
  return sh;
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
