/**
 * High CPC Alert: a free Google Ads script by kampaio.com
 *
 * What it does: every morning it compares yesterday's average CPC of each
 * keyword (and each search term) in your enabled Search campaigns with the
 * same keyword's own average CPC over the 30 days before. If a keyword got
 * much more expensive and it cost real money, it emails you the list, sorted
 * by how much more you paid than usual, with the bid strategy of the campaign.
 *
 * What it changes in your account: nothing. It only reads keyword and search
 * term stats and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily, in the morning.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';         // where to send the alert (comma-separate several)
var CPC_MULTIPLIER = 2;                // alert when yesterday's CPC is at least this many times the usual CPC
var MIN_CLICKS = 5;                    // ignore keywords with fewer clicks than this yesterday
var MIN_COST = 10;                     // ignore keywords that cost less than this yesterday (account currency)
var MAX_CPC = 0;                       // optional hard limit: alert on any keyword whose CPC yesterday was above this (same minimums apply). 0 = off
var MIN_HISTORY_CLICKS = 10;           // fewer clicks than this in the 30 days before = "no history" (only MAX_CPC applies)
var CHECK_SEARCH_TERMS = true;         // also check search terms, not only keywords
var CAMPAIGN_NAME_CONTAINS = '';       // only campaigns whose name contains this text. Empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text. Empty = skip none
var MAX_LINES = 30;                    // how many keywords and how many search terms to list in the email
// ------------------------------

var HISTORY_DAYS = 30; // the usual CPC = cost / clicks over the 30 days before yesterday

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) {
    return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd');
  }
  var yesterday = day(1);
  var from = day(1 + HISTORY_DAYS);

  var where = " WHERE campaign.status = 'ENABLED' AND campaign.advertising_channel_type = 'SEARCH'" +
    " AND metrics.clicks > 0 AND segments.date BETWEEN '" + from + "' AND '" + yesterday + "'";
  var common = 'campaign.id, campaign.name, campaign.bidding_strategy_type, ad_group.id, ad_group.name, segments.date, metrics.clicks, metrics.cost_micros';

  var kw = readStats(
    'SELECT ad_group_criterion.criterion_id, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, ' + common +
    ' FROM keyword_view' + where + ' AND ad_group_criterion.negative = FALSE',
    function (r) { return r.adGroup.id + '|' + r.adGroupCriterion.criterionId; },
    function (r) { return '[' + String(r.adGroupCriterion.keyword.matchType).toLowerCase() + '] ' + r.adGroupCriterion.keyword.text; },
    yesterday);
  var kwAlerts = findAlerts(kw);

  var stAlerts = [];
  if (CHECK_SEARCH_TERMS) {
    var st = readStats(
      'SELECT search_term_view.search_term, ' + common + ' FROM search_term_view' + where,
      function (r) { return r.adGroup.id + '|' + r.searchTermView.searchTerm; },
      function (r) { return r.searchTermView.searchTerm; },
      yesterday);
    stAlerts = findAlerts(st);
  }

  var head = 'Yesterday ' + yesterday + ' compared with ' + from + ' to ' + day(2) + '.';
  if (!kwAlerts.length && !stAlerts.length) {
    Logger.log('OK: no keyword or search term got more expensive than your limits. ' + head);
    return;
  }

  function money(x) { return cur + ' ' + x.toFixed(2); }
  function block(title, list) {
    if (!list.length) return '';
    var shown = list.slice(0, MAX_LINES);
    var lines = shown.map(function (a) {
      return a.label + '\n' +
        '  CPC yesterday ' + money(a.cpc) + ' vs usual ' + (a.usual === null ? 'no history' : money(a.usual)) +
        (a.usual === null ? '' : ' (x' + (Math.round(a.cpc / a.usual * 10) / 10) + ')') +
        ', ' + a.clicks + ' clicks, cost ' + money(a.cost) + ', extra ' + money(a.extra) + '\n' +
        '  ' + a.campaign + ' > ' + a.adGroup + ' | bid strategy: ' + a.bidding + (a.why ? ' | ' + a.why : '');
    });
    var more = list.length > shown.length ? '\n... and ' + (list.length - shown.length) + ' more.' : '';
    return title + ' (' + list.length + ')\n\n' + lines.join('\n\n') + more + '\n\n';
  }
  var total = 0;
  kwAlerts.forEach(function (a) { total += a.extra; });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n' +
    'Extra cost on flagged keywords: ' + money(total) + '\n\n' +
    block('KEYWORDS', kwAlerts) + block('SEARCH TERMS', stAlerts) +
    'Usual CPC = cost / clicks of the same keyword (or search term in the same ad group) over the ' + HISTORY_DAYS + ' days before yesterday.' +
    '\nExtra = yesterday cost - yesterday clicks x usual CPC (with no history: x your MAX_CPC).' +
    '\nSearch terms overlap with keywords, so their extra cost is not added to the total.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'High CPC alert: ' + kwAlerts.length + ' keyword(s), ' + stAlerts.length + ' search term(s) in ' + account.getName(), body);
}

function campaignOk(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

/** Yesterday and history (clicks, cost) per keyword or search term. */
function readStats(query, keyOf, labelOf, yesterday) {
  var out = {};
  var rows = AdsApp.search(query);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!campaignOk(r.campaign.name)) continue;
    var key = keyOf(r);
    var x = out[key] || (out[key] = {
      label: labelOf(r), campaign: r.campaign.name, adGroup: r.adGroup.name,
      bidding: r.campaign.biddingStrategyType,
      y: { clicks: 0, cost: 0 }, h: { clicks: 0, cost: 0 }
    });
    var part = r.segments.date === yesterday ? x.y : x.h;
    part.clicks += Number(r.metrics.clicks);
    part.cost += Number(r.metrics.costMicros) / 1e6;
  }
  return out;
}

function findAlerts(stats) {
  var out = [];
  for (var key in stats) {
    var s = stats[key];
    if (!s.y.clicks) continue;
    var cpc = s.y.cost / s.y.clicks;
    var usual = s.h.clicks >= MIN_HISTORY_CLICKS ? s.h.cost / s.h.clicks : null;
    var big = s.y.clicks >= MIN_CLICKS && s.y.cost >= MIN_COST;
    var jump = usual !== null && usual > 0 && big && cpc >= CPC_MULTIPLIER * usual;
    var overMax = MAX_CPC > 0 && big && cpc > MAX_CPC;
    if (!jump && !overMax) continue;
    var base = usual !== null ? usual : MAX_CPC;
    out.push({
      label: s.label, campaign: s.campaign, adGroup: s.adGroup, bidding: s.bidding,
      clicks: s.y.clicks, cost: s.y.cost, cpc: cpc, usual: usual,
      extra: Math.max(0, s.y.cost - s.y.clicks * base),
      why: overMax ? 'above your MAX_CPC ' + MAX_CPC : ''
    });
  }
  return out.sort(function (a, b) { return b.extra - a.extra; });
}
