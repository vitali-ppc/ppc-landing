/**
 * PMax Search Categories Trends: a free Google Ads script by kampaio.com
 *
 * What it does: Performance Max groups the searches it shows your ads on
 * into search categories (Insights > Search terms). This script reads
 * those categories for every Performance Max campaign and compares the
 * last 30 days with the 30 days before: impressions, clicks, conversions
 * and conversion value, the change in numbers and in %. It writes them to
 * a Google Sheet and marks the categories that rise or fall strongly, are
 * new or have gone. For the biggest movers it also lists the search terms
 * inside the category. Optional: one email with the list.
 *
 * What it changes in your account: nothing. It only reads reports, writes
 * to a spreadsheet and, if you fill in EMAIL, sends one email.
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly (with DAYS = 7) or Monthly (with DAYS = 30).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';               // leave empty to create a new spreadsheet; its link is in the Logs
var EMAIL = '';                         // optional: you@example.com gets the list of trending categories (empty = no email)
var DAYS = 30;                          // compare the last N days (ending yesterday) with the N days before
var MIN_IMPRESSIONS = 100;              // judge a category only if it had at least this many impressions in one of the two periods; rule of thumb, not a Google number
var MIN_ABS_CHANGE = 100;               // and only if impressions changed by at least this many; rule of thumb, not a Google number
var CHANGE_ALERT = 50;                  // mark a category when impressions rise or fall by at least this %; rule of thumb, not a Google number
var COMPARE_TO_CAMPAIGN_TREND = true;   // true = measure each category against its campaign's own trend, so a seasonal rise of the whole campaign does not mark everything
var MIN_CONVERSIONS = 5;                // "Conversions down" needs at least this many conversions in the earlier period; rule of thumb, not a Google number
var TOP_TERMS_CATEGORIES = 10;          // list the search terms inside this many of the biggest movers (0 = off; each one is one more query)
var TOP_TERMS_PER_CATEGORY = 10;        // how many search terms per category, the most impressions first
var MAX_ROWS = 5000;                    // rows on the "Categories" sheet
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var OTHER = '(searches Google did not put in a category)';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) { return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd'); }
  var p = { from: day(DAYS), to: day(1), prevFrom: day(2 * DAYS), prevTo: day(DAYS + 1) };
  var nowLabel = p.from + ' to ' + p.to, prevLabel = p.prevFrom + ' to ' + p.prevTo;

  var campaigns = readCampaigns(p.prevFrom, p.to);
  if (!campaigns.length) {
    Logger.log('No Performance Max campaign had impressions from ' + p.prevFrom + ' to ' + p.to + '. Nothing to compare.');
    return;
  }

  var all = [], summary = [];
  campaigns.forEach(function (c) {
    var a = readCategories(c.id, p.from, p.to);
    var b = readCategories(c.id, p.prevFrom, p.prevTo);
    var rows = compare(c, a, b);
    all = all.concat(rows.list);
    summary.push(rows.summary);
  });

  var trending = all.filter(function (r) { return r.flag; })
    .sort(function (x, y) { return Math.abs(y.diff) - Math.abs(x.diff); });

  var terms = [];
  trending.slice(0, TOP_TERMS_CATEGORIES).forEach(function (r) {
    if (!r.insightId || !r.impr) return;
    readTerms(r.campaignId, r.insightId, p.from, p.to).slice(0, TOP_TERMS_PER_CATEGORY).forEach(function (t) {
      terms.push([r.campaign, r.label, r.flag, t.term, t.impr, t.clicks, r2(t.conv), r2(t.value)]);
    });
  });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('PMax search categories: ' + account.getName() + ' ' + p.to);

  var trendHead = COMPARE_TO_CAMPAIGN_TREND ? 'Change vs campaign trend %' : 'Change vs campaign trend % (not used)';
  var head = ['Campaign', 'Search category', 'Flag', 'Impressions now', 'Impressions before', 'Change', 'Change %', trendHead,
    'Clicks now', 'Clicks before', 'Conversions now', 'Conversions before', 'Conv. change %', 'Conv. value now (' + cur + ')', 'Conv. value before (' + cur + ')'];
  var sorted = all.slice().sort(function (x, y) { return x.campaign < y.campaign ? -1 : x.campaign > y.campaign ? 1 : y.impr - x.impr; }).slice(0, MAX_ROWS);

  write(ss, 'Summary', [['Campaign', 'Impressions now', 'Impressions before', 'Change %', 'Categories', 'Rising', 'Falling', 'New', 'Gone', 'Conversions down']]
    .concat(summary.map(function (s) {
      return [s.campaign, s.impr, s.prevImpr, pct(s.impr, s.prevImpr), s.categories, s.count.Rising, s.count.Falling, s.count.New, s.count.Gone, s.count['Conversions down']];
    }))
    .concat([['', '', '', '', '', '', '', '', '', ''],
      ['Now = ' + nowLabel + ', before = ' + prevLabel + '. Impressions are the ones Google reports in search categories.', '', '', '', '', '', '', '', '', '']]));
  write(ss, 'Trending', [head].concat(trending.length ? trending.map(row)
    : [fill(['No category rose or fell by ' + CHANGE_ALERT + '% or more (with at least ' + MIN_IMPRESSIONS + ' impressions and a change of ' + MIN_ABS_CHANGE + ').'], head.length)]));
  write(ss, 'Categories', [head].concat(sorted.map(row)));
  if (TOP_TERMS_CATEGORIES > 0) {
    var th = ['Campaign', 'Search category', 'Flag', 'Search term', 'Impressions now', 'Clicks now', 'Conversions now', 'Conv. value now (' + cur + ')'];
    write(ss, 'Top terms', [th].concat(terms.length ? terms : [fill(['No trending category with impressions in the current period.'], th.length)]));
  }

  Logger.log('Performance Max campaigns: ' + campaigns.length + ', search categories: ' + all.length + '. Now = ' + nowLabel + ', before = ' + prevLabel + '.');
  Logger.log('Trending categories: ' + trending.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!trending.length) {
    Logger.log('OK: no category rose or fell by ' + CHANGE_ALERT + '% or more. No email sent.');
    return;
  }
  if (!EMAIL) return;

  var shown = trending.slice(0, 25);
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Now: ' + nowLabel + '. Before: ' + prevLabel + '.\n\n' +
    'CAMPAIGN TRENDS (impressions in search categories)\n' +
    summary.map(function (s) { return '  ' + s.campaign + ': ' + s.prevImpr + ' -> ' + s.impr + ' (' + signPct(pct(s.impr, s.prevImpr)) + ')'; }).join('\n') + '\n\n' +
    'TRENDING SEARCH CATEGORIES (' + trending.length + (trending.length > shown.length ? ', the ' + shown.length + ' biggest changes below' : '') + ')\n\n' +
    shown.map(function (r) {
      return r.flag.toUpperCase() + ': "' + r.label + '" in ' + r.campaign + '\n  Impressions ' + r.prevImpr + ' -> ' + r.impr +
        ' (' + signPct(r.changePct) + (COMPARE_TO_CAMPAIGN_TREND && r.trendPct !== '' ? ', ' + signPct(r.trendPct) + ' vs the campaign trend' : '') + ')' +
        ' | Clicks ' + r.prevClicks + ' -> ' + r.clicks + ' | Conversions ' + r2(r.prevConv) + ' -> ' + r2(r.conv);
    }).join('\n\n') + '\n\n' +
    'All categories and the search terms inside the biggest movers: ' + ss.getUrl() + '\n' +
    'Thresholds are a rule of thumb, not a Google number. Conversions are counted on the click date, so the last days can still fill in.\n' +
    'Script by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'PMax search categories: ' + trending.length + ' trending in ' + account.getName(), body);

  function row(r) {
    return [r.campaign, r.label, r.flag, r.impr, r.prevImpr, r.diff, r.changePct, COMPARE_TO_CAMPAIGN_TREND ? r.trendPct : '',
      r.clicks, r.prevClicks, r2(r.conv), r2(r.prevConv), pct(r.conv, r.prevConv), r2(r.value), r2(r.prevValue)];
  }
}

/** Performance Max campaigns with impressions in either period. */
function readCampaigns(from, to) {
  var byId = {};
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, metrics.impressions FROM campaign " +
    "WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (rows.hasNext()) {
    var c = rows.next().campaign;
    if (!wanted(c.name)) continue;
    byId[String(c.id)] = { id: String(c.id), name: c.name };
  }
  return Object.keys(byId).map(function (k) { return byId[k]; });
}

/** Search categories of one campaign for one period. Google only allows one campaign per query here. */
function readCategories(campaignId, from, to) {
  var out = {};
  var rows = AdsApp.search(
    "SELECT campaign_search_term_insight.resource_name, campaign_search_term_insight.category_label, " +
    "metrics.impressions, metrics.clicks, metrics.conversions, metrics.conversions_value " +
    "FROM campaign_search_term_insight WHERE campaign_search_term_insight.campaign_id = " + campaignId +
    " AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var i = r.campaignSearchTermInsight;
    var label = String(i.categoryLabel || '') || OTHER;
    var c = out[label] || (out[label] = { id: '', impr: 0, clicks: 0, conv: 0, value: 0 });
    c.id = String(i.resourceName || '').split('~').pop();
    c.impr += Number(r.metrics.impressions || 0);
    c.clicks += Number(r.metrics.clicks || 0);
    c.conv += Number(r.metrics.conversions || 0);
    c.value += Number(r.metrics.conversionsValue || 0);
  }
  return out;
}

/** Search terms inside one category. Google requires the campaign, the category id and the subcategory in the query. */
function readTerms(campaignId, insightId, from, to) {
  var byTerm = {};
  var rows = AdsApp.search(
    "SELECT segments.search_subcategory, segments.search_term, metrics.impressions, metrics.clicks, metrics.conversions, metrics.conversions_value " +
    "FROM campaign_search_term_insight WHERE campaign_search_term_insight.campaign_id = " + campaignId +
    " AND campaign_search_term_insight.id = " + insightId + " AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var term = String(r.segments.searchTerm);
    var t = byTerm[term] || (byTerm[term] = { term: term, impr: 0, clicks: 0, conv: 0, value: 0 });
    t.impr += Number(r.metrics.impressions || 0);
    t.clicks += Number(r.metrics.clicks || 0);
    t.conv += Number(r.metrics.conversions || 0);
    t.value += Number(r.metrics.conversionsValue || 0);
  }
  return Object.keys(byTerm).map(function (k) { return byTerm[k]; }).sort(function (a, b) { return b.impr - a.impr; });
}

/** One line per category with both periods, its change and its flag. */
function compare(c, a, b) {
  var tot = 0, prevTot = 0, k;
  for (k in a) tot += a[k].impr;
  for (k in b) prevTot += b[k].impr;
  var campRatio = prevTot ? tot / prevTot : 0;
  var count = { Rising: 0, Falling: 0, New: 0, Gone: 0, 'Conversions down': 0 };
  var list = [], seen = {};
  function add(label) {
    if (seen[label]) return;
    seen[label] = true;
    var x = a[label] || { id: '', impr: 0, clicks: 0, conv: 0, value: 0 };
    var y = b[label] || { id: '', impr: 0, clicks: 0, conv: 0, value: 0 };
    var r = {
      campaign: c.name, campaignId: c.id, label: label, insightId: x.id || y.id,
      impr: x.impr, prevImpr: y.impr, diff: x.impr - y.impr, changePct: pct(x.impr, y.impr),
      trendPct: y.impr && campRatio ? Math.round(((x.impr / y.impr) / campRatio - 1) * 100) : '',
      clicks: x.clicks, prevClicks: y.clicks, conv: x.conv, prevConv: y.conv, value: x.value, prevValue: y.value, flag: ''
    };
    var big = Math.max(r.impr, r.prevImpr) >= MIN_IMPRESSIONS && Math.abs(r.diff) >= MIN_ABS_CHANGE;
    if (big) {
      var m = COMPARE_TO_CAMPAIGN_TREND && r.trendPct !== '' ? r.trendPct : r.changePct;
      if (!r.prevImpr) r.flag = 'New';
      else if (!r.impr) r.flag = 'Gone';
      else if (m >= CHANGE_ALERT) r.flag = 'Rising';
      else if (m <= -CHANGE_ALERT) r.flag = 'Falling';
    }
    if (!r.flag && r.prevConv >= MIN_CONVERSIONS && r.conv <= r.prevConv * (1 - CHANGE_ALERT / 100)) r.flag = 'Conversions down';
    if (r.flag) count[r.flag]++;
    list.push(r);
  }
  for (k in a) add(k);
  for (k in b) add(k);
  return { list: list, summary: { campaign: c.name, impr: tot, prevImpr: prevTot, categories: list.length, count: count } };
}

/** Change in %, rounded; '' when there is nothing to compare with. */
function pct(nowV, before) {
  if (!before) return '';
  return Math.round((nowV / before - 1) * 100);
}

function signPct(n) { return n === '' ? 'new' : (n > 0 ? '+' : '') + n + '%'; }
function r2(x) { return Math.round(x * 100) / 100; }
function fill(arr, n) { while (arr.length < n) arr.push(''); return arr; }

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}
