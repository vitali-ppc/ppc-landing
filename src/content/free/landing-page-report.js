/**
 * Landing Page Report: a free Google Ads script by kampaio.com
 *
 * What it does: adds up the last 30 days of every enabled campaign by the
 * landing page (the final URL, before tracking parameters are added),
 * across Search, Shopping, Performance Max and the other campaign types.
 * By default it groups URLs by their path, so "/products/x?variant=1" and
 * "/products/x?variant=2" count as one page (setting GROUP_BY_PATH). It
 * writes one Google Sheet: per page the clicks, impressions, cost,
 * conversions, conversion rate, CPA, conversion value and ROAS, the
 * campaigns that sent traffic there, and Google's mobile speed score,
 * mobile-friendly click rate and valid AMP click rate where Google reports
 * them. A "Flags" tab lists pages that spent at least MIN_COST with no
 * conversions, pages whose conversion rate is far below the account average,
 * pages with a low mobile speed score and pages with a low mobile-friendly
 * click rate. Optionally it emails you the flags.
 *
 * It does not open your pages. To find pages that answer 404 or lose the
 * gclid, use our Link Checker script.
 *
 * What it changes in your account: nothing. It only reads stats, writes to a
 * spreadsheet and sends an email. It never touches ads, URLs, bids or
 * budgets. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the flags (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var GROUP_BY_PATH = true;             // true = one row per page without "?..." and "#..." (variants and tracking parameters together); false = one row per exact URL
var MIN_COST = 50;                    // a page with no conversions is flagged once it spent at least this much (account currency); rule of thumb, not a Google number
var MIN_CLICKS = 100;                 // a page is judged on conversion rate only with at least this many clicks; rule of thumb, not a Google number
var CONV_RATE_RATIO = 0.5;            // flag a page whose conversion rate is at most half (0.5 times) the account average; rule of thumb, not a Google number
var MAX_SLOW_SPEED = 4;               // flag a page whose mobile speed score (1 to 10) is this or lower; rule of thumb, not a Google number
var MIN_MOBILE_FRIENDLY = 90;         // flag a page where less than 90% of mobile clicks go to a mobile-friendly page (only when Google reports it); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var data = readPages(from, to);
  if (!data.list.length) {
    Logger.log('No landing page with impressions from ' + from + ' to ' + to + ' in the enabled campaigns read. Nothing saved.');
    return;
  }
  var total = data.total;
  var accRate = total.clicks ? total.conv / total.clicks : 0;
  var pages = data.list;
  pages.forEach(function (p) { p.why = flagReasons(p, accRate); });
  pages.sort(function (a, b) { return b.s.cost - a.s.cost; });
  var flags = pages.filter(function (p) { return p.why.length; });

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur + ', ' +
    (GROUP_BY_PATH ? 'URLs grouped by path (without "?" and "#" parts)' : 'one row per exact URL');
  var cols = ['Landing page', 'URLs in this row', 'Campaigns', 'Impressions', 'Clicks', 'Cost', 'Share of cost', 'Conversions', 'Conv. rate',
    'Conv. rate vs account', 'CPA', 'Conv. value', 'ROAS', 'Mobile speed score', 'Mobile-friendly clicks', 'Valid AMP clicks', 'Flags'];
  var W = cols.length;
  var note = 'Nothing was changed in the account. Account conversion rate ' + pct(accRate) + ' (' + r2(total.conv) + ' conversions / ' +
    total.clicks + ' clicks). Empty speed, mobile-friendly or AMP cell = Google reported no value for that page.';

  var pageSheet = [[head].concat(blank(W - 1)), [note].concat(blank(W - 1)),
    ['Pages: ' + pages.length + ' (' + data.urls + ' URLs, ' + data.n + ' rows). Campaigns: ' + data.campaigns + '. Cost ' + r2(total.cost) +
      ', conversions ' + r2(total.conv) + ', value ' + r2(total.value) + '.'].concat(blank(W - 1)), cols];
  pages.forEach(function (p) { pageSheet.push(rowOf(p, total, accRate)); });

  var flagSheet = [[head].concat(blank(W - 1)),
    ['Flags: cost ' + MIN_COST + '+ and no conversions; ' + MIN_CLICKS + '+ clicks and a conversion rate ' + CONV_RATE_RATIO +
      'x the account average or lower; mobile speed score ' + MAX_SLOW_SPEED + ' or lower; mobile-friendly clicks under ' + MIN_MOBILE_FRIENDLY +
      '%. Rules of thumb, not Google numbers. Nothing was changed.'].concat(blank(W - 1)),
    ['Flagged: ' + flags.length + ' pages, cost ' + r2(sumCost(flags)) + ' ' + cur + ' (' + share(sumCost(flags), total.cost) + ' of all cost).'].concat(blank(W - 1)),
    cols];
  flags.forEach(function (p) { flagSheet.push(rowOf(p, total, accRate)); });
  if (!flags.length) flagSheet.push(['No page passed the limits.'].concat(blank(W - 1)));

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Landing page report: ' + account.getName());
  write(ss, 'Pages', pageSheet);
  write(ss, 'Flags', flagSheet);

  var speedPages = pages.filter(function (p) { return p.speed.w; }).length;
  var mfPages = pages.filter(function (p) { return p.mf.w; }).length;
  Logger.log(head);
  Logger.log('Rows: ' + data.n + ', URLs: ' + data.urls + ', pages: ' + pages.length + ', campaigns: ' + data.campaigns + '. Cost ' + r2(total.cost) +
    ', conversions ' + r2(total.conv) + ', account conversion rate ' + pct(accRate) + '.');
  Logger.log('Pages with a mobile speed score: ' + speedPages + '. Pages with a mobile-friendly click rate: ' + mfPages + '.');
  Logger.log('Flagged: ' + flags.length + ' (cost ' + r2(sumCost(flags)) + ').');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!flags.length) {
    Logger.log('OK: no page passed the limits.');
    return;
  }
  var body = head + '\n\nAccount conversion rate: ' + pct(accRate) + '.\n\nFlagged pages (' + flags.length + ', cost ' + cur + ' ' + r2(sumCost(flags)) + '):\n' +
    flags.slice(0, 20).map(function (p) {
      return '  ' + p.key + '\n    cost ' + cur + ' ' + r2(p.s.cost) + ', ' + p.s.clicks + ' clicks, ' + r2(p.s.conv) + ' conv.: ' + p.why.join('; ');
    }).join('\n') + (flags.length > 20 ? '\n  ... and ' + (flags.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Open each page on a phone before you change anything.\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Landing page report: ' + flags.length + ' page' + (flags.length === 1 ? '' : 's') + ' to look at in ' +
    account.getName(), body);
}

/** Stats from landing_page_view, added up per page. */
function readPages(from, to) {
  var byKey = {}, list = [], urls = {}, camps = {}, n = 0, total = empty();
  var res = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, landing_page_view.unexpanded_final_url, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value, " +
    "metrics.speed_score, metrics.mobile_friendly_clicks_percentage, metrics.valid_accelerated_mobile_pages_clicks_percentage " +
    "FROM landing_page_view WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (res.hasNext()) {
    var r = res.next();
    var name = String(r.campaign.name);
    if (!wanted(name)) continue;
    var url = String(r.landingPageView.unexpandedFinalUrl || '');
    var key = pageKey(url);
    var p = byKey[key];
    if (!p) {
      p = byKey[key] = { key: key, s: empty(), urls: {}, camps: {}, speed: avg(), mf: avg(), amp: avg(), why: [] };
      list.push(p);
    }
    var m = r.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    add(p.s, s);
    add(total, s);
    p.urls[url] = 1;
    p.camps[name] = 1;
    urls[url] = 1;
    camps[String(r.campaign.id)] = 1;
    // 0 means "no value" here: the speed score runs from 1 to 10, and a page Google did not measure comes back as 0.
    var w = s.clicks || 1;
    var speed = Number(m.speedScore) || 0;
    if (speed > 0) addAvg(p.speed, speed, w);
    var mf = asPct(m.mobileFriendlyClicksPercentage);
    if (mf > 0) addAvg(p.mf, mf, w);
    var amp = asPct(m.validAcceleratedMobilePagesClicksPercentage);
    if (amp > 0) addAvg(p.amp, amp, w);
    n++;
  }
  return { list: list, total: total, n: n, urls: Object.keys(urls).length, campaigns: Object.keys(camps).length };
}

/** The page a URL belongs to: the path without "?..." and "#..." when GROUP_BY_PATH is on. */
function pageKey(url) {
  if (!url) return '(no URL reported)';
  if (!GROUP_BY_PATH) return url;
  var u = url.split('#')[0].split('?')[0];
  var m = u.match(/^(https?:\/\/)([^\/]+)(.*)$/i);
  if (!m) return u;
  var path = m[3] || '/';
  if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
  return m[1].toLowerCase() + m[2].toLowerCase() + path;
}

/** Why a page is flagged; empty list = not flagged. */
function flagReasons(p, accRate) {
  var s = p.s, why = [];
  if (s.cost >= MIN_COST && !s.conv) why.push('cost ' + r2(s.cost) + ', no conversions');
  if (s.clicks >= MIN_CLICKS && s.conv && accRate) {
    var ratio = s.conv / s.clicks / accRate;
    if (ratio <= CONV_RATE_RATIO) why.push('conv. rate ' + pct(s.conv / s.clicks) + ', ' + r2(ratio) + 'x the account ' + pct(accRate));
  }
  if (p.speed.w && val(p.speed) <= MAX_SLOW_SPEED) why.push('mobile speed score ' + r1(val(p.speed)) + ' of 10');
  if (p.mf.w && val(p.mf) < MIN_MOBILE_FRIENDLY) why.push('mobile-friendly clicks ' + r1(val(p.mf)) + '%');
  return why;
}

function rowOf(p, total, accRate) {
  var s = p.s;
  var camps = Object.keys(p.camps);
  return [p.key, Object.keys(p.urls).length, camps.join(', '), s.impr, s.clicks, r2(s.cost), share(s.cost, total.cost), r2(s.conv),
    s.clicks ? pct(s.conv / s.clicks) : '', s.clicks && accRate ? r2(s.conv / s.clicks / accRate) : '', s.conv ? r2(s.cost / s.conv) : '',
    r2(s.value), s.cost && s.value ? r2(s.value / s.cost) : '', p.speed.w ? r1(val(p.speed)) : '', p.mf.w ? r1(val(p.mf)) + '%' : '',
    p.amp.w ? r1(val(p.amp)) + '%' : '', p.why.join('; ')];
}

/** Percentage fields: accept 0 to 1 (share) or 0 to 100 (percent). */
function asPct(x) {
  var v = Number(x) || 0;
  return v > 0 && v <= 1 ? v * 100 : v;
}

function avg() { return { sum: 0, w: 0 }; }
function addAvg(a, v, w) { a.sum += v * w; a.w += w; }
function val(a) { return a.w ? a.sum / a.w : 0; }
function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.impr += b.impr; a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
function sumCost(list) { var t = 0; list.forEach(function (p) { t += p.s.cost; }); return t; }
function share(x, t) { return t ? r1(100 * x / t) + '%' : ''; }
function pct(x) { return (Math.round(x * 10000) / 100) + '%'; }
function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(4);
  var blankSheet = ss.getSheetByName('Sheet1');
  if (blankSheet && ss.getSheets().length > 1 && blankSheet.getLastRow() === 0) ss.deleteSheet(blankSheet);
  return sh;
}

function r1(x) { return Math.round(x * 10) / 10; }
function r2(x) { return Math.round(x * 100) / 100; }
