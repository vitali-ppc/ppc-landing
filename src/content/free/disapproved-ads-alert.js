/**
 * Disapproved Ads Alert: a free Google Ads script by kampaio.com
 *
 * What it does: it reads the policy status of every enabled ad in enabled
 * ad groups and campaigns and emails you the ones that are "Disapproved"
 * or "Eligible (limited)", with the policy that caused it and the evidence
 * Google gives (the text, the website, or the broken URL with its error
 * code). With INCLUDE_ASSETS on, it also checks Performance Max assets and
 * the assets linked to your account, campaigns and ad groups (sitelinks,
 * callouts, structured snippets, prices, promotions and so on).
 * The email is grouped by campaign, disapproved items first. No email when
 * nothing is found.
 *
 * What it changes in your account: nothing. It only reads ads, assets and
 * their policy status, and sends one email. It never edits, pauses or
 * appeals anything. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (or Hourly if you want to know sooner).
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var INCLUDE_LIMITED = true;             // true = also list "Eligible (limited)" items, not only "Disapproved"
var INCLUDE_ASSETS = true;              // true = also check Performance Max assets and sitelinks, callouts and other assets
var MAX_ITEMS_IN_EMAIL = 100;           // list at most this many items, the rest is counted; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var HELP_URL = 'https://support.google.com/google-ads/answer/9338593';
// policy findings that do not limit serving; they are left out of the email
var NOT_LIMITING = { DESCRIPTIVE: true, BROADENING: true, UNSPECIFIED: true, UNKNOWN: true };

function main() {
  var account = AdsApp.currentAccount();
  var statuses = ["'DISAPPROVED'"];
  if (INCLUDE_LIMITED) statuses.push("'APPROVED_LIMITED'", "'AREA_OF_INTEREST_ONLY'");
  var inList = '(' + statuses.join(',') + ')';

  var items = readAds(inList);
  var counts = { ads: items.length, assets: 0 };
  if (INCLUDE_ASSETS) {
    var assets = readAssetGroupAssets(inList)
      .concat(readLinkedAssets('ad_group_asset', inList))
      .concat(readLinkedAssets('campaign_asset', inList))
      .concat(readLinkedAssets('customer_asset', inList));
    counts.assets = assets.length;
    items = items.concat(assets);
  }

  var what = INCLUDE_LIMITED ? 'disapproved or limited' : 'disapproved';
  var scope = INCLUDE_ASSETS ? 'ads and assets' : 'ads';
  if (!items.length) {
    Logger.log('OK: no ' + what + ' ' + scope + ' in enabled campaigns.');
    return;
  }

  var dis = items.filter(function (x) { return x.status === 'DISAPPROVED'; });
  var lim = items.filter(function (x) { return x.status !== 'DISAPPROVED'; });
  var room = { left: MAX_ITEMS_IN_EMAIL };
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Found: ' + dis.length + ' disapproved' + (INCLUDE_LIMITED ? ', ' + lim.length + ' eligible (limited)' : '') +
    ' (' + counts.ads + ' ads' + (INCLUDE_ASSETS ? ', ' + counts.assets + ' assets' : '') + ').\n\n' +
    (dis.length ? 'DISAPPROVED: will not serve (' + dis.length + ')\n\n' + section(dis, room) + '\n' : '') +
    (lim.length ? 'ELIGIBLE (LIMITED): serves only in some places, devices or to some people (' + lim.length + ')\n\n' + section(lim, room) + '\n' : '') +
    (room.left < 0 ? (-room.left) + ' more not listed (MAX_ITEMS_IN_EMAIL = ' + MAX_ITEMS_IN_EMAIL + '). See them all in Tools > Troubleshooting > Policy manager.\n\n' : '') +
    'What to do: open the item in Google Ads, read the policy, fix the text or the landing page and save (that sends it to review again), or appeal in Tools > Troubleshooting > Policy manager.\n' +
    'Google help: ' + HELP_URL + '\n' +
    'Script by kampaio.com';
  Logger.log(body);
  var subject = 'Disapproved ads: ' + dis.length + ' disapproved' + (INCLUDE_LIMITED ? ', ' + lim.length + ' limited' : '') + ' in ' + account.getName();
  MailApp.sendEmail(EMAIL, subject, body);
}

/** Enabled ads in enabled ad groups and campaigns with the chosen approval statuses. */
function readAds(inList) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, ad_group.name, ad_group.status, ad_group_ad.status, " +
    "ad_group_ad.ad.id, ad_group_ad.ad.type, ad_group_ad.ad.final_urls, ad_group_ad.ad.responsive_search_ad.headlines, " +
    "ad_group_ad.policy_summary.approval_status, ad_group_ad.policy_summary.review_status, ad_group_ad.policy_summary.policy_topic_entries " +
    "FROM ad_group_ad WHERE ad_group_ad.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND campaign.status = 'ENABLED' " +
    "AND ad_group_ad.policy_summary.approval_status IN " + inList);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var ad = r.adGroupAd.ad || {};
    var p = r.adGroupAd.policySummary || {};
    var heads = (ad.responsiveSearchAd && ad.responsiveSearchAd.headlines) || [];
    var label = 'Ad ' + ad.id + ' (' + nice(ad.type) + ')' + (heads.length && heads[0].text ? ': "' + heads[0].text + '"' : '');
    out.push({
      campaign: r.campaign.name, where: 'ad group "' + r.adGroup.name + '"', label: label,
      url: (ad.finalUrls || [])[0] || '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** Performance Max assets: the policy status is per asset in each asset group. */
function readAssetGroupAssets(inList) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, asset_group.name, asset_group.status, asset_group_asset.status, asset_group_asset.field_type, " +
    "asset.id, asset.name, asset.type, asset.text_asset.text, " +
    "asset_group_asset.policy_summary.approval_status, asset_group_asset.policy_summary.review_status, asset_group_asset.policy_summary.policy_topic_entries " +
    "FROM asset_group_asset WHERE asset_group_asset.status = 'ENABLED' AND asset_group.status = 'ENABLED' AND campaign.status = 'ENABLED' " +
    "AND asset_group_asset.policy_summary.approval_status IN " + inList);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var p = r.assetGroupAsset.policySummary || {};
    out.push({
      campaign: r.campaign.name, where: 'asset group "' + r.assetGroup.name + '"',
      label: assetLabel(r.assetGroupAsset.fieldType, r.asset),
      url: '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** Assets linked to ad groups, campaigns or the whole account (sitelinks, callouts, snippets...). The policy status is the asset's own. */
function readLinkedAssets(resource, inList) {
  var out = [];
  var level = resource === 'ad_group_asset' ? 'adGroupAsset' : resource === 'campaign_asset' ? 'campaignAsset' : 'customerAsset';
  if (level === 'customerAsset' && CAMPAIGN_NAME_CONTAINS) return out; // account assets belong to no single campaign
  var fields = resource + ".status, " + resource + ".field_type, asset.id, asset.name, asset.type, asset.text_asset.text, " +
    "asset.sitelink_asset.link_text, asset.callout_asset.callout_text, asset.structured_snippet_asset.header, asset.final_urls, " +
    "asset.policy_summary.approval_status, asset.policy_summary.review_status, asset.policy_summary.policy_topic_entries";
  var where = resource + ".status = 'ENABLED' AND asset.policy_summary.approval_status IN " + inList;
  if (level === 'adGroupAsset') { fields = 'campaign.name, campaign.status, ad_group.name, ad_group.status, ' + fields; where += " AND ad_group.status = 'ENABLED' AND campaign.status = 'ENABLED'"; }
  if (level === 'campaignAsset') { fields = 'campaign.name, campaign.status, ' + fields; where += " AND campaign.status = 'ENABLED'"; }
  var rows = AdsApp.search('SELECT ' + fields + ' FROM ' + resource + ' WHERE ' + where);
  while (rows.hasNext()) {
    var r = rows.next();
    var campaign = r.campaign ? r.campaign.name : 'Account level (all campaigns)';
    if (r.campaign && !wanted(campaign)) continue;
    var p = r.asset.policySummary || {};
    out.push({
      campaign: campaign,
      where: level === 'adGroupAsset' ? 'ad group "' + r.adGroup.name + '"' : level === 'campaignAsset' ? 'campaign asset' : 'account asset',
      label: assetLabel(r[level].fieldType, r.asset),
      url: (r.asset.finalUrls || [])[0] || '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** "Sitelink "Free delivery" (id 123)", or "Youtube video, id 456" when the asset has no text. */
function assetLabel(fieldType, a) {
  var t = (a.textAsset && a.textAsset.text) || (a.sitelinkAsset && a.sitelinkAsset.linkText) ||
    (a.calloutAsset && a.calloutAsset.calloutText) || (a.structuredSnippetAsset && a.structuredSnippetAsset.header) || a.name;
  return nice(fieldType || a.type) + (t ? ' "' + t + '" (id ' + a.id + ')' : ', id ' + a.id);
}

/** Items grouped by campaign; campaigns with the most items first. */
function section(list, room) {
  var by = {}, names = [];
  list.forEach(function (x) { if (!by[x.campaign]) { by[x.campaign] = []; names.push(x.campaign); } by[x.campaign].push(x); });
  names.sort(function (a, b) { return by[b].length - by[a].length; });
  var out = '';
  names.forEach(function (n) {
    if (room.left <= 0) { room.left -= by[n].length; return; }
    out += n + ' (' + by[n].length + ')\n';
    by[n].forEach(function (x) {
      room.left--;
      if (room.left < 0) return;
      out += '  ' + x.label + ', ' + x.where + '\n' +
        '    Review: ' + nice(x.review) + (x.url ? ' | URL: ' + x.url : '') + '\n' + reasons(x.topics);
    });
    out += '\n';
  });
  return out;
}

/** One line per policy finding that limits serving: policy name, effect, evidence. */
function reasons(topics) {
  var lines = (topics || []).filter(function (t) { return !NOT_LIMITING[t.type]; }).map(function (t) {
    var ev = (t.evidences || []).map(evidence).filter(String).join('; ');
    return '    Policy: ' + nice(t.topic) + ' (' + nice(t.type).toLowerCase() + ')' + (ev ? ': ' + ev : '') + '\n';
  });
  return lines.length ? lines.join('') : '    Policy: no reason given by the API, see Policy manager\n';
}

function evidence(e) {
  if (e.textList && e.textList.texts) return 'text "' + e.textList.texts.join('", "') + '"';
  if (e.websiteList && e.websiteList.websites) return 'website ' + e.websiteList.websites.join(', ');
  if (e.destinationTextList && e.destinationTextList.destinationTexts) return 'on the landing page "' + e.destinationTextList.destinationTexts.join('", "') + '"';
  if (e.destinationNotWorking) {
    var d = e.destinationNotWorking;
    return (d.expandedUrl || 'landing page') + ' did not load' +
      (d.httpErrorCode ? ' (HTTP ' + d.httpErrorCode + ')' : d.dnsErrorType ? ' (' + nice(d.dnsErrorType).toLowerCase() + ')' : '') +
      (d.device ? ' on ' + nice(d.device).toLowerCase() : '') + (d.lastCheckedDateTime ? ', checked ' + d.lastCheckedDateTime : '');
  }
  if (e.destinationMismatch && e.destinationMismatch.urlTypes) return 'URLs do not match: ' + e.destinationMismatch.urlTypes.map(nice).join(', ').toLowerCase();
  if (e.languageCode) return 'language ' + e.languageCode;
  return '';
}

/** "TRADEMARKS_IN_AD_TEXT" -> "Trademarks in ad text" */
function nice(s) {
  if (!s) return 'unknown';
  var t = String(s).toLowerCase().replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}
