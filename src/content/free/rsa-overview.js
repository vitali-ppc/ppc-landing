/**
 * RSA Overview: a free Google Ads script by kampaio.com
 *
 * What it does: once a week it writes one Google Sheet with two reports.
 * "Ad groups" lists enabled ad groups in enabled Search campaigns that have
 * no enabled responsive search ad, or only one. "Ads" lists every enabled
 * responsive search ad with its Ad Strength, how many headlines and
 * descriptions it has, how many of them are pinned, its final URL, approval
 * status and the last 30 days of impressions, clicks, CTR, conversions and
 * cost, sorted by cost. Weak ads are highlighted and named in a "Problems"
 * column. A "Summary" tab counts ads by Ad Strength and by problem.
 * If you set EMAIL, you also get a short summary by email when there is
 * something to fix.
 *
 * What it changes in your account: nothing. It only reads ads and ad groups,
 * writes to a spreadsheet and sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var MIN_RSAS_PER_AD_GROUP = 2;        // list ad groups with fewer enabled responsive search ads than this (Google suggests at least 2 rated Good or Excellent)
var MIN_HEADLINES = 10;               // flag ads with fewer headlines than this (15 is the maximum); rule of thumb, not a Google number
var MIN_DESCRIPTIONS = 3;             // flag ads with fewer descriptions than this (4 is the maximum); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var DAYS = 30; // metrics are summed over the last 30 days, ending yesterday
var STRENGTH = { EXCELLENT: 'Excellent', GOOD: 'Good', AVERAGE: 'Average', POOR: 'Poor', PENDING: 'Pending', NO_ADS: 'No ads' };
var STRENGTH_ORDER = ['Excellent', 'Good', 'Average', 'Poor', 'Pending', 'No ads', 'Unknown'];
var APPROVAL = { APPROVED: 'Approved', APPROVED_LIMITED: 'Approved (limited)', AREA_OF_INTEREST_ONLY: 'Area of interest only', DISAPPROVED: 'Disapproved' };
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "'";
  var base = "campaign.advertising_channel_type = 'SEARCH' AND campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED'";

  // 1. Every enabled standard Search ad group, with or without traffic.
  var groups = {};
  var order = [];
  var rows = AdsApp.search("SELECT campaign.name, ad_group.id, ad_group.name FROM ad_group WHERE " + base +
    " AND ad_group.type = 'SEARCH_STANDARD'");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var id = String(r.adGroup.id);
    groups[id] = { campaign: String(r.campaign.name), name: String(r.adGroup.name), rsas: 0, good: 0, impr: 0, cost: 0 };
    order.push(id);
  }
  if (!order.length) {
    Logger.log('No enabled standard ad group in enabled Search campaigns (after the campaign name filters). Nothing to report.');
    return;
  }
  rows = AdsApp.search("SELECT ad_group.id, metrics.impressions, metrics.cost_micros FROM ad_group WHERE " + base +
    " AND ad_group.type = 'SEARCH_STANDARD' AND " + dates);
  while (rows.hasNext()) {
    var m = rows.next();
    var g = groups[String(m.adGroup.id)];
    if (!g) continue;
    g.impr += Number(m.metrics.impressions || 0);
    g.cost += Number(m.metrics.costMicros || 0) / 1e6;
  }

  // 2. Every enabled responsive search ad, even without impressions.
  var ads = [];
  var byId = {};
  var rsa = base + " AND ad_group_ad.status = 'ENABLED' AND ad_group_ad.ad.type = 'RESPONSIVE_SEARCH_AD'";
  rows = AdsApp.search("SELECT campaign.name, ad_group.id, ad_group.name, ad_group_ad.ad.id, ad_group_ad.ad_strength, " +
    "ad_group_ad.ad.responsive_search_ad.headlines, ad_group_ad.ad.responsive_search_ad.descriptions, " +
    "ad_group_ad.ad.final_urls, ad_group_ad.policy_summary.approval_status FROM ad_group_ad WHERE " + rsa);
  while (rows.hasNext()) {
    var a = rows.next();
    var gid = String(a.adGroup.id);
    if (!groups[gid]) continue; // filtered campaign or not a standard ad group
    var ad = a.adGroupAd.ad || {};
    var info = ad.responsiveSearchAd || {};
    var heads = info.headlines || [];
    var descs = info.descriptions || [];
    var x = {
      campaign: String(a.campaign.name), adGroup: String(a.adGroup.name), groupId: gid, id: String(ad.id),
      strength: STRENGTH[a.adGroupAd.adStrength] || 'Unknown',
      heads: heads.length, descs: descs.length, pinnedHeads: countPinned(heads), pinnedDescs: countPinned(descs),
      url: (ad.finalUrls || [])[0] || '',
      approval: APPROVAL[(a.adGroupAd.policySummary || {}).approvalStatus] || 'Unknown',
      impr: 0, clicks: 0, conv: 0, cost: 0
    };
    x.problems = problems(x);
    ads.push(x);
    byId[gid + '|' + x.id] = x;
    groups[gid].rsas++;
    if (x.strength === 'Excellent' || x.strength === 'Good') groups[gid].good++;
  }
  rows = AdsApp.search("SELECT ad_group.id, ad_group_ad.ad.id, metrics.impressions, metrics.clicks, metrics.conversions, " +
    "metrics.cost_micros FROM ad_group_ad WHERE " + rsa + " AND " + dates);
  while (rows.hasNext()) {
    var p = rows.next();
    var y = byId[String(p.adGroup.id) + '|' + String(p.adGroupAd.ad.id)];
    if (!y) continue;
    y.impr += Number(p.metrics.impressions || 0);
    y.clicks += Number(p.metrics.clicks || 0);
    y.conv += Number(p.metrics.conversions || 0);
    y.cost += Number(p.metrics.costMicros || 0) / 1e6;
  }
  ads.sort(function (u, v) { return v.cost - u.cost || v.impr - u.impr; });

  var thin = order.map(function (id) { return groups[id]; })
    .filter(function (g) { return g.rsas < MIN_RSAS_PER_AD_GROUP; })
    .sort(function (u, v) { return v.cost - u.cost || v.impr - u.impr; });
  var flagged = ads.filter(function (x) { return x.problems.length; });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('RSA Overview: ' + account.getName());

  // Summary
  var sum = [['RSA Overview', 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')', 'Metrics: ' + from + ' to ' + to],
    ['', '', ''],
    ['Ad Strength', 'Enabled RSAs', 'Cost (30 days, ' + cur + ')']];
  STRENGTH_ORDER.forEach(function (s) {
    var list = ads.filter(function (x) { return x.strength === s; });
    if (list.length) sum.push([s, list.length, r2(total(list, 'cost'))]);
  });
  sum.push(['All', ads.length, r2(total(ads, 'cost'))]);
  sum.push(['', '', '']);
  sum.push(['Problem', 'Count', 'Cost (30 days, ' + cur + ')']);
  var kinds = {};
  ads.forEach(function (x) {
    x.problems.forEach(function (k) {
      var key = k.replace(/ \(.*\)$/, '');
      var s = kinds[key] || (kinds[key] = { n: 0, cost: 0 });
      s.n++;
      s.cost += x.cost;
    });
  });
  Object.keys(kinds).sort(function (u, v) { return kinds[v].n - kinds[u].n; }).forEach(function (k) {
    sum.push(['Ads: ' + k, kinds[k].n, r2(kinds[k].cost)]);
  });
  sum.push(['Ad groups with fewer than ' + MIN_RSAS_PER_AD_GROUP + ' enabled RSAs', thin.length, r2(total(thin, 'cost'))]);
  sum.push(['Ad groups checked', order.length, '']);
  write(ss, 'Summary', sum, []);

  // Ad groups
  write(ss, 'Ad groups', [['Campaign', 'Ad group', 'Problem', 'Enabled RSAs', 'Rated Good or Excellent', 'Impressions (30 days)', 'Cost (30 days, ' + cur + ')']]
    .concat(thin.length ? thin.map(function (g) {
      return [g.campaign, g.name, g.rsas ? 'Only ' + g.rsas + ' RSA' + (g.rsas > 1 ? 's' : '') : 'No RSA', g.rsas, g.good, g.impr, r2(g.cost)];
    }) : [['Every ad group has at least ' + MIN_RSAS_PER_AD_GROUP + ' enabled RSAs.', '', '', '', '', '', '']]), []);

  // Ads
  var adRows = [['Campaign', 'Ad group', 'Ad ID', 'Ad Strength', 'Headlines', 'Descriptions', 'Pinned headlines', 'Pinned descriptions',
    'Final URL', 'Approval', 'Impressions', 'Clicks', 'CTR', 'Conversions', 'Cost (' + cur + ')', 'Problems']];
  var red = [];
  ads.forEach(function (x, i) {
    adRows.push([x.campaign, x.adGroup, x.id, x.strength, x.heads, x.descs, x.pinnedHeads, x.pinnedDescs, x.url, x.approval,
      x.impr, x.clicks, x.impr ? r2(x.clicks / x.impr * 100) + '%' : '', r2(x.conv), r2(x.cost), x.problems.join('; ')]);
    if (x.problems.length) red.push(i + 2);
  });
  if (!ads.length) adRows.push(['No enabled responsive search ad found.', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  write(ss, 'Ads', adRows, red);

  Logger.log('Checked ' + order.length + ' ad groups and ' + ads.length + ' enabled RSAs (' + from + ' to ' + to + ').');
  Logger.log('Ad groups with fewer than ' + MIN_RSAS_PER_AD_GROUP + ' enabled RSAs: ' + thin.length + '. RSAs with a problem: ' + flagged.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!thin.length && !flagged.length) {
    Logger.log('OK: every ad group has enough RSAs and no RSA has a problem.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Metrics: ' + from + ' to ' + to + '\n\n';
  if (thin.length) {
    body += 'Ad groups with fewer than ' + MIN_RSAS_PER_AD_GROUP + ' enabled RSAs (' + thin.length + '):\n' +
      thin.slice(0, 10).map(function (g) {
        return '  ' + g.campaign + ' > ' + g.name + ': ' + g.rsas + ' RSA' + (g.rsas === 1 ? '' : 's') + ', cost ' + cur + ' ' + r2(g.cost);
      }).join('\n') + (thin.length > 10 ? '\n  ... and ' + (thin.length - 10) + ' more in the sheet' : '') + '\n\n';
  }
  if (flagged.length) {
    body += 'RSAs with a problem (' + flagged.length + ' of ' + ads.length + ', most expensive first):\n' +
      flagged.slice(0, 10).map(function (x) {
        return '  ' + x.campaign + ' > ' + x.adGroup + ' (ad ' + x.id + ', ' + x.strength + ', cost ' + cur + ' ' + r2(x.cost) + '): ' + x.problems.join('; ');
      }).join('\n') + (flagged.length > 10 ? '\n  ... and ' + (flagged.length - 10) + ' more in the sheet' : '') + '\n\n';
  }
  body += 'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'RSA Overview: ' + (thin.length + flagged.length) + ' things to fix in ' + account.getName(), body);
}

/** What is wrong with one ad, as short labels. */
function problems(x) {
  var out = [];
  if (x.strength === 'Poor' || x.strength === 'Average') out.push('Ad Strength ' + x.strength);
  if (x.heads < MIN_HEADLINES) out.push('Few headlines (' + x.heads + ' of 15)');
  if (x.descs < MIN_DESCRIPTIONS) out.push('Few descriptions (' + x.descs + ' of 4)');
  if (x.heads && x.pinnedHeads === x.heads) out.push('Every headline pinned');
  if (x.approval === 'Disapproved') out.push('Disapproved');
  return out;
}

/** A text asset counts as pinned when its pinned field is set to a position. */
function countPinned(list) {
  var n = 0;
  list.forEach(function (t) {
    var f = t && t.pinnedField;
    if (f !== undefined && f !== null && f !== '' && f !== 'UNSPECIFIED' && f !== 'UNKNOWN' && f !== 0 && f !== 1) n++;
  });
  return n;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function total(list, field) {
  var s = 0;
  list.forEach(function (x) { s += x[field]; });
  return s;
}

function write(ss, name, data, redRows) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  redRows.forEach(function (r) { sh.getRange(r, 1, 1, data[0].length).setBackground(RED); });
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
