/**
 * Ad Performance: a free Google Ads script by kampaio.com
 *
 * What it does: for every enabled ad group in enabled Search campaigns (Display
 * and Demand Gen if you add them below) it compares the enabled ads with each
 * other over the last 30 days and writes a Google Sheet: impressions, clicks,
 * CTR, conversions, conversion rate, cost per conversion, conversion value per
 * impression and conversions per 1000 impressions for every ad, and its share
 * of the ad group's impressions. In each ad group where every enabled ad has
 * enough impressions it marks the best and the worst ad by one metric
 * (default: conversions per impression; CTR if the ad group has no
 * conversions) and says whether the gap is likely real or could be chance.
 * It also flags ad groups with only one enabled ad, and ad groups where one
 * ad gets more than 90% of the impressions, with the ad rotation setting.
 * If you set EMAIL, you get a short email when something is flagged.
 *
 * What it changes in your account: nothing. It only reads ads and stats,
 * writes to a spreadsheet and sends an email. It never pauses an ad.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly (or Monthly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to compare, ending yesterday
var METRIC = 'CONV_PER_IMPR';         // what "best" and "worst" mean: 'CONV_PER_IMPR' (conversions / impressions), 'CTR' (clicks / impressions),
                                      // 'CONV_RATE' (conversions / clicks) or 'VALUE_PER_IMPR' (conversion value / impressions)
var MIN_IMPRESSIONS = 1000;           // best and worst are marked only when EVERY enabled ad in the ad group has at least this many impressions; rule of thumb, not a Google number
var TOP_SHARE = 0.9;                  // flag an ad group where one ad gets more than 90% of the impressions; rule of thumb, not a Google number
var CHANNELS = 'SEARCH';              // campaign types to check, comma-separated: 'SEARCH', or 'SEARCH,DISPLAY,DEMAND_GEN'
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var METRIC_NAME = { CONV_PER_IMPR: 'Conversions per impression', CTR: 'CTR', CONV_RATE: 'Conversion rate', VALUE_PER_IMPR: 'Value per impression' };
var Z_95 = 1.96;       // |z| of 1.96 or more = a gap this big would happen by chance less than 5 times in 100
var MIN_EVENTS = 10;   // the test needs at least 10 clicks or conversions in the two ads together; rule of thumb, not a Google number
var SMART = { TARGET_CPA: 1, TARGET_ROAS: 1, MAXIMIZE_CONVERSIONS: 1, MAXIMIZE_CONVERSION_VALUE: 1 };
var RED = '#fce8e6', GREEN = '#e6f4ea';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var metric = METRIC_NAME[String(METRIC).toUpperCase()] ? String(METRIC).toUpperCase() : 'CONV_PER_IMPR';
  var channels = String(CHANNELS).toUpperCase().split(',').map(function (s) { return "'" + s.replace(/[^A-Z_]/g, '') + "'"; }).join(',');
  var base = "campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_ad.status = 'ENABLED' " +
    "AND campaign.advertising_channel_type IN (" + channels + ")";

  var data = readAds(base);
  var statRows = readStats(base, from, to, data.byKey);
  if (!data.list.length) {
    Logger.log('No enabled ad in enabled ad groups of enabled ' + CHANNELS + ' campaigns (after the name filters). Nothing saved.');
    return;
  }

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;
  var flagged = [], judged = 0, clear = 0, single = 0, top = 0, thin = 0;
  data.list.forEach(function (g) {
    judge(g, metric);
    if (g.verdict) judged++;
    if (g.verdict && g.verdict.real) clear++;
    if (g.ads.length === 1) single++;
    if (g.topShare !== null) top++;
    if (g.note === 'thin') thin++;
    if (g.flags.length) flagged.push(g);
  });
  data.list.sort(function (a, b) { return b.total.cost - a.total.cost; });
  flagged.sort(function (a, b) { return b.total.cost - a.total.cost; });

  // Ad groups tab.
  var gRows = [[head].concat(blank(13)),
    ['Best and worst by ' + lower(metric) + ', only where every enabled ad has ' + MIN_IMPRESSIONS + '+ impressions. Nothing was changed in the account.'].concat(blank(13)),
    ['', ''].concat(blank(12)),
    ['Campaign', 'Ad group', 'Enabled ads', 'Impressions', 'Cost', 'Conversions', 'Top ad share of impressions', 'Ad rotation',
      'Metric used', 'Best ad', 'Worst ad', 'Best vs worst', 'Is the gap real?', 'Flags']];
  var gRed = [];
  data.list.forEach(function (g) {
    var v = g.verdict;
    gRows.push([g.campaign, g.name, g.ads.length, g.total.impr, r2(g.total.cost), r2(g.total.conv),
      g.total.impr ? Math.round(100 * g.maxShare) + '%' : '', g.rotation,
      v ? METRIC_NAME[v.metric] + (v.metric !== metric ? ' (no ' + (metric === 'VALUE_PER_IMPR' ? 'value' : 'conversions') + ')' : '') : '',
      v ? v.best.id : '', v ? v.worst.id : '', v ? v.gapText : '', v ? v.realText : noteText(g), g.flags.join('; ')]);
    if (g.flags.length) gRed.push(gRows.length);
  });
  gRows[2][0] = 'Ad groups: ' + data.list.length + '. Judged: ' + judged + ', likely real gap: ' + clear + '. Only 1 ad: ' + single +
    '. One ad over ' + Math.round(TOP_SHARE * 100) + '%: ' + top + '. Too few impressions to judge: ' + thin + '.';

  // Ads tab.
  var aRows = [[head].concat(blank(17)),
    ['One line per enabled ad, ad groups most expensive first. Green = best, red = worst in its ad group. Nothing was changed.'].concat(blank(17)),
    ['Ads: ' + data.ads + '. Stats rows read: ' + statRows + '.'].concat(blank(17)),
    ['Campaign', 'Ad group', 'Ad ID', 'Ad type', 'First headline', 'Final URL', 'Impressions', 'Share of ad group impressions', 'Clicks', 'CTR %',
      'Conversions', 'Conv. rate %', 'Cost', 'Cost / conv.', 'Conv. value', 'Value per impression', 'Conv. per 1000 impressions', 'Mark']];
  var aColor = [];
  data.list.forEach(function (g) {
    g.ads.slice().sort(function (a, b) { return b.s.impr - a.s.impr; }).forEach(function (ad) {
      var s = ad.s, mark = '';
      if (g.verdict && ad === g.verdict.best) mark = 'Best';
      if (g.verdict && ad === g.verdict.worst) mark = 'Worst';
      aRows.push([g.campaign, g.name, ad.id, ad.type, ad.label, ad.url, s.impr, g.total.impr ? r2(100 * s.impr / g.total.impr) + '%' : '',
        s.clicks, s.impr ? r2(100 * s.clicks / s.impr) : '', r2(s.conv), s.clicks ? r2(100 * s.conv / s.clicks) : '', r2(s.cost),
        s.conv ? r2(s.cost / s.conv) : '', r2(s.value), s.impr ? r4(s.value / s.impr) : '', s.impr ? r2(1000 * s.conv / s.impr) : '', mark]);
      if (mark) aColor.push([aRows.length, mark === 'Best' ? GREEN : RED]);
    });
  });

  // Summary tab.
  var sRows = [[head, ''], ['Nothing was changed in the account. The script never pauses ads.', ''], ['', ''], ['What', 'Count'],
    ['Ad groups checked', data.list.length], ['Enabled ads checked', data.ads],
    ['Ad groups judged (2+ ads, every ad ' + MIN_IMPRESSIONS + '+ impressions)', judged],
    ['  of them with a gap that is likely real', clear],
    ['Ad groups with too few impressions to judge', thin],
    ['Ad groups with only 1 enabled ad', single],
    ['Ad groups where one ad gets over ' + Math.round(TOP_SHARE * 100) + '% of impressions', top],
    ['Metric', METRIC_NAME[metric] + ' (CTR where an ad group has no ' + (metric === 'VALUE_PER_IMPR' ? 'conversion value' : 'conversions') + ')']];

  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('Ad performance: ' + account.getName());
  write(ss, 'Summary', sRows);
  var gs = write(ss, 'Ad groups', gRows);
  gRed.forEach(function (row) { gs.getRange(row, 1, 1, gRows[0].length).setBackground(RED); });
  var as = write(ss, 'Ads', aRows);
  aColor.forEach(function (x) { as.getRange(x[0], 1, 1, aRows[0].length).setBackground(x[1]); });

  Logger.log(head);
  Logger.log(gRows[2][0]);
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flagged.length) {
    Logger.log('OK: no ad group with a single ad, no ad over ' + Math.round(TOP_SHARE * 100) + '% of impressions, no gap that is likely real.');
    return;
  }
  var body = head + '\n\nAd groups to look at, most expensive first:\n\n' + flagged.slice(0, 15).map(function (g) {
    var t = g.campaign + ' > ' + g.name + ' (' + g.ads.length + ' enabled ad' + (g.ads.length === 1 ? '' : 's') + ', cost ' + cur + ' ' + r2(g.total.cost) + ')\n  ' + g.flags.join('\n  ');
    var v = g.verdict;
    if (v && v.real) t += '\n  Best ' + v.best.id + ': ' + v.bestText + '. Worst ' + v.worst.id + ': ' + v.worstText + '. ' + v.realText;
    return t;
  }).join('\n\n') + (flagged.length > 15 ? '\n\n... and ' + (flagged.length - 15) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Ad rotation "Optimize" shows the ads Google expects to do better more often; "Do not optimize" rotates them more evenly.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Ad performance: ' + flagged.length + ' ad group' + (flagged.length === 1 ? '' : 's') + ' to look at in ' + account.getName(), body);
}

/** Every enabled ad in enabled ad groups of enabled campaigns, with or without traffic. */
function readAds(base) {
  var groups = {}, list = [], byKey = {}, n = 0;
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, campaign.advertising_channel_type, campaign.ad_serving_optimization_status, campaign.bidding_strategy_type, " +
    "ad_group.id, ad_group.name, ad_group.status, ad_group.ad_rotation_mode, ad_group_ad.status, ad_group_ad.ad.id, ad_group_ad.ad.type, " +
    "ad_group_ad.ad.final_urls, ad_group_ad.ad.responsive_search_ad.headlines FROM ad_group_ad WHERE " + base);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var gid = String(r.adGroup.id);
    var g = groups[gid];
    if (!g) {
      g = groups[gid] = { id: gid, campaign: String(r.campaign.name), name: String(r.adGroup.name), channel: String(r.campaign.advertisingChannelType),
        rotation: rotation(r.adGroup.adRotationMode, r.campaign.adServingOptimizationStatus, r.campaign.biddingStrategyType), ads: [], flags: [], total: empty() };
      list.push(g);
    }
    var ad = r.adGroupAd.ad || {};
    var heads = ad.responsiveSearchAd && ad.responsiveSearchAd.headlines;
    var a = { id: String(ad.id), type: String(ad.type || ''), label: heads && heads.length ? String(heads[0].text) : '',
      url: ad.finalUrls && ad.finalUrls.length ? String(ad.finalUrls[0]) : '', s: empty() };
    g.ads.push(a);
    byKey[gid + '~' + a.id] = { g: g, a: a };
    n++;
  }
  return { list: list, byKey: byKey, ads: n };
}

/** Stats of those ads over the period. Ads without impressions get no row and keep zeros. */
function readStats(base, from, to, byKey) {
  var n = 0;
  var rows = AdsApp.search(
    "SELECT campaign.status, campaign.advertising_channel_type, ad_group.id, ad_group.status, ad_group_ad.status, ad_group_ad.ad.id, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM ad_group_ad WHERE " + base +
    " AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var x = byKey[String(r.adGroup.id) + '~' + String(r.adGroupAd.ad.id)];
    if (!x) continue;
    var m = r.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    add(x.a.s, s);
    add(x.g.total, s);
    n++;
  }
  return n;
}

/** Ad group setting wins; "not set" on the ad group means the campaign setting. Smart Bidding always optimizes. */
function rotation(groupMode, campaignStatus, strategy) {
  var g = String(groupMode), c = String(campaignStatus), text;
  if (g === 'OPTIMIZE' || g === '2') text = 'Optimize (ad group)';
  else if (g === 'ROTATE_FOREVER' || g === '3') text = 'Do not optimize (ad group)';
  else if (c === 'OPTIMIZE' || c === 'CONVERSION_OPTIMIZE') text = 'Optimize (campaign)';
  else if (c === 'ROTATE' || c === 'ROTATE_INDEFINITELY') text = 'Do not optimize (campaign)';
  else text = 'Not shown';
  if (SMART[String(strategy)]) text += ', Smart Bidding: Google uses Optimize';
  return text;
}

/** Shares, flags, best and worst for one ad group. */
function judge(g, metric) {
  g.maxShare = 0; g.topShare = null; g.verdict = null; g.note = '';
  var topAd = null;
  g.ads.forEach(function (a) {
    var share = g.total.impr ? a.s.impr / g.total.impr : 0;
    if (share > g.maxShare) { g.maxShare = share; topAd = a; }
  });
  if (g.ads.length === 1) {
    g.flags.push('Only 1 enabled ad: nothing to compare it with');
    return;
  }
  if (g.total.impr >= MIN_IMPRESSIONS && g.maxShare > TOP_SHARE) {
    g.topShare = g.maxShare;
    g.flags.push('Ad ' + topAd.id + ' gets ' + Math.round(100 * g.maxShare) + '% of impressions (rotation: ' + g.rotation + ')');
  }
  var low = g.ads.filter(function (a) { return a.s.impr < MIN_IMPRESSIONS; });
  if (low.length) { g.note = 'thin'; g.low = low; return; }

  // Fall back to CTR when the ad group has nothing to compare on the chosen metric.
  var m = metric;
  if ((m === 'CONV_PER_IMPR' || m === 'CONV_RATE') && !g.total.conv) m = 'CTR';
  if (m === 'VALUE_PER_IMPR' && !g.total.value) m = 'CTR';
  if (m === 'CTR' && !g.total.clicks) { g.note = 'noclicks'; return; }
  var val = function (a) { return metricValue(a.s, m); };
  var ranked = g.ads.slice().sort(function (a, b) { return val(b) - val(a) || b.s.impr - a.s.impr; });
  var best = ranked[0], worst = ranked[ranked.length - 1];
  if (val(best) === val(worst)) { g.note = 'equal'; return; }
  var v = { metric: m, best: best, worst: worst, bestText: show(best.s, m), worstText: show(worst.s, m) };
  v.gapText = val(worst) ? '+' + Math.round(100 * (val(best) / val(worst) - 1)) + '%' : 'worst has none';
  var t = test(best.s, worst.s, m);
  v.real = t.real;
  v.realText = t.text;
  g.verdict = v;
  if (v.real) g.flags.push('Worst ad ' + worst.id + ' is clearly behind best ad ' + best.id + ' on ' + lower(m));
}

function metricValue(s, m) {
  if (m === 'CTR') return s.impr ? s.clicks / s.impr : 0;
  if (m === 'CONV_RATE') return s.clicks ? s.conv / s.clicks : 0;
  if (m === 'VALUE_PER_IMPR') return s.impr ? s.value / s.impr : 0;
  return s.impr ? s.conv / s.impr : 0;
}

function show(s, m) {
  if (m === 'CTR') return 'CTR ' + (s.impr ? r2(100 * s.clicks / s.impr) : 0) + '%';
  if (m === 'CONV_RATE') return 'conv. rate ' + (s.clicks ? r2(100 * s.conv / s.clicks) : 0) + '%';
  if (m === 'VALUE_PER_IMPR') return 'value per impression ' + (s.impr ? r4(s.value / s.impr) : 0);
  return (s.impr ? r2(1000 * s.conv / s.impr) : 0) + ' conversions per 1000 impressions';
}

/**
 * Two-proportion z-test: is the gap between two shares (clicks of impressions,
 * conversions of impressions or of clicks) bigger than chance would give?
 * Conversion value is not a yes/no count, so it gets no test.
 */
function test(a, b, m) {
  if (m === 'VALUE_PER_IMPR') return { real: false, text: 'No test for value (it is an amount, not a count). Compare conversions too.' };
  var xa, na, xb, nb;
  if (m === 'CTR') { xa = a.clicks; na = a.impr; xb = b.clicks; nb = b.impr; }
  else if (m === 'CONV_RATE') { xa = a.conv; na = a.clicks; xb = b.conv; nb = b.clicks; }
  else { xa = a.conv; na = a.impr; xb = b.conv; nb = b.impr; }
  if (!na || !nb || xa + xb < MIN_EVENTS) return { real: false, text: 'Too few ' + (m === 'CTR' ? 'clicks' : 'conversions') + ' to tell (under ' + MIN_EVENTS + ' in both ads together)' };
  var p = (xa + xb) / (na + nb);
  var se = Math.sqrt(p * (1 - p) * (1 / na + 1 / nb));
  var z = se ? (xa / na - xb / nb) / se : 0;
  if (Math.abs(z) >= Z_95) return { real: true, z: z, text: 'Likely real: a gap this big would come by chance less than 5 times in 100 (z = ' + r2(z) + ')' };
  return { real: false, z: z, text: 'Could be chance: wait for more data before acting (z = ' + r2(z) + ', needs 1.96)' };
}

function noteText(g) {
  if (g.ads.length === 1) return '';
  if (g.note === 'thin') return 'Too few impressions to judge: ' + g.low.map(function (a) { return 'ad ' + a.id + ' has ' + a.s.impr; }).join(', ');
  if (g.note === 'noclicks') return 'No clicks in the period';
  if (g.note === 'equal') return 'All ads equal on this metric';
  return '';
}

function lower(m) { return m === 'CTR' ? 'CTR' : METRIC_NAME[m].toLowerCase(); }
function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.impr += b.impr; a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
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
function r4(x) { return Math.round(x * 10000) / 10000; }
