/**
 * Trending Search Terms: a free Google Ads script by kampaio.com
 *
 * What it does: compares the search terms of the last 7 days (ending
 * yesterday) with the 7 days before and writes to a Google Sheet the terms
 * that are new or growing fast. "New" means the term has impressions now
 * and had none before anywhere in the account. "Rising" means its
 * impressions in a campaign grew by more than CHANGE_ALERT %. A term that
 * only moved from one campaign to another is marked "New in this campaign",
 * not "New". Search and Shopping come from the search terms report, Performance
 * Max from its own search terms report, on its own tab. Each row has impressions
 * now and before, the change, and clicks, cost and conversions of the last
 * 7 days. Optional: one email with the biggest new terms.
 *
 * What it changes in your account: nothing. It only reads search term
 * reports, writes to a spreadsheet and, if you fill in EMAIL, sends one
 * email. It never adds keywords or negatives: you decide. Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly (with DAYS = 7).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // optional: you@example.com gets the new and rising terms (comma-separate several); empty = no email, sheet only
var DAYS = 7;                         // compare the last N days (ending yesterday) with the N days before
var MIN_IMPRESSIONS = 50;             // list a term only if it had at least this many impressions in the last N days in that campaign; rule of thumb, not a Google number
var CHANGE_ALERT = 100;               // "Rising" = impressions up by more than this % against the N days before (100 = more than doubled); rule of thumb, not a Google number
var TOP_IN_EMAIL = 10;                // how many new terms (and rising terms) the email lists, the most impressions first
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab
// ------------------------------

var TYPE = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };
var FLAG = { NEW: 'New', MOVED: 'New in this campaign', RISING: 'Rising' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var d = function (n) { return Utilities.formatDate(new Date(now.getTime() - n * DAY), tz, 'yyyy-MM-dd'); };
  var nowFrom = d(DAYS), nowTo = d(1), beforeFrom = d(2 * DAYS), beforeTo = d(DAYS + 1);

  // 1. Read both periods: Search and Shopping from search_term_view, Performance Max from campaign_search_term_view.
  var cur7 = read(nowFrom, nowTo, true);
  var prev = read(beforeFrom, beforeTo, false);

  // 2. Which terms had impressions anywhere in the account before (to tell "New" from "New in this campaign").
  var seenBefore = {};
  values(prev.rows).forEach(function (p) { seenBefore[p.term] = (seenBefore[p.term] || 0) + p.impr; });

  // 3. Flag new and rising terms.
  var flagged = [];
  values(cur7.rows).forEach(function (s) {
    if (s.impr < MIN_IMPRESSIONS) return;
    var p = prev.rows[key(s.type, s.campaign, s.term)];
    s.before = p ? p.impr : 0;
    if (!s.before) {
      s.flag = seenBefore[s.term] ? FLAG.MOVED : FLAG.NEW;
      s.change = '';
      s.elsewhere = seenBefore[s.term] || 0;
    } else {
      s.change = (s.impr - s.before) / s.before * 100;
      if (s.change <= CHANGE_ALERT) return;
      s.flag = FLAG.RISING;
    }
    flagged.push(s);
  });
  var order = {}; order[FLAG.NEW] = 0; order[FLAG.RISING] = 1; order[FLAG.MOVED] = 2;
  flagged.sort(function (a, b) { return order[a.flag] - order[b.flag] || b.impr - a.impr; });
  var sas = flagged.filter(function (s) { return s.type !== TYPE.PERFORMANCE_MAX; });
  var pmax = flagged.filter(function (s) { return s.type === TYPE.PERFORMANCE_MAX; });
  var count = function (list, f) { return list.filter(function (s) { return s.flag === f; }).length; };

  // 4. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Trending search terms: ' + account.getName());
  write(ss, 'Summary', [
    ['What', 'Search and Shopping', 'Performance Max'],
    ['Last ' + DAYS + ' days', nowFrom + ' to ' + nowTo, ''],
    ['Compared with', beforeFrom + ' to ' + beforeTo, ''],
    ['Search terms with impressions now (term and campaign)', cur7.n.sas, cur7.n.pmax],
    ['Search terms with impressions before (term and campaign)', prev.n.sas, prev.n.pmax],
    ['New (no impressions anywhere in the account before)', count(sas, FLAG.NEW), count(pmax, FLAG.NEW)],
    ['Rising (impressions up more than ' + CHANGE_ALERT + '%)', count(sas, FLAG.RISING), count(pmax, FLAG.RISING)],
    ['New in this campaign (had impressions in another campaign before)', count(sas, FLAG.MOVED), count(pmax, FLAG.MOVED)],
    ['Minimum impressions in the last ' + DAYS + ' days', MIN_IMPRESSIONS, ''],
    ['Changes made in the account', 'none', '']
  ]);
  var head = ['Search term', 'Campaign', 'Campaign type', 'Impressions now', 'Impressions before', 'Change (%)',
    'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Flag'];
  var rowsOf = function (list, empty) {
    if (!list.length) return [[empty, '', '', '', '', '', '', '', '', '']];
    return list.slice(0, MAX_ROWS).map(function (s) {
      return [s.term, s.campaign, s.type, s.impr, s.before, s.flag === FLAG.RISING ? Math.round(s.change) : 'new',
        s.clicks, r2(s.cost), r2(s.conv), s.flag === FLAG.MOVED ? s.flag + ' (' + s.elsewhere + ' impressions elsewhere before)' : s.flag];
    });
  };
  write(ss, 'Search and Shopping', [head].concat(rowsOf(sas, 'No new or rising Search or Shopping term with ' + MIN_IMPRESSIONS + '+ impressions')));
  write(ss, 'Performance Max', [head].concat(rowsOf(pmax, 'No new or rising Performance Max term with ' + MIN_IMPRESSIONS + '+ impressions')));

  var news = flagged.filter(function (s) { return s.flag === FLAG.NEW; });
  var rising = flagged.filter(function (s) { return s.flag === FLAG.RISING; });
  Logger.log('Last ' + DAYS + ' days ' + nowFrom + ' to ' + nowTo + ' against ' + beforeFrom + ' to ' + beforeTo + '.');
  Logger.log('New: ' + news.length + ', rising: ' + rising.length + ', new in this campaign: ' + count(flagged, FLAG.MOVED) + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!news.length && !rising.length) {
    Logger.log('OK: no new or rising search term with ' + MIN_IMPRESSIONS + '+ impressions.');
    return;
  }
  var line = function (s) {
    return '  "' + s.term + '" in ' + s.campaign + ' (' + s.type + '): ' + s.impr + ' impressions' +
      (s.flag === FLAG.RISING ? ' (was ' + s.before + ', +' + Math.round(s.change) + '%)' : '') +
      ', ' + s.clicks + ' clicks, ' + cur + ' ' + r2(s.cost) + ', ' + r2(s.conv) + ' conv.';
  };
  var byImpr = function (a, b) { return b.impr - a.impr; };
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms of ' + nowFrom + ' to ' + nowTo + ' against ' + beforeFrom + ' to ' + beforeTo + ', ' + MIN_IMPRESSIONS + '+ impressions.\n\n';
  if (news.length) body += news.length + ' new search terms. Most impressions:\n' + news.sort(byImpr).slice(0, TOP_IN_EMAIL).map(line).join('\n') + '\n\n';
  if (rising.length) body += rising.length + ' rising search terms (more than +' + CHANGE_ALERT + '%). Most impressions:\n' + rising.sort(byImpr).slice(0, TOP_IN_EMAIL).map(line).join('\n') + '\n\n';
  body += 'Nothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Trending search terms in ' + account.getName(), body);
}

/** Reads one period. Rows are added up per campaign type, campaign and search term (Search and Shopping come per ad group). */
function read(from, to, withMetrics) {
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0";
  var m = withMetrics ? ', metrics.clicks, metrics.cost_micros, metrics.conversions' : '';
  var out = { rows: {}, n: { sas: 0, pmax: 0 } };
  var rows = AdsApp.search(
    'SELECT campaign.name, campaign.advertising_channel_type, search_term_view.search_term, metrics.impressions' + m +
    " FROM search_term_view WHERE campaign.advertising_channel_type IN ('SEARCH', 'SHOPPING') AND " + dates);
  while (rows.hasNext()) {
    var r = rows.next();
    add(out, TYPE[r.campaign.advertisingChannelType] || String(r.campaign.advertisingChannelType), r.campaign.name, r.searchTermView.searchTerm, r.metrics);
  }
  rows = AdsApp.search(
    'SELECT campaign.name, campaign.advertising_channel_type, campaign_search_term_view.search_term, metrics.impressions' + m +
    " FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + dates);
  while (rows.hasNext()) {
    r = rows.next();
    add(out, TYPE.PERFORMANCE_MAX, r.campaign.name, r.campaignSearchTermView.searchTerm, r.metrics);
  }
  return out;
}

function add(out, type, campaign, term, m) {
  campaign = String(campaign);
  if (!keep(campaign)) return;
  term = String(term).toLowerCase();
  var k = key(type, campaign, term);
  var s = out.rows[k];
  if (!s) {
    s = out.rows[k] = { type: type, campaign: campaign, term: term, impr: 0, clicks: 0, cost: 0, conv: 0 };
    if (type === TYPE.PERFORMANCE_MAX) out.n.pmax++; else out.n.sas++;
  }
  s.impr += Number(m.impressions || 0);
  s.clicks += Number(m.clicks || 0);
  s.cost += Number(m.costMicros || 0) / 1e6;
  s.conv += Number(m.conversions || 0);
}

function key(type, campaign, term) {
  return type + '|' + campaign + '|' + term;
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
