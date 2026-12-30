/**
 * Gender and Age: a free Google Ads script by kampaio.com
 *
 * What it does: for every enabled campaign it adds up the last 30 days by
 * gender, age range, parental status and household income and writes
 * impressions, clicks, cost, share of cost, conversions, share of
 * conversions, CPA, ROAS, the current bid adjustment and whether the
 * segment is excluded to a Google Sheet. A "Summary" tab adds the account
 * up by segment. A "Flags" tab lists the segments that spent at least
 * MIN_COST and either have no conversions or a CPA far above the average
 * of the segments Google could identify in the same campaign.
 * Optionally it emails you the list.
 *
 * "Unknown" = people whose age, gender, parental status or income Google
 * has not identified. It is listed in the sheet but never flagged: Google
 * advises to exclude it only if you are sure you want a narrow audience.
 *
 * Stats come from ad groups, so Performance Max is not in the stats; its
 * campaign-level age and gender exclusions are listed.
 *
 * What it changes in your account: nothing. It only reads stats, bid
 * adjustments and exclusions, writes to a spreadsheet and sends an email.
 * It never adds an exclusion or touches bids. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the flags (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var MIN_COST = 50;                    // a segment must have spent at least this much (account currency) in a campaign to be flagged; rule of thumb, not a Google number
var CPA_ALERT = 1.5;                  // flag when the segment CPA is at least 1.5x the campaign's CPA of identified segments; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var DIMS = [
  { key: 'GENDER', name: 'Gender', view: 'gender_view', field: 'gender' },
  { key: 'AGE_RANGE', name: 'Age', view: 'age_range_view', field: 'age_range' },
  { key: 'PARENTAL_STATUS', name: 'Parental status', view: 'parental_status_view', field: 'parental_status' },
  { key: 'INCOME_RANGE', name: 'Household income', view: 'income_range_view', field: 'income_range' }
];
var LABEL = {
  FEMALE: 'Female', MALE: 'Male', PARENT: 'Parent', NOT_A_PARENT: 'Not a parent',
  AGE_RANGE_18_24: '18-24', AGE_RANGE_25_34: '25-34', AGE_RANGE_35_44: '35-44', AGE_RANGE_45_54: '45-54',
  AGE_RANGE_55_64: '55-64', AGE_RANGE_65_UP: '65+',
  INCOME_RANGE_90_UP: 'Top 10%', INCOME_RANGE_80_90: '11-20%', INCOME_RANGE_70_80: '21-30%',
  INCOME_RANGE_60_70: '31-40%', INCOME_RANGE_50_60: '41-50%', INCOME_RANGE_0_50: 'Lower 50%'
};
var ORDER = ['FEMALE', 'MALE', 'AGE_RANGE_18_24', 'AGE_RANGE_25_34', 'AGE_RANGE_35_44', 'AGE_RANGE_45_54', 'AGE_RANGE_55_64',
  'AGE_RANGE_65_UP', 'PARENT', 'NOT_A_PARENT', 'INCOME_RANGE_90_UP', 'INCOME_RANGE_80_90', 'INCOME_RANGE_70_80',
  'INCOME_RANGE_60_70', 'INCOME_RANGE_50_60', 'INCOME_RANGE_0_50', 'UNKNOWN'];
// Help "About bid adjustments": demographic adjustments work with manual bidding and Maximize clicks; Smart Bidding does not use them.
var BIDS_USED = { MANUAL_CPC: 1, MANUAL_CPM: 1, MANUAL_CPV: 1, TARGET_SPEND: 1 };   // TARGET_SPEND = Maximize clicks
var NO_BID_ADJ = { PERFORMANCE_MAX: 1, SMART: 1, MULTI_CHANNEL: 1 };             // MULTI_CHANNEL = App campaigns

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;

  var camps = {}, rowsRead = 0;
  DIMS.forEach(function (dim) { rowsRead += readStats(dim, from, to, camps); });
  var excl = readExclusions(camps);
  var list = Object.keys(camps).map(function (id) { return camps[id]; });
  if (!list.length) {
    Logger.log('No enabled campaign with demographic stats or exclusions from ' + from + ' to ' + to + ' in the campaigns read. Nothing saved.');
    return;
  }
  list.sort(function (a, b) { return b.cost - a.cost; });

  var segRows = [[head].concat(blank(17)),
    ['Nothing was changed in the account. "Known CPA" = CPA of the campaign without the Unknown segment; flags compare with it.'].concat(blank(17)),
    [''].concat(blank(17)),
    ['Campaign', 'Type', 'Bid strategy', 'What you can do', 'Dimension', 'Segment', 'Impressions', 'Clicks', 'Cost', 'Share of cost',
      'Conversions', 'Share of conversions', 'CPA', 'Known CPA', 'ROAS', 'Bid adjustment', 'Excluded', 'Flag']];
  var flags = [], acc = {}, noConvCamps = [];
  list.forEach(function (c) {
    c.rule = lever(c.channel, c.strategy);
    DIMS.forEach(function (dim) {
      var d = c.dims[dim.key];
      if (!d) return;
      var tot = empty(), known = empty();
      eachSeg(d, function (v, s) { add(tot, s); if (v !== 'UNKNOWN') add(known, s); });
      var knownCpa = known.conv ? known.cost / known.conv : 0;
      if (tot.cost >= MIN_COST && !tot.conv && noConvCamps.indexOf(c.name) < 0) noConvCamps.push(c.name);
      eachSeg(d, function (v, s) {
        var a = acc[dim.key + '|' + v] || (acc[dim.key + '|' + v] = { dim: dim, v: v, s: empty() });
        add(a.s, s);
        var why = flagReason(v, s, tot, knownCpa);
        segRows.push([c.name, c.channel, c.strategy, c.rule, dim.name, label(v), s.impr, s.clicks, r2(s.cost),
          tot.cost ? r2(100 * s.cost / tot.cost) + '%' : '', r2(s.conv), tot.conv ? r2(100 * s.conv / tot.conv) + '%' : '',
          s.conv ? r2(s.cost / s.conv) : '', knownCpa ? r2(knownCpa) : '', s.cost && s.value ? r2(s.value / s.cost) : '',
          modText(s), exclText(s), why]);
        if (why) flags.push({ c: c, dim: dim, v: v, s: s, why: why, knownCpa: knownCpa });
      });
    });
  });
  segRows[2][0] = 'Campaigns: ' + list.length + '. Stats rows read: ' + rowsRead + '. Exclusions read: ' + excl + '.';

  // Summary: the account by segment.
  var sumRows = [[head].concat(blank(9)),
    ['"Unknown" = people Google has not identified. Google: exclude it only if you are sure you want a narrow audience. Nothing was changed.'].concat(blank(9)),
    [''].concat(blank(9)),
    ['Dimension', 'Segment', 'Impressions', 'Clicks', 'Cost', 'Share of cost', 'Conversions', 'Share of conversions', 'CPA', 'ROAS']];
  DIMS.forEach(function (dim) {
    var keys = Object.keys(acc).filter(function (k) { return acc[k].dim.key === dim.key; });
    keys.sort(function (a, b) { return ORDER.indexOf(acc[a].v) - ORDER.indexOf(acc[b].v); });
    var tot = empty();
    keys.forEach(function (k) { add(tot, acc[k].s); });
    keys.forEach(function (k) {
      var s = acc[k].s;
      sumRows.push([dim.name, label(acc[k].v), s.impr, s.clicks, r2(s.cost), tot.cost ? r2(100 * s.cost / tot.cost) + '%' : '', r2(s.conv),
        tot.conv ? r2(100 * s.conv / tot.conv) + '%' : '', s.conv ? r2(s.cost / s.conv) : '', s.cost && s.value ? r2(s.value / s.cost) : '']);
    });
  });
  var unk = acc['AGE_RANGE|UNKNOWN'], ageTot = empty();
  Object.keys(acc).forEach(function (k) { if (acc[k].dim.key === 'AGE_RANGE') add(ageTot, acc[k].s); });
  if (unk && ageTot.cost) sumRows[2][0] = 'Unknown age: ' + Math.round(100 * unk.s.cost / ageTot.cost) + '% of cost, ' +
    (ageTot.conv ? Math.round(100 * unk.s.conv / ageTot.conv) : 0) + '% of conversions.';

  flags.sort(function (a, b) { return b.s.cost - a.s.cost; });
  var flagRows = [[head].concat(blank(11)),
    ['Segments with cost ' + cur + ' ' + MIN_COST + '+ and no conversions, or a CPA ' + CPA_ALERT + 'x+ the campaign\'s Known CPA. Unknown and excluded segments are never flagged. ' +
      'The script changed nothing.'].concat(blank(11)),
    [noConvCamps.length ? 'Not flagged because the whole campaign has no conversions: ' + noConvCamps.join(', ') : ''].concat(blank(11)),
    ['Campaign', 'Dimension', 'Segment', 'Why', 'What you can do', 'Cost', 'Clicks', 'Conversions', 'CPA', 'Known CPA', 'Bid adjustment', 'Share of cost']];
  flags.forEach(function (x) {
    flagRows.push([x.c.name, x.dim.name, label(x.v), x.why, x.c.rule, r2(x.s.cost), x.s.clicks, r2(x.s.conv),
      x.s.conv ? r2(x.s.cost / x.s.conv) : 'no conversions', x.knownCpa ? r2(x.knownCpa) : '', modText(x.s), shareOf(x)]);
  });
  if (!flags.length) flagRows.push(['No segment passed the limits.'].concat(blank(11)));

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Gender and age: ' + account.getName());
  write(ss, 'Summary', sumRows);
  write(ss, 'Segments', segRows);
  write(ss, 'Flags', flagRows);

  Logger.log(head);
  Logger.log(segRows[2][0]);
  if (sumRows[2][0]) Logger.log(sumRows[2][0]);
  if (noConvCamps.length) Logger.log('No conversions in the whole campaign, not flagged: ' + noConvCamps.join(', '));
  Logger.log('Flags: ' + flags.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flags.length) {
    Logger.log('OK: no segment with enough cost and no conversions or a CPA far above its campaign.');
    return;
  }
  var body = head + '\n\n' + 'Segments with cost ' + MIN_COST + '+ and no conversions, or a CPA ' + CPA_ALERT + 'x+ their campaign (without Unknown):\n' +
    flags.slice(0, 20).map(function (x) {
      return '  ' + x.c.name + ', ' + x.dim.name + ' ' + label(x.v) + ': ' + x.why + ', cost ' + cur + ' ' + r2(x.s.cost) + ', ' +
        x.s.clicks + ' clicks, ' + r2(x.s.conv) + ' conversions [' + x.c.rule + ']';
    }).join('\n') + (flags.length > 20 ? '\n  ... and ' + (flags.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Check the numbers over a longer period before you lower a bid or exclude a segment.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Gender and age: ' + flags.length + (flags.length > 1 ? ' segments' : ' segment') + ' to check in ' + account.getName(), body);
}

/** Stats of one demographic view, added up per campaign and segment. Ad group adjustments and exclusions are counted per segment. */
function readStats(dim, from, to, camps) {
  var n = 0;
  var rows = AdsApp.search(
    'SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.bidding_strategy_type, ad_group.id, ' +
    'ad_group_criterion.' + dim.field + '.type, ad_group_criterion.negative, ad_group_criterion.bid_modifier, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
    'FROM ' + dim.view + " WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name);
    if (!wanted(name)) continue;
    var c = camp(camps, r.campaign);
    var v = norm(r.adGroupCriterion[toCamel(dim.field)].type);
    var m = r.metrics;
    var st = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    var s = seg(c, dim.key, v);
    add(s, st);
    var ag = String(r.adGroup.id);
    if (!s.ags[ag]) { s.ags[ag] = 1; s.agCount++; }
    var mod = Number(r.adGroupCriterion.bidModifier);
    if (mod > 0 && mod !== 1) s.mods[ag] = mod - 1;      // 0 or missing = not set
    if (dim.key === 'GENDER') c.cost += st.cost;
    n++;
  }
  return n;
}

/** Exclusions (negative criteria) at ad group and campaign level. A removed exclusion is not read. */
function readExclusions(camps) {
  var n = 0, f = 'age_range.type, X.gender.type, X.parental_status.type, X.income_range.type';
  var q = [
    { lvl: 'campaign', from: 'campaign_criterion', obj: 'campaignCriterion' },
    { lvl: 'ad group', from: 'ad_group_criterion', obj: 'adGroupCriterion' }
  ];
  q.forEach(function (x) {
    var rows = AdsApp.search(
      'SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.bidding_strategy_type, ' +
      (x.lvl === 'ad group' ? 'ad_group.id, ' : '') + x.from + '.type, ' + x.from + '.negative, ' + x.from + '.' + f.replace(/X\./g, x.from + '.') +
      ' FROM ' + x.from + " WHERE campaign.status = 'ENABLED' AND " + x.from + ".type IN ('AGE_RANGE', 'GENDER', 'PARENTAL_STATUS', 'INCOME_RANGE') AND " +
      x.from + '.negative = TRUE AND ' + x.from + ".status != 'REMOVED'");
    while (rows.hasNext()) {
      var r = rows.next();
      if (!wanted(String(r.campaign.name))) continue;
      var k = r[x.obj], type = String(k.type);
      var dim = DIMS.filter(function (d) { return d.key === type; })[0];
      if (!dim || !k[toCamel(dim.field)]) continue;
      var s = seg(camp(camps, r.campaign), type, norm(k[toCamel(dim.field)].type));
      if (x.lvl === 'campaign') s.exclCampaign = true;
      else s.exclAgs[String(r.adGroup.id)] = 1;
      n++;
    }
  });
  return n;
}

function camp(camps, rc) {
  var id = String(rc.id);
  return camps[id] || (camps[id] = { id: id, name: String(rc.name), channel: String(rc.advertisingChannelType),
    strategy: String(rc.biddingStrategyType), dims: {}, cost: 0 });
}
function seg(c, key, v) {
  var d = c.dims[key] || (c.dims[key] = {});
  if (!d[v]) { d[v] = empty(); d[v].ags = {}; d[v].agCount = 0; d[v].mods = {}; d[v].exclAgs = {}; d[v].exclCampaign = false; }
  return d[v];
}
function eachSeg(d, fn) {
  Object.keys(d).sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); }).forEach(function (v) { fn(v, d[v]); });
}

/** Undetermined (and the API's UNKNOWN) all mean "Google has not identified this person". */
function norm(t) {
  var s = String(t);
  return /UNDETERMINED|^UNKNOWN$|^UNSPECIFIED$/.test(s) ? 'UNKNOWN' : s;
}
function label(v) { return v === 'UNKNOWN' ? 'Unknown' : (LABEL[v] || v); }

function flagReason(v, s, tot, knownCpa) {
  if (v === 'UNKNOWN' || s.exclCampaign || s.cost < MIN_COST) return '';
  if (!tot.conv) return '';                                     // the whole campaign has no conversions: not a segment problem
  if (!s.conv) return 'No conversions';
  if (knownCpa && s.cost / s.conv >= CPA_ALERT * knownCpa) return 'CPA ' + r2(s.cost / s.conv / knownCpa) + 'x the campaign';
  return '';
}

/** What the campaign type and bid strategy let you do with a demographic segment. */
function lever(channel, strategy) {
  if (NO_BID_ADJ[channel]) return channel === 'PERFORMANCE_MAX' ? 'Exclusion only (age and gender, campaign settings)' : 'Not available in this campaign type';
  if (BIDS_USED[strategy]) return 'Bid adjustment or exclusion';
  return 'Exclusion only (your bid strategy ignores demographic bid adjustments)';
}

function modText(s) {
  var set = Object.keys(s.mods);
  if (!set.length) return 'none';
  var first = s.mods[set[0]];
  var same = set.every(function (k) { return s.mods[k] === first; });
  if (same && set.length === s.agCount) return pct(first);
  return 'varies (' + set.length + ' of ' + s.agCount + ' ad groups set)';
}
function exclText(s) {
  if (s.exclCampaign) return 'Yes, campaign level';
  var n = Object.keys(s.exclAgs).length;
  return n ? 'In ' + n + ' ad group' + (n > 1 ? 's' : '') : 'No';
}
function shareOf(x) {
  var tot = 0;
  eachSeg(x.c.dims[x.dim.key], function (v, s) { tot += s.cost; });
  return tot ? r2(100 * x.s.cost / tot) + '%' : '';
}

function toCamel(f) { return f.replace(/_([a-z])/g, function (m, ch) { return ch.toUpperCase(); }); }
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
