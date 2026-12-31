/**
 * Ad Grants Policy Checker: a free Google Ads script by kampaio.com
 *
 * What it does: for Google Ad Grants (nonprofit) accounts. It checks the
 * account against the Ad Grants rules that Google's policy pages name and
 * that a script can see, and emails you what breaks them:
 *   - account CTR under 5% last month (and this month so far),
 *   - fewer than 1 conversion last month,
 *   - single-word keywords (Google's exceptions and your brand words skipped),
 *   - keywords with Quality Score 1 or 2,
 *   - Search campaigns with fewer than 2 ad groups, ad groups with fewer
 *     than 2 ads,
 *   - fewer than 2 unique sitelinks (account, and per campaign),
 *   - campaigns without location targeting,
 *   - campaigns not on Maximize conversions, Maximize conversion value,
 *     Target CPA or Target ROAS.
 * It also lists hints that are not rule breaks by themselves: keywords with
 * a "below average" landing page experience (Google's sign of an overly
 * generic keyword), a very high conversion rate, and the keywords with the
 * most impressions under 5% CTR (the ones Google tells you to pause first).
 * No email when nothing breaks a rule.
 *
 * What it changes in your account: nothing. It only reads campaigns,
 * keywords, ads, assets and stats, and sends one email. It never pauses,
 * edits or removes anything. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (or Weekly).
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var BRAND_WORDS = [];                   // your own brand words, allowed as single-word keywords, e.g. ['unicef', 'oxfam']
var ALLOWED_SINGLE_WORDS = [];          // other single words Google approved for you, e.g. recognized medical conditions: ['diabetes']
var CHECK_CONVERSIONS = true;           // Google: accounts created on or after 1 January 2018, or on a conversion-based Smart bidding strategy, need 1 conversion a month
var CHECK_BIDDING = true;               // Google: accounts created on or after 22 April 2019 must use conversion-based Smart bidding
var HIGH_CONV_RATE = 0.5;               // hint when conversions are this share of clicks or more (rule of thumb, not a Google number)
var MAX_ITEMS_PER_SECTION = 50;         // list at most this many lines per section, the rest is counted (rule of thumb, not a Google number)
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all); not used for account CTR and conversions
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var MIN_CTR = 0.05;                     // Google's number: "must maintain a 5% click-through rate (CTR) each month"
var GOOGLE_SINGLE_WORD_EXCEPTIONS = ['charity', 'charities', 'donate', 'donation', 'ngo', 'ngos', 'nonprofit', 'nonprofits', 'volunteer', 'volunteering'];
var OK_BIDDING = { MAXIMIZE_CONVERSIONS: true, MAXIMIZE_CONVERSION_VALUE: true, TARGET_CPA: true, TARGET_ROAS: true };
var BIDDING_NUM = { 2: 'ENHANCED_CPC', 3: 'MANUAL_CPC', 4: 'MANUAL_CPM', 5: 'PAGE_ONE_PROMOTED', 6: 'TARGET_CPA', 7: 'TARGET_OUTRANK_SHARE',
  8: 'TARGET_ROAS', 9: 'TARGET_SPEND', 10: 'MAXIMIZE_CONVERSIONS', 11: 'MAXIMIZE_CONVERSION_VALUE', 12: 'PERCENT_CPC', 13: 'MANUAL_CPV',
  14: 'TARGET_CPM', 15: 'TARGET_IMPRESSION_SHARE', 16: 'COMMISSION', 18: 'MANUAL_CPA', 21: 'TARGET_CPC' };  // TARGET_SPEND = Maximize clicks
var BIDDING_LABEL = { TARGET_SPEND: 'Maximize clicks', TARGET_IMPRESSION_SHARE: 'Target impression share', MANUAL_CPC: 'Manual CPC',
  ENHANCED_CPC: 'Enhanced CPC', MANUAL_CPM: 'Manual CPM', TARGET_CPC: 'Target CPC' };
var CHANNEL_NUM = { 2: 'SEARCH', 3: 'DISPLAY', 4: 'SHOPPING', 5: 'HOTEL', 6: 'VIDEO', 7: 'MULTI_CHANNEL', 8: 'LOCAL', 9: 'SMART', 10: 'PERFORMANCE_MAX', 14: 'DEMAND_GEN' };
var POLICY_URL = 'https://support.google.com/nonprofits/answer/117827';
var GUIDE_URL = 'https://support.google.com/nonprofits/answer/9314402';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var yesterday = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var y = Number(yesterday.substr(0, 4)), m = Number(yesterday.substr(5, 2));
  var thisMonth = monthKey(y, m), lastMonth = monthKey(y, m - 1), monthBefore = monthKey(y, m - 2);

  var rules = [], warnings = [], hints = [];
  function add(list, title, lines, help) { if (lines.length) list.push({ title: title, lines: lines, help: help || '' }); }

  // 1. Account CTR and conversions per month (account level: the name filter is not used here).
  var months = {};
  var smartOnly = true, smartImpr = 0;
  var rows = AdsApp.search(
    "SELECT campaign.advertising_channel_type, segments.month, metrics.impressions, metrics.clicks, metrics.conversions " +
    "FROM campaign WHERE segments.date BETWEEN '" + monthBefore + "' AND '" + yesterday + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var key = String(r.segments.month).substr(0, 10);
    var mo = months[key] || (months[key] = { impr: 0, clicks: 0, conv: 0, imprNoSmart: 0, clicksNoSmart: 0 });
    var impr = Number(r.metrics.impressions) || 0, clicks = Number(r.metrics.clicks) || 0;
    mo.impr += impr;
    mo.clicks += clicks;
    mo.conv += Number(r.metrics.conversions) || 0;
    if (channel(r.campaign.advertisingChannelType) === 'SMART') { smartImpr += impr; }
    else { if (impr > 0) smartOnly = false; mo.imprNoSmart += impr; mo.clicksNoSmart += clicks; }
  }
  var cur = months[thisMonth], last = months[lastMonth], before = months[monthBefore];
  var ctrLine = function (label, x) {
    if (!x || !x.impr) return label + ': no impressions';
    var s = label + ': CTR ' + pct(x.clicks / x.impr) + ' (' + x.clicks + ' clicks / ' + x.impr + ' impressions)';
    if (smartImpr > 0 && x.imprNoSmart) s += ', without Smart campaigns ' + pct(x.clicksNoSmart / x.imprNoSmart);
    return s;
  };
  var below = function (x) { return x && x.impr > 0 && x.clicks / x.impr < MIN_CTR; };
  if (smartOnly) {
    Logger.log('Only Smart campaigns had impressions: they are exempt from the 5% CTR rule. CTR not checked.');
  } else {
    if (below(last)) {
      add(rules, 'Account CTR under 5% last month',
        [ctrLine(lastMonth.substr(0, 7), last), ctrLine(monthBefore.substr(0, 7), before)].concat(below(before)
          ? ['Two months in a row under 5%: Google says the account "will be temporarily deactivated".'] : []),
        'Pause keywords with many impressions and low CTR (listed under hints, if any are in Search) until the "Total: filtered keywords" CTR is 5% or more.');
    }
    if (below(cur)) {
      add(warnings, 'This month so far: account CTR under 5%', [ctrLine(thisMonth.substr(0, 7) + ' (to ' + yesterday + ')', cur)],
        'There is still time to fix it before the month ends.');
    }
  }
  if (CHECK_CONVERSIONS) {
    var lastConv = last ? last.conv : 0;
    if (lastConv < 1) {
      add(rules, 'Fewer than 1 conversion last month',
        [lastMonth.substr(0, 7) + ': ' + r2(lastConv) + ' conversions. This month so far: ' + r2(cur ? cur.conv : 0) + '.'],
        'Check that a meaningful conversion (donation, sign-up, contact form) is tracked and counted in "Conversions".');
    } else if (last.clicks > 0 && last.conv / last.clicks >= HIGH_CONV_RATE) {
      add(hints, 'Very high conversion rate last month',
        [lastMonth.substr(0, 7) + ': ' + r2(last.conv) + ' conversions from ' + last.clicks + ' clicks (' + pct(last.conv / last.clicks) + ').'],
        'Google: "Your total number of clicks should not nearly equate to your total number of conversions." Check that page views or time on site are not counted as conversions.');
    }
  }

  // 2. Enabled campaigns: which are Search, their bidding.
  var camps = {};   // resource name -> { name, type, bidding, adGroups: 0, geo: false, sitelinks: {} }
  rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.advertising_channel_type, campaign.bidding_strategy_type " +
    "FROM campaign WHERE campaign.status = 'ENABLED'");
  while (rows.hasNext()) {
    var c = rows.next();
    if (!keep(c.campaign.name)) continue;
    var type = channel(c.campaign.advertisingChannelType);
    if (type !== 'SEARCH') continue;     // Ad Grants runs Search campaigns; Smart campaigns are exempt from these rules
    camps[c.campaign.resourceName] = { name: String(c.campaign.name), bidding: bidding(c.campaign.biddingStrategyType), adGroups: 0, geo: false, sitelinks: {} };
  }
  var campList = Object.keys(camps).map(function (k) { return camps[k]; });

  // 3. Ad groups per campaign, ads per ad group.
  var adGroups = {};
  rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, ad_group.resource_name, ad_group.name FROM ad_group " +
    "WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND campaign.advertising_channel_type = 'SEARCH'");
  while (rows.hasNext()) {
    var g = rows.next();
    var camp = camps[g.campaign.resourceName];
    if (!camp) continue;
    camp.adGroups++;
    adGroups[g.adGroup.resourceName] = { campaign: camp.name, name: String(g.adGroup.name), ads: 0 };
  }
  rows = AdsApp.search(
    "SELECT ad_group.resource_name, ad_group_ad.status FROM ad_group_ad WHERE campaign.status = 'ENABLED' " +
    "AND ad_group.status = 'ENABLED' AND ad_group_ad.status = 'ENABLED' AND campaign.advertising_channel_type = 'SEARCH'");
  while (rows.hasNext()) {
    var a = rows.next();
    if (adGroups[a.adGroup.resourceName]) adGroups[a.adGroup.resourceName].ads++;
  }
  add(rules, 'Search campaigns with fewer than 2 enabled ad groups',
    campList.filter(function (x) { return x.adGroups < 2; }).map(function (x) { return x.name + ': ' + x.adGroups + ' ad group' + (x.adGroups === 1 ? '' : 's'); }),
    'Split the keywords into at least 2 tightly themed ad groups, each with its own ads and landing page.');
  add(rules, 'Ad groups with fewer than 2 enabled ads',
    Object.keys(adGroups).map(function (k) { return adGroups[k]; }).filter(function (x) { return x.ads < 2; })
      .map(function (x) { return x.campaign + ' > ' + x.name + ': ' + x.ads + ' ad' + (x.ads === 1 ? '' : 's'); }),
    'Add a second responsive search ad to each of these ad groups.');

  // 4. Location targeting per campaign.
  rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign_criterion.type FROM campaign_criterion WHERE campaign.status = 'ENABLED' " +
    "AND campaign_criterion.type IN ('LOCATION', 'PROXIMITY', 'LOCATION_GROUP') AND campaign_criterion.negative = FALSE " +
    "AND campaign_criterion.status != 'REMOVED'");
  while (rows.hasNext()) {
    var cc = rows.next();
    if (camps[cc.campaign.resourceName]) camps[cc.campaign.resourceName].geo = true;
  }
  add(rules, 'Campaigns without location targeting',
    campList.filter(function (x) { return !x.geo; }).map(function (x) { return x.name + ': no locations set, ads can show worldwide'; }),
    'Set the countries, cities or radius where people can use your services or support you.');

  // 5. Bidding.
  if (CHECK_BIDDING) {
    add(rules, 'Campaigns not on conversion-based Smart bidding',
      campList.filter(function (x) { return !OK_BIDDING[x.bidding]; }).map(function (x) { return x.name + ': ' + (BIDDING_LABEL[x.bidding] || x.bidding); }),
      'Switch to Maximize conversions, Maximize conversion value, Target CPA or Target ROAS. Google allows Maximize clicks only to gather the first data.');
  }

  // 6. Sitelinks you added (automatically created ones are not counted).
  var accountLinks = {};
  var allLinks = {};
  var readLinks = function (query, toCampaign) {
    var it = AdsApp.search(query);
    while (it.hasNext()) {
      var s = it.next();
      var src = s.customerAsset || s.campaignAsset || s.adGroupAsset || {};
      if (String(src.source) === 'AUTOMATICALLY_CREATED' || String(src.source) === '3') continue;
      var text = String((s.asset.sitelinkAsset && s.asset.sitelinkAsset.linkText) || s.asset.id).toLowerCase();
      allLinks[text] = true;
      if (toCampaign === 'account') accountLinks[text] = true;
      else if (toCampaign && s.campaign && camps[s.campaign.resourceName]) camps[s.campaign.resourceName].sitelinks[text] = true;
    }
  };
  readLinks("SELECT asset.id, asset.sitelink_asset.link_text, customer_asset.source FROM customer_asset " +
    "WHERE customer_asset.field_type = 'SITELINK' AND customer_asset.status = 'ENABLED'", 'account');
  readLinks("SELECT campaign.resource_name, campaign.status, asset.id, asset.sitelink_asset.link_text, campaign_asset.source FROM campaign_asset " +
    "WHERE campaign_asset.field_type = 'SITELINK' AND campaign_asset.status = 'ENABLED' AND campaign.status = 'ENABLED'", 'campaign');
  readLinks("SELECT campaign.resource_name, campaign.status, ad_group.status, asset.id, asset.sitelink_asset.link_text, ad_group_asset.source " +
    "FROM ad_group_asset WHERE ad_group_asset.field_type = 'SITELINK' AND ad_group_asset.status = 'ENABLED' " +
    "AND ad_group.status = 'ENABLED' AND campaign.status = 'ENABLED'", null);
  var nAll = Object.keys(allLinks).length, nAccount = Object.keys(accountLinks).length;
  if (nAll < 2) {
    add(rules, 'Fewer than 2 unique sitelinks in the account', ['Sitelinks you added (by link text): ' + nAll], 'Add at least 2 sitelinks to important pages, such as Donate or Volunteer.');
  }
  add(hints, 'Search campaigns that serve with fewer than 2 sitelinks',
    campList.map(function (x) {
      var own = Object.keys(x.sitelinks).length;
      return { name: x.name, n: own > 0 ? own : nAccount, from: own > 0 ? 'campaign' : 'account' };
    }).filter(function (x) { return x.n < 2; }).map(function (x) { return x.name + ': ' + x.n + ' (' + x.from + '-level sitelinks)'; }),
    'Campaign sitelinks replace account sitelinks. Add at least 2 to each campaign, or 2 at account level for campaigns without their own.');

  // 7. Keywords: single words, Quality Score 1 or 2, below-average landing page.
  var single = [], lowQs = [], lowLp = [];
  var allowed = {};
  GOOGLE_SINGLE_WORD_EXCEPTIONS.concat(BRAND_WORDS, ALLOWED_SINGLE_WORDS).forEach(function (w) { allowed[String(w).toLowerCase().trim()] = true; });
  var kwCount = 0;
  rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.quality_info.quality_score, ad_group_criterion.quality_info.post_click_quality_score " +
    "FROM ad_group_criterion WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' " +
    "AND ad_group_criterion.status = 'ENABLED' AND ad_group_criterion.negative = FALSE " +
    "AND ad_group_criterion.type = 'KEYWORD' AND campaign.advertising_channel_type = 'SEARCH'");
  while (rows.hasNext()) {
    var k = rows.next();
    if (!keep(k.campaign.name)) continue;
    kwCount++;
    var text = String(k.adGroupCriterion.keyword.text);
    var where = ' (' + k.campaign.name + ' > ' + k.adGroup.name + ')';
    var qi = k.adGroupCriterion.qualityInfo || {};
    var qs = qi.qualityScore === undefined || qi.qualityScore === null ? null : Number(qi.qualityScore);
    if (isSingleWord(text) && !allowed[text.toLowerCase().trim()]) single.push(text + where);
    if (qs === 1 || qs === 2) lowQs.push(text + ': Quality Score ' + qs + where);
    var lp = String(qi.postClickQualityScore);
    if (lp === 'BELOW_AVERAGE' || lp === '2') lowLp.push(text + where);
  }
  add(rules, 'Single-word keywords', single,
    'Pause them or add words that show what the searcher wants (Google\'s example: "dog adoption", not "dog"). Put your brand words into BRAND_WORDS.');
  add(rules, 'Keywords with Quality Score 1 or 2', lowQs, 'Pause or remove them. Keywords without a Quality Score are not checked by Google.');
  add(hints, 'Keywords with a below-average landing page experience (possibly too generic)', lowLp,
    'Google: a below-average landing page experience "is a good indication" that a keyword is too generic. Reword it or send it to a better page.');

  // 8. When CTR is a problem: the keywords Google tells you to pause first.
  if (below(last) || below(cur)) {
    var kw = [];
    rows = AdsApp.search(
      "SELECT campaign.name, ad_group.name, ad_group_criterion.keyword.text, metrics.impressions, metrics.clicks " +
      "FROM keyword_view WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_criterion.status = 'ENABLED' " +
      "AND campaign.advertising_channel_type = 'SEARCH' AND segments.date DURING LAST_30_DAYS AND metrics.impressions > 0");
    while (rows.hasNext()) {
      var w = rows.next();
      if (!keep(w.campaign.name)) continue;
      var im = Number(w.metrics.impressions) || 0, cl = Number(w.metrics.clicks) || 0;
      if (cl / im < MIN_CTR) kw.push({ t: w.adGroupCriterion.keyword.text + ': ' + im + ' impressions, CTR ' + pct(cl / im) + ' (' + w.campaign.name + ' > ' + w.adGroup.name + ')', im: im });
    }
    kw.sort(function (p, q) { return q.im - p.im; });
    add(hints, 'Keywords with the most impressions and CTR under 5% (last 30 days)', kw.map(function (x) { return x.t; }),
      'These pull the account CTR down the most. Google\'s advice: pause high-impression, low-CTR keywords first.');
  }

  Logger.log('Checked ' + campList.length + ' enabled Search campaigns, ' + Object.keys(adGroups).length + ' ad groups, ' + kwCount + ' keywords. ' +
    ctrLine('Last month ' + lastMonth.substr(0, 7), last) + '.');
  Logger.log('Rule breaks: ' + rules.length + ' sections, warnings: ' + warnings.length + ', hints: ' + hints.length + '.');
  if (!rules.length && !warnings.length) {
    Logger.log('OK: no Ad Grants rule broken that this script can check.' + (hints.length ? ' Hints in the Logs only: ' + hints.map(function (h) { return h.title; }).join('; ') + '.' : ''));
    return;
  }

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Checked ' + campList.length + ' enabled Search campaigns, ' + Object.keys(adGroups).length + ' ad groups, ' + kwCount + ' keywords.\n\n' +
    (rules.length ? 'BREAKS AN AD GRANTS RULE (' + rules.length + ')\n\n' + sections(rules) : '') +
    (warnings.length ? 'WARNING (' + warnings.length + ')\n\n' + sections(warnings) : '') +
    (hints.length ? 'HINTS, NOT RULE BREAKS BY THEMSELVES (' + hints.length + ')\n\n' + sections(hints) : '') +
    'After fixing, you can request reinstatement if the account was deactivated.\n' +
    'Ad Grants account management policy: ' + POLICY_URL + '\n' +
    'Ad Grants policy compliance guide: ' + GUIDE_URL + '\n' +
    'Nothing was changed in the account.\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Ad Grants: ' + rules.length + ' rule' + (rules.length === 1 ? '' : 's') + ' broken' +
    (warnings.length ? ', ' + warnings.length + ' warning' + (warnings.length === 1 ? '' : 's') : '') + ' in ' + account.getName(), body);
}

function sections(list) {
  return list.map(function (s) {
    var shown = s.lines.slice(0, MAX_ITEMS_PER_SECTION);
    return s.title + (s.lines.length > 1 ? ' (' + s.lines.length + ')' : '') + '\n' +
      shown.map(function (l) { return '  - ' + l; }).join('\n') +
      (s.lines.length > shown.length ? '\n  ... and ' + (s.lines.length - shown.length) + ' more' : '') +
      (s.help ? '\n  What to do: ' + s.help : '') + '\n\n';
  }).join('');
}

/** Google: single-word keywords are restricted; "Terms with dashes, periods, or special characters are not treated as single-word keywords." */
function isSingleWord(text) {
  var t = String(text).trim();
  if (!t || /\s/.test(t)) return false;
  for (var i = 0; i < t.length; i++) {
    var ch = t.charAt(i);
    var letter = ch.toLowerCase() !== ch.toUpperCase();
    if (!letter && !/[0-9]/.test(ch)) return false;
  }
  return true;
}

/** First day of a month as yyyy-MM-dd; m may be 0 or negative (previous year). */
function monthKey(y, m) {
  while (m < 1) { m += 12; y--; }
  return y + '-' + (m < 10 ? '0' : '') + m + '-01';
}

function channel(t) {
  var s = String(t);
  return CHANNEL_NUM[s] || s;
}

function bidding(t) {
  var s = String(t);
  return BIDDING_NUM[s] || s;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function pct(x) {
  return Math.round(x * 1000) / 10 + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
