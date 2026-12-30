/**
 * High-CPA Search Terms: a free Google Ads script by kampaio.com
 *
 * What it does: reads the search terms of the last 60 days that brought
 * conversions, and writes to a Google Sheet the ones whose CPA is more than
 * 2 times the target. The target is your TARGET_CPA if you set one, else the
 * campaign's own CPA over the same days, else the CPA of the whole account.
 * With METRIC = 'ROAS' it does the same for ROAS: search terms whose ROAS is
 * below the target divided by 2. Search and Shopping search terms go to one
 * tab, Performance Max search terms to their own tab. Each row has cost,
 * conversions, CPA, conversion value, ROAS, the target used, how many times
 * worse than the target it is, how much it cost above the target, and a
 * suggestion in words (lower the bid, add as exact keyword, or a negative
 * keyword). If you set EMAIL, you get a short summary by email when
 * something is found.
 *
 * What it changes in your account: nothing. It only reads search term and
 * campaign reports, writes to a spreadsheet and sends an email. It never
 * changes bids and never adds negative keywords: you decide. Safe to run
 * with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 60;                        // search terms from the last N days, ending yesterday
var METRIC = 'CPA';                   // 'CPA' = judge by cost per conversion; 'ROAS' = judge by conversion value / cost
var TARGET_CPA = 0;                   // your target CPA in account currency, e.g. 40; 0 = use each campaign's own CPA over the same days
var TARGET_ROAS = 0;                  // your target ROAS in %, e.g. 400 for 400%; 0 = use each campaign's own ROAS over the same days
var CPA_MULTIPLIER = 2;               // list a search term when its CPA is more than target x this (ROAS mode: ROAS below target / this); rule of thumb, not a Google number
var MIN_CONVERSIONS = 1;              // only search terms with at least this many conversions in those days; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab, the most money above target first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var MANUAL_BIDS = ['MANUAL_CPC', 'ENHANCED_CPC'];

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var roasMode = String(METRIC).toUpperCase() === 'ROAS';
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "'";

  // 1. Whole account and each campaign over the same days: the fallback targets.
  var acc = { cost: 0, conv: 0, value: 0 };
  var rows = AdsApp.search('SELECT metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM customer WHERE ' + dates);
  while (rows.hasNext()) addMetrics(acc, rows.next().metrics);
  var camps = {};
  rows = AdsApp.search('SELECT campaign.name, campaign.bidding_strategy_type, metrics.cost_micros, metrics.conversions, ' +
    'metrics.conversions_value FROM campaign WHERE ' + dates + ' AND metrics.cost_micros > 0');
  while (rows.hasNext()) {
    var r = rows.next();
    var c = camps[r.campaign.name] || (camps[r.campaign.name] = { cost: 0, conv: 0, value: 0, bidding: String(r.campaign.biddingStrategyType) });
    addMetrics(c, r.metrics);
  }

  // 2. Search terms that converted. Search: with the keyword that matched.
  var terms = {};
  var read = 0;
  var conv = dates + ' AND metrics.conversions > 0';
  rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, search_term_view.search_term, segments.keyword.info.text, segments.keyword.info.match_type, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM search_term_view " +
    "WHERE campaign.advertising_channel_type = 'SEARCH' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    var kw = r.segments && r.segments.keyword && r.segments.keyword.info ? r.segments.keyword.info : {};
    var t = { type: 'Search', campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), term: String(r.searchTermView.searchTerm),
      keyword: kw.text ? String(kw.text) : '', match: MATCH[kw.matchType] || String(kw.matchType || '') };
    addMetrics(get(terms, [t.type, t.campaign, t.adGroup, t.term, t.keyword, t.match].join('|'), t), r.metrics);
  }

  // 3. Shopping: by ad group, no keyword.
  rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, search_term_view.search_term, metrics.cost_micros, metrics.conversions, " +
    "metrics.conversions_value FROM search_term_view WHERE campaign.advertising_channel_type = 'SHOPPING' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    t = { type: 'Shopping', campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), term: String(r.searchTermView.searchTerm), keyword: '', match: '' };
    addMetrics(get(terms, [t.type, t.campaign, t.adGroup, t.term].join('|'), t), r.metrics);
  }

  // 4. Performance Max: by campaign (no keyword segment, or Google drops the PMax rows).
  rows = AdsApp.search(
    "SELECT campaign.name, campaign_search_term_view.search_term, metrics.cost_micros, metrics.conversions, " +
    "metrics.conversions_value FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + conv);
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    t = { type: 'Performance Max', campaign: String(r.campaign.name), adGroup: '', term: String(r.campaignSearchTermView.searchTerm), keyword: '', match: '' };
    addMetrics(get(terms, [t.type, t.campaign, t.term].join('|'), t), r.metrics);
  }

  // 5. Judge each search term against its target.
  var flagged = [];
  var tooFew = 0, noTarget = 0;
  values(terms).forEach(function (s) {
    if (s.conv + 0.001 < MIN_CONVERSIONS) { tooFew++; return; } // 0.999999 counts as 1
    var target = targetFor(s.campaign, camps, acc, roasMode);
    if (!target) { noTarget++; return; }
    s.target = target;
    s.cpa = s.cost / s.conv;
    s.roas = s.cost > 0 ? s.value / s.cost * 100 : 0;
    if (roasMode) {
      s.ratio = s.roas > 0 ? target.value / s.roas : Infinity;
      s.over = s.cost - s.value / (target.value / 100);
    } else {
      s.ratio = s.cpa / target.value;
      s.over = s.cost - s.conv * target.value;
    }
    if (s.ratio <= CPA_MULTIPLIER) return;
    s.bidding = camps[s.campaign] ? camps[s.campaign].bidding : '';
    s.suggestion = suggest(s);
    flagged.push(s);
  });
  flagged.sort(function (a, b) { return b.over - a.over; });
  var listed = flagged.filter(function (s) { return s.type !== 'Performance Max'; });
  var pmax = flagged.filter(function (s) { return s.type === 'Performance Max'; });
  var overTotal = flagged.reduce(function (a, s) { return a + s.over; }, 0);
  var costTotal = flagged.reduce(function (a, s) { return a + s.cost; }, 0);

  // 6. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('High-CPA search terms: ' + account.getName());
  var rule = roasMode
    ? 'ROAS below target / ' + CPA_MULTIPLIER
    : 'CPA above target x ' + CPA_MULTIPLIER;
  var targetText = roasMode
    ? (TARGET_ROAS > 0 ? TARGET_ROAS + '% (setting)' : "each campaign's own ROAS, else the account's")
    : (TARGET_CPA > 0 ? TARGET_CPA + ' ' + cur + ' (setting)' : "each campaign's own CPA, else the account's");
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Period', from + ' to ' + to],
    ['Judged by', roasMode ? 'ROAS' : 'CPA'],
    ['Target', targetText],
    ['Rule', rule],
    ['Account CPA in the period (' + cur + ')', acc.conv > 0 ? r2(acc.cost / acc.conv) : 'no conversions'],
    ['Account ROAS in the period', acc.cost > 0 ? r2(acc.value / acc.cost * 100) + '%' : 'no cost'],
    ['Converting search terms read (rows)', read],
    ['Left out: fewer than ' + MIN_CONVERSIONS + ' conversions', tooFew],
    ['Left out: no target (no conversions or value in the campaign or account)', noTarget],
    ['Search and Shopping terms listed', listed.length],
    ['Performance Max terms listed', pmax.length],
    ['Their cost (' + cur + ')', r2(costTotal)],
    ['Of that, above the target (' + cur + ')', r2(overTotal)],
    ['Changes made in the account', 'none: change bids or add negatives yourself']
  ]);
  var costHead = 'Cost (' + cur + ')';
  var overHead = 'Above target (' + cur + ')';
  write(ss, 'Search and Shopping', [['Search term', 'Campaign type', 'Campaign', 'Ad group', 'Keyword', 'Match type',
    costHead, 'Conversions', 'CPA', 'Target used', 'Times the target', 'Conv. value', 'ROAS %', overHead, 'Suggestion']].concat(listed.length
    ? listed.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.type, s.campaign, s.adGroup, s.keyword, s.match, r2(s.cost), r2(s.conv), r2(s.cpa),
        targetLabel(s.target, roasMode, cur), ratioText(s.ratio), r2(s.value), r2(s.roas), r2(s.over), s.suggestion];
    })
    : [['No Search or Shopping search term with ' + rule, '', '', '', '', '', '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Performance Max', [['Search term', 'Campaign', costHead, 'Conversions', 'CPA', 'Target used', 'Times the target',
    'Conv. value', 'ROAS %', overHead, 'Suggestion']].concat(pmax.length
    ? pmax.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.campaign, r2(s.cost), r2(s.conv), r2(s.cpa), targetLabel(s.target, roasMode, cur),
        ratioText(s.ratio), r2(s.value), r2(s.roas), r2(s.over), s.suggestion];
    })
    : [['No Performance Max search term with ' + rule, '', '', '', '', '', '', '', '', '', '']]));

  Logger.log('Period ' + from + ' to ' + to + '. Converting search term rows read: ' + read + '. Rule: ' + rule + '.');
  Logger.log('Listed: ' + listed.length + ' Search and Shopping, ' + pmax.length + ' Performance Max; ' +
    cur + ' ' + r2(overTotal) + ' above the target.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!flagged.length) {
    Logger.log('OK: no converting search term with ' + rule + '.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms from ' + from + ' to ' + to + ' with ' + MIN_CONVERSIONS + '+ conversions. Rule: ' + rule + '. Target: ' + targetText + '.\n\n' +
    flagged.length + (flagged.length === 1 ? ' search term (' : ' search terms (') + listed.length + ' Search and Shopping, ' + pmax.length + ' Performance Max) cost ' +
    cur + ' ' + r2(costTotal) + ', of that ' + cur + ' ' + r2(overTotal) + ' above the target. Most money above target:\n' +
    flagged.slice(0, 10).map(function (s) {
      return '  "' + s.term + '" in ' + s.campaign + (s.adGroup ? ' > ' + s.adGroup : '') + ' (' + s.type + '): ' +
        cur + ' ' + r2(s.cost) + ', ' + r2(s.conv) + ' conv., ' +
        (roasMode ? 'ROAS ' + r2(s.roas) + '%' : 'CPA ' + r2(s.cpa)) + ' vs ' + targetLabel(s.target, roasMode, cur) +
        '. ' + s.suggestion;
    }).join('\n') + '\n\n' +
    'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'High-CPA search terms in ' + account.getName() + ': ' + flagged.length, body);
}

/** The target for a campaign: the setting, else the campaign's own number, else the account's. */
function targetFor(name, camps, acc, roasMode) {
  var c = camps[name];
  if (roasMode) {
    if (TARGET_ROAS > 0) return { value: TARGET_ROAS, source: 'setting' };
    if (c && c.cost > 0 && c.value > 0) return { value: c.value / c.cost * 100, source: 'campaign' };
    if (acc.cost > 0 && acc.value > 0) return { value: acc.value / acc.cost * 100, source: 'account' };
    return null;
  }
  if (TARGET_CPA > 0) return { value: TARGET_CPA, source: 'setting' };
  if (c && c.conv > 0) return { value: c.cost / c.conv, source: 'campaign' };
  if (acc.conv > 0) return { value: acc.cost / acc.conv, source: 'account' };
  return null;
}

/** A suggestion in words. Never applied by the script. */
function suggest(s) {
  var manual = MANUAL_BIDS.indexOf(s.bidding) >= 0;
  var veryHigh = s.ratio >= 2 * CPA_MULTIPLIER; // twice the alert line; rule of thumb, not a Google number
  var unless = ', unless these conversions are worth more than average';
  if (s.type === 'Search' && s.keyword && norm(s.term) === norm(s.keyword)) {
    return manual ? 'This is your keyword: lower its bid'
      : 'This is your keyword: bids are automatic, so lower the campaign target or move it to its own campaign';
  }
  if (veryHigh) return 'Negative keyword (exact)' + unless;
  if (s.type === 'Search') {
    return manual ? 'Add as exact keyword with a lower bid'
      : 'Add as exact keyword and watch it; bids are automatic, negative if it stays this high';
  }
  if (s.type === 'Shopping') {
    return manual ? 'Lower the bid of its product group'
      : 'Watch it; bids are automatic, negative if it stays this high';
  }
  return 'Watch it; Performance Max has no bids to lower, negative if it stays this high';
}

function targetLabel(target, roasMode, cur) {
  return (roasMode ? 'ROAS ' + r2(target.value) + '%' : 'CPA ' + r2(target.value) + ' ' + cur) + ' (' + target.source + ')';
}

function ratioText(x) {
  return isFinite(x) ? r2(x) : 'no value';
}

function norm(s) {
  return String(s).toLowerCase().replace(/\s+/g, ' ').trim();
}

function get(map, key, t) {
  return map[key] || (map[key] = t);
}

function addMetrics(s, m) {
  s.cost = (s.cost || 0) + Number(m.costMicros || 0) / 1e6;
  s.conv = (s.conv || 0) + Number(m.conversions || 0);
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
