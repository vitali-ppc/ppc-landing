/**
 * PMax Asset Groups: a free Google Ads script by kampaio.com
 *
 * What it does: once a week it writes one Google Sheet about your
 * Performance Max asset groups. "Asset groups" lists every enabled asset
 * group of enabled Performance Max campaigns with its status, ad strength,
 * cost, clicks, conversions, conversion value, CPA and ROAS of the last
 * 30 days, and how cost, conversions and value changed against the 30 days
 * before. "Assets" lists every asset inside each group: where it is used
 * (headline, image, video...), its text or name, who added it (you or
 * Google) and its own cost, clicks, conversions and value. "Summary" adds it
 * up. Groups that spend without converting, groups with ad strength Poor and
 * groups that miss a required asset type are highlighted. If you set EMAIL,
 * you also get a short summary by email when a group is flagged.
 *
 * What it changes in your account: nothing. It only reads campaigns, asset
 * groups and assets, writes to a spreadsheet and sends an email.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // length of the period, ending yesterday; it is compared with the same number of days before it
var MIN_COST_NO_CONVERSIONS = 50;     // flag a group that spent at least this much (account currency) in the period with 0 conversions; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

// Minimum assets per asset group, from Google's Performance Max asset requirements.
// Business name and logo count at the campaign level too (brand guidelines).
var REQUIRED = [
  ['HEADLINE', 'Headlines', 3],
  ['LONG_HEADLINE', 'Long headlines', 1],
  ['DESCRIPTION', 'Descriptions', 2],
  ['MARKETING_IMAGE', 'Landscape images', 1],
  ['SQUARE_MARKETING_IMAGE', 'Square images', 1],
  ['BUSINESS_NAME', 'Business name', 1],
  ['LOGO', 'Logo', 1]
];
var BRAND_TYPES = { BUSINESS_NAME: true, LOGO: true };
var FIELD = {
  HEADLINE: 'Headline', LONG_HEADLINE: 'Long headline', DESCRIPTION: 'Description', BUSINESS_NAME: 'Business name',
  MARKETING_IMAGE: 'Landscape image', SQUARE_MARKETING_IMAGE: 'Square image', PORTRAIT_MARKETING_IMAGE: 'Portrait image',
  TALL_PORTRAIT_MARKETING_IMAGE: 'Tall portrait image', LOGO: 'Logo', LANDSCAPE_LOGO: 'Landscape logo',
  YOUTUBE_VIDEO: 'Video', CALL_TO_ACTION_SELECTION: 'Call to action', AD_IMAGE: 'Image (made by Google)', MEDIA_BUNDLE: 'HTML5'
};
var STRENGTH = { EXCELLENT: 'Excellent', GOOD: 'Good', AVERAGE: 'Average', POOR: 'Poor', PENDING: 'Pending', NO_ADS: 'No ads' };
var STRENGTH_ORDER = ['Excellent', 'Good', 'Average', 'Poor', 'Pending', 'No ads', 'Unknown'];
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var prevFrom = Utilities.formatDate(new Date(now.getTime() - 2 * DAYS * DAY), tz, 'yyyy-MM-dd');
  var prevTo = Utilities.formatDate(new Date(now.getTime() - (DAYS + 1) * DAY), tz, 'yyyy-MM-dd');
  var base = "campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND campaign.status = 'ENABLED' AND asset_group.status = 'ENABLED'";

  // 1. Every enabled asset group, with or without traffic.
  var groups = {};
  var order = [];
  var rows = AdsApp.search("SELECT campaign.id, campaign.name, asset_group.id, asset_group.name, asset_group.ad_strength, " +
    "asset_group.primary_status FROM asset_group WHERE " + base);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var id = String(r.assetGroup.id);
    groups[id] = {
      id: id, campaignId: String(r.campaign.id), campaign: String(r.campaign.name), name: String(r.assetGroup.name),
      strength: STRENGTH[r.assetGroup.adStrength] || 'Unknown', status: nice(r.assetGroup.primaryStatus),
      now: zero(), prev: zero(), counts: {}, assets: 0, auto: 0
    };
    order.push(id);
  }
  if (!order.length) {
    Logger.log('No enabled asset group in enabled Performance Max campaigns (after the campaign name filters). Nothing to report.');
    return;
  }

  // 2. Metrics of this period and the one before.
  addMetrics(groups, 'now', from, to, base);
  addMetrics(groups, 'prev', prevFrom, prevTo, base);

  // 3. Brand assets linked to the campaign (brand guidelines on).
  var brand = {};
  rows = AdsApp.search("SELECT campaign.id, campaign.advertising_channel_type, campaign.status, campaign_asset.field_type " +
    "FROM campaign_asset WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND campaign.status = 'ENABLED' " +
    "AND campaign_asset.status = 'ENABLED' AND campaign_asset.field_type IN ('BUSINESS_NAME', 'LOGO')");
  while (rows.hasNext()) {
    var b = rows.next();
    var cid = String(b.campaign.id);
    (brand[cid] || (brand[cid] = {}))[b.campaignAsset.fieldType] = true;
  }

  // 4. Every enabled asset in every group, even without impressions.
  var assets = [];
  var byKey = {};
  var linkBase = base + " AND asset_group_asset.status = 'ENABLED'";
  rows = AdsApp.search("SELECT asset_group.id, asset_group_asset.field_type, asset_group_asset.source, asset_group_asset.primary_status, " +
    "asset.id, asset.type, asset.name, asset.text_asset.text, asset.youtube_video_asset.youtube_video_title " +
    "FROM asset_group_asset WHERE " + linkBase);
  while (rows.hasNext()) {
    var a = rows.next();
    var g = groups[String(a.assetGroup.id)];
    if (!g) continue;
    var link = a.assetGroupAsset;
    var as = a.asset || {};
    var x = {
      group: g, field: String(link.fieldType), id: String(as.id), type: nice(as.type),
      label: assetLabel(as), auto: link.source === 'AUTOMATICALLY_CREATED', status: nice(link.primaryStatus), m: zero()
    };
    assets.push(x);
    byKey[g.id + '|' + x.id + '|' + x.field] = x;
    g.counts[x.field] = (g.counts[x.field] || 0) + 1;
    g.assets++;
    if (x.auto) g.auto++;
  }
  rows = AdsApp.search("SELECT asset_group.id, asset.id, asset_group_asset.field_type, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM asset_group_asset WHERE " + linkBase +
    " AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var p = rows.next();
    var y = byKey[String(p.assetGroup.id) + '|' + String(p.asset.id) + '|' + String(p.assetGroupAsset.fieldType)];
    if (y) add(y.m, p.metrics);
  }

  // 5. Flags.
  order.forEach(function (gid) {
    var g = groups[gid];
    g.problems = [];
    g.notes = [];
    if (g.now.cost >= MIN_COST_NO_CONVERSIONS && g.now.conv === 0) g.problems.push('Spend, no conversions');
    if (g.strength === 'Poor') g.problems.push('Ad strength Poor');
    if (g.status === 'Not eligible') g.problems.push('Not eligible');
    var textOrImage = 0;
    REQUIRED.forEach(function (q) { if (!BRAND_TYPES[q[0]]) textOrImage += g.counts[q[0]] || 0; });
    if (!textOrImage) {
      g.notes.push('No text or image assets (feed only)');
    } else {
      var missing = [];
      REQUIRED.forEach(function (q) {
        var n = g.counts[q[0]] || 0;
        if (BRAND_TYPES[q[0]] && brand[g.campaignId] && brand[g.campaignId][q[0]]) n = Math.max(n, 1);
        if (n < q[2]) missing.push(q[1] + ' ' + n + ' of ' + q[2]);
      });
      if (missing.length) g.problems.push('Missing: ' + missing.join(', '));
    }
    if (!g.counts.YOUTUBE_VIDEO) g.notes.push('No video');
  });

  var list = order.map(function (gid) { return groups[gid]; })
    .sort(function (u, v) { return v.now.cost - u.now.cost || v.now.impr - u.now.impr; });
  var flagged = list.filter(function (g) { return g.problems.length; });
  assets.sort(function (u, v) {
    return v.group.now.cost - u.group.now.cost || (u.group.id < v.group.id ? -1 : u.group.id > v.group.id ? 1 : 0) || v.m.cost - u.m.cost;
  });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('PMax Asset Groups: ' + account.getName());

  // Summary
  var tNow = zero();
  var tPrev = zero();
  list.forEach(function (g) { sum(tNow, g.now); sum(tPrev, g.prev); });
  var period = from + ' to ' + to;
  var before = prevFrom + ' to ' + prevTo;
  var s = [['PMax Asset Groups', 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')', 'Period: ' + period, 'Before: ' + before],
    ['', '', '', ''],
    ['All enabled asset groups', 'This period', 'Period before', 'Change'],
    ['Cost (' + cur + ')', r2(tNow.cost), r2(tPrev.cost), change(tNow.cost, tPrev.cost)],
    ['Clicks', tNow.clicks, tPrev.clicks, change(tNow.clicks, tPrev.clicks)],
    ['Conversions', r2(tNow.conv), r2(tPrev.conv), change(tNow.conv, tPrev.conv)],
    ['Conversion value (' + cur + ')', r2(tNow.value), r2(tPrev.value), change(tNow.value, tPrev.value)],
    ['CPA (' + cur + ')', cpa(tNow), cpa(tPrev), ''],
    ['ROAS', roas(tNow), roas(tPrev), ''],
    ['', '', '', ''],
    ['Ad strength', 'Asset groups', 'Cost (' + cur + ')', '']];
  STRENGTH_ORDER.forEach(function (k) {
    var gs = list.filter(function (g) { return g.strength === k; });
    if (gs.length) s.push([k, gs.length, r2(total(gs)), '']);
  });
  s.push(['', '', '', '']);
  s.push(['Problem', 'Asset groups', 'Cost (' + cur + ')', '']);
  var kinds = {};
  flagged.forEach(function (g) {
    g.problems.forEach(function (k) {
      var key = k.indexOf('Missing:') === 0 ? 'Missing a required asset type' : k;
      var e = kinds[key] || (kinds[key] = { n: 0, cost: 0 });
      e.n++;
      e.cost += g.now.cost;
    });
  });
  Object.keys(kinds).forEach(function (k) { s.push([k, kinds[k].n, r2(kinds[k].cost), '']); });
  if (!flagged.length) s.push(['None', 0, 0, '']);
  s.push(['Asset groups checked', list.length, '', '']);
  s.push(['Assets listed', assets.length, '', '']);
  write(ss, 'Summary', s, []);

  // Asset groups
  var gRows = [['Campaign', 'Asset group', 'Status', 'Ad strength', 'Cost (' + cur + ')', 'Clicks', 'Conversions',
    'Conv. value (' + cur + ')', 'CPA', 'ROAS', 'Cost change', 'Conversions change', 'Value change',
    'Assets (made by Google)', 'Problems', 'Notes']];
  var red = [];
  list.forEach(function (g, i) {
    gRows.push([g.campaign, g.name, g.status, g.strength, r2(g.now.cost), g.now.clicks, r2(g.now.conv), r2(g.now.value),
      cpa(g.now), roas(g.now), change(g.now.cost, g.prev.cost), change(g.now.conv, g.prev.conv), change(g.now.value, g.prev.value),
      g.assets + ' (' + g.auto + ')', g.problems.join('; '), g.notes.join('; ')]);
    if (g.problems.length) red.push(i + 2);
  });
  write(ss, 'Asset groups', gRows, red);

  // Assets
  var aRows = [['Campaign', 'Asset group', 'Used as', 'Asset type', 'Text or name', 'Asset ID', 'Added by', 'Status',
    'Impressions', 'Clicks', 'Cost (' + cur + ')', 'Conversions', 'Conv. value (' + cur + ')', 'CPA', 'ROAS']];
  assets.forEach(function (x) {
    aRows.push([x.group.campaign, x.group.name, FIELD[x.field] || nice(x.field), x.type, x.label, x.id, x.auto ? 'Google' : 'You', x.status,
      x.m.impr, x.m.clicks, r2(x.m.cost), r2(x.m.conv), r2(x.m.value), cpa(x.m), roas(x.m)]);
  });
  if (!assets.length) aRows.push(['No enabled asset found in these asset groups.', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  write(ss, 'Assets', aRows, []);

  Logger.log('Checked ' + list.length + ' asset groups and ' + assets.length + ' assets (' + period + ', compared with ' + before + ').');
  Logger.log('Cost ' + cur + ' ' + r2(tNow.cost) + ', conversions ' + r2(tNow.conv) + ', value ' + cur + ' ' + r2(tNow.value) + ', ROAS ' + roas(tNow) + '.');
  Logger.log('Asset groups with a problem: ' + flagged.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!flagged.length) {
    Logger.log('OK: no asset group spends without conversions, has ad strength Poor or misses a required asset type.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + period + ', compared with ' + before + '\n\n' +
    'Asset groups with a problem (' + flagged.length + ' of ' + list.length + ', most expensive first):\n' +
    flagged.slice(0, 10).map(function (g) {
      return '  ' + g.campaign + ' > ' + g.name + ' (' + g.strength + ', cost ' + cur + ' ' + r2(g.now.cost) + ', conversions ' + r2(g.now.conv) + '): ' + g.problems.join('; ');
    }).join('\n') + (flagged.length > 10 ? '\n  ... and ' + (flagged.length - 10) + ' more in the sheet' : '') + '\n\n' +
    'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'PMax Asset Groups: ' + flagged.length + ' to check in ' + account.getName(), body);
}

/** Adds asset group metrics for one period to groups[id][slot]. */
function addMetrics(groups, slot, from, to, base) {
  var rows = AdsApp.search("SELECT asset_group.id, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, " +
    "metrics.conversions_value FROM asset_group WHERE " + base + " AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var g = groups[String(r.assetGroup.id)];
    if (g) add(g[slot], r.metrics);
  }
}

/** The text of a text asset, the title of a video, the name of an image. */
function assetLabel(a) {
  if (a.textAsset && a.textAsset.text) return String(a.textAsset.text);
  if (a.youtubeVideoAsset && a.youtubeVideoAsset.youtubeVideoTitle) return String(a.youtubeVideoAsset.youtubeVideoTitle);
  if (a.name) return String(a.name);
  return '(no name)';
}

function zero() {
  return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 };
}

function add(t, m) {
  t.impr += Number(m.impressions || 0);
  t.clicks += Number(m.clicks || 0);
  t.cost += Number(m.costMicros || 0) / 1e6;
  t.conv += Number(m.conversions || 0);
  t.value += Number(m.conversionsValue || 0);
}

function sum(t, m) {
  t.impr += m.impr; t.clicks += m.clicks; t.cost += m.cost; t.conv += m.conv; t.value += m.value;
}

function total(gs) {
  var s = 0;
  gs.forEach(function (g) { s += g.now.cost; });
  return s;
}

function cpa(m) {
  return m.conv ? r2(m.cost / m.conv) : '';
}

function roas(m) {
  return m.cost ? r2(m.value / m.cost) : '';
}

/** Percent change; "new" when there was nothing before. */
function change(now, prev) {
  if (!prev) return now ? 'new' : '';
  return (now >= prev ? '+' : '') + Math.round((now - prev) / prev * 100) + '%';
}

/** NOT_ELIGIBLE -> Not eligible */
function nice(v) {
  if (v === undefined || v === null || v === '') return '';
  var t = String(v).toLowerCase().replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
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
