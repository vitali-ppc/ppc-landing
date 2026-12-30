/**
 * Unexpected Search Terms: a free Google Ads script by kampaio.com
 *
 * What it does: reads the search terms of the last 30 days and writes to a
 * Google Sheet the ones that share no word with the keyword that matched
 * them. Case is ignored, simple plurals count as the same word ("bag" and
 * "bags"), and a keyword written apart still counts when the search joins
 * it ("good evas" in "goodevas shoes"). Each row has cost, clicks,
 * conversions, the keyword, its match type, campaign and ad group, sorted
 * by cost. Shopping and Performance Max have no keywords, so their search
 * terms go to a separate tab. If you fill REQUIRED_WORDS, every search term
 * (Search, Shopping and Performance Max) that contains none of those words
 * is flagged too, for example a brand campaign where the brand name must be
 * in the search. If you set EMAIL, you get a short summary by email when
 * something is found.
 *
 * What it changes in your account: nothing. It only reads search term
 * reports, writes to a spreadsheet and sends an email. It never adds
 * negative keywords: you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // search terms from the last N days, ending yesterday
var MIN_COST = 5;                     // only list search terms that cost at least this much in those days (account currency); rule of thumb, not a Google number
var REQUIRED_WORDS = [];              // optional: e.g. ['goodevas', 'good evas']; flag every search term that contains none of these; empty = off
var IGNORE_WORDS = ['for', 'the', 'and', 'with', 'buy', 'near', 'best', 'cheap', 'online']; // words that alone do not make a search term "expected"; words of 1 or 2 letters are ignored too
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab, most expensive first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var CHANNEL = { SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0";
  var required = REQUIRED_WORDS.map(norm).filter(Boolean);

  // 1. Search campaigns: each search term with the keyword that matched it.
  var search = {};
  var rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, search_term_view.search_term, segments.keyword.info.text, " +
    "segments.keyword.info.match_type, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM search_term_view WHERE campaign.advertising_channel_type = 'SEARCH' AND " + dates);
  var searchTermsRead = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    searchTermsRead++;
    var kw = r.segments && r.segments.keyword && r.segments.keyword.info ? r.segments.keyword.info : {};
    var t = { campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), term: String(r.searchTermView.searchTerm),
      keyword: kw.text ? String(kw.text) : '', match: MATCH[kw.matchType] || String(kw.matchType || '') };
    add(search, [t.campaign, t.adGroup, t.term, t.keyword, t.match].join('|'), t, r.metrics);
  }

  // 2. Shopping campaigns: search terms by ad group, no keyword.
  var other = {};
  rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, search_term_view.search_term, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions FROM search_term_view WHERE campaign.advertising_channel_type = 'SHOPPING' AND " + dates);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    t = { type: CHANNEL.SHOPPING, campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), term: String(r.searchTermView.searchTerm) };
    add(other, [t.type, t.campaign, t.adGroup, t.term].join('|'), t, r.metrics);
  }

  // 3. Performance Max: search terms by campaign (no keyword segment, or Google drops the PMax rows).
  rows = AdsApp.search(
    "SELECT campaign.name, campaign_search_term_view.search_term, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + dates);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    t = { type: CHANNEL.PERFORMANCE_MAX, campaign: String(r.campaign.name), adGroup: '', term: String(r.campaignSearchTermView.searchTerm) };
    add(other, [t.type, t.campaign, t.term].join('|'), t, r.metrics);
  }

  // 4. Which search terms are unexpected.
  var flagged = values(search).filter(function (s) {
    if (s.cost < MIN_COST) return false;
    var why = [];
    if (s.keyword && !sharesWord(s.term, s.keyword)) why.push('No word of the keyword');
    if (required.length && !hasRequired(s.term, required)) why.push('No required word');
    s.why = why.join(', ');
    return why.length > 0;
  }).sort(byCost);
  var otherList = values(other).filter(function (s) {
    if (s.cost < MIN_COST) return false;
    s.why = required.length ? (hasRequired(s.term, required) ? '' : 'No required word') : '';
    return !required.length || s.why;
  }).sort(byCost);

  // 5. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Unexpected search terms: ' + account.getName());
  var costHead = 'Cost (' + cur + ')';
  var searchCost = flagged.reduce(function (a, s) { return a + s.cost; }, 0);
  var otherCost = otherList.reduce(function (a, s) { return a + s.cost; }, 0);
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Period', from + ' to ' + to],
    ['Search terms read in Search campaigns (rows)', searchTermsRead],
    ['Unexpected search terms in Search campaigns', flagged.length],
    ['Their cost (' + cur + ')', r2(searchCost)],
    [required.length ? 'Shopping and PMax terms without a required word' : 'Shopping and PMax terms listed (no keyword to compare)', otherList.length],
    ['Their cost (' + cur + ')', r2(otherCost)],
    ['Minimum cost per search term (' + cur + ')', MIN_COST],
    ['Required words', REQUIRED_WORDS.length ? REQUIRED_WORDS.join(', ') : 'off'],
    ['Changes made in the account', 'none: add negatives yourself']
  ]);
  write(ss, 'Search terms', [['Search term', 'Keyword', 'Match type', 'Why', 'Campaign', 'Ad group',
    'Impressions', 'Clicks', costHead, 'Conversions']].concat(flagged.length
    ? flagged.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.keyword, s.match, s.why, s.campaign, s.adGroup, s.impr, s.clicks, r2(s.cost), r2(s.conv)];
    })
    : [['No unexpected search term with cost of ' + MIN_COST + '+ ' + cur, '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Shopping and PMax', [['Search term', 'Campaign type', 'Campaign', 'Ad group', 'Why',
    'Impressions', 'Clicks', costHead, 'Conversions']].concat(otherList.length
    ? otherList.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.type, s.campaign, s.adGroup, s.why || 'No keyword: read and decide', s.impr, s.clicks, r2(s.cost), r2(s.conv)];
    })
    : [[required.length ? 'Every Shopping and PMax search term has a required word' : 'No Shopping or PMax search term with cost of ' + MIN_COST + '+ ' + cur, '', '', '', '', '', '', '', '']]));

  Logger.log('Period ' + from + ' to ' + to + '. Search campaign rows read: ' + searchTermsRead + '.');
  Logger.log('Unexpected search terms in Search campaigns: ' + flagged.length + ', cost ' + cur + ' ' + r2(searchCost) + '.');
  Logger.log((required.length ? 'Shopping and PMax terms without a required word: ' : 'Shopping and PMax terms listed: ') + otherList.length + ', cost ' + cur + ' ' + r2(otherCost) + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  var otherAlert = required.length ? otherList : [];
  if (!flagged.length && !otherAlert.length) {
    Logger.log('OK: no unexpected search term with cost of ' + MIN_COST + '+ ' + cur + '.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms from ' + from + ' to ' + to + ', cost ' + cur + ' ' + MIN_COST + '+ each.\n\n';
  if (flagged.length) {
    body += flagged.length + ' search terms in Search campaigns share no word with their keyword' +
      (required.length ? ' or have no required word' : '') + ', cost ' + cur + ' ' + r2(searchCost) + '. Most expensive:\n' +
      flagged.slice(0, 10).map(function (s) {
        return '  "' + s.term + '" on ' + s.keyword + ' [' + s.match + '] in ' + s.campaign + ' > ' + s.adGroup +
          ': ' + cur + ' ' + r2(s.cost) + ', ' + s.clicks + ' clicks, ' + r2(s.conv) + ' conv.';
      }).join('\n') + '\n\n';
  }
  if (otherAlert.length) {
    body += otherAlert.length + ' Shopping and PMax search terms have none of the required words, cost ' + cur + ' ' + r2(otherCost) + '. Most expensive:\n' +
      otherAlert.slice(0, 10).map(function (s) {
        return '  "' + s.term + '" in ' + s.campaign + ' (' + s.type + '): ' + cur + ' ' + r2(s.cost) + ', ' + s.clicks + ' clicks, ' + r2(s.conv) + ' conv.';
      }).join('\n') + '\n\n';
  }
  body += 'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Unexpected search terms in ' + account.getName(), body);
}

/** True when the search term has at least one word of the keyword (simple plurals and joined spelling count). */
function sharesWord(term, keyword) {
  var tw = words(term);
  var kw = words(keyword).filter(useful);
  if (!kw.length) return true; // keyword made only of ignored words: nothing to compare
  var joinedTerm = tw.join('');
  if (kw.length > 1 && joinedTerm.indexOf(kw.join('')) >= 0) return true; // "good evas" in "goodevas"
  for (var i = 0; i < kw.length; i++) {
    var k = stem(kw[i]);
    for (var j = 0; j < tw.length; j++) {
      var w = stem(tw[j]);
      if (w === k) return true;
      if (k.length >= 4 && w.indexOf(k) >= 0) return true; // "kletter" in "klettergerüst"; rule of thumb
    }
  }
  return false;
}

/** True when the search term contains at least one of the required words or phrases. */
function hasRequired(term, required) {
  var t = ' ' + norm(term) + ' ';
  var joined = norm(term).replace(/ /g, '');
  for (var i = 0; i < required.length; i++) {
    if (t.indexOf(required[i]) >= 0 || joined.indexOf(required[i].replace(/ /g, '')) >= 0) return true;
  }
  return false;
}

function norm(s) {
  return String(s).toLowerCase().replace(/[.,!?;:"'()\[\]{}+\/\\|&*#@%=<>~`^_-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function words(s) {
  return norm(s).split(' ').filter(Boolean);
}

function useful(w) {
  return w.length > 2 && IGNORE_WORDS.indexOf(w) < 0;
}

/** Simple plural stemming, a rule of thumb: "boxes" -> "box", "bags" -> "bag", "glass" stays. */
function stem(w) {
  if (w.length > 4 && /(ches|shes|sses|xes|zes)$/.test(w)) return w.slice(0, -2);
  if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + 'y';
  if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
  return w;
}

function add(map, key, t, m) {
  var s = map[key] || (map[key] = t);
  s.impr = (s.impr || 0) + Number(m.impressions);
  s.clicks = (s.clicks || 0) + Number(m.clicks);
  s.cost = (s.cost || 0) + Number(m.costMicros) / 1e6;
  s.conv = (s.conv || 0) + Number(m.conversions);
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function values(map) {
  return Object.keys(map).map(function (k) { return map[k]; });
}

function byCost(a, b) {
  return b.cost - a.cost;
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
