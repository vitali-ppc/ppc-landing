/**
 * Zero Impressions Alert: a free Google Ads script by kampaio.com
 *
 * What it does: every day it looks at the enabled campaigns, ad groups and
 * keywords that got 0 impressions over the last 7 days (you can change
 * the number of days). It compares them with the 7 days before, so the
 * email puts first what stopped showing ("had 1240 impressions before,
 * 0 now") and then what was at 0 in both periods. For each campaign it
 * adds the status and reasons Google gives, the budget and the bid
 * strategy; for each keyword, "rarely served" or "Disapproved" when
 * Google says so.
 *
 * What it changes in your account: nothing. It only reads campaigns,
 * ad groups, keywords and impressions, and sends one email.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var DAYS = 7;                           // look at the last N full days, and the N days before them
var CHECK_AD_GROUPS = true;             // also list ad groups with 0 impressions
var CHECK_KEYWORDS = true;              // also list keywords with 0 impressions
var SKIP_NEW_CAMPAIGNS = true;          // skip campaigns that started serving less than DAYS days ago
var MAX_LINES = 50;                     // show at most this many items per section of the email
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var IGNORE_REASONS = { UNKNOWN: true, UNSPECIFIED: true };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) { return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd'); }
  var nowFrom = day(DAYS), nowTo = day(1);
  var beforeFrom = day(2 * DAYS), beforeTo = day(DAYS + 1);

  // 1. Enabled campaigns, with the status Google gives them
  var campaigns = {};
  var skippedNew = [], skippedEnded = [];
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.advertising_channel_type, campaign.primary_status, " +
    "campaign.primary_status_reasons, campaign.bidding_strategy_type, campaign.start_date_time, campaign_budget.amount_micros " +
    "FROM campaign WHERE campaign.status = 'ENABLED'");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = r.campaign;
    if (!wanted(c.name)) continue;
    var start = String(c.startDateTime || '').slice(0, 10);
    if (c.primaryStatus === 'ENDED') { skippedEnded.push(c.name); continue; }
    if (SKIP_NEW_CAMPAIGNS && start && start > nowFrom) { skippedNew.push(c.name + ' (started ' + start + ')'); continue; }
    campaigns[c.resourceName] = {
      name: c.name,
      type: c.advertisingChannelType,
      status: c.primaryStatus,
      reasons: cleanReasons(c.primaryStatusReasons),
      bidding: c.biddingStrategyType,
      budget: r.campaignBudget && r.campaignBudget.amountMicros ? Number(r.campaignBudget.amountMicros) / 1e6 : null
    };
  }
  var campNow = impressions('campaign', 'campaign.resource_name', "campaign.status = 'ENABLED'", nowFrom, nowTo);
  var campBefore = impressions('campaign', 'campaign.resource_name', "campaign.status = 'ENABLED'", beforeFrom, beforeTo);
  var deadCampaigns = {};
  var found = { campaign: [], adGroup: [], keyword: [] };
  for (var key in campaigns) {
    if (campNow[key]) continue;
    deadCampaigns[key] = true;
    var cc = campaigns[key];
    found.campaign.push({ before: campBefore[key] || 0, label: cc.name, detail: campaignDetail(cc, cur) });
  }

  // 2. Enabled ad groups (only where the campaign itself still shows)
  var adGroups = {};
  if (CHECK_AD_GROUPS || CHECK_KEYWORDS) {
    rows = AdsApp.search(
      "SELECT ad_group.resource_name, ad_group.name, ad_group.primary_status, ad_group.primary_status_reasons, campaign.resource_name " +
      "FROM ad_group WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED'");
    while (rows.hasNext()) {
      var g = rows.next();
      if (!campaigns[g.campaign.resourceName]) continue;
      adGroups[g.adGroup.resourceName] = { name: g.adGroup.name, campaign: g.campaign.resourceName, status: g.adGroup.primaryStatus, reasons: cleanReasons(g.adGroup.primaryStatusReasons) };
    }
  }
  var deadGroups = {};
  if (CHECK_AD_GROUPS) {
    var agWhere = "campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED'";
    var agNow = impressions('ad_group', 'ad_group.resource_name', agWhere, nowFrom, nowTo);
    var agBefore = impressions('ad_group', 'ad_group.resource_name', agWhere, beforeFrom, beforeTo);
    for (var gk in adGroups) {
      var ag = adGroups[gk];
      if (agNow[gk] || deadCampaigns[ag.campaign]) continue;
      deadGroups[gk] = true;
      found.adGroup.push({ before: agBefore[gk] || 0, label: campaigns[ag.campaign].name + ' > ' + ag.name, detail: statusText(ag.status, ag.reasons) });
    }
  }

  // 3. Enabled keywords (only where the ad group and campaign still show)
  if (CHECK_KEYWORDS) {
    var kwWhere = "campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_criterion.status = 'ENABLED'";
    var kwNow = impressions('keyword_view', 'ad_group_criterion.resource_name', kwWhere, nowFrom, nowTo);
    var kwBefore = impressions('keyword_view', 'ad_group_criterion.resource_name', kwWhere, beforeFrom, beforeTo);
    rows = AdsApp.search(
      "SELECT ad_group_criterion.resource_name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
      "ad_group_criterion.system_serving_status, ad_group_criterion.approval_status, ad_group_criterion.primary_status, " +
      "ad_group_criterion.primary_status_reasons, ad_group.resource_name, campaign.resource_name " +
      "FROM ad_group_criterion WHERE " + kwWhere + " AND ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = FALSE");
    while (rows.hasNext()) {
      var k = rows.next();
      var crit = k.adGroupCriterion;
      var grp = adGroups[k.adGroup.resourceName];
      if (!grp || kwNow[crit.resourceName]) continue;
      if (deadCampaigns[grp.campaign] || deadGroups[k.adGroup.resourceName]) continue;
      found.keyword.push({
        before: kwBefore[crit.resourceName] || 0,
        label: campaigns[grp.campaign].name + ' > ' + grp.name + ' > ' + formatKeyword(crit.keyword.text, crit.keyword.matchType),
        detail: keywordDetail(crit)
      });
    }
  }

  var total = found.campaign.length + found.adGroup.length + found.keyword.length;
  var head = 'Last ' + DAYS + ' days: ' + nowFrom + ' to ' + nowTo + '. Before: ' + beforeFrom + ' to ' + beforeTo + '.';
  var notes = [];
  if (skippedNew.length) notes.push('Skipped as new (started less than ' + DAYS + ' days ago): ' + skippedNew.join(', '));
  if (skippedEnded.length) notes.push('Skipped as ended (end date passed): ' + skippedEnded.join(', '));
  if (!total) {
    Logger.log('OK: every enabled campaign' + (CHECK_AD_GROUPS ? ', ad group' : '') + (CHECK_KEYWORDS ? ' and keyword' : '') +
      ' in scope had impressions. ' + head + (notes.length ? '\n' + notes.join('\n') : ''));
    return;
  }

  var newly = [], still = [];
  [['campaign', 'Campaigns'], ['adGroup', 'Ad groups'], ['keyword', 'Keywords']].forEach(function (lvl) {
    var items = found[lvl[0]];
    var a = items.filter(function (i) { return i.before > 0; }).sort(function (x, y) { return y.before - x.before; });
    var b = items.filter(function (i) { return i.before === 0; });
    if (a.length) newly.push(section(lvl[1], a, true));
    if (b.length) still.push(section(lvl[1], b, false));
  });
  var nNew = 0;
  ['campaign', 'adGroup', 'keyword'].forEach(function (l) { nNew += found[l].filter(function (i) { return i.before > 0; }).length; });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    (newly.length ? 'STOPPED SHOWING (had impressions before, 0 now)\n\n' + newly.join('\n\n') + '\n\n' : '') +
    (still.length ? '0 IMPRESSIONS IN BOTH PERIODS\n\n' + still.join('\n\n') + '\n\n' : '') +
    (notes.length ? notes.join('\n') + '\n\n' : '') +
    'An ad group is listed only if its campaign still shows; a keyword only if its ad group and campaign still show.' +
    '\nWhere to look in Google Ads: Campaigns, Ad groups or Keywords page, the Status column (hover the status for the reason).' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Zero impressions: ' + nNew + ' stopped showing, ' + (total - nNew) + ' still at 0 in ' + account.getName(), body);
}

/** Impressions per item over the period. Items with 0 impressions are not returned by the API, so missing = 0. */
function impressions(from, idField, where, start, end) {
  var out = {};
  var rows = AdsApp.search(
    'SELECT ' + idField + ', metrics.impressions FROM ' + from + ' WHERE ' + where +
    " AND segments.date BETWEEN '" + start + "' AND '" + end + "' AND metrics.impressions > 0");
  var path = idField.split('.');
  var obj = path[0].replace(/_([a-z])/g, function (m, ch) { return ch.toUpperCase(); });
  while (rows.hasNext()) {
    var r = rows.next();
    var id = r[obj].resourceName;
    out[id] = (out[id] || 0) + Number(r.metrics.impressions);
  }
  return out;
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function cleanReasons(list) {
  return (list || []).filter(function (x) { return !IGNORE_REASONS[x]; });
}

function words(s) { return String(s || '').toLowerCase().replace(/_/g, ' '); }

function statusText(status, reasons) {
  var t = 'Status: ' + words(status || 'unknown');
  if (reasons.length) t += ' (' + reasons.map(words).join(', ') + ')';
  return t;
}

function campaignDetail(c, cur) {
  return statusText(c.status, c.reasons) +
    '\n    Type: ' + words(c.type) + ' | Bid strategy: ' + words(c.bidding) +
    ' | Budget: ' + (c.budget === null ? 'n/a' : cur + ' ' + c.budget.toFixed(2) + '/day');
}

function keywordDetail(k) {
  var t = [];
  if (k.systemServingStatus === 'RARELY_SERVED') t.push('Google marks it as rarely served');
  if (k.approvalStatus === 'DISAPPROVED') t.push('Disapproved');
  else if (k.approvalStatus === 'UNDER_REVIEW' || k.approvalStatus === 'PENDING_REVIEW') t.push('Under review');
  t.push(statusText(k.primaryStatus, cleanReasons(k.primaryStatusReasons)));
  return t.join(' | ');
}

function formatKeyword(text, match) {
  if (match === 'EXACT') return '[' + text + ']';
  if (match === 'PHRASE') return '"' + text + '"';
  return text;
}

function section(title, items, withBefore) {
  var shown = items.slice(0, MAX_LINES).map(function (i) {
    return '  ' + i.label + (withBefore ? '\n    Had ' + i.before + ' impressions before, 0 now' : '') + '\n    ' + i.detail;
  });
  if (items.length > MAX_LINES) shown.push('  ...and ' + (items.length - MAX_LINES) + ' more');
  return title + ' (' + items.length + ')\n' + shown.join('\n');
}
