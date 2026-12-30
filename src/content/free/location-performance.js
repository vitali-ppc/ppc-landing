/**
 * Location Performance: a free Google Ads script by kampaio.com
 *
 * What it does: splits the last 30 days of every enabled campaign by where
 * people physically were when they saw your ad: country, region or city
 * (setting LEVEL). It writes one Google Sheet: per campaign and location
 * the impressions, clicks, cost, conversions, conversion value, CPA and
 * ROAS, next to the campaign's own CPA and ROAS. A "Flags" tab lists the
 * locations that spent at least MIN_COST with no conversions, or with a CPA
 * at least CPA_ALERT times the campaign's. An "Outside targeting" tab lists
 * the money spent on people who were NOT in one of the campaign's targeted
 * locations, with the campaign's location option ("Presence or interest"
 * or "Presence"). Optionally it emails you the flags.
 *
 * The data comes from the user location view: the physical location of the
 * person, not the location they searched for or showed interest in. That
 * is a different number from the "Matched locations" view in Google Ads,
 * which mixes physical locations and locations of interest.
 *
 * What it changes in your account: nothing. It only reads stats, location
 * names and the location option of each campaign, writes to a spreadsheet
 * and sends an email. It never touches bids, bid adjustments or targeting.
 * Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly (or Weekly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the flags (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var LEVEL = 'REGION';                 // 'COUNTRY', 'REGION' (state, province, Bundesland) or 'CITY'; CITY gives many rows in big accounts
var MIN_COST = 50;                    // a location must have spent at least this much (account currency) to be flagged; rule of thumb, not a Google number
var CPA_ALERT = 1.5;                  // flag a location whose CPA is at least 1.5 times its campaign's CPA; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var SEGMENT = { REGION: 'segments.geo_target_region', CITY: 'segments.geo_target_city' };
var OPTION_NAME = { PRESENCE_OR_INTEREST: 'Presence or interest', PRESENCE: 'Presence', SEARCH_INTEREST: 'Search interest' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var level = String(LEVEL).toUpperCase();
  if (level !== 'COUNTRY' && !SEGMENT[level]) level = 'REGION';
  var levelName = level.charAt(0) + level.slice(1).toLowerCase();

  // 1. Country rows: the campaign totals and the targeted / not targeted split.
  var base = readRows(from, to, '');
  if (!base.list.length) {
    Logger.log('No enabled campaign with impressions from ' + from + ' to ' + to + ' in the campaigns read. Nothing saved.');
    return;
  }
  // 2. Rows at the chosen level (the country rows are reused for COUNTRY).
  var detail = level === 'COUNTRY' ? base : readRows(from, to, SEGMENT[level]);
  var names = readNames(detail.geos.concat(base.geos));

  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur + ', by ' + levelName.toLowerCase() +
    ' where people physically were';
  var total = empty(), outsideTotal = empty();
  base.list.forEach(function (c) { add(total, c.total); add(outsideTotal, c.outside); });

  // Location rows with the campaign's own numbers and flags.
  var locRows = [], flags = [], outside = [];
  detail.rows.forEach(function (x) {
    var c = base.byId[x.campaignId];
    if (!c) return;                                       // campaign without country rows: cannot compare
    var place = placeName(x, names, level);
    var cCpa = c.total.conv ? c.total.cost / c.total.conv : 0;
    var why = flagReason(x.s, cCpa, c.total.conv);
    var line = { c: c, x: x, place: place, cCpa: cCpa, why: why };
    locRows.push(line);
    if (why) flags.push(line);
    if (!x.targeted) outside.push(line);
  });
  locRows.sort(function (a, b) { return (b.c.total.cost - a.c.total.cost) || (b.x.s.cost - a.x.s.cost); });
  flags.sort(function (a, b) { return b.x.s.cost - a.x.s.cost; });
  outside.sort(function (a, b) { return b.x.s.cost - a.x.s.cost; });

  var cols = ['Campaign', levelName, 'Country', 'Targeted?', 'Impressions', 'Clicks', 'Cost', 'Conversions', 'Conv. value', 'CPA', 'ROAS',
    'Campaign CPA', 'Campaign ROAS', 'CPA vs campaign', 'Flag'];
  var W = cols.length;
  var locSheet = [[head].concat(blank(W - 1)),
    ['Nothing was changed in the account. "CPA vs campaign" = location CPA / campaign CPA; 1.50 means 50% more expensive per conversion.'].concat(blank(W - 1)),
    ['Rows: ' + locRows.length + '. Campaigns: ' + base.list.length + '. Cost in these rows: ' + r2(sum(locRows)) + ' of ' + r2(total.cost) +
      (level === 'COUNTRY' ? '.' : ' (the rest has no known ' + levelName.toLowerCase() + ').')].concat(blank(W - 1)),
    cols];
  locRows.forEach(function (l) { locSheet.push(rowOf(l)); });

  var flagSheet = [[head].concat(blank(W - 1)),
    ['Locations with cost of ' + MIN_COST + '+ and no conversions, or a CPA ' + CPA_ALERT + 'x or more of the campaign CPA. Nothing was changed.'].concat(blank(W - 1)),
    ['Flagged: ' + flags.length + ', cost ' + r2(sum(flags)) + ' ' + cur + '.'].concat(blank(W - 1)), cols];
  flags.forEach(function (l) { flagSheet.push(rowOf(l)); });
  if (!flags.length) flagSheet.push(['No location passed the limits.'].concat(blank(W - 1)));

  var outSheet = [[head].concat(blank(W))],
    outShare = total.cost ? Math.round(1000 * outsideTotal.cost / total.cost) / 10 : 0;
  outSheet.push(['People who were outside every location the campaign targets. Cost ' + r2(outsideTotal.cost) + ' ' + cur + ' (' + outShare +
    '% of all cost), conversions ' + r2(outsideTotal.conv) + '. Nothing was changed.'].concat(blank(W)));
  outSheet.push(['"Presence or interest" lets Google show ads to people outside your locations who show interest in them. "Presence" does not, but still counts people who are regularly in your locations.'].concat(blank(W)));
  outSheet.push(['Location option'].concat(cols));
  outside.forEach(function (l) { outSheet.push([optionName(l.c.option)].concat(rowOf(l))); });
  if (!outside.length) outSheet.push(['No cost outside the targeted locations in this period.'].concat(blank(W)));

  // Summary: one line per campaign.
  var sumCols = ['Campaign', 'Type', 'Location option', 'Cost', 'Conversions', 'Conv. value', 'CPA', 'ROAS', 'Cost outside targeting',
    'Share outside', 'Flagged locations', 'Cost in flagged locations'];
  var sumSheet = [[head].concat(blank(sumCols.length - 1)),
    ['Nothing was changed in the account. Flags: cost ' + MIN_COST + '+ and no conversions, or CPA ' + CPA_ALERT + 'x the campaign (rule of thumb, not a Google number).'].concat(blank(sumCols.length - 1)),
    ['Outside targeting: ' + r2(outsideTotal.cost) + ' ' + cur + ' (' + outShare + '% of cost). Flagged ' + levelName.toLowerCase() + ' rows: ' + flags.length + '.'].concat(blank(sumCols.length - 1)),
    sumCols];
  base.list.sort(function (a, b) { return b.total.cost - a.total.cost; });
  base.list.forEach(function (c) {
    var f = flags.filter(function (l) { return l.c === c; });
    var t = c.total;
    sumSheet.push([c.name, c.channel, optionName(c.option), r2(t.cost), r2(t.conv), r2(t.value), t.conv ? r2(t.cost / t.conv) : '',
      t.cost && t.value ? r2(t.value / t.cost) : '', r2(c.outside.cost), t.cost ? r2(100 * c.outside.cost / t.cost) + '%' : '', f.length, r2(sum(f))]);
  });
  sumSheet.push(['Total', '', '', r2(total.cost), r2(total.conv), r2(total.value), total.conv ? r2(total.cost / total.conv) : '',
    total.cost && total.value ? r2(total.value / total.cost) : '', r2(outsideTotal.cost), outShare + '%', flags.length, r2(sum(flags))]);

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Location performance: ' + account.getName());
  write(ss, 'Summary', sumSheet);
  write(ss, 'Locations', locSheet);
  write(ss, 'Flags', flagSheet);
  write(ss, 'Outside targeting', outSheet);

  var bigOutside = outside.filter(function (l) { return l.x.s.cost >= MIN_COST; });
  Logger.log(head);
  Logger.log('Country rows: ' + base.n + ', ' + levelName.toLowerCase() + ' rows: ' + detail.n + ', campaigns: ' + base.list.length +
    '. Cost ' + r2(total.cost) + ', conversions ' + r2(total.conv) + '.');
  Logger.log('Flagged: ' + flags.length + ' (cost ' + r2(sum(flags)) + '). Outside targeting: ' + r2(outsideTotal.cost) + ' (' + outShare + '%).');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!flags.length && !bigOutside.length) {
    Logger.log('OK: no location with ' + MIN_COST + '+ cost and no conversions or a CPA ' + CPA_ALERT + 'x the campaign, and no ' + MIN_COST +
      '+ cost outside the targeted locations.');
    return;
  }
  var body = head + '\n\n' +
    (flags.length ? 'Flagged locations (cost ' + MIN_COST + '+, no conversions or CPA ' + CPA_ALERT + 'x the campaign):\n' +
      flags.slice(0, 20).map(function (l) {
        return '  ' + l.c.name + ', ' + l.place.full + ': cost ' + cur + ' ' + r2(l.x.s.cost) + ', ' + r2(l.x.s.conv) + ' conv., ' + l.why;
      }).join('\n') + (flags.length > 20 ? '\n  ... and ' + (flags.length - 20) + ' more in the sheet' : '') + '\n\n' : '') +
    (bigOutside.length ? 'Cost outside the targeted locations: ' + cur + ' ' + r2(outsideTotal.cost) + ' (' + outShare + '% of cost):\n' +
      bigOutside.slice(0, 10).map(function (l) {
        return '  ' + l.c.name + ' [' + optionName(l.c.option) + '], ' + l.place.full + ': cost ' + cur + ' ' + r2(l.x.s.cost) + ', ' + r2(l.x.s.conv) + ' conv.';
      }).join('\n') + (bigOutside.length > 10 ? '\n  ... and ' + (bigOutside.length - 10) + ' more in the sheet' : '') + '\n\n' : '') +
    'Nothing was changed. Bid adjustments and exclusions are set by hand in the Locations page of the campaign.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Location performance: ' + flags.length + ' flagged locations, ' + cur + ' ' + r2(outsideTotal.cost) +
    ' outside targeting in ' + account.getName(), body);
}

/** Stats from user_location_view. segment = '' (country only) or a geo segment field. */
function readRows(from, to, segment) {
  var byId = {}, list = [], rows = [], geos = {}, n = 0;
  var res = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.geo_target_type_setting.positive_geo_target_type, " +
    "user_location_view.country_criterion_id, user_location_view.targeting_location, " + (segment ? segment + ", " : "") +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM user_location_view WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  while (res.hasNext()) {
    var r = res.next();
    var name = String(r.campaign.name);
    if (!wanted(name)) continue;
    var id = String(r.campaign.id);
    var c = byId[id];
    if (!c) {
      var gts = r.campaign.geoTargetTypeSetting || {};
      c = byId[id] = { id: id, name: name, channel: String(r.campaign.advertisingChannelType), option: String(gts.positiveGeoTargetType || ''),
        total: empty(), outside: empty() };
      list.push(c);
    }
    var ulv = r.userLocationView;
    var country = 'geoTargetConstants/' + String(ulv.countryCriterionId);
    var targeted = ulv.targetingLocation === true || String(ulv.targetingLocation) === 'true';
    var geo = '';
    if (segment) {
      geo = segment === SEGMENT.CITY ? r.segments.geoTargetCity : r.segments.geoTargetRegion;
      geo = geo ? String(geo) : '';
    }
    var m = r.metrics;
    var s = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
      conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    add(c.total, s);
    if (!targeted) add(c.outside, s);
    geos[country] = 1;
    if (geo) geos[geo] = 1;
    rows.push({ campaignId: id, country: country, geo: geo, targeted: targeted, s: s });
    n++;
  }
  return { byId: byId, list: list, rows: rows, geos: Object.keys(geos), n: n };
}

/** English names of the locations, 200 at a time. */
function readNames(list) {
  var names = {}, seen = {}, todo = [];
  list.forEach(function (g) { if (g && !seen[g]) { seen[g] = 1; todo.push(g); } });
  for (var i = 0; i < todo.length; i += 200) {
    var part = todo.slice(i, i + 200).map(function (g) { return "'" + g + "'"; }).join(', ');
    var res = AdsApp.search("SELECT geo_target_constant.resource_name, geo_target_constant.name, geo_target_constant.canonical_name, " +
      "geo_target_constant.target_type FROM geo_target_constant WHERE geo_target_constant.resource_name IN (" + part + ")");
    while (res.hasNext()) {
      var g = res.next().geoTargetConstant;
      names[String(g.resourceName)] = { name: String(g.name), canonical: String(g.canonicalName), type: String(g.targetType) };
    }
  }
  return names;
}

function placeName(x, names, level) {
  var country = names[x.country] ? names[x.country].name : x.country.replace('geoTargetConstants/', 'ID ');
  if (level === 'COUNTRY') return { name: country, country: country, full: country };
  var n = x.geo ? (names[x.geo] ? names[x.geo].name : x.geo.replace('geoTargetConstants/', 'ID ')) : 'Unknown';
  return { name: n, country: country, full: n + ' (' + country + ')' };
}

/** Why a location is flagged, or '' if not. */
function flagReason(s, cCpa, cConv) {
  if (s.cost < MIN_COST) return '';
  if (!s.conv) return cConv ? 'no conversions' : 'no conversions (the campaign has none either)';
  if (cCpa && s.cost / s.conv >= CPA_ALERT * cCpa) return 'CPA ' + r2(s.cost / s.conv / cCpa) + 'x the campaign';
  return '';
}

function rowOf(l) {
  var s = l.x.s, t = l.c.total;
  return [l.c.name, l.place.name, l.place.country, l.x.targeted ? 'yes' : 'no', s.impr, s.clicks, r2(s.cost), r2(s.conv), r2(s.value),
    s.conv ? r2(s.cost / s.conv) : '', s.cost && s.value ? r2(s.value / s.cost) : '', l.cCpa ? r2(l.cCpa) : '',
    t.cost && t.value ? r2(t.value / t.cost) : '', s.conv && l.cCpa ? r2(s.cost / s.conv / l.cCpa) : '', l.why];
}

function optionName(o) { return OPTION_NAME[o] || (o ? o : 'unknown'); }
function sum(lines) { var t = 0; lines.forEach(function (l) { t += l.x.s.cost; }); return t; }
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

function r2(x) {
  return Math.round(x * 100) / 100;
}
