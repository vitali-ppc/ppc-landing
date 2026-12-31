/**
 * Asset Performance: a free Google Ads script by kampaio.com
 *
 * What it does: it lists every enabled asset linked to your Search campaigns,
 * to their ad groups and to the whole account (sitelinks, callouts, structured
 * snippets, images, business name and logo, prices, promotions, calls and so
 * on) and writes a Google Sheet with each asset's impressions, clicks, CTR,
 * cost and conversions over the last 30 days, where it is linked (account,
 * campaign or ad group), who added it (you or Google), its serving status and
 * its policy approval. It flags assets you added that got no impressions,
 * assets that are disapproved, not eligible or limited, and campaigns that
 * have fewer sitelinks, callouts, structured snippets or images than Google
 * recommends. If you set EMAIL, you get a short email when an asset is
 * disapproved or not eligible (or, if you want, when anything is flagged).
 *
 * What it changes in your account: nothing. It only reads assets and stats,
 * writes to a spreadsheet and sends an email. It never adds, edits, pauses
 * or removes an asset. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the email (comma-separate several); empty = no email, sheet only
var EMAIL_WHEN = 'DISAPPROVED';       // 'DISAPPROVED' = email only when an asset is disapproved or not eligible; 'ANY' = also for no impressions and missing types
var DAYS = 30;                        // how many days to look at, ending yesterday
var MIN_SITELINKS = 6;                // Google's tip: "provide at least 6 sitelinks" (Help 2375416); at least 2 are needed to show at all
var MIN_CALLOUTS = 2;                 // Google: "at least 2 unique, eligible callouts" are needed for callouts to serve (Help 6079510)
var MIN_SNIPPETS = 2;                 // Google: "Add more than one header-value set" (Help 6280012)
var MIN_IMAGES = 4;                   // Google: "4 unique images at the ad group or campaign level" (Help 9566341)
var COUNT_AUTOMATIC = false;          // true = assets Google created for you (dynamic sitelinks, images...) count towards the minimums above
var FLAG_AUTOMATIC = false;           // true = also flag Google-created assets with no impressions (there are often many; they come and go)
var CHANNELS = 'SEARCH';              // campaign types to check, comma-separated, for example 'SEARCH' or 'SEARCH,DISPLAY'
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var NEEDS = [['SITELINK', 'Sitelinks', 'MIN_SITELINKS', 'https://support.google.com/google-ads/answer/2375416'],
  ['CALLOUT', 'Callouts', 'MIN_CALLOUTS', 'https://support.google.com/google-ads/answer/6079510'],
  ['STRUCTURED_SNIPPET', 'Structured snippets', 'MIN_SNIPPETS', 'https://support.google.com/google-ads/answer/6280012'],
  ['AD_IMAGE', 'Images', 'MIN_IMAGES', 'https://support.google.com/google-ads/answer/9566341']];
var BAD = { DISAPPROVED: 'Disapproved', NOT_ELIGIBLE: 'Not eligible' };
var LIMITED = { APPROVED_LIMITED: 'Approved (limited)', AREA_OF_INTEREST_ONLY: 'Area of interest only', LIMITED: 'Limited' };
var OFF = { NOT_ELIGIBLE: 1, PAUSED: 1, REMOVED: 1 };
var RED = '#fce8e6', YELLOW = '#fef7e0';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var during = " AND segments.date BETWEEN '" + from + "' AND '" + to + "'";
  var channels = String(CHANNELS).toUpperCase().split(',').map(function (s) { return "'" + s.replace(/[^A-Z_]/g, '') + "'"; }).join(',');
  var camp = "campaign.status = 'ENABLED' AND campaign.advertising_channel_type IN (" + channels + ")";

  var campaigns = readCampaigns(camp, during);
  if (!campaigns.list.length) {
    Logger.log('No enabled ' + CHANNELS + ' campaign (after the name filters). Nothing saved.');
    return;
  }
  var assets = [];
  readLinks('customer_asset', '', assets, campaigns.byId);
  readLinks('campaign_asset', camp, assets, campaigns.byId);
  readLinks('ad_group_asset', camp + " AND ad_group.status = 'ENABLED'", assets, campaigns.byId);
  var byKey = {};
  assets.forEach(function (a) { byKey[a.key] = a; });
  var statRows = readStats('customer_asset', '', during, byKey) + readStats('campaign_asset', camp, during, byKey) +
    readStats('ad_group_asset', camp + " AND ad_group.status = 'ENABLED'", during, byKey);

  // Flags per asset.
  var bad = [], limited = [], silent = [];
  assets.forEach(function (a) {
    a.flag = '';
    var b = BAD[a.approval] || BAD[a.primary];
    if (b) { a.flag = b; bad.push(a); return; }
    var l = LIMITED[a.approval] || LIMITED[a.primary];
    if (l) { a.flag = l; limited.push(a); }
    if (a.s.impr > 0) return;
    if (a.endDate && a.endDate < from) { a.note = 'Promotion ended ' + a.endDate; return; }
    if (a.primary === 'PENDING') { a.note = 'Pending review'; return; }
    if (a.campaignId && !campaigns.byId[a.campaignId].impr) { a.note = 'Campaign had no impressions'; return; }
    if (a.auto && !FLAG_AUTOMATIC) { a.note = 'No impressions (added by Google, not flagged)'; return; }
    a.flag = a.flag ? a.flag + '; no impressions' : 'No impressions in ' + DAYS + ' days';
    silent.push(a);
  });

  // Missing asset types per campaign: account + campaign + its ad groups, distinct assets that can serve.
  var account0 = assets.filter(function (a) { return a.level === 'Account'; });
  var missing = [];
  var mins = { MIN_SITELINKS: MIN_SITELINKS, MIN_CALLOUTS: MIN_CALLOUTS, MIN_SNIPPETS: MIN_SNIPPETS, MIN_IMAGES: MIN_IMAGES };
  campaigns.list.forEach(function (c) {
    var mine = account0.concat(assets.filter(function (a) { return a.campaignId === c.id; }));
    NEEDS.forEach(function (n) {
      var seen = {}, lv = { Account: 0, Campaign: 0, 'Ad group': 0 }, autoSkipped = 0;
      mine.forEach(function (a) {
        if (a.fieldType !== n[0] || seen[a.assetId] || BAD[a.approval] || OFF[a.primary]) return;
        if (a.auto && !COUNT_AUTOMATIC) { autoSkipped++; return; }
        seen[a.assetId] = 1;
        lv[a.level]++;
      });
      var have = lv.Account + lv.Campaign + lv['Ad group'], need = mins[n[2]];
      c[n[0]] = have;
      if (have < need) missing.push({ c: c, label: n[1], have: have, need: need, lv: lv, auto: autoSkipped, help: n[3] });
    });
  });

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;
  var levelOrder = { Account: 0, Campaign: 1, 'Ad group': 2 };
  assets.sort(function (a, b) {
    return levelOrder[a.level] - levelOrder[b.level] || a.campaign.localeCompare(b.campaign) || a.adGroup.localeCompare(b.adGroup) ||
      a.fieldType.localeCompare(b.fieldType) || b.s.impr - a.s.impr;
  });

  // Assets tab.
  var W = 17;
  var aRows = [[head].concat(blank(W - 1)),
    ['One line per enabled asset link. An asset linked to 2 campaigns has 2 lines. Nothing was changed in the account.'].concat(blank(W - 1)),
    ['Asset links: ' + assets.length + '. Stats rows read: ' + statRows + '. Flagged: ' + (bad.length + limited.length + silent.length) + '.'].concat(blank(W - 1)),
    ['Level', 'Campaign', 'Ad group', 'Type', 'Asset ID', 'Text', 'Added by', 'Serving status', 'Approval', 'Impressions', 'Clicks', 'CTR %',
      'Cost', 'Conversions', 'Cost / conv.', 'Flag', 'Note']];
  var aColor = [];
  assets.forEach(function (a) {
    var s = a.s;
    aRows.push([a.level, a.campaign, a.adGroup, nice(a.fieldType), a.assetId, a.text, a.auto ? 'Google' : 'You', nice(a.primary), nice(a.approval),
      s.impr, s.clicks, s.impr ? r2(100 * s.clicks / s.impr) : '', r2(s.cost), r2(s.conv), s.conv ? r2(s.cost / s.conv) : '', a.flag, a.note || '']);
    if (a.flag) aColor.push([aRows.length, BAD[a.approval] || BAD[a.primary] ? RED : YELLOW]);
  });

  // Missing tab.
  var mRows = [[head, '', '', '', '', '', ''],
    ['Campaigns with fewer assets of a type than Google recommends. Counted: account + campaign + ad group links, each asset once, ' +
      (COUNT_AUTOMATIC ? 'including' : 'not counting') + ' assets Google created, not counting disapproved or not eligible ones.', '', '', '', '', '', ''],
    ['Campaigns checked: ' + campaigns.list.length + '. Gaps found: ' + missing.length + '.', '', '', '', '', '', ''],
    ['Campaign', 'Asset type', 'You have', 'Google recommends', 'Where they are', 'Added by Google, not counted', 'Source']];
  missing.forEach(function (m) {
    mRows.push([m.c.name, m.label, m.have, m.need, 'account ' + m.lv.Account + ', campaign ' + m.lv.Campaign + ', ad group ' + m.lv['Ad group'],
      COUNT_AUTOMATIC ? '' : m.auto, m.help]);
  });

  // Disapproved tab.
  var dRows = [[head, '', '', '', '', '', '', '', ''], ['Disapproved, not eligible and limited assets. Nothing was changed.', '', '', '', '', '', '', '', ''],
    ['Disapproved or not eligible: ' + bad.length + '. Limited: ' + limited.length + '.', '', '', '', '', '', '', '', ''],
    ['Level', 'Campaign', 'Ad group', 'Type', 'Asset ID', 'Text', 'Status', 'Policy', 'Impressions']];
  var dRed = [];
  bad.concat(limited).forEach(function (a) {
    dRows.push([a.level, a.campaign, a.adGroup, nice(a.fieldType), a.assetId, a.text, a.flag.split(';')[0], policy(a), a.s.impr]);
    if (BAD[a.approval] || BAD[a.primary]) dRed.push(dRows.length);
  });

  // Summary tab.
  var types = {}, tList = [];
  assets.forEach(function (a) {
    var t = types[a.fieldType];
    if (!t) { t = types[a.fieldType] = { links: 0, mine: 0, shown: 0, impr: 0, clicks: 0, silent: 0, bad: 0 }; tList.push(a.fieldType); }
    t.links++; if (!a.auto) t.mine++; if (a.s.impr) t.shown++; t.impr += a.s.impr; t.clicks += a.s.clicks;
    if (silent.indexOf(a) !== -1) t.silent++; if (bad.indexOf(a) !== -1) t.bad++;
  });
  tList.sort(function (a, b) { return types[b].impr - types[a].impr; });
  var sRows = [[head, '', '', '', '', '', '', ''], ['Nothing was changed in the account. The script never adds, edits or pauses assets.', '', '', '', '', '', '', ''],
    ['Campaigns: ' + campaigns.list.length + '. Asset links: ' + assets.length + '. Disapproved or not eligible: ' + bad.length + '. Limited: ' + limited.length +
      '. Yours with no impressions: ' + silent.length + '. Missing-type gaps: ' + missing.length + '.', '', '', '', '', '', '', ''],
    ['Asset type', 'Links', 'Added by you', 'With impressions', 'Impressions', 'Clicks', 'Yours with no impressions', 'Disapproved']];
  tList.forEach(function (k) {
    var t = types[k];
    sRows.push([nice(k), t.links, t.mine, t.shown, t.impr, t.clicks, t.silent, t.bad]);
  });
  sRows.push(['', '', '', '', '', '', '', '']);
  sRows.push(['Impressions and clicks of an asset are those of the ads it showed with, so one ad impression counts for every asset shown with it. Do not add up the rows.', '', '', '', '', '', '', '']);

  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('Asset performance: ' + account.getName());
  write(ss, 'Summary', sRows);
  var as = write(ss, 'Assets', aRows);
  aColor.forEach(function (x) { as.getRange(x[0], 1, 1, W).setBackground(x[1]); });
  write(ss, 'Missing', mRows);
  var ds = write(ss, 'Disapproved', dRows);
  dRed.forEach(function (row) { ds.getRange(row, 1, 1, 9).setBackground(RED); });

  Logger.log(head);
  Logger.log(sRows[2][0]);
  Logger.log('Spreadsheet: ' + ss.getUrl());
  var anyFlag = bad.length || limited.length || silent.length || missing.length;
  if (!anyFlag) { Logger.log('OK: no disapproved or limited asset, no asset of yours without impressions, no missing asset type.'); return; }
  var body = head + '\n\n';
  if (bad.length) body += 'Disapproved or not eligible (' + bad.length + '):\n' + bad.slice(0, 20).map(function (a) {
    return '  ' + where(a) + ': ' + nice(a.fieldType) + ' "' + a.text + '" (id ' + a.assetId + '), ' + a.flag + '. ' + policy(a); }).join('\n') +
    (bad.length > 20 ? '\n  ... and ' + (bad.length - 20) + ' more in the sheet' : '') + '\n\n';
  if (limited.length) body += 'Limited: ' + limited.length + ' (list in the Disapproved tab)\n';
  if (silent.length) body += 'Assets you added with no impressions in ' + DAYS + ' days: ' + silent.length + ' (yellow in the Assets tab)\n';
  if (missing.length) body += 'Fewer assets than Google recommends:\n' + missing.slice(0, 20).map(function (m) {
    return '  ' + m.c.name + ': ' + m.label.toLowerCase() + ' ' + m.have + ' of ' + m.need; }).join('\n') + '\n';
  body += '\nNothing was changed. Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  var send = bad.length || String(EMAIL_WHEN).toUpperCase() === 'ANY';
  if (EMAIL && send) MailApp.sendEmail(EMAIL, 'Asset performance: ' + (bad.length ? bad.length + ' disapproved asset' + (bad.length === 1 ? '' : 's') :
    (limited.length + silent.length + missing.length) + ' thing' + (limited.length + silent.length + missing.length === 1 ? '' : 's') + ' to look at') + ' in ' + account.getName(), body);
}

/** Enabled campaigns of the chosen types that pass the name filters, with their impressions in the period. */
function readCampaigns(camp, during) {
  var list = [], byId = {};
  var rows = AdsApp.search('SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type FROM campaign WHERE ' + camp);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var c = { id: String(r.campaign.id), name: String(r.campaign.name), impr: 0 };
    list.push(c);
    byId[c.id] = c;
  }
  rows = AdsApp.search('SELECT campaign.id, campaign.status, campaign.advertising_channel_type, metrics.impressions FROM campaign WHERE ' + camp + during);
  while (rows.hasNext()) {
    var x = rows.next(), c2 = byId[String(x.campaign.id)];
    if (c2) c2.impr += Number(x.metrics.impressions) || 0;
  }
  list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  return { list: list, byId: byId };
}

/** Every enabled asset link at one level, with or without traffic. */
function readLinks(view, camp, out, byId) {
  var link = view === 'customer_asset' ? 'customerAsset' : view === 'campaign_asset' ? 'campaignAsset' : 'adGroupAsset';
  var level = view === 'customer_asset' ? 'Account' : view === 'campaign_asset' ? 'Campaign' : 'Ad group';
  var fields = view + '.field_type, ' + view + '.status, ' + view + '.source, ' + view + '.primary_status, asset.id, asset.type, asset.name, ' +
    'asset.sitelink_asset.link_text, asset.callout_asset.callout_text, asset.structured_snippet_asset.header, asset.structured_snippet_asset.values, ' +
    'asset.promotion_asset.promotion_target, asset.promotion_asset.end_date, asset.price_asset.type, asset.call_asset.phone_number, asset.text_asset.text, ' +
    'asset.final_urls, asset.policy_summary.approval_status, asset.policy_summary.review_status, asset.policy_summary.policy_topic_entries';
  if (view !== 'customer_asset') fields = 'campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, ' + fields;
  if (view === 'ad_group_asset') fields = 'ad_group.id, ad_group.name, ad_group.status, ' + fields;
  var where = view + ".status = 'ENABLED'" + (camp ? ' AND ' + camp : '');
  var rows = AdsApp.search('SELECT ' + fields + ' FROM ' + view + ' WHERE ' + where);
  while (rows.hasNext()) {
    var r = rows.next(), L = r[link], a = r.asset, p = a.policySummary || {};
    var cid = r.campaign ? String(r.campaign.id) : '';
    if (cid && !byId[cid]) continue; // name filters
    var gid = r.adGroup ? String(r.adGroup.id) : '';
    var promo = a.promotionAsset || {};
    out.push({ key: view + '~' + (gid || cid) + '~' + L.fieldType + '~' + a.id, level: level, campaignId: cid,
      campaign: r.campaign ? String(r.campaign.name) : '(all campaigns)', adGroup: r.adGroup ? String(r.adGroup.name) : '',
      fieldType: String(L.fieldType), assetId: String(a.id), text: text(L.fieldType, a), auto: String(L.source) === 'AUTOMATICALLY_CREATED',
      primary: String(L.primaryStatus || ''), approval: String(p.approvalStatus || ''), review: String(p.reviewStatus || ''),
      topics: p.policyTopicEntries || [], endDate: promo.endDate ? String(promo.endDate) : '', s: { impr: 0, clicks: 0, cost: 0, conv: 0 } });
  }
}

/** Stats of the same links over the period. Links without impressions get no row and keep zeros. */
function readStats(view, camp, during, byKey) {
  var link = view === 'customer_asset' ? 'customerAsset' : view === 'campaign_asset' ? 'campaignAsset' : 'adGroupAsset';
  var fields = view + '.field_type, ' + view + '.status, asset.id, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions';
  if (view !== 'customer_asset') fields = 'campaign.id, campaign.status, campaign.advertising_channel_type, ' + fields;
  if (view === 'ad_group_asset') fields = 'ad_group.id, ad_group.status, ' + fields;
  var rows = AdsApp.search('SELECT ' + fields + ' FROM ' + view + ' WHERE ' + view + ".status = 'ENABLED'" + (camp ? ' AND ' + camp : '') + during);
  var n = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    var id = r.adGroup ? String(r.adGroup.id) : r.campaign ? String(r.campaign.id) : '';
    var a = byKey[view + '~' + id + '~' + r[link].fieldType + '~' + r.asset.id];
    if (!a) continue;
    var m = r.metrics;
    a.s.impr += Number(m.impressions) || 0;
    a.s.clicks += Number(m.clicks) || 0;
    a.s.cost += (Number(m.costMicros) || 0) / 1e6;
    a.s.conv += Number(m.conversions) || 0;
    n++;
  }
  return n;
}

/** What the asset says, by asset type: link text, callout text, snippet header and values, promotion, phone, image name... */
function text(fieldType, a) {
  var t = String(a.type || ''), x;
  if (t === 'SITELINK' && a.sitelinkAsset) return String(a.sitelinkAsset.linkText);
  if (t === 'CALLOUT' && a.calloutAsset) return String(a.calloutAsset.calloutText);
  if (t === 'STRUCTURED_SNIPPET' && (x = a.structuredSnippetAsset)) return x.header + ': ' + (x.values || []).join(', ');
  if (t === 'PROMOTION' && (x = a.promotionAsset)) return x.promotionTarget + (x.endDate ? ' (until ' + x.endDate + ')' : '');
  if (t === 'PRICE' && a.priceAsset) return 'Prices: ' + nice(a.priceAsset.type).toLowerCase();
  if (t === 'CALL' && a.callAsset) return String(a.callAsset.phoneNumber);
  if (t === 'TEXT' && a.textAsset) return String(a.textAsset.text);
  if (a.name) return String(a.name);
  return a.finalUrls && a.finalUrls.length ? String(a.finalUrls[0]) : nice(t || fieldType);
}

function policy(a) {
  var t = (a.topics || []).filter(function (x) { return x.type !== 'DESCRIPTIVE'; }).map(function (x) { return nice(x.topic) + ' (' + nice(x.type).toLowerCase() + ')'; });
  return t.length ? t.join(', ') : 'No reason given by the API, see Policy manager';
}

function where(a) { return a.level === 'Account' ? 'Account level' : a.campaign + (a.adGroup ? ' > ' + a.adGroup : ''); }

/** "STRUCTURED_SNIPPET" -> "Structured snippet" */
function nice(s) { s = String(s || '').replace(/_/g, ' ').toLowerCase(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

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

function r2(x) { return Math.round(x * 100) / 100; }
