/**
 * Merchant Center Health: a free Google Ads script by kampaio.com
 *
 * What it does: lists the products of your linked Merchant Center that
 * cannot show in ads (status NOT_ELIGIBLE) or show with limits
 * (ELIGIBLE_LIMITED), with the reason Google gives, and sorts them by how
 * much they sold and how many clicks they got in the last 30 days. So you
 * fix the products that make money first. It writes everything to a
 * Google Sheet and emails you only when a NEW problem product with enough
 * clicks appears since the last run.
 *
 * It reads the product status from Google Ads itself (the shopping_product
 * report). No Merchant Center ID, no Merchant Center API, no Advanced APIs.
 *
 * What it changes in your account: nothing. It reads reports, writes to a
 * spreadsheet and sends one email.
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily, in the morning.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';         // where to send the alert (comma-separate several)
var SPREADSHEET_URL = '';              // leave empty on the first run: a new sheet is created, copy its link from the Logs here
var MIN_CLICKS = 10;                   // email a new problem product only if it got at least this many clicks in the last 30 days
var CAMPAIGN_NAME_CONTAINS = '';       // only campaigns whose name contains this text (empty = whole account)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text (empty = skip none)
var IGNORE_ISSUE_CODES = [];           // issue codes to leave out, e.g. ['not_eligible_out_of_stock']
var MAX_ROWS = 5000;                   // rows on the "Problems" sheet
var MAX_EMAIL_ROWS = 20;               // products listed in the email
// ------------------------------

var STATUSES = ['NOT_ELIGIBLE', 'ELIGIBLE_LIMITED'];

function main() {
  var account = AdsApp.currentAccount();
  var cur = account.getCurrencyCode();
  var products = readProducts();
  var list = Object.keys(products).map(function (k) { return products[k]; }).sort(byMoney);

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Merchant Center Health: ' + account.getName());

  var before = readState(ss);
  var firstRun = before === null;
  var fresh = list.filter(function (p) { return !(before || {})[p.stateKey] && p.clicks >= MIN_CLICKS; });

  var head = ['Item ID', 'Title', 'Feed label', 'Merchant Center ID', 'Status', 'Issues', 'Help link',
    'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Conv. value', 'New since last run'];
  write(ss, 'Problems', [head].concat(list.length ? list.slice(0, MAX_ROWS).map(function (p) {
    return [p.itemId, p.title, p.feedLabel, p.merchantId, p.status, issuesText(p.issues), p.help,
      p.clicks, r2(p.cost), r2(p.conv), r2(p.value), (before || {})[p.stateKey] ? '' : 'new'];
  }) : [['No product with status ' + STATUSES.join(' or ') + '.', '', '', '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Summary', summary(list, cur));
  writeState(ss, list);

  Logger.log('Problem products: ' + list.length + ', new with ' + MIN_CLICKS + '+ clicks: ' + fresh.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!SPREADSHEET_URL) Logger.log('Paste this link into SPREADSHEET_URL, so the next run knows what it saw today.');

  if (!fresh.length) {
    Logger.log('OK: no new problem product with ' + MIN_CLICKS + ' or more clicks in the last 30 days.');
    return;
  }
  var lines = fresh.slice(0, MAX_EMAIL_ROWS).map(function (p) {
    return p.title + ' (item ' + p.itemId + (p.feedLabel ? ', feed ' + p.feedLabel : '') + ')\n' +
      '  ' + p.status + ': ' + issuesText(p.issues) + '\n' +
      '  Last 30 days: ' + p.clicks + ' clicks, ' + cur + ' ' + r2(p.cost) + ' cost, ' +
      r2(p.conv) + ' conversions, ' + cur + ' ' + r2(p.value) + ' value';
  });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    (firstRun ? 'First run: every problem product with ' + MIN_CLICKS + '+ clicks counts as new.\n' : '') +
    fresh.length + ' product(s) cannot show or show with limits, sorted by conversion value, then clicks:\n\n' +
    lines.join('\n\n') +
    (fresh.length > MAX_EMAIL_ROWS ? '\n\n...and ' + (fresh.length - MAX_EMAIL_ROWS) + ' more in the sheet.' : '') +
    '\n\nAll problem products: ' + ss.getUrl() +
    '\nThe numbers are the last 30 days, mostly from before the problem started: they show what the product used to bring.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Merchant Center Health: ' + fresh.length + ' new problem product(s) in ' + account.getName(), body);
}

/** Problem products with their last-30-day stats, one entry per Merchant Center product. */
function readProducts() {
  var fields = 'SELECT shopping_product.resource_name, shopping_product.item_id, shopping_product.title, ' +
    'shopping_product.status, shopping_product.issues, shopping_product.merchant_center_id, shopping_product.feed_label, ' +
    'metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM shopping_product ' +
    "WHERE shopping_product.status IN ('" + STATUSES.join("', '") + "') AND segments.date DURING LAST_30_DAYS";
  var out = {};
  if (!CAMPAIGN_NAME_CONTAINS && !CAMPAIGN_NAME_DOES_NOT_CONTAIN) {
    add(out, AdsApp.search(fields)); // account scope: all products of the linked Merchant Center accounts
  } else {
    readCampaigns().forEach(function (c) { // campaign scope: needs an equality filter on the campaign
      add(out, AdsApp.search(fields + " AND campaign.resource_name = '" + c + "'"));
    });
  }
  return out;
}

/** Enabled Shopping and Performance Max campaigns that pass the name filters. */
function readCampaigns() {
  var out = [];
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name FROM campaign WHERE campaign.status = 'ENABLED' " +
    "AND campaign.advertising_channel_type IN ('SHOPPING', 'PERFORMANCE_MAX')");
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name).toLowerCase();
    if (CAMPAIGN_NAME_CONTAINS && name.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) continue;
    if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && name.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) continue;
    out.push(r.campaign.resourceName);
  }
  return out;
}

function add(out, rows) {
  while (rows.hasNext()) {
    var r = rows.next();
    var sp = r.shoppingProduct;
    var issues = (sp.issues || []).filter(function (i) { return IGNORE_ISSUE_CODES.indexOf(i.errorCode) < 0; });
    if (IGNORE_ISSUE_CODES.length && !issues.length) continue; // every issue of this product is on your ignore list
    var p = out[sp.resourceName] || (out[sp.resourceName] = {
      itemId: String(sp.itemId), title: String(sp.title || ''), feedLabel: String(sp.feedLabel || ''),
      merchantId: String(sp.merchantCenterId || ''), status: String(sp.status), issues: [], help: '',
      clicks: 0, cost: 0, conv: 0, value: 0
    });
    issues.forEach(function (i) {
      var regions = (i.affectedRegions || []).join(',');
      var key = i.errorCode + '|' + regions;
      if (p.issues.some(function (x) { return x.key === key; })) return;
      p.issues.push({ key: key, code: String(i.errorCode), text: String(i.description || i.errorCode) +
        (i.attributeName ? ' (' + i.attributeName + ')' : '') + (regions ? ' [' + regions + ']' : '') });
      if (!p.help && i.documentation) p.help = String(i.documentation);
    });
    p.clicks += Number(r.metrics.clicks || 0);
    p.cost += Number(r.metrics.costMicros || 0) / 1e6;
    p.conv += Number(r.metrics.conversions || 0);
    p.value += Number(r.metrics.conversionsValue || 0);
    p.stateKey = sp.resourceName.split('/').pop() + '|' + p.issues.map(function (x) { return x.code; }).sort().join(',');
  }
}

function summary(list, cur) {
  var rows = [['Status', 'Products', 'With clicks (30 days)', 'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Conv. value (30 days)']];
  STATUSES.forEach(function (s) {
    var g = list.filter(function (p) { return p.status === s; });
    rows.push([s, g.length, g.filter(function (p) { return p.clicks > 0; }).length, sum(g, 'clicks'),
      r2(sum(g, 'cost')), r2(sum(g, 'conv')), r2(sum(g, 'value'))]);
  });
  rows.push(['', '', '', '', '', '', '']);
  rows.push(['Issue', 'Products', 'With clicks (30 days)', 'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Conv. value (30 days)']);
  var by = {};
  list.forEach(function (p) {
    p.issues.forEach(function (i) {
      var name = i.text.replace(/ \[.*\]$/, '');
      var g = by[name] || (by[name] = []);
      if (g.indexOf(p) < 0) g.push(p);
    });
  });
  Object.keys(by).sort(function (a, b) { return sum(by[b], 'value') - sum(by[a], 'value') || sum(by[b], 'clicks') - sum(by[a], 'clicks'); })
    .forEach(function (k) {
      var g = by[k];
      rows.push([k, g.length, g.filter(function (p) { return p.clicks > 0; }).length, sum(g, 'clicks'),
        r2(sum(g, 'cost')), r2(sum(g, 'conv')), r2(sum(g, 'value'))]);
    });
  rows.push(['', '', '', '', '', '', '']);
  rows.push(['Conv. value = what these products brought in the last 30 days. A product with several issues is counted under each.', '', '', '', '', '', '']);
  return rows;
}

/** Problem keys of the last run, or null when the script has never run on this sheet. */
function readState(ss) {
  var sh = ss.getSheetByName('_state');
  if (!sh) return null;
  var out = {};
  var n = sh.getLastRow();
  if (n > 1) sh.getRange(2, 1, n - 1, 1).getValues().forEach(function (r) { if (r[0]) out[r[0]] = true; });
  return out;
}

function writeState(ss, list) {
  write(ss, '_state', [['Problem keys of the last run (used by the script, do not edit)']]
    .concat(list.map(function (p) { return [p.stateKey]; })));
  ss.getSheetByName('_state').hideSheet();
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function issuesText(issues) {
  return issues.map(function (i) { return i.text; }).join('; ');
}

function byMoney(a, b) {
  return b.value - a.value || b.clicks - a.clicks;
}

function sum(list, field) {
  return list.reduce(function (s, p) { return s + p[field]; }, 0);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
