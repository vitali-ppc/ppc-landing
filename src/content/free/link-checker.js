/**
 * Link Checker: a free Google Ads script by kampaio.com
 *
 * What it does: every day it collects the final URLs of your enabled ads,
 * keywords and sitelinks, puts the ones that spent the most in the last
 * 30 days first, and opens each page. It emails you when a page is broken
 * (4xx, 5xx, no answer), when a redirect drops your URL parameters
 * (gclid, utm_...) or sends the visitor to another domain, and, if you
 * ask for it, when a page shows a text like "out of stock".
 *
 * What it changes in your account: nothing. It only reads ads, keywords,
 * sitelinks and cost, opens your pages and sends one email.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var MAX_URLS = 300;                     // check at most this many URLs per run, most spent first
var FAILURE_TEXTS = [];                 // e.g. ['out of stock', 'sold out']: flag pages that show these words (empty = off)
var TEST_PARAM = 'gclid=kampaio-link-check'; // added to each URL to see if redirects keep it ('' = off)
var CHECK_SITELINKS = true;             // also check sitelink URLs (campaign, ad group and account level)
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var DAYS = 30;           // cost window used to order the URLs
var MAX_REDIRECTS = 5;   // follow at most this many redirects per URL
var STOP_SECONDS = 120;  // stop checking when fewer seconds than this are left of the 30-minute limit

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var urls = collectUrls();
  var cost = readCost(from, to);
  var list = Object.keys(urls).map(function (u) {
    var x = urls[u];
    x.url = u;
    x.cost = cost[u] || cost[trimSlash(u)] || 0;
    return x;
  }).sort(function (a, b) { return b.cost - a.cost || b.uses - a.uses; });

  if (!list.length) {
    Logger.log('No final URLs found in enabled ads, keywords or sitelinks of the selected campaigns.');
    return;
  }

  var problems = [];
  var checked = 0;
  var total = Math.min(list.length, MAX_URLS);
  for (var i = 0; i < total; i++) {
    if (AdsApp.getExecutionInfo().getRemainingTime() < STOP_SECONDS) break;
    var found = checkUrl(list[i].url);
    checked++;
    if (found.length) problems.push({ item: list[i], found: found });
  }

  var head = 'Checked ' + checked + ' of ' + list.length + ' unique URLs, most spent first (cost ' + from + ' to ' + to + ').';
  if (checked < list.length) {
    head += checked < total
      ? ' Stopped early: the 30-minute script limit was close.'
      : ' The rest is above MAX_URLS (' + MAX_URLS + ').';
  }
  if (!problems.length) {
    Logger.log((checked < list.length ? 'OK so far' : 'OK') + ': no broken pages, lost parameters or failure texts. ' + head);
    return;
  }

  var groups = [['error', 'Broken pages'], ['redirect', 'Redirects that lose parameters or leave your domain'], ['text', 'Pages that show a failure text']];
  var parts = [];
  groups.forEach(function (g) {
    var rows = problems.filter(function (p) { return p.found.some(function (f) { return f.kind === g[0]; }); });
    if (!rows.length) return;
    parts.push(g[1] + ' (' + rows.length + ')\n' + rows.map(function (p) {
      var it = p.item;
      var what = p.found.filter(function (f) { return f.kind === g[0]; }).map(function (f) { return f.detail; }).join('; ');
      var used = [];
      if (it.ads) used.push(it.ads + ' ad(s)');
      if (it.keywords) used.push(it.keywords + ' keyword(s)');
      if (it.sitelinks) used.push(it.sitelinks + ' sitelink(s)');
      return '  ' + it.url + '\n    ' + what +
        '\n    Used by ' + used.join(', ') + ' in: ' + Object.keys(it.campaigns).join(', ') +
        '\n    Cost last ' + DAYS + ' days: ' + cur + ' ' + it.cost.toFixed(2);
    }).join('\n\n'));
  });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    parts.join('\n\n') +
    (TEST_PARAM ? '\n\nEach URL was opened with "' + TEST_PARAM + '" added, to see whether redirects keep parameters like gclid.' : '') +
    '\nCost comes from the landing page report; sitelink-only URLs often show 0.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Link checker: ' + problems.length + ' URL(s) with problems in ' + account.getName(), body);
}

/** Unique final URLs of enabled ads, keywords and sitelinks, with who uses them. */
function collectUrls() {
  var out = {};
  function add(urlList, campaign, type) {
    (urlList || []).forEach(function (u) {
      if (!u) return;
      if (u.indexOf('{') !== -1) { Logger.log('Skipped (ValueTrack in final URL): ' + u); return; }
      var x = out[u] || (out[u] = { ads: 0, keywords: 0, sitelinks: 0, uses: 0, campaigns: {} });
      x[type]++;
      x.uses++;
      x.campaigns[campaign] = true;
    });
  }
  function wanted(name) {
    var n = String(name).toLowerCase();
    if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
    if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
    return true;
  }
  var r, rows;

  rows = AdsApp.search(
    "SELECT campaign.name, ad_group_ad.ad.final_urls FROM ad_group_ad " +
    "WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_ad.status = 'ENABLED'");
  while (rows.hasNext()) {
    r = rows.next();
    if (wanted(r.campaign.name)) add(r.adGroupAd.ad.finalUrls, r.campaign.name, 'ads');
  }

  rows = AdsApp.search(
    "SELECT campaign.name, ad_group_criterion.final_urls FROM ad_group_criterion " +
    "WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_criterion.status = 'ENABLED' " +
    "AND ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = FALSE");
  while (rows.hasNext()) {
    r = rows.next();
    if (wanted(r.campaign.name)) add(r.adGroupCriterion.finalUrls, r.campaign.name, 'keywords');
  }

  if (!CHECK_SITELINKS) return out;

  // campaign.status must be in SELECT here: campaign is a segmenting resource for these views
  rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, asset.final_urls FROM campaign_asset " +
    "WHERE campaign.status = 'ENABLED' AND campaign_asset.status = 'ENABLED' AND campaign_asset.field_type = 'SITELINK'");
  while (rows.hasNext()) {
    r = rows.next();
    if (wanted(r.campaign.name)) add(r.asset.finalUrls, r.campaign.name, 'sitelinks');
  }

  rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, ad_group.status, asset.final_urls FROM ad_group_asset " +
    "WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_asset.status = 'ENABLED' " +
    "AND ad_group_asset.field_type = 'SITELINK'");
  while (rows.hasNext()) {
    r = rows.next();
    if (wanted(r.campaign.name)) add(r.asset.finalUrls, r.campaign.name, 'sitelinks');
  }

  // account-level sitelinks have no campaign; they are skipped when a campaign name filter is set
  if (!CAMPAIGN_NAME_CONTAINS) {
    rows = AdsApp.search(
      "SELECT asset.final_urls FROM customer_asset " +
      "WHERE customer_asset.status = 'ENABLED' AND customer_asset.field_type = 'SITELINK'");
    while (rows.hasNext()) {
      r = rows.next();
      add(r.asset.finalUrls, '(account level)', 'sitelinks');
    }
  }
  return out;
}

/** Cost per final URL over the period, from the landing page report. */
function readCost(from, to) {
  var out = {};
  var rows = AdsApp.search(
    "SELECT campaign.status, landing_page_view.unexpanded_final_url, metrics.cost_micros FROM landing_page_view " +
    "WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var u = r.landingPageView.unexpandedFinalUrl;
    var c = Number(r.metrics.costMicros) / 1e6;
    out[u] = (out[u] || 0) + c;
    var t = trimSlash(u);
    if (t !== u) out[t] = (out[t] || 0) + c;
  }
  return out;
}

/** Opens one URL, follows redirects by hand, returns a list of problems (empty = fine). */
function checkUrl(url) {
  var start = TEST_PARAM ? addParam(url, TEST_PARAM) : url;
  var current = start;
  var hops = [];
  var resp, code;
  for (var i = 0; i <= MAX_REDIRECTS; i++) {
    try {
      resp = UrlFetchApp.fetch(current, { muteHttpExceptions: true, followRedirects: false });
    } catch (e) {
      return [{ kind: 'error', detail: 'No answer: ' + e.message + chain(hops) }];
    }
    code = resp.getResponseCode();
    if (code >= 300 && code < 400) {
      var loc = header(resp, 'Location');
      if (!loc) return [{ kind: 'error', detail: 'HTTP ' + code + ' redirect without a target' + chain(hops) }];
      var next = resolve(current, loc);
      hops.push(code + ' to ' + next);
      current = next;
      continue;
    }
    break;
  }
  if (code >= 300 && code < 400) return [{ kind: 'error', detail: 'More than ' + MAX_REDIRECTS + ' redirects' + chain(hops) }];
  if (code >= 400 || code < 200) return [{ kind: 'error', detail: 'HTTP ' + code + chain(hops) }];

  var out = [];
  if (hops.length) {
    var lost = paramNames(start).filter(function (n) { return paramNames(current).indexOf(n) === -1; });
    if (lost.length) out.push({ kind: 'redirect', detail: 'Redirect drops ' + lost.join(', ') + chain(hops) });
    if (host(current) !== host(start)) out.push({ kind: 'redirect', detail: 'Redirect leaves ' + host(start) + ' for ' + host(current) + chain(hops) });
  }
  if (FAILURE_TEXTS.length) {
    var body = resp.getContentText().toLowerCase();
    var hit = FAILURE_TEXTS.filter(function (t) { return body.indexOf(String(t).toLowerCase()) !== -1; });
    if (hit.length) out.push({ kind: 'text', detail: 'Page shows "' + hit.join('", "') + '"' });
  }
  return out;
}

function chain(hops) { return hops.length ? ' (redirects: ' + hops.join(' > ') + ')' : ''; }

function header(resp, name) {
  var h = resp.getAllHeaders();
  for (var k in h) {
    if (k.toLowerCase() === name.toLowerCase()) return [].concat(h[k])[0];
  }
  return '';
}

function addParam(url, param) {
  var hash = '';
  var i = url.indexOf('#');
  if (i !== -1) { hash = url.slice(i); url = url.slice(0, i); }
  return url + (url.indexOf('?') === -1 ? '?' : '&') + param + hash;
}

function paramNames(url) {
  var q = url.split('#')[0].split('?')[1];
  if (!q) return [];
  return q.split('&').map(function (p) { return decodeURIComponent(p.split('=')[0]).toLowerCase(); })
    .filter(function (n) { return n; });
}

function host(url) {
  var m = /^[a-z]+:\/\/([^\/?#:]+)/i.exec(url);
  return m ? m[1].toLowerCase().replace(/^www\./, '') : '';
}

function resolve(base, loc) {
  if (/^[a-z]+:\/\//i.test(loc)) return loc;
  var m = /^([a-z]+:)\/\/[^\/?#]+/i.exec(base);
  if (loc.indexOf('//') === 0) return m[1] + loc;
  if (loc.charAt(0) === '/') return m[0] + loc;
  var path = base.split('#')[0].split('?')[0];
  return path.slice(0, path.lastIndexOf('/') + 1) + loc;
}

function trimSlash(u) { return u.replace(/\/+$/, ''); }
