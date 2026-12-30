/**
 * Converting Terms Not Keywords: a free Google Ads script by kampaio.com
 *
 * What it does: reads the search terms of the last 30 days that brought
 * conversions, and writes to a Google Sheet the ones that are not yet a
 * keyword anywhere in the account. A search term counts as "already a
 * keyword" when its text is the same as the text of an enabled keyword in an
 * enabled ad group and campaign, in any match type. The texts are compared
 * after lower case, trimming, removing the "+" of old broad match modifier
 * keywords and, if STRIP_PUNCTUATION is on, punctuation. Search and Shopping
 * search terms go to one tab, with the keyword that matched (Search) and
 * Google's own search term status (added, excluded, none). Performance Max
 * search terms go to their own tab. Each row has cost, clicks, conversions,
 * CPA, conversion value, ROAS and a suggestion in words: add as exact or
 * phrase, and in which ad group. If you set EMAIL, you get a short summary
 * by email when something is found.
 *
 * What it changes in your account: nothing. It only reads search term and
 * keyword reports, writes to a spreadsheet and sends an email. It never adds
 * keywords: you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // search terms from the last N days, ending yesterday
var MIN_CONVERSIONS = 1;              // only search terms with at least this many conversions in those days; rule of thumb, not a Google number
var MAX_CPA = 0;                      // only search terms with a CPA at or below this (account currency); 0 = no limit
var STRIP_PUNCTUATION = true;         // true = "5-in-1" and "5 in 1" count as the same text; false = compare punctuation too
var CAMPAIGN_NAME_CONTAINS = '';      // only search terms from campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip search terms from campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab, most conversions first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var STATUS = { ADDED: 'Added', EXCLUDED: 'Excluded', ADDED_EXCLUDED: 'Added and excluded', NONE: 'None' };
var LONG_TERM_WORDS = 5;              // from this many words a phrase keyword is suggested next to exact; rule of thumb, not a Google number

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var conv = "segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.conversions > 0";

  // 1. Every keyword in the account (all campaigns, not only the filtered ones).
  var kws = {}; // normalized text -> { enabled: true/false, where: 'Campaign > Ad group' of a paused one }
  var kwCount = 0;
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, ad_group.name, ad_group.status, ad_group_criterion.keyword.text, " +
    "ad_group_criterion.status FROM ad_group_criterion WHERE ad_group_criterion.type = 'KEYWORD' AND " +
    "ad_group_criterion.negative = FALSE AND ad_group_criterion.status != 'REMOVED' AND " +
    "ad_group.status != 'REMOVED' AND campaign.status != 'REMOVED'");
  while (rows.hasNext()) {
    var r = rows.next();
    kwCount++;
    var key = norm(r.adGroupCriterion.keyword.text);
    var live = String(r.adGroupCriterion.status) === 'ENABLED' && String(r.adGroup.status) === 'ENABLED' &&
      String(r.campaign.status) === 'ENABLED';
    var k = kws[key] || (kws[key] = { enabled: false, where: '' });
    if (live) k.enabled = true;
    else if (!k.where) k.where = r.campaign.name + ' > ' + r.adGroup.name;
  }

  // 2. Search: converting search terms with the keyword that matched them.
  var terms = {};
  var read = 0;
  rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, ad_group.name, search_term_view.search_term, search_term_view.status, " +
    "segments.keyword.info.text, segments.keyword.info.match_type, metrics.clicks, metrics.cost_micros, metrics.conversions, " +
    "metrics.conversions_value FROM search_term_view WHERE campaign.advertising_channel_type = 'SEARCH' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    var info = r.segments && r.segments.keyword && r.segments.keyword.info ? r.segments.keyword.info : {};
    var t = get(terms, ['Search', r.campaign.name, r.adGroup.name, r.searchTermView.searchTerm].join('|'), {
      type: 'Search', campaign: String(r.campaign.name), adGroup: String(r.adGroup.name),
      term: String(r.searchTermView.searchTerm), status: String(r.searchTermView.status || ''), keywords: [] });
    if (info.text) {
      var label = info.text + ' [' + (MATCH[info.matchType] || String(info.matchType || '')) + ']';
      if (t.keywords.indexOf(label) < 0) t.keywords.push(label);
    }
    addMetrics(t, r.metrics);
  }

  // 3. Shopping: by ad group, no keyword.
  rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, ad_group.name, search_term_view.search_term, search_term_view.status, " +
    "metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM search_term_view " +
    "WHERE campaign.advertising_channel_type = 'SHOPPING' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    t = get(terms, ['Shopping', r.campaign.name, r.adGroup.name, r.searchTermView.searchTerm].join('|'), {
      type: 'Shopping', campaign: String(r.campaign.name), adGroup: String(r.adGroup.name),
      term: String(r.searchTermView.searchTerm), status: String(r.searchTermView.status || ''), keywords: [] });
    addMetrics(t, r.metrics);
  }

  // 4. Performance Max: by campaign (no keyword segment, or Google drops the PMax rows).
  var pmaxTerms = {};
  rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, campaign_search_term_view.search_term, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign_search_term_view " +
    "WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    t = get(pmaxTerms, [r.campaign.name, r.campaignSearchTermView.searchTerm].join('|'), {
      type: 'Performance Max', campaign: String(r.campaign.name), adGroup: '',
      term: String(r.campaignSearchTermView.searchTerm), status: '', keywords: [] });
    addMetrics(t, r.metrics);
  }

  // 5. Keep converting terms that are not an enabled keyword yet.
  var stats = { tooFew: 0, cpa: 0, isKeyword: 0 };
  var listed = values(terms).filter(function (s) { return pick(s, kws, stats); }).sort(byConv);
  var pmax = values(pmaxTerms).filter(function (s) { return pick(s, kws, stats); }).sort(byConv);

  // 6. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Converting terms not keywords: ' + account.getName());
  var costHead = 'Cost (' + cur + ')';
  var all = listed.concat(pmax);
  var convSum = all.reduce(function (a, s) { return a + s.conv; }, 0);
  var costSum = all.reduce(function (a, s) { return a + s.cost; }, 0);
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Period', from + ' to ' + to],
    ['Keywords read (all campaigns, not removed)', kwCount],
    ['Converting search term rows read', read],
    ['Already an enabled keyword (left out)', stats.isKeyword],
    ['Fewer than ' + MIN_CONVERSIONS + ' conversions (left out)', stats.tooFew],
    ['CPA above MAX_CPA (left out)', MAX_CPA > 0 ? stats.cpa : 'off'],
    ['Search and Shopping terms listed', listed.length],
    ['Performance Max terms listed', pmax.length],
    ['Their conversions', r2(convSum)],
    ['Their cost (' + cur + ')', r2(costSum)],
    ['Punctuation ignored in comparison', STRIP_PUNCTUATION ? 'yes' : 'no'],
    ['Changes made in the account', 'none: add keywords yourself']
  ]);
  write(ss, 'Search and Shopping', [['Search term', 'Campaign type', 'Campaign', 'Ad group', 'Matched keyword [match type]',
    'Search term status', 'Clicks', costHead, 'Conversions', 'CPA', 'Conv. value', 'ROAS %', 'Suggestion']].concat(listed.length
    ? listed.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.type, s.campaign, s.adGroup, s.keywords.join('; '), STATUS[s.status] || s.status, s.clicks,
        r2(s.cost), r2(s.conv), r2(s.cpa), r2(s.value), r2(s.roas), s.suggestion];
    })
    : [['No converting Search or Shopping term outside your keywords', '', '', '', '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Performance Max', [['Search term', 'Campaign', 'Clicks', costHead, 'Conversions', 'CPA', 'Conv. value',
    'ROAS %', 'Suggestion']].concat(pmax.length
    ? pmax.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.campaign, s.clicks, r2(s.cost), r2(s.conv), r2(s.cpa), r2(s.value), r2(s.roas), s.suggestion];
    })
    : [['No converting Performance Max term outside your keywords', '', '', '', '', '', '', '', '']]));

  Logger.log('Period ' + from + ' to ' + to + '. Keywords read: ' + kwCount + '. Converting search term rows read: ' + read + '.');
  Logger.log('Not yet keywords: ' + listed.length + ' Search and Shopping, ' + pmax.length + ' Performance Max; ' +
    r2(convSum) + ' conversions, cost ' + cur + ' ' + r2(costSum) + '. Already keywords: ' + stats.isKeyword + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!all.length) {
    Logger.log('OK: every search term with ' + MIN_CONVERSIONS + '+ conversions is already a keyword.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms from ' + from + ' to ' + to + ' with ' + MIN_CONVERSIONS + '+ conversions that are not a keyword yet.\n\n';
  if (listed.length) {
    body += listed.length + ' in Search and Shopping. Most conversions:\n' + listed.slice(0, 10).map(line).join('\n') + '\n\n';
  }
  if (pmax.length) {
    body += pmax.length + ' in Performance Max. Most conversions:\n' + pmax.slice(0, 10).map(line).join('\n') + '\n\n';
  }
  body += 'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Converting search terms not yet keywords in ' + account.getName(), body);

  function line(s) {
    return '  "' + s.term + '" in ' + s.campaign + (s.adGroup ? ' > ' + s.adGroup : '') + ' (' + s.type + '): ' +
      r2(s.conv) + ' conv., CPA ' + cur + ' ' + r2(s.cpa) + '. ' + s.suggestion;
  }
}

/** True when the search term should be listed; fills CPA, ROAS and the suggestion. */
function pick(s, kws, stats) {
  if (s.conv + 0.001 < MIN_CONVERSIONS) { stats.tooFew++; return false; } // 0.999999 counts as 1
  s.cpa = s.cost / s.conv;
  s.roas = s.cost > 0 ? s.value / s.cost * 100 : 0;
  if (MAX_CPA > 0 && s.cpa > MAX_CPA) { stats.cpa++; return false; }
  var k = kws[norm(s.term)];
  if (k && k.enabled) { stats.isKeyword++; return false; }
  s.suggestion = suggest(s, k);
  return true;
}

/** Suggestion in words only. The script never adds anything. */
function suggest(s, k) {
  var long = norm(s.term).split(' ').length >= LONG_TERM_WORDS;
  var how = long ? 'exact (or as phrase of its main words)' : 'exact';
  var text;
  if (s.type === 'Search') {
    text = 'Add as ' + how + ' in ' + s.campaign + ' > ' + s.adGroup + ', where it already converts.';
    if (s.status === 'EXCLUDED' || s.status === 'ADDED_EXCLUDED') {
      text = 'A negative keyword in this ad group excludes it now, yet it converted: check that negative first. ' + text;
    }
  } else {
    text = 'Add as ' + how + ' in a Search ad group about this product (' + s.type + ' has no keywords).';
  }
  if (k && k.where) text = 'A paused keyword with this text exists in ' + k.where + ': enable it, or ' + text.charAt(0).toLowerCase() + text.slice(1);
  return text;
}

/** Lower case, trimmed, no "+" of old broad match modifier, optional punctuation removed, single spaces. */
function norm(s) {
  var t = String(s).toLowerCase().replace(/\+/g, ' ');
  if (STRIP_PUNCTUATION) t = t.replace(/[.,!?;:"'()\[\]{}\/\\|&*#@%=<>~`^_-]/g, ' ');
  return t.replace(/\s+/g, ' ').trim();
}

function get(map, key, t) {
  return map[key] || (map[key] = t);
}

function addMetrics(s, m) {
  s.clicks = (s.clicks || 0) + Number(m.clicks);
  s.cost = (s.cost || 0) + Number(m.costMicros) / 1e6;
  s.conv = (s.conv || 0) + Number(m.conversions);
  s.value = (s.value || 0) + Number(m.conversionsValue || 0);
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

function byConv(a, b) {
  return b.conv - a.conv || b.value - a.value;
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
