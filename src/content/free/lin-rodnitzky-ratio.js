/**
 * Lin-Rodnitzky Ratio: a free Google Ads script by kampaio.com
 *
 * What it does: works out the account's Lin-Rodnitzky Ratio for the last 30
 * days from the search terms report and emails it to you with its band, the
 * ratio of each campaign and the search terms that cost the most without a
 * single conversion. The ratio is the cost per conversion of all search
 * terms divided by the cost per conversion of only the search terms that
 * converted. 1.0 means no money went to search terms without conversions;
 * 2.0 means half of the money did. Search and Shopping campaigns are read
 * from search_term_view; Performance Max can be added with INCLUDE_PMAX. If
 * you set SPREADSHEET_URL, a Google Sheet keeps one row per run, so you see
 * the ratio over time, plus the campaign table and the wasted terms.
 *
 * What it changes in your account: nothing. It only reads reports, sends
 * an email and, if you want, writes to a spreadsheet. It never adds
 * negative keywords or changes bids. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly (Monday) or Monthly.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the report (comma-separate several); empty = no email, Logs (and sheet) only
var SPREADSHEET_URL = '';             // optional: a Google Sheet link to keep history; empty = no sheet. Put 'new' to create one, its link is in the Logs.
var DAYS = 30;                        // search terms from the last N days, ending yesterday
var INCLUDE_SHOPPING = true;          // true = Shopping search terms count too; false = Search campaigns only
var INCLUDE_PMAX = false;             // true = Performance Max search terms count too (campaign_search_term_view, see the Limits on the page)
var AT_LEAST_ONE_CONVERSION = false;  // false = a search term counts as converting with any conversions above 0; true = only with 1 or more
var EMAIL_ONLY_OUTSIDE_RANGE = false; // false = email on every run; true = email only when the account ratio is outside RANGE_LOW to RANGE_HIGH
var RANGE_LOW = 1.5;                  // the "well-managed" range as published by the ratio's authors: 1.5 to 2.0
var RANGE_HIGH = 2.0;
var TOP_WASTED = 10;                  // how many search terms without conversions to list in the email, most expensive first
var TOP_CAMPAIGNS = 10;               // how many campaigns to list in the email, most expensive first
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var CHANNEL = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "'";
  var types = ['SEARCH'];
  if (INCLUDE_SHOPPING) types.push('SHOPPING');
  var allTypes = INCLUDE_PMAX ? types.concat(['PERFORMANCE_MAX']) : types;

  // 1. Search terms of Search (and Shopping) campaigns, per ad group: add them up per search term.
  var account_ = {};   // search term -> totals, whole account
  var byCamp = {};     // campaign name -> { channel, terms: { search term -> totals } }
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, search_term_view.search_term, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions FROM search_term_view WHERE campaign.advertising_channel_type IN ('" +
    types.join("','") + "') AND " + dates + " AND metrics.clicks > 0");
  var read = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    read++;
    collect(account_, byCamp, String(r.campaign.name), channel(r.campaign.advertisingChannelType), String(r.searchTermView.searchTerm), r.metrics);
  }

  // 2. Performance Max search terms, per campaign (optional).
  if (INCLUDE_PMAX) {
    rows = AdsApp.search(
      "SELECT campaign.name, campaign.advertising_channel_type, campaign_search_term_view.search_term, metrics.clicks, " +
      "metrics.cost_micros, metrics.conversions FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " +
      dates + " AND metrics.clicks > 0");
    while (rows.hasNext()) {
      r = rows.next();
      if (!keep(r.campaign.name)) continue;
      read++;
      collect(account_, byCamp, String(r.campaign.name), CHANNEL.PERFORMANCE_MAX, String(r.campaignSearchTermView.searchTerm), r.metrics);
    }
  }

  // 3. Campaign cost of the same campaign types: how much of it the search terms report shows.
  var campCost = {};
  rows = AdsApp.search(
    "SELECT campaign.name, campaign.advertising_channel_type, metrics.cost_micros, metrics.conversions FROM campaign " +
    "WHERE campaign.advertising_channel_type IN ('" + allTypes.join("','") + "') AND " + dates + " AND metrics.cost_micros > 0");
  var campaignTotal = { cost: 0, conv: 0 };
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var c = Number(r.metrics.costMicros) / 1e6;
    campCost[String(r.campaign.name)] = c;
    campaignTotal.cost += c;
    campaignTotal.conv += Number(r.metrics.conversions);
  }

  // 4. The ratio: account and each campaign.
  var acc = ratio(account_);
  var camps = Object.keys(byCamp).map(function (name) {
    var x = ratio(byCamp[name].terms);
    x.name = name;
    x.channel = byCamp[name].channel;
    x.campaignCost = campCost[name] || 0;
    return x;
  }).sort(function (a, b) { return b.cost - a.cost; });
  var wasted = values(account_).filter(function (t) { return t.conv === 0; }).sort(function (a, b) { return b.cost - a.cost; });
  var coverage = campaignTotal.cost > 0 ? acc.cost / campaignTotal.cost : 0;
  var scope = allTypes.map(function (t) { return CHANNEL[t]; }).join(', ');

  Logger.log('Period ' + from + ' to ' + to + ' (' + scope + '). Search term rows read: ' + read + '.');
  if (!acc.cost) {
    Logger.log('No search term with clicks in this period: nothing to work out. No email.');
    return;
  }
  Logger.log('Lin-Rodnitzky Ratio: ' + show(acc.lr) + ' (' + band(acc.lr) + '). Search term cost ' + cur + ' ' + r2(acc.cost) +
    ', of it on non-converting terms ' + cur + ' ' + r2(acc.cost - acc.convCost) + '. Search terms show ' + pct(coverage) + ' of campaign cost.');

  // 5. Optional spreadsheet: history plus this run's tables.
  var ss = null;
  if (SPREADSHEET_URL) {
    ss = SPREADSHEET_URL === 'new'
      ? SpreadsheetApp.create('Lin-Rodnitzky Ratio: ' + account.getName())
      : SpreadsheetApp.openByUrl(SPREADSHEET_URL);
    var head = ['Run date', 'Period', 'Campaign types', 'Lin-Rodnitzky Ratio', 'Band', 'Search term cost (' + cur + ')',
      'Conversions', 'Cost of converting terms (' + cur + ')', 'Cost of non-converting terms (' + cur + ')', 'Share of campaign cost in search terms'];
    var line = [to, from + ' to ' + to, scope, show(acc.lr), band(acc.lr), r2(acc.cost), r2(acc.conv), r2(acc.convCost),
      r2(acc.cost - acc.convCost), pct(coverage)];
    var hist = ss.getSheetByName('History') || ss.insertSheet('History');
    var old = hist.getLastRow() > 1 ? hist.getRange(2, 1, hist.getLastRow() - 1, head.length).getValues() : [];
    old = old.filter(function (o) { return String(o[0]) !== to; }); // a second run on the same day replaces its row
    write(ss, 'History', [head].concat(old, [line]));
    write(ss, 'Campaigns', [['Campaign', 'Type', 'Lin-Rodnitzky Ratio', 'Band', 'Search term cost (' + cur + ')', 'Conversions',
      'Cost of non-converting terms (' + cur + ')', 'Campaign cost (' + cur + ')', 'Share of campaign cost in search terms']].concat(camps.map(function (x) {
      return [x.name, x.channel, show(x.lr), band(x.lr), r2(x.cost), r2(x.conv), r2(x.cost - x.convCost), r2(x.campaignCost),
        x.campaignCost ? pct(x.cost / x.campaignCost) : ''];
    })));
    write(ss, 'Wasted terms', [['Search term', 'Clicks', 'Cost (' + cur + ')', 'Campaigns']].concat(wasted.length
      ? wasted.slice(0, 2000).map(function (t) { return [t.term, t.clicks, r2(t.cost), t.camps.join(', ')]; })
      : [['No search term with clicks and 0 conversions', '', '', '']]));
    Logger.log('Spreadsheet: ' + ss.getUrl());
  }

  var outside = acc.lr === null || acc.lr < RANGE_LOW || acc.lr > RANGE_HIGH;
  if (EMAIL_ONLY_OUTSIDE_RANGE && !outside) {
    Logger.log('OK: the ratio is inside ' + RANGE_LOW + ' to ' + RANGE_HIGH + '. No email.');
    return;
  }

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Search terms from ' + from + ' to ' + to + ', campaign types: ' + scope + '.\n\n' +
    'Lin-Rodnitzky Ratio: ' + show(acc.lr) + ' - ' + band(acc.lr) + '\n' +
    '  All search terms: ' + cur + ' ' + r2(acc.cost) + ', ' + r2(acc.conv) + ' conv., CPA ' + money(acc.cost, acc.conv, cur) + '\n' +
    '  Only converting terms: ' + cur + ' ' + r2(acc.convCost) + ', ' + r2(acc.convConv) + ' conv., CPA ' + money(acc.convCost, acc.convConv, cur) + '\n' +
    '  Cost on search terms ' + (AT_LEAST_ONE_CONVERSION ? 'under 1 conversion' : 'without conversions') + ': ' + cur + ' ' + r2(acc.cost - acc.convCost) + ' (' + pct((acc.cost - acc.convCost) / acc.cost) + ')\n' +
    '  The search terms report shows ' + pct(coverage) + ' of the cost of these campaigns (' + cur + ' ' + r2(campaignTotal.cost) +
    '); the rest is not in the ratio.\n\n' +
    'Bands as published by the ratio\'s authors: 1.0-1.5 conservative, 1.5-2.0 well-managed, 2.0-2.5 too aggressive, 2.5+ mismanaged.\n\n' +
    'Campaigns, most expensive first:\n' +
    camps.slice(0, TOP_CAMPAIGNS).map(function (x) {
      return '  ' + x.name + ' (' + x.channel + '): ' + show(x.lr) + ', ' + cur + ' ' + r2(x.cost) + ', ' + r2(x.conv) + ' conv., on non-converting terms ' + cur + ' ' + r2(x.cost - x.convCost);
    }).join('\n') + '\n\n' +
    (wasted.length
      ? 'Search terms with clicks and 0 conversions, most expensive:\n' + wasted.slice(0, TOP_WASTED).map(function (t) {
        return '  "' + t.term + '": ' + cur + ' ' + r2(t.cost) + ', ' + t.clicks + ' clicks (' + t.camps.join(', ') + ')';
      }).join('\n') + '\n\n'
      : 'No search term with clicks and 0 conversions.\n\n') +
    'Nothing was changed in the account.' + (ss ? ' History: ' + ss.getUrl() : '') + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Lin-Rodnitzky Ratio ' + show(acc.lr) + ' (' + band(acc.lr) + ') in ' + account.getName(), body);
}

/** Adds one report row to the account totals and to its campaign, per search term (case ignored). */
function collect(account_, byCamp, camp, chan, term, m) {
  var key = term.toLowerCase();
  var cam = byCamp[camp] || (byCamp[camp] = { channel: chan, terms: {} });
  add(account_, key, term, camp, m);
  add(cam.terms, key, term, camp, m);
}

function add(map, key, term, camp, m) {
  var t = map[key] || (map[key] = { term: term, clicks: 0, cost: 0, conv: 0, camps: [] });
  t.clicks += Number(m.clicks);
  t.cost += Number(m.costMicros) / 1e6;
  t.conv += Number(m.conversions);
  if (t.camps.indexOf(camp) < 0) t.camps.push(camp);
}

/** Lin-Rodnitzky Ratio = (cost / conversions of all terms) / (cost / conversions of converting terms). null = no converting term. */
function ratio(terms) {
  var x = { cost: 0, conv: 0, convCost: 0, convConv: 0, lr: null };
  values(terms).forEach(function (t) {
    x.cost += t.cost;
    x.conv += t.conv;
    if (AT_LEAST_ONE_CONVERSION ? t.conv >= 1 : t.conv > 0) {
      x.convCost += t.cost;
      x.convConv += t.conv;
    }
  });
  if (x.conv > 0 && x.convCost > 0 && x.convConv > 0) x.lr = (x.cost / x.conv) / (x.convCost / x.convConv);
  return x;
}

/** Bands as published by the ratio's authors (Will Lin and David Rodnitzky). */
function band(lr) {
  if (lr === null) return AT_LEAST_ONE_CONVERSION ? 'no search term with 1+ conversions' : 'no search term with conversions';
  if (lr < 1.5) return 'conservative';
  if (lr < 2.0) return 'well-managed';
  if (lr < 2.5) return 'too aggressive';
  return 'mismanaged';
}

function channel(t) {
  var s = String(t);
  if (s === 'SHOPPING' || s === '4') return CHANNEL.SHOPPING;
  if (s === 'PERFORMANCE_MAX' || s === '10') return CHANNEL.PERFORMANCE_MAX;
  return CHANNEL.SEARCH;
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

function show(lr) {
  return lr === null ? 'n/a' : String(r2(lr));
}

function money(cost, conv, cur) {
  return conv > 0 ? cur + ' ' + r2(cost / conv) : 'n/a';
}

function pct(x) {
  return Math.round(x * 1000) / 10 + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
