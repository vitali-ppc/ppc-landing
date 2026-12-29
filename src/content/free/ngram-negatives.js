/**
 * N-gram Negatives: a free Google Ads script by kampaio.com
 *
 * What it does: takes your search terms report for the last 30 days,
 * splits every search term into words and word pairs and triples
 * (n-grams), and adds up cost, clicks and conversions for each one.
 * It writes to a Google Sheet the n-grams that spent money with zero
 * conversions: candidates for negative keywords.
 *
 * What it changes in your account: nothing. It reads the search terms
 * report and writes to a spreadsheet. It does not add negatives.
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly or Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';  // leave empty to create a new spreadsheet; its link is in the Logs
var DAYS = 30;             // search terms from the last N days, ending yesterday
var MIN_COST = 20;         // show n-grams that spent at least this much (account currency)
var MAX_ROWS = 500;        // rows per sheet
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var terms = readSearchTerms(from, to);
  var grams = countNgrams(terms);
  var total = terms.reduce(function (s, t) { return s + t.cost; }, 0);

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('N-gram negatives: ' + account.getName() + ' ' + to);

  var found = 0;
  [1, 2, 3].forEach(function (n) {
    var rows = candidates(grams[n]);
    found += rows.length;
    writeSheet(ss, n + '-word', rows, cur, total);
  });

  Logger.log('Search terms read: ' + terms.length + ' (' + from + ' to ' + to + '), cost ' + cur + ' ' + total.toFixed(2) + '.');
  Logger.log('N-grams with cost >= ' + MIN_COST + ' and 0 conversions: ' + found + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());
}

/** Search terms with their totals. A term that ran in several ad groups is added up. */
function readSearchTerms(from, to) {
  var byTerm = {};
  var rows = AdsApp.search(
    "SELECT search_term_view.search_term, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions FROM search_term_view " +
    "WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    var term = String(r.searchTermView.searchTerm).toLowerCase();
    var t = byTerm[term] || (byTerm[term] = { term: term, impr: 0, clicks: 0, cost: 0, conv: 0 });
    t.impr += Number(r.metrics.impressions);
    t.clicks += Number(r.metrics.clicks);
    t.cost += Number(r.metrics.costMicros) / 1e6;
    t.conv += Number(r.metrics.conversions);
  }
  return Object.keys(byTerm).map(function (k) { return byTerm[k]; });
}

/** For n = 1, 2, 3: every n-gram with the summed stats of the search terms that contain it. */
function countNgrams(terms) {
  var out = { 1: {}, 2: {}, 3: {} };
  terms.forEach(function (t) {
    var words = t.term.split(/\s+/).filter(Boolean);
    [1, 2, 3].forEach(function (n) {
      var seen = {}; // count each n-gram once per search term
      for (var i = 0; i + n <= words.length; i++) {
        var g = words.slice(i, i + n).join(' ');
        if (seen[g]) continue;
        seen[g] = true;
        var s = out[n][g] || (out[n][g] = { gram: g, terms: 0, impr: 0, clicks: 0, cost: 0, conv: 0, example: t.term, exampleCost: -1 });
        s.terms += 1; s.impr += t.impr; s.clicks += t.clicks; s.cost += t.cost; s.conv += t.conv;
        if (t.cost > s.exampleCost) { s.example = t.term; s.exampleCost = t.cost; }
      }
    });
  });
  return out;
}

function candidates(map) {
  return Object.keys(map).map(function (k) { return map[k]; })
    .filter(function (s) { return s.cost >= MIN_COST && s.conv === 0; })
    .sort(function (a, b) { return b.cost - a.cost; })
    .slice(0, MAX_ROWS);
}

function writeSheet(ss, name, rows, cur, total) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  var data = [['N-gram', 'Search terms', 'Impressions', 'Clicks', 'Cost (' + cur + ')', 'Share of cost', 'Conversions', 'Most expensive search term']];
  rows.forEach(function (s) {
    data.push([s.gram, s.terms, s.impr, s.clicks, Math.round(s.cost * 100) / 100,
      total ? Math.round(s.cost / total * 1000) / 10 + '%' : '', 0, s.example]);
  });
  if (data.length === 1) data.push(['No n-gram spent ' + MIN_COST + ' or more with 0 conversions.', '', '', '', '', '', '', '']);
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}
