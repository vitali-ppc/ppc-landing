/**
 * Device Performance: a free Google Ads script by kampaio.com
 *
 * What it does: for every enabled campaign it splits the last 30 days by
 * device (mobile, computers, tablets, TV screens, other) and writes cost,
 * clicks, conversions, conversion value, CPA, ROAS, conversion rate, share
 * of the campaign's cost and the gap to the campaign average to a Google
 * Sheet. A "Summary" tab adds the account up by device. A "Suggestions" tab
 * lists the devices with enough clicks whose CPA (or ROAS) is much worse or
 * much better than their campaign's average, with a device bid adjustment
 * you could set by hand, and says whether your bid strategy uses it.
 * Optionally it emails you the list.
 *
 * Smart Bidding (Target ROAS, Maximize conversions, Maximize conversion
 * value) and Target impression share only use a device adjustment of -100%.
 * On Target CPA a device adjustment changes the CPA target for that device.
 * Performance Max has no device bid adjustments.
 *
 * What it changes in your account: nothing. It only reads stats and current
 * device adjustments, writes to a spreadsheet and sends an email. It never
 * touches bids. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly (or Weekly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the suggestions (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var METRIC = 'CPA';                   // 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost): what the suggestions are based on
var MIN_CLICKS = 100;                 // a device needs at least this many clicks in a campaign before it gets a suggestion; rule of thumb, not a Google number
var GAP = 0.2;                        // suggest only when the device is at least 20% worse or better than its campaign average; rule of thumb, not a Google number
var MAX_ADJUSTMENT = 0.3;             // never move the adjustment by more than 30% up or down in one step; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var DEVICES = ['MOBILE', 'DESKTOP', 'TABLET', 'CONNECTED_TV', 'OTHER'];
var DEVICE_NAME = { MOBILE: 'Mobile', DESKTOP: 'Computers', TABLET: 'Tablets', CONNECTED_TV: 'TV screens', OTHER: 'Other' };
// Google Help "About bid adjustments" names device adjustments for computers, tablets and mobile devices.
var ADJUSTABLE = { MOBILE: 1, DESKTOP: 1, TABLET: 1 };
// Bid strategies and device adjustments (Help: About bid adjustments, table for automated bid strategies).
var FULL = { MANUAL_CPC: 1, MANUAL_CPM: 1, MANUAL_CPV: 1, TARGET_SPEND: 1 };   // TARGET_SPEND = Maximize clicks
var ONLY_MINUS_100 = { TARGET_ROAS: 1, MAXIMIZE_CONVERSIONS: 1, MAXIMIZE_CONVERSION_VALUE: 1, TARGET_IMPRESSION_SHARE: 1 };
var NO_DEVICE_ADJ = { PERFORMANCE_MAX: 1, SMART: 1, MULTI_CHANNEL: 1 };       // MULTI_CHANNEL = App campaigns

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var useRoas = String(METRIC).toUpperCase() === 'ROAS';
  var label = useRoas ? 'ROAS' : 'CPA (' + cur + ')';

  var data = readStats(from, to);
  if (!data.list.length) {
    Logger.log('No enabled campaign with impressions from ' + from + ' to ' + to + ' in the campaigns read. Nothing saved.');
    return;
  }
  readAdjustments(data.byId);

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;
  var total = empty(), byDevice = {}, limitedCost = 0, limitedNames = [];
  DEVICES.forEach(function (d) { byDevice[d] = empty(); });

  // Campaign rows and suggestions.
  var campRows = [[head].concat(blank(14)),
    ['Nothing was changed in the account. "vs campaign" = the device ' + (useRoas ? 'ROAS' : 'CPA') + ' compared with the campaign average.'].concat(blank(14)),
    ['', ''].concat(blank(13)),
    ['Campaign', 'Type', 'Bid strategy', 'Device adjustments', 'Device', 'Current adjustment', 'Cost', 'Share of campaign cost', 'Clicks',
      'Conversions', 'Conv. value', 'CPA', 'ROAS', 'Conv. rate %', 'vs campaign']];
  var sugg = [];
  data.list.sort(function (a, b) { return b.total.cost - a.total.cost; });
  data.list.forEach(function (c) {
    c.rule = deviceRule(c.channel, c.strategy);
    if (!c.rule.applies) { limitedCost += c.total.cost; limitedNames.push(c.name); }
    add(total, c.total);
    var avg = useRoas ? (c.total.cost ? c.total.value / c.total.cost : 0) : (c.total.conv ? c.total.cost / c.total.conv : 0);
    DEVICES.forEach(function (d) {
      var s = c.devices[d];
      if (!s) return;
      add(byDevice[d], s);
      var adj = c.adjustments[d];
      var gap = gapVsAverage(s, avg, useRoas);
      campRows.push([c.name, c.channel, c.strategy, c.rule.text, DEVICE_NAME[d], adj === undefined ? 'none' : pct(adj),
        r2(s.cost), c.total.cost ? r2(100 * s.cost / c.total.cost) + '%' : '', s.clicks, r2(s.conv), r2(s.value),
        s.conv ? r2(s.cost / s.conv) : '', s.cost && s.value ? r2(s.value / s.cost) : '', s.clicks ? r2(100 * s.conv / s.clicks) : '',
        gap === null ? '' : pct(gap)]);
      var x = suggest(c, d, s, avg, useRoas);
      if (x) sugg.push(x);
    });
  });
  campRows[2][0] = 'Campaigns: ' + data.list.length + '. Rows read: ' + data.rows + '.';

  // Summary by device for the whole account.
  var accAvg = useRoas ? (total.cost ? total.value / total.cost : 0) : (total.conv ? total.cost / total.conv : 0);
  var limitedShare = total.cost ? Math.round(100 * limitedCost / total.cost) : 0;
  var note = limitedShare + '% of cost is in campaigns where your own device bid adjustments are not used, except -100% (Smart Bidding other than Target CPA, ' +
    'Target impression share) or not available at all (Performance Max): ' + limitedNames.length + ' of ' + data.list.length + ' campaigns.';
  var sumRows = [[head].concat(blank(9)), [note].concat(blank(9)),
    ['Account average ' + label + ': ' + (accAvg ? r2(accAvg) : 'none') + '. Nothing was changed in the account.'].concat(blank(9)),
    ['Device', 'Cost', 'Share of cost', 'Clicks', 'Conversions', 'Conv. value', 'CPA', 'ROAS', 'Conv. rate %', 'vs account']];
  DEVICES.forEach(function (d) {
    var s = byDevice[d];
    if (!s.impr) return;
    var gap = gapVsAverage(s, accAvg, useRoas);
    sumRows.push([DEVICE_NAME[d], r2(s.cost), total.cost ? r2(100 * s.cost / total.cost) + '%' : '', s.clicks, r2(s.conv), r2(s.value),
      s.conv ? r2(s.cost / s.conv) : '', s.cost && s.value ? r2(s.value / s.cost) : '', s.clicks ? r2(100 * s.conv / s.clicks) : '', gap === null ? '' : pct(gap)]);
  });
  sumRows.push(['Total', r2(total.cost), '100%', total.clicks, r2(total.conv), r2(total.value), total.conv ? r2(total.cost / total.conv) : '',
    total.cost && total.value ? r2(total.value / total.cost) : '', total.clicks ? r2(100 * total.conv / total.clicks) : '', '']);

  // Suggestions: ones you can apply first, then the biggest step.
  sugg.sort(function (a, b) { return (b.applies - a.applies) || (Math.abs(b.step) - Math.abs(a.step)) || (b.s.cost - a.s.cost); });
  var canApply = sugg.filter(function (x) { return x.applies; }).length;
  var sugRows = [[head].concat(blank(11)),
    ['Devices with ' + MIN_CLICKS + '+ clicks whose ' + (useRoas ? 'ROAS' : 'CPA') + ' is ' + Math.round(GAP * 100) + '%+ away from their campaign average. ' +
      'Set adjustments by hand; the script changed nothing.'].concat(blank(11)),
    ['You can apply: ' + canApply + '. Information only (your bid strategy or campaign type does not use them): ' + (sugg.length - canApply) + '.'].concat(blank(11)),
    ['Campaign', 'Device', 'Bid strategy', 'Can you apply it?', 'Current adjustment', 'Suggested adjustment', 'Device ' + label,
      'Campaign ' + label, 'vs campaign', 'Clicks', 'Cost', 'Conversions']];
  sugg.forEach(function (x) {
    sugRows.push([x.c.name, DEVICE_NAME[x.d], x.c.strategy, x.c.rule.text, x.cur === undefined ? 'none' : pct(x.cur), pct(x.next),
      x.own, r2(x.avg), x.gap === null ? 'no conversions' : pct(x.gap), x.s.clicks, r2(x.s.cost), r2(x.s.conv)]);
  });
  if (!sugg.length) sugRows.push(['No device with ' + MIN_CLICKS + '+ clicks is ' + Math.round(GAP * 100) + '% or more away from its campaign average.'].concat(blank(11)));

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Device performance: ' + account.getName());
  write(ss, 'Summary', sumRows);
  write(ss, 'Campaigns', campRows);
  write(ss, 'Suggestions', sugRows);

  Logger.log(head);
  Logger.log('Rows read: ' + data.rows + ', campaigns: ' + data.list.length + '. Cost ' + r2(total.cost) + ', conversions ' + r2(total.conv) + '.');
  Logger.log(note);
  Logger.log('Suggestions: ' + sugg.length + ' (you can apply ' + canApply + ').');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!sugg.length) {
    Logger.log('OK: no device far enough from its campaign average with enough clicks.');
    return;
  }
  var body = head + '\n\n' + note + '\n\n' +
    'Devices with ' + MIN_CLICKS + '+ clicks, ' + Math.round(GAP * 100) + '%+ away from their campaign average:\n' +
    sugg.slice(0, 20).map(function (x) {
      return '  ' + x.c.name + ', ' + DEVICE_NAME[x.d] + ': ' + label + ' ' + x.own + ' vs campaign ' + r2(x.avg) +
        ', ' + x.s.clicks + ' clicks, cost ' + cur + ' ' + r2(x.s.cost) + ' -> adjustment ' + (x.cur === undefined ? 'none' : pct(x.cur)) +
        ' to ' + pct(x.next) + (x.applies ? '' : ' [information only: ' + x.c.rule.text + ']');
    }).join('\n') + (sugg.length > 20 ? '\n  ... and ' + (sugg.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Set device adjustments by hand in the Devices table of the campaign (Bid adj. column).' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Device performance: ' + canApply + ' suggestions you can apply, ' + (sugg.length - canApply) +
    ' for information in ' + account.getName(), body);
}

/** Enabled campaigns with stats per device over the period. */
function readStats(from, to) {
  var byId = {}, list = [], n = 0;
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.bidding_strategy_type, segments.device, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM campaign WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name);
    if (!wanted(name)) continue;
    var d = String(r.segments.device);
    if (DEVICES.indexOf(d) < 0) continue;
    var id = String(r.campaign.id);
    var c = byId[id];
    if (!c) {
      c = byId[id] = { id: id, name: name, channel: String(r.campaign.advertisingChannelType), strategy: String(r.campaign.biddingStrategyType),
        devices: {}, adjustments: {}, total: empty() };
      list.push(c);
    }
    var m = r.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    add(c.devices[d] || (c.devices[d] = empty()), s);
    add(c.total, s);
    n++;
  }
  return { byId: byId, list: list, rows: n };
}

/** Current device bid adjustments of the campaigns read. bid_modifier 1.2 = +20%. A missing or 0 value is shown as "none". */
function readAdjustments(byId) {
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.status, campaign_criterion.type, campaign_criterion.device.type, campaign_criterion.bid_modifier " +
    "FROM campaign_criterion WHERE campaign_criterion.type = 'DEVICE' AND campaign.status = 'ENABLED'");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = byId[String(r.campaign.id)];
    var mod = Number(r.campaignCriterion.bidModifier);
    // A device that got impressions cannot be at -100%: 0 here means "not set".
    if (c && mod > 0) c.adjustments[String(r.campaignCriterion.device.type)] = mod - 1;
  }
}

/** What the campaign type and bid strategy do with a device bid adjustment. */
function deviceRule(channel, strategy) {
  if (NO_DEVICE_ADJ[channel]) return { applies: false, text: 'Not available in this campaign type' };
  if (FULL[strategy]) return { applies: true, text: 'Yes' };
  if (strategy === 'TARGET_CPA') return { applies: true, text: 'Yes, as a change to the CPA target' };
  if (ONLY_MINUS_100[strategy]) return { applies: false, text: 'Only -100% is used' };
  return { applies: false, text: 'Check in Google Ads' };
}

/** Device vs average: positive = better. CPA: average / device - 1. ROAS: device / average - 1. */
function gapVsAverage(s, avg, useRoas) {
  if (!avg) return null;
  if (useRoas) return s.cost ? s.value / s.cost / avg - 1 : null;
  return s.conv ? avg / (s.cost / s.conv) - 1 : null;
}

function suggest(c, d, s, avg, useRoas) {
  if (!ADJUSTABLE[d] || s.clicks < MIN_CLICKS || !avg) return null;
  var ratio, own;
  if (useRoas) {
    if (!s.cost) return null;
    ratio = s.value / s.cost / avg;
    own = r2(s.value / s.cost);
  } else {
    ratio = s.conv ? avg / (s.cost / s.conv) : 0;      // 0 = clicks but no conversions
    own = s.conv ? r2(s.cost / s.conv) : 'no conversions';
  }
  if (ratio > 1 - GAP && ratio < 1 + GAP) return null;
  // Square root softens the jump, then the step is capped.
  var factor = ratio > 0 ? Math.sqrt(ratio) : 1 - MAX_ADJUSTMENT;
  factor = Math.max(1 - MAX_ADJUSTMENT, Math.min(1 + MAX_ADJUSTMENT, factor));
  var cur = c.adjustments[d];
  var next = (1 + (cur || 0)) * factor - 1;
  next = Math.max(-0.9, Math.min(9, next));             // Google allows -100% to +900%; -100% is left to you
  return { c: c, d: d, s: s, avg: avg, own: own, cur: cur, next: next, step: factor - 1, gap: gapVsAverage(s, avg, useRoas), applies: c.rule.applies };
}

function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function add(a, b) { a.impr += b.impr; a.clicks += b.clicks; a.cost += b.cost; a.conv += b.conv; a.value += b.value; }
function pct(x) { var p = Math.round(x * 100); return (p > 0 ? '+' : '') + p + '%'; }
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

function r2(x) {
  return Math.round(x * 100) / 100;
}
