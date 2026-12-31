/**
 * Unknown Search Terms Share: a free Google Ads script by kampaio.com
 *
 * What it does: shows how much of each campaign the search terms report
 * does not show you. Google leaves out search terms with too little query
 * activity, for privacy. The clicks, cost and conversions of those searches
 * are still in the campaign totals, they just have no search term. This
 * script takes each campaign's totals on Google Search and Search partners,
 * subtracts the sum of all its rows in the search terms report and writes
 * the difference to a Google Sheet: hidden clicks, hidden cost, hidden
 * conversions and hidden conversion value, per campaign and for the
 * account, plus a History tab with one row per run. Search and Shopping
 * campaigns are read from search_term_view; Performance Max can be added
 * with INCLUDE_PMAX (campaign_search_term_view, compared with the campaign's
 * Search and Search partners part only). If you set EMAIL, you get an email
 * when the hidden share of cost is above ALERT_HIDDEN_COST_SHARE.
 *
 * What it changes in your account: nothing. It only reads reports, writes
 * to a spreadsheet and sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly or Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the alert (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // the last N days, ending yesterday
var INCLUDE_SHOPPING = true;          // true = Shopping campaigns too; false = Search campaigns only
var INCLUDE_PMAX = false;             // true = Performance Max too, compared with its Search and Search partners part only (see the page)
var ALERT_HIDDEN_COST_SHARE = 0.3;    // email when the hidden share of cost is above this (0.3 = 30%), for the account or a campaign; rule of thumb, not a Google number
var MIN_CAMPAIGN_COST = 50;           // a campaign can trigger the email only with at least this cost in the period (account currency); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var CHANNEL = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };
var SEARCH_NETWORKS = { SEARCH: true, SEARCH_PARTNERS: true, '2': true, '3': true }; // enum as text or as number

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
  var scope = allTypes.map(function (t) { return CHANNEL[t]; }).join(', ');

  // 1. Campaign totals, split by network: only Google Search and Search partners can have search terms.
  var camps = {}; // campaign id -> totals
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.advertising_channel_type, segments.ad_network_type, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign WHERE campaign.advertising_channel_type IN ('" +
    allTypes.join("','") + "') AND " + dates + " AND metrics.impressions > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var c = camp(camps, r.campaign);
    if (SEARCH_NETWORKS[String(r.segments.adNetworkType)]) {
      addTo(c.total, r.metrics);
    } else {
      c.otherCost += Number(r.metrics.costMicros) / 1e6;
    }
  }

  // 2. Search terms report of Search (and Shopping): one row per search term, ad group and match type; all of them are added up.
  var termRows = 0;
  rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.advertising_channel_type, metrics.clicks, metrics.cost_micros, metrics.conversions, " +
    "metrics.conversions_value FROM search_term_view WHERE campaign.advertising_channel_type IN ('" + types.join("','") + "') AND " +
    dates + " AND metrics.clicks > 0");
  while (rows.hasNext()) {
    r = rows.next();
    if (!keep(r.campaign.name)) continue;
    c = camp(camps, r.campaign);
    addTo(c.shown, r.metrics);
    c.rows++;
    termRows++;
  }

  // 3. Performance Max search terms, per campaign (optional).
  if (INCLUDE_PMAX) {
    rows = AdsApp.search(
      "SELECT campaign.id, campaign.name, campaign.advertising_channel_type, metrics.clicks, metrics.cost_micros, metrics.conversions, " +
      "metrics.conversions_value FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " +
      dates + " AND metrics.clicks > 0");
    while (rows.hasNext()) {
      r = rows.next();
      if (!keep(r.campaign.name)) continue;
      c = camp(camps, r.campaign);
      addTo(c.shown, r.metrics);
      c.rows++;
      termRows++;
    }
  }

  // 4. Hidden = campaign total on search networks minus the sum of the search terms report.
  var list = values(camps).filter(function (x) { return x.total.clicks > 0 || x.total.cost > 0 || x.shown.clicks > 0; });
  list.forEach(function (x) { x.hidden = hide(x.total, x.shown); });
  list.sort(function (a, b) { return b.hidden.cost - a.hidden.cost || b.total.cost - a.total.cost; });
  var acc = { name: 'Account total', channel: scope, total: zero(), shown: zero(), otherCost: 0, rows: termRows };
  list.forEach(function (x) {
    ['clicks', 'cost', 'conv', 'value'].forEach(function (k) {
      acc.total[k] += x.total[k];
      acc.shown[k] += x.shown[k];
    });
    acc.otherCost += x.otherCost;
  });
  acc.hidden = hide(acc.total, acc.shown);

  Logger.log('Period ' + from + ' to ' + to + ' (' + scope + '). Campaigns: ' + list.length + '. Search term rows read: ' + termRows + '.');
  if (!acc.total.cost && !acc.total.clicks) {
    Logger.log('No clicks or cost in these campaigns in this period: nothing to compare. No sheet, no email.');
    return;
  }
  Logger.log('Hidden from the search terms report: ' + acc.hidden.clicks + ' of ' + acc.total.clicks + ' clicks (' + share(acc.hidden.clicks, acc.total.clicks) +
    '), ' + cur + ' ' + r2(acc.hidden.cost) + ' of ' + cur + ' ' + r2(acc.total.cost) + ' cost (' + share(acc.hidden.cost, acc.total.cost) +
    '), ' + r2(acc.hidden.conv) + ' of ' + r2(acc.total.conv) + ' conversions (' + share(acc.hidden.conv, acc.total.conv) + ').');

  // 5. Spreadsheet: Summary (campaigns + account total) and History (one row per run).
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Unknown Search Terms Share: ' + account.getName());
  var head = ['Campaign', 'Type', 'Clicks', 'Clicks in search terms', 'Hidden clicks', 'Hidden clicks %',
    'Cost (' + cur + ')', 'Cost in search terms (' + cur + ')', 'Hidden cost (' + cur + ')', 'Hidden cost %',
    'Conversions', 'Conversions in search terms', 'Hidden conversions', 'Hidden conversions %',
    'Conv. value (' + cur + ')', 'Conv. value in search terms (' + cur + ')', 'Hidden conv. value (' + cur + ')', 'Hidden conv. value %',
    'CPC of shown clicks (' + cur + ')', 'CPC of hidden clicks (' + cur + ')', 'Search term rows',
    'Cost on other networks (' + cur + ', not compared)', 'Note'];
  write(ss, 'Summary', [head].concat(list.map(line), [line(acc)]));
  var histHead = ['Run date', 'Period', 'Campaign types', 'Clicks', 'Hidden clicks %', 'Cost (' + cur + ')', 'Hidden cost (' + cur + ')',
    'Hidden cost %', 'Conversions', 'Hidden conversions %', 'Hidden conv. value %'];
  var histLine = [to, from + ' to ' + to, scope, acc.total.clicks, share(acc.hidden.clicks, acc.total.clicks), r2(acc.total.cost),
    r2(acc.hidden.cost), share(acc.hidden.cost, acc.total.cost), r2(acc.total.conv), share(acc.hidden.conv, acc.total.conv),
    share(acc.hidden.value, acc.total.value)];
  var hist = ss.getSheetByName('History') || ss.insertSheet('History');
  var old = hist.getLastRow() > 1 ? hist.getRange(2, 1, hist.getLastRow() - 1, histHead.length).getValues() : [];
  old = old.filter(function (o) { return String(o[0]) !== to; }); // a second run on the same day replaces its row
  write(ss, 'History', [histHead].concat(old, [histLine]));
  Logger.log('Spreadsheet: ' + ss.getUrl());

  // 6. Email when the hidden share of cost is above the setting.
  var over = list.filter(function (x) {
    return x.total.cost >= MIN_CAMPAIGN_COST && x.hidden.cost / x.total.cost > ALERT_HIDDEN_COST_SHARE;
  });
  var accOver = acc.total.cost > 0 && acc.hidden.cost / acc.total.cost > ALERT_HIDDEN_COST_SHARE;
  if (!accOver && !over.length) {
    Logger.log('OK: hidden share of cost is not above ' + pct(ALERT_HIDDEN_COST_SHARE) + ' for the account or any campaign with ' +
      cur + ' ' + MIN_CAMPAIGN_COST + '+ cost. No email.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + from + ' to ' + to + ', campaign types: ' + scope + '.\n\n' +
    'What the search terms report does not show (account):\n' +
    '  Clicks: ' + acc.hidden.clicks + ' of ' + acc.total.clicks + ' (' + share(acc.hidden.clicks, acc.total.clicks) + ')\n' +
    '  Cost: ' + cur + ' ' + r2(acc.hidden.cost) + ' of ' + cur + ' ' + r2(acc.total.cost) + ' (' + share(acc.hidden.cost, acc.total.cost) + ')\n' +
    '  Conversions: ' + r2(acc.hidden.conv) + ' of ' + r2(acc.total.conv) + ' (' + share(acc.hidden.conv, acc.total.conv) + ')\n' +
    '  Conversion value: ' + cur + ' ' + r2(acc.hidden.value) + ' of ' + cur + ' ' + r2(acc.total.value) + ' (' + share(acc.hidden.value, acc.total.value) + ')\n\n' +
    (over.length
      ? 'Campaigns with more than ' + pct(ALERT_HIDDEN_COST_SHARE) + ' of cost hidden (' + cur + ' ' + MIN_CAMPAIGN_COST + '+ cost), most hidden cost first:\n' +
        over.slice(0, 15).map(function (x) {
          return '  ' + x.name + ' (' + x.channel + '): ' + cur + ' ' + r2(x.hidden.cost) + ' of ' + cur + ' ' + r2(x.total.cost) + ' hidden (' +
            share(x.hidden.cost, x.total.cost) + '), ' + x.hidden.clicks + ' of ' + x.total.clicks + ' clicks, ' + r2(x.hidden.conv) + ' of ' +
            r2(x.total.conv) + ' conversions';
        }).join('\n') + '\n\n'
      : 'No single campaign with ' + cur + ' ' + MIN_CAMPAIGN_COST + '+ cost is above ' + pct(ALERT_HIDDEN_COST_SHARE) + '; the account total is.\n\n') +
    'Google leaves out search terms with too little query activity, for privacy. Their clicks, cost and conversions are in the totals above.\n' +
    'Nothing was changed in the account. Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) {
    MailApp.sendEmail(EMAIL, 'Search terms report hides ' + share(acc.hidden.cost, acc.total.cost) + ' of cost in ' + account.getName(), body);
  }
}

/** One campaign's totals, created on first sight, keyed by campaign id (two campaigns can have the same name). */
function camp(camps, c) {
  var id = String(c.id);
  return camps[id] || (camps[id] = { name: String(c.name), channel: channel(c.advertisingChannelType), total: zero(), shown: zero(), otherCost: 0, rows: 0 });
}

function zero() {
  return { clicks: 0, cost: 0, conv: 0, value: 0 };
}

function addTo(t, m) {
  t.clicks += Number(m.clicks);
  t.cost += Number(m.costMicros) / 1e6;
  t.conv += Number(m.conversions);
  t.value += Number(m.conversionsValue);
}

/** Total minus shown. Below 0 is set to 0 and noted (the two reports can be a few cents apart, or a day apart while data comes in). */
function hide(total, shown) {
  var h = { note: '' };
  ['clicks', 'cost', 'conv', 'value'].forEach(function (k) {
    var d = total[k] - shown[k];
    if (Math.abs(d) < 0.005) d = 0;
    if (d < 0) {
      h.note = 'search terms show more than the campaign total; hidden set to 0';
      d = 0;
    }
    h[k] = k === 'clicks' ? Math.round(d) : d;
  });
  return h;
}

function line(x) {
  var h = x.hidden;
  return [x.name, x.channel, x.total.clicks, x.shown.clicks, h.clicks, share(h.clicks, x.total.clicks),
    r2(x.total.cost), r2(x.shown.cost), r2(h.cost), share(h.cost, x.total.cost),
    r2(x.total.conv), r2(x.shown.conv), r2(h.conv), share(h.conv, x.total.conv),
    r2(x.total.value), r2(x.shown.value), r2(h.value), share(h.value, x.total.value),
    x.shown.clicks ? r2(x.shown.cost / x.shown.clicks) : '', h.clicks ? r2(h.cost / h.clicks) : '', x.rows,
    r2(x.otherCost), h.note || (x.rows ? '' : 'no search term rows in the period')];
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

function share(part, total) {
  return total > 0 ? pct(part / total) : '';
}

function pct(x) {
  return Math.round(x * 1000) / 10 + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
