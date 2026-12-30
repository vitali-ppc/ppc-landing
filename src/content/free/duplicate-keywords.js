/**
 * Duplicate Keywords: a free Google Ads script by kampaio.com
 *
 * What it does: reads every enabled keyword in enabled ad groups of enabled
 * Search campaigns and finds the ones that are in the account more than
 * once: the same text (case, extra spaces and old "+" signs ignored) with
 * the same match type, in different ad groups or campaigns. For broad match
 * the word order is ignored too, because Google treats "red car" and
 * "car red" as the same keyword. For each group of duplicates it writes to
 * a Google Sheet every copy with its campaign, ad group, status, Quality
 * Score, impressions, clicks, cost, conversions and CPA over the last DAYS
 * days, and marks the copy that performs best. A second tab lists search
 * terms that came in on two or more different keywords, so you see where
 * your keywords really overlap. Copies in campaigns that target different
 * locations (for example one campaign for Germany, one for Austria) do not
 * compete, so they are listed apart and do not count as a problem. If you
 * set EMAIL, you get a short summary when duplicates are found.
 *
 * What it changes in your account: nothing. It only reads keywords, search
 * terms and location targets, writes to a spreadsheet and sends an email.
 * It never pauses or removes a keyword: you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly (or run it once after you build or merge campaigns).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // cost, clicks and conversions of the last N days, ending yesterday
var ACROSS_MATCH_TYPES = false;       // false = only same text AND same match type; true = also same text with a different match type ([red car] and "red car")
var SKIP_DIFFERENT_LOCATIONS = true;  // true = copies in campaigns with no location in common are listed apart and not counted as duplicates
var CHECK_SEARCH_TERMS = true;        // true = also list search terms that came in on 2 or more different keywords
var MIN_TERM_IMPRESSIONS = 10;        // a search term needs at least this many impressions in total to be listed; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab, biggest groups first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var live = "campaign.status = 'ENABLED' AND campaign.advertising_channel_type = 'SEARCH'";

  // 1. Every enabled keyword in enabled ad groups and campaigns.
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.status, campaign.advertising_channel_type, ad_group.name, ad_group.status, " +
    "ad_group_criterion.resource_name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.status, ad_group_criterion.quality_info.quality_score FROM ad_group_criterion " +
    "WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = FALSE AND ad_group_criterion.status = 'ENABLED' " +
    "AND ad_group.status = 'ENABLED' AND " + live);
  var keywords = {};
  var count = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var c = r.adGroupCriterion;
    var match = String(c.keyword.matchType);
    keywords[c.resourceName] = { id: String(c.resourceName), text: String(c.keyword.text), match: match,
      matchLabel: MATCH[match] || match, campaignId: String(r.campaign.resourceName), campaign: String(r.campaign.name),
      adGroup: String(r.adGroup.name), status: String(c.status), qs: c.qualityInfo && c.qualityInfo.qualityScore ? Number(c.qualityInfo.qualityScore) : '',
      m: zero() };
    count++;
  }

  // 2. Their numbers over the period.
  var stats = AdsApp.search(
    "SELECT ad_group_criterion.resource_name, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM keyword_view WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' " +
    "AND ad_group_criterion.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND " + live);
  while (stats.hasNext()) {
    var s = stats.next();
    var k = keywords[s.adGroupCriterion.resourceName];
    if (k) add(k.m, s.metrics);
  }

  // 3. Location targets per campaign (no location = all locations).
  var places = {};
  if (SKIP_DIFFERENT_LOCATIONS) {
    var locs = AdsApp.search(
      "SELECT campaign.resource_name, campaign.status, campaign.advertising_channel_type, campaign_criterion.location.geo_target_constant " +
      "FROM campaign_criterion WHERE campaign_criterion.type = 'LOCATION' AND campaign_criterion.negative = FALSE AND " + live);
    while (locs.hasNext()) {
      var l = locs.next();
      var id = String(l.campaign.resourceName);
      (places[id] || (places[id] = {}))[String(l.campaignCriterion.location.geoTargetConstant)] = true;
    }
  }

  // 4. Group copies by normalized text (and match type).
  var groups = {};
  values(keywords).forEach(function (k) {
    var key = ACROSS_MATCH_TYPES ? norm(k.text, false) : k.match + '|' + norm(k.text, k.match === 'BROAD');
    (groups[key] || (groups[key] = [])).push(k);
  });
  var dupes = [];
  var apart = [];
  Object.keys(groups).forEach(function (key) {
    var copies = groups[key];
    if (copies.length < 2) return;
    var g = { text: copies[0].text, copies: copies, matchLabel: unique(copies.map(function (k) { return k.matchLabel; })).join(' + '),
      scope: scope(copies), m: zero() };
    copies.forEach(function (k) { addSum(g.m, k.m); });
    g.best = best(copies);
    g.compete = !SKIP_DIFFERENT_LOCATIONS || anyOverlap(copies, places);
    (g.compete ? dupes : apart).push(g);
  });
  var byCost = function (a, b) { return b.m.cost - a.m.cost || b.m.impr - a.m.impr; };
  dupes.sort(byCost);
  apart.sort(byCost);
  var copiesCount = sum(dupes, function (g) { return g.copies.length; });
  var dupeCost = sum(dupes, function (g) { return g.m.cost; });

  // 5. Search terms that came in on two or more different keywords.
  var terms = [];
  if (CHECK_SEARCH_TERMS) {
    var st = AdsApp.search(
      "SELECT campaign.resource_name, campaign.name, campaign.status, campaign.advertising_channel_type, ad_group.name, " +
      "search_term_view.search_term, segments.keyword.ad_group_criterion, segments.keyword.info.text, segments.keyword.info.match_type, " +
      "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions FROM search_term_view " +
      "WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0 AND " + live);
    var byTerm = {};
    while (st.hasNext()) {
      var t = st.next();
      if (!keep(t.campaign.name)) continue;
      var kwId = t.segments && t.segments.keyword ? String(t.segments.keyword.adGroupCriterion || '') : '';
      if (!kwId) continue;
      var term = String(t.searchTermView.searchTerm);
      var bt = byTerm[term] || (byTerm[term] = {});
      var info = t.segments.keyword.info || {};
      var e = bt[kwId] || (bt[kwId] = { id: kwId, text: String(info.text || ''), matchLabel: MATCH[info.matchType] || String(info.matchType || ''),
        campaignId: String(t.campaign.resourceName), campaign: String(t.campaign.name), adGroup: String(t.adGroup.name), m: zero() });
      add(e.m, t.metrics);
    }
    Object.keys(byTerm).forEach(function (term) {
      var list = values(byTerm[term]);
      if (list.length < 2) return;
      var m = zero();
      list.forEach(function (e) { addSum(m, e.m); });
      if (m.impr < MIN_TERM_IMPRESSIONS) return;
      if (SKIP_DIFFERENT_LOCATIONS && !anyOverlap(list, places)) return;
      list.sort(function (a, b) { return b.m.impr - a.m.impr; });
      terms.push({ term: term, list: list, m: m });
    });
    terms.sort(function (a, b) { return b.m.impr - a.m.impr; });
  }

  // 6. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Duplicate keywords: ' + account.getName());
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Period for the numbers', from + ' to ' + to],
    ['Enabled keywords read', count],
    ['Duplicate rule', ACROSS_MATCH_TYPES ? 'same text, any match type' : 'same text and same match type (broad: any word order)'],
    ['Duplicate groups', dupes.length],
    ['Keywords in those groups', copiesCount],
    ['Their cost (' + cur + ')', r2(dupeCost)],
    ['Same text in campaigns with no location in common (not counted)', SKIP_DIFFERENT_LOCATIONS ? apart.length : 'not checked'],
    ['Search terms on 2+ keywords (' + MIN_TERM_IMPRESSIONS + '+ impressions)', CHECK_SEARCH_TERMS ? terms.length : 'not checked'],
    ['Changes made in the account', 'none: pause or remove copies yourself']
  ]);
  var head = ['Group', 'Keyword', 'Match type', 'Where', 'Campaign', 'Ad group', 'Status', 'Quality Score', 'Impressions',
    'Clicks', 'Cost (' + cur + ')', 'Conversions', 'CPA', 'Best copy', 'Note'];
  write(ss, 'Duplicates', [head].concat(dupes.length || apart.length
    ? groupRows(dupes, 1, '').concat(groupRows(apart, dupes.length + 1, 'Different locations: these copies do not compete')).slice(0, MAX_ROWS)
    : [fill(['No duplicate keywords found'], head.length)]));
  if (CHECK_SEARCH_TERMS) {
    var thead = ['Search term', 'Keywords it came in on', 'Keyword', 'Match type', 'Campaign', 'Ad group', 'Impressions', 'Clicks',
      'Cost (' + cur + ')', 'Conversions', 'CPA'];
    var trows = [];
    terms.forEach(function (x) {
      x.list.forEach(function (e) {
        trows.push([x.term, x.list.length, e.text, e.matchLabel, e.campaign, e.adGroup, e.m.impr, e.m.clicks, r2(e.m.cost), r2(e.m.conv), cpa(e.m)]);
      });
    });
    write(ss, 'Search terms on 2+ keywords', [thead].concat(trows.length ? trows.slice(0, MAX_ROWS)
      : [fill(['No search term came in on two different keywords'], thead.length)]));
  }

  Logger.log('Period ' + from + ' to ' + to + '. Enabled keywords read: ' + count + '.');
  Logger.log('Duplicate groups: ' + dupes.length + ' (' + n(copiesCount, 'keyword') + ', cost ' + cur + ' ' + r2(dupeCost) + ').' +
    (SKIP_DIFFERENT_LOCATIONS ? ' Same text in campaigns with no location in common: ' + apart.length + '.' : '') +
    (CHECK_SEARCH_TERMS ? ' Search terms on 2+ keywords: ' + terms.length + '.' : ''));
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!dupes.length) {
    Logger.log('OK: no duplicate keywords' + (ACROSS_MATCH_TYPES ? '' : ' with the same match type') + '.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    n(dupes.length, 'keyword') + (dupes.length === 1 ? ' is' : ' are') + ' in the account more than once (' + copiesCount + ' copies), numbers for ' + from + ' to ' + to + '.\n' +
    'For one search only one of your keywords can show an ad, so the copies split the data.\n\n' +
    dupes.slice(0, 10).map(function (g) {
      return '"' + g.text + '" [' + g.matchLabel + '], ' + g.scope + ':\n' + g.copies.map(function (k) {
        return '  ' + k.campaign + ' > ' + k.adGroup + ': ' + k.m.clicks + ' clicks, ' + cur + ' ' + r2(k.m.cost) + ', ' + r2(k.m.conv) +
          ' conv., CPA ' + show(cpa(k.m)) + ', QS ' + (k.qs === '' ? '-' : k.qs) + (g.best && g.best.k === k ? '  <- best' : '');
      }).join('\n');
    }).join('\n\n') + '\n\n' +
    (CHECK_SEARCH_TERMS && terms.length ? n(terms.length, 'search term') + ' came in on 2 or more different keywords; see the sheet.\n' : '') +
    'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, n(dupes.length, 'duplicate keyword') + ' in ' + account.getName(), body);
}

/** Rows for the Duplicates tab: one row per copy, groups numbered. */
function groupRows(list, start, note) {
  var out = [];
  list.forEach(function (g, i) {
    g.copies.slice().sort(function (a, b) { return b.m.cost - a.m.cost || b.m.impr - a.m.impr; }).forEach(function (k) {
      out.push([start + i, k.text, k.matchLabel, g.scope, k.campaign, k.adGroup, k.status === 'ENABLED' ? 'Enabled' : k.status,
        k.qs, k.m.impr, k.m.clicks, r2(k.m.cost), r2(k.m.conv), cpa(k.m), g.best && g.best.k === k ? g.best.why : '', note]);
    });
  });
  return out;
}

/** Best copy: most conversions (tie: lower CPA); with no conversions, most clicks; with no clicks, none. */
function best(copies) {
  var withConv = copies.filter(function (k) { return k.m.conv > 0; });
  if (withConv.length) {
    withConv.sort(function (a, b) { return b.m.conv - a.m.conv || a.m.cost / a.m.conv - b.m.cost / b.m.conv; });
    return { k: withConv[0], why: 'Most conversions' };
  }
  var withClicks = copies.filter(function (k) { return k.m.clicks > 0; });
  if (withClicks.length) {
    withClicks.sort(function (a, b) { return b.m.clicks - a.m.clicks; });
    return { k: withClicks[0], why: 'Most clicks (no conversions)' };
  }
  return null;
}

/** Same ad group, different ad groups of one campaign, or different campaigns. */
function scope(copies) {
  var camps = unique(copies.map(function (k) { return k.campaignId; }));
  if (camps.length > 1) return 'Across campaigns';
  var groups = unique(copies.map(function (k) { return k.adGroup; }));
  return groups.length > 1 ? 'Across ad groups' : 'Same ad group';
}

/** True when at least two copies sit in campaigns that share a location (or one targets all locations). */
function anyOverlap(copies, places) {
  for (var i = 0; i < copies.length; i++) {
    for (var j = i + 1; j < copies.length; j++) {
      var a = copies[i].campaignId, b = copies[j].campaignId;
      if (a === b || !places[a] || !places[b]) return true;
      for (var p in places[a]) if (places[b][p]) return true;
    }
  }
  return false;
}

/** Lower case, single spaces, no old broad match modifier "+"; broad match: words in any order. */
function norm(text, anyOrder) {
  var words = String(text).toLowerCase().replace(/\+/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  if (anyOrder) words.sort();
  return words.join(' ');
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

function addSum(s, m) {
  s.impr += m.impr;
  s.clicks += m.clicks;
  s.cost += m.cost;
  s.conv += m.conv;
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

function unique(list) {
  var seen = {};
  return list.filter(function (x) { if (seen[x]) return false; seen[x] = true; return true; });
}

function values(map) {
  return Object.keys(map).map(function (k) { return map[k]; });
}

function sum(list, f) {
  return list.reduce(function (a, x) { return a + f(x); }, 0);
}

function fill(row, len) {
  while (row.length < len) row.push('');
  return row;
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

function r2(x) {
  return Math.round(x * 100) / 100;
}
