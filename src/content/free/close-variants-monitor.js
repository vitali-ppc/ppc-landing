/**
 * Close Variants Monitor: a free Google Ads script by kampaio.com
 *
 * What it does: reads the search terms of the last 30 days that came in on
 * your exact and phrase match keywords, and splits them in two: searches
 * that matched the keyword as written, and searches that Google matched as
 * a close variant (misspellings, plurals, reordered words, synonyms, "same
 * meaning"). It writes to a Google Sheet, per keyword, how much of its cost
 * and impressions went to close variants and how their cost per conversion
 * compares with the searches that matched as written. A second tab lists
 * every close variant with the keyword, how it matched, how many letters
 * differ from the keyword, cost, clicks, conversions and CPA, and marks the
 * ones that spent at least MIN_COST with no conversion. If you set EMAIL,
 * you get a short summary by email when something is found.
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
var MIN_COST = 10;                    // a close variant that cost at least this much (account currency) with 0 conversions is marked; rule of thumb, not a Google number
var SHARE_ALERT = 0.4;                // mark a keyword when at least this share of its cost went to close variants (0.4 = 40%); rule of thumb from Nils Rooijmans' script, not a Google number
var KEYWORD_MATCH_TYPES = ['EXACT', 'PHRASE']; // which keywords to check; 'EXACT', 'PHRASE' or both
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows on the close variants tab, most expensive first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
// How the search matched, as Google labels it (segments.search_term_match_type).
var HOW = { EXACT: 'Exact', PHRASE: 'Phrase', NEAR_EXACT: 'Exact (close variant)', NEAR_PHRASE: 'Phrase (close variant)',
  BROAD: 'Broad', AI_MAX: 'AI Max' };
var AS_WRITTEN = { EXACT: true, PHRASE: true };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var types = KEYWORD_MATCH_TYPES.map(function (t) { return "'" + String(t).toUpperCase() + "'"; }).join(', ');

  // 1. Search terms of exact and phrase keywords, with how each one matched.
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, ad_group.name, search_term_view.search_term, " +
    "segments.keyword.info.text, segments.keyword.info.match_type, segments.search_term_match_type, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions FROM search_term_view " +
    "WHERE campaign.advertising_channel_type = 'SEARCH' AND segments.keyword.info.match_type IN (" + types + ") " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  var keywords = {};
  var variants = {};
  var rowsRead = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var kw = r.segments && r.segments.keyword && r.segments.keyword.info ? r.segments.keyword.info : {};
    if (!kw.text) continue;
    rowsRead++;
    var how = String(r.segments.searchTermMatchType || 'UNKNOWN');
    var k = { campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), keyword: String(kw.text),
      match: MATCH[kw.matchType] || String(kw.matchType || '') };
    var kKey = [k.campaign, k.adGroup, k.keyword, k.match].join('|');
    var ks = keywords[kKey] || (keywords[kKey] = { campaign: k.campaign, adGroup: k.adGroup, keyword: k.keyword, match: k.match,
      direct: zero(), variant: zero(), terms: {} });
    if (AS_WRITTEN[how]) {
      add(ks.direct, r.metrics);
    } else {
      add(ks.variant, r.metrics);
      var term = String(r.searchTermView.searchTerm);
      ks.terms[term] = true;
      var vKey = kKey + '|' + term + '|' + how;
      var v = variants[vKey] || (variants[vKey] = { term: term, how: HOW[how] || how, kKey: kKey, campaign: k.campaign,
        adGroup: k.adGroup, keyword: k.keyword, match: k.match, m: zero() });
      add(v.m, r.metrics);
    }
  }

  // 2. Per keyword: share of cost and impressions on close variants, CPA of both kinds.
  var kwList = values(keywords).filter(function (ks) { return ks.variant.impr > 0; });
  kwList.forEach(function (ks) {
    var totalCost = ks.direct.cost + ks.variant.cost;
    var totalImpr = ks.direct.impr + ks.variant.impr;
    ks.costShare = totalCost > 0 ? ks.variant.cost / totalCost : 0;
    ks.imprShare = totalImpr > 0 ? ks.variant.impr / totalImpr : 0;
    ks.flag = ks.costShare >= SHARE_ALERT && ks.variant.cost >= MIN_COST;
  });
  kwList.sort(function (a, b) { return b.variant.cost - a.variant.cost; });

  var vList = values(variants);
  vList.forEach(function (v) {
    v.letters = distance(norm(v.term), norm(v.keyword));
    v.kwCpa = cpa(keywords[v.kKey].direct);
    v.cpa = cpa(v.m);
    v.waste = v.m.cost >= MIN_COST && v.m.conv === 0;
  });
  vList.sort(function (a, b) { return b.m.cost - a.m.cost; });
  var waste = vList.filter(function (v) { return v.waste; });
  var flagged = kwList.filter(function (ks) { return ks.flag; });

  var all = values(keywords);
  var totalCost = sum(all, function (ks) { return ks.direct.cost + ks.variant.cost; });
  var variantCost = sum(all, function (ks) { return ks.variant.cost; });
  var wasteCost = sum(waste, function (v) { return v.m.cost; });

  // 3. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Close variants: ' + account.getName());
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Period', from + ' to ' + to],
    ['Keywords checked (match types)', KEYWORD_MATCH_TYPES.join(', ')],
    ['Search term rows read', rowsRead],
    ['Keywords with search terms', all.length],
    ['Keywords with close variants', kwList.length],
    ['Cost of all these search terms (' + cur + ')', r2(totalCost)],
    ['Cost on close variants (' + cur + ')', r2(variantCost)],
    ['Share of cost on close variants', pct(totalCost > 0 ? variantCost / totalCost : 0)],
    ['Keywords with ' + pct(SHARE_ALERT) + '+ of cost on close variants (and ' + MIN_COST + '+ ' + cur + ')', flagged.length],
    ['Close variants with ' + MIN_COST + '+ ' + cur + ' cost and 0 conversions', waste.length],
    ['Their cost (' + cur + ')', r2(wasteCost)],
    ['Changes made in the account', 'none: add negatives yourself']
  ]);
  write(ss, 'Keywords', [['Keyword', 'Match type', 'Campaign', 'Ad group', 'Close variant search terms',
    'Cost as written (' + cur + ')', 'Conv. as written', 'CPA as written', 'Cost close variants (' + cur + ')',
    'Conv. close variants', 'CPA close variants', 'Share of cost on close variants', 'Share of impressions on close variants', 'Flag']]
    .concat(kwList.length ? kwList.map(function (ks) {
      return [ks.keyword, ks.match, ks.campaign, ks.adGroup, Object.keys(ks.terms).length,
        r2(ks.direct.cost), r2(ks.direct.conv), cpa(ks.direct), r2(ks.variant.cost), r2(ks.variant.conv), cpa(ks.variant),
        pct(ks.costShare), pct(ks.imprShare), ks.flag ? pct(SHARE_ALERT) + '+ of cost on close variants' : ''];
    }) : [['No keyword had close variant search terms', '', '', '', '', '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Close variants', [['Search term', 'Keyword', 'Match type', 'How it matched', 'Letters different',
    'Campaign', 'Ad group', 'Impressions', 'Clicks', 'Cost (' + cur + ')', 'Conversions', 'CPA', 'Keyword CPA as written',
    'CPA vs keyword', 'Flag']]
    .concat(vList.length ? vList.slice(0, MAX_ROWS).map(function (v) {
      return [v.term, v.keyword, v.match, v.how, v.letters, v.campaign, v.adGroup, v.m.impr, v.m.clicks, r2(v.m.cost),
        r2(v.m.conv), v.cpa, v.kwCpa, v.cpa !== '' && v.kwCpa !== '' ? signedPct(v.cpa / v.kwCpa - 1) : '',
        v.waste ? 'Spend, 0 conversions' : ''];
    }) : [['No close variant search terms', '', '', '', '', '', '', '', '', '', '', '', '', '', '']]));

  Logger.log('Period ' + from + ' to ' + to + '. Search term rows read: ' + rowsRead + '.');
  Logger.log('Close variants: ' + n(vList.length, 'search term') + ' on ' + n(kwList.length, 'keyword') + ', cost ' + cur + ' ' + r2(variantCost) +
    ' of ' + r2(totalCost) + ' (' + pct(totalCost > 0 ? variantCost / totalCost : 0) + ').');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!waste.length && !flagged.length) {
    Logger.log('OK: no close variant with ' + MIN_COST + '+ ' + cur + ' and 0 conversions, no keyword with ' + pct(SHARE_ALERT) + '+ of cost on close variants.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms of ' + KEYWORD_MATCH_TYPES.join(' and ').toLowerCase() + ' keywords, ' + from + ' to ' + to + '.\n' +
    'Close variants took ' + cur + ' ' + r2(variantCost) + ' of ' + r2(totalCost) + ' (' + pct(totalCost > 0 ? variantCost / totalCost : 0) + ').\n\n';
  if (waste.length) {
    body += n(waste.length, 'close variant') + ' cost ' + cur + ' ' + MIN_COST + '+ each with 0 conversions, together ' + cur + ' ' + r2(wasteCost) + '. Most expensive:\n' +
      waste.slice(0, 10).map(function (v) {
        return '  "' + v.term + '" on ' + v.keyword + ' [' + v.match + '], ' + v.how + ', in ' + v.campaign + ' > ' + v.adGroup +
          ': ' + cur + ' ' + r2(v.m.cost) + ', ' + v.m.clicks + ' clicks.';
      }).join('\n') + '\n\n';
  }
  if (flagged.length) {
    body += n(flagged.length, 'keyword') + ' spent ' + pct(SHARE_ALERT) + '+ of their cost on close variants:\n' +
      flagged.slice(0, 10).map(function (ks) {
        return '  ' + ks.keyword + ' [' + ks.match + '] in ' + ks.campaign + ' > ' + ks.adGroup + ': ' + pct(ks.costShare) +
          ' (' + cur + ' ' + r2(ks.variant.cost) + '), CPA as written ' + show(cpa(ks.direct)) + ', close variants ' + show(cpa(ks.variant)) + '.';
      }).join('\n') + '\n\n';
  }
  body += 'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Close variants in ' + account.getName(), body);
}

/** Levenshtein distance: how many letters must be added, removed or changed to turn one text into the other. */
function distance(a, b) {
  var prev = [], i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    var cur = [i];
    for (j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

function norm(s) {
  return String(s).toLowerCase().replace(/\s+/g, ' ').trim();
}

function zero() {
  return { impr: 0, clicks: 0, cost: 0, conv: 0 };
}

function add(s, m) {
  s.impr += Number(m.impressions);
  s.clicks += Number(m.clicks);
  s.cost += Number(m.costMicros) / 1e6;
  s.conv += Number(m.conversions);
}

/** Cost per conversion, or empty when there was no conversion. */
function cpa(s) {
  return s.conv > 0 ? r2(s.cost / s.conv) : '';
}

function show(x) {
  return x === '' ? 'none (0 conv.)' : x;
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

function sum(list, f) {
  return list.reduce(function (a, x) { return a + f(x); }, 0);
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function n(count, word) {
  return count + ' ' + word + (count === 1 ? '' : 's');
}

function pct(x) {
  return Math.round(x * 100) + '%';
}

function signedPct(x) {
  var p = Math.round(x * 100);
  return (p > 0 ? '+' : '') + p + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
