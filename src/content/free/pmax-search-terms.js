/**
 * PMax Search Terms: a free Google Ads script by kampaio.com
 *
 * What it does: exports the search terms of every Performance Max
 * campaign for the last 30 days to a Google Sheet, with impressions,
 * clicks, cost, conversions, value, CPA and ROAS. A separate sheet lists
 * the terms that spent money with zero conversions, and a summary shows
 * how much of each campaign's cost the search terms explain.
 *
 * What it changes in your account: nothing. It reads reports and writes
 * to a spreadsheet.
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly or Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';  // leave empty to create a new spreadsheet; its link is in the Logs
var DAYS = 30;             // the last N days, ending yesterday
var MIN_COST = 20;         // "No conversions" sheet: terms that spent at least this much (account currency)
var MAX_ROWS = 2000;       // rows on the "Search terms" sheet
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "'";

  var campaigns = readCampaigns(dates);
  var terms = readTerms(dates);
  if (!Object.keys(campaigns).length) {
    Logger.log('No Performance Max campaign had cost from ' + from + ' to ' + to + '. Nothing to export.');
    return;
  }

  terms.forEach(function (t) {
    var c = campaigns[t.campaign];
    if (c) c.termCost += t.cost;
  });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('PMax search terms: ' + account.getName() + ' ' + to);

  var head = ['Campaign', 'Search term', 'Impressions', 'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Conv. value', 'CPA', 'ROAS'];
  var all = terms.slice().sort(function (a, b) { return b.cost - a.cost; }).slice(0, MAX_ROWS);
  var zero = terms.filter(function (t) { return t.cost >= MIN_COST && t.conv === 0; })
    .sort(function (a, b) { return b.cost - a.cost; });

  write(ss, 'Summary', [['Campaign', 'Campaign cost (' + cur + ')', 'Cost in search terms', 'Share explained by search terms', 'Search terms', 'Terms with cost >= ' + MIN_COST + ' and 0 conversions']]
    .concat(Object.keys(campaigns).map(function (k) {
      var c = campaigns[k];
      var n = terms.filter(function (t) { return t.campaign === k; }).length;
      var z = zero.filter(function (t) { return t.campaign === k; }).length;
      return [c.name, r2(c.cost), r2(c.termCost), c.cost ? Math.round(c.termCost / c.cost * 1000) / 10 + '%' : '', n, z];
    })));
  write(ss, 'Search terms', [head].concat(all.map(row)));
  write(ss, 'No conversions', [head].concat(zero.length ? zero.map(row)
    : [['No search term spent ' + MIN_COST + ' or more with 0 conversions.', '', '', '', '', '', '', '', '']]));

  Logger.log('Performance Max campaigns: ' + Object.keys(campaigns).length + ', search terms: ' + terms.length + ' (' + from + ' to ' + to + ').');
  Logger.log('Terms with cost >= ' + MIN_COST + ' and 0 conversions: ' + zero.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  function row(t) {
    return [campaigns[t.campaign].name, t.term, t.impr, t.clicks, r2(t.cost), r2(t.conv), r2(t.value),
      t.conv ? r2(t.cost / t.conv) : '', t.cost ? r2(t.value / t.cost) : ''];
  }
}

/** Performance Max campaigns with their total cost in the period. */
function readCampaigns(dates) {
  var out = {};
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, metrics.cost_micros FROM campaign " +
    "WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + dates + " AND metrics.cost_micros > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = out[r.campaign.resourceName] || (out[r.campaign.resourceName] = { name: r.campaign.name, cost: 0, termCost: 0 });
    c.cost += Number(r.metrics.costMicros) / 1e6;
  }
  return out;
}

/** Search terms of Performance Max campaigns, one line per campaign and term. */
function readTerms(dates) {
  var byKey = {};
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign_search_term_view.search_term, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign_search_term_view " +
    "WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + dates);
  while (rows.hasNext()) {
    var r = rows.next();
    var campaign = r.campaign.resourceName;
    var term = String(r.campaignSearchTermView.searchTerm);
    var key = campaign + '|' + term;
    var t = byKey[key] || (byKey[key] = { campaign: campaign, term: term, impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 });
    t.impr += Number(r.metrics.impressions);
    t.clicks += Number(r.metrics.clicks);
    t.cost += Number(r.metrics.costMicros) / 1e6;
    t.conv += Number(r.metrics.conversions);
    t.value += Number(r.metrics.conversionsValue);
  }
  return Object.keys(byKey).map(function (k) { return byKey[k]; });
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
