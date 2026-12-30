/**
 * PMax Channel Split: a free Google Ads script by kampaio.com
 *
 * What it does: it writes one Google Sheet that shows where the money of
 * your Performance Max campaigns goes: Google Search, Search partners,
 * Display, YouTube, Discover, Gmail, Maps. It uses Google's own channel
 * data (segments.ad_network_type), not an estimate. For every channel you
 * get cost, share of cost, impressions, clicks, conversions, conversion
 * value, CPA and ROAS of the last 30 days, for the whole account and for
 * each campaign. A third tab splits each channel by ad format: ads using
 * product data from Merchant Center (Shopping and other feed ads), ads
 * using video, both, or neither. A channel that spent at least
 * MIN_COST_NO_CONVERSIONS with 0 conversions is highlighted. If you set
 * EMAIL, you also get a short summary by email when a channel is flagged.
 *
 * What it changes in your account: nothing. It only reads campaign stats,
 * writes to a spreadsheet and sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // length of the period, ending yesterday
var MIN_COST_NO_CONVERSIONS = 50;     // flag a channel of a campaign that spent at least this much (account currency) in the period with 0 conversions; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

// Google's ad network types, in the names the Google Ads channel performance report uses.
var CHANNEL = {
  SEARCH: 'Google Search', SEARCH_PARTNERS: 'Search partners', CONTENT: 'Display', YOUTUBE: 'YouTube',
  DISCOVER: 'Discover', GMAIL: 'Gmail', MAPS: 'Maps', GOOGLE_TV: 'Google TV',
  GOOGLE_OWNED_CHANNELS: 'Google owned channels (older data)', MIXED: 'Cross-network'
};
var CHANNEL_ORDER = ['Google Search', 'Search partners', 'Display', 'YouTube', 'Discover', 'Gmail', 'Maps', 'Google TV',
  'Google owned channels (older data)', 'Cross-network'];
var FORMAT_ORDER = ['Product data (Shopping and feed ads)', 'Product data + video', 'Video', 'Other (text, image)'];
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var period = from + ' to ' + to;

  var rows = AdsApp.search("SELECT campaign.id, campaign.name, campaign.advertising_channel_type, campaign.status, " +
    "segments.ad_network_type, segments.ad_using_product_data, segments.ad_using_video, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM campaign WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND campaign.status IN ('ENABLED', 'PAUSED') " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "'");

  var total = zero();
  var byChannel = {};      // channel -> metrics, whole account
  var byFormat = {};       // format -> metrics, whole account
  var camps = {};          // campaign id -> { name, m, channels: { channel -> metrics }, formats: { channel|format -> metrics } }
  var campOrder = [];
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var id = String(r.campaign.id);
    var c = camps[id];
    if (!c) {
      c = camps[id] = { name: String(r.campaign.name), m: zero(), channels: {}, formats: {} };
      campOrder.push(id);
    }
    var ch = channelName(r.segments.adNetworkType);
    var fmt = formatName(r.segments.adUsingProductData, r.segments.adUsingVideo);
    add(total, r.metrics);
    add(c.m, r.metrics);
    add(byChannel[ch] || (byChannel[ch] = zero()), r.metrics);
    add(byFormat[fmt] || (byFormat[fmt] = zero()), r.metrics);
    add(c.channels[ch] || (c.channels[ch] = zero()), r.metrics);
    add(c.formats[ch + '|' + fmt] || (c.formats[ch + '|' + fmt] = zero()), r.metrics);
  }
  if (!campOrder.length) {
    Logger.log('No Performance Max campaign with data in ' + period + ' (after the campaign name filters). Nothing to report.');
    return;
  }

  var list = campOrder.map(function (id) { return camps[id]; }).sort(function (a, b) { return b.m.cost - a.m.cost; });

  // Flags: a channel of a campaign that spent at least MIN_COST_NO_CONVERSIONS with 0 conversions.
  var flags = [];
  list.forEach(function (c) {
    c.flagged = {};
    sortedKeys(c.channels, CHANNEL_ORDER).forEach(function (ch) {
      var m = c.channels[ch];
      if (m.cost >= MIN_COST_NO_CONVERSIONS && m.conv === 0) {
        c.flagged[ch] = true;
        flags.push({ campaign: c.name, channel: ch, m: m, share: share(m.cost, c.m.cost) });
      }
    });
  });
  flags.sort(function (a, b) { return b.m.cost - a.m.cost; });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('PMax Channel Split: ' + account.getName());

  var head = ['Cost (' + cur + ')', 'Share of cost', 'Impressions', 'Clicks', 'Conversions', 'Share of conversions',
    'Conv. value (' + cur + ')', 'CPA (' + cur + ')', 'ROAS'];

  // Summary: whole account by channel, then by format.
  var s = [pad(['PMax Channel Split', 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')', 'Period: ' + period,
      'Campaigns: ' + list.length]), pad([]), ['Channel'].concat(head)];
  sortedKeys(byChannel, CHANNEL_ORDER).forEach(function (ch) { s.push([ch].concat(line(byChannel[ch], total))); });
  s.push(['All channels'].concat(line(total, total)));
  s.push(pad([]));
  s.push(['Ad format (all channels)'].concat(head));
  sortedKeys(byFormat, FORMAT_ORDER).forEach(function (f) { s.push([f].concat(line(byFormat[f], total))); });
  s.push(pad([]));
  s.push(pad(['Channels flagged (spent ' + MIN_COST_NO_CONVERSIONS + ' or more, 0 conversions)', flags.length]));
  write(ss, 'Summary', s, []);

  // Campaigns: one line per campaign and channel.
  var cRows = [['Campaign', 'Channel'].concat(head).concat(['Problem'])];
  var red = [];
  list.forEach(function (c) {
    sortedKeys(c.channels, CHANNEL_ORDER).forEach(function (ch) {
      cRows.push([c.name, ch].concat(line(c.channels[ch], c.m)).concat([c.flagged[ch] ? 'Spend, no conversions' : '']));
      if (c.flagged[ch]) red.push(cRows.length);
    });
    cRows.push([c.name, 'All channels'].concat(line(c.m, c.m)).concat(['']));
  });
  write(ss, 'Campaigns', cRows, red);

  // Formats: campaign, channel, format. Share is of the campaign's cost.
  var fRows = [['Campaign', 'Channel', 'Ad format'].concat(head)];
  list.forEach(function (c) {
    sortedKeys(c.channels, CHANNEL_ORDER).forEach(function (ch) {
      FORMAT_ORDER.forEach(function (f) {
        var m = c.formats[ch + '|' + f];
        if (m) fRows.push([c.name, ch, f].concat(line(m, c.m)));
      });
    });
  });
  write(ss, 'Formats', fRows, []);

  Logger.log('Read ' + list.length + ' Performance Max campaigns, ' + period + '. Cost ' + cur + ' ' + r2(total.cost) +
    ', conversions ' + r2(total.conv) + ', ROAS ' + roas(total) + '.');
  sortedKeys(byChannel, CHANNEL_ORDER).forEach(function (ch) {
    Logger.log('  ' + ch + ': ' + share(byChannel[ch].cost, total.cost) + ' of cost, ' + cur + ' ' + r2(byChannel[ch].cost) +
      ', conversions ' + r2(byChannel[ch].conv));
  });
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!flags.length) {
    Logger.log('OK: no channel spent ' + MIN_COST_NO_CONVERSIONS + ' or more without a conversion.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\nPeriod: ' + period + '\n\n' +
    'Channels that spent ' + cur + ' ' + MIN_COST_NO_CONVERSIONS + ' or more with 0 conversions (' + flags.length + ', most expensive first):\n' +
    flags.slice(0, 15).map(function (f) {
      return '  ' + f.campaign + ' > ' + f.channel + ': cost ' + cur + ' ' + r2(f.m.cost) + ' (' + f.share + ' of the campaign), ' +
        f.m.clicks + ' clicks, ' + f.m.impr + ' impressions';
    }).join('\n') + (flags.length > 15 ? '\n  ... and ' + (flags.length - 15) + ' more in the sheet' : '') + '\n\n' +
    'Where the money went (all Performance Max campaigns):\n' +
    sortedKeys(byChannel, CHANNEL_ORDER).map(function (ch) {
      var m = byChannel[ch];
      return '  ' + ch + ': ' + share(m.cost, total.cost) + ' of cost, CPA ' + (cpa(m) === '' ? '-' : cur + ' ' + cpa(m)) +
        ', ROAS ' + (roas(m) === '' ? '-' : roas(m));
    }).join('\n') + '\n\n' +
    'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'PMax Channel Split: ' + flags.length + ' channel' + (flags.length > 1 ? 's' : '') +
    ' with spend and no conversions in ' + account.getName(), body);
}

/** SEARCH -> Google Search; unknown values keep their own name. */
function channelName(v) {
  var k = String(v);
  return CHANNEL[k] || nice(k);
}

/** Booleans can come back as true/false or "true"/"false". */
function formatName(product, video) {
  var p = product === true || String(product).toLowerCase() === 'true';
  var v = video === true || String(video).toLowerCase() === 'true';
  if (p && v) return 'Product data + video';
  if (p) return 'Product data (Shopping and feed ads)';
  if (v) return 'Video';
  return 'Other (text, image)';
}

/** The 9 metric columns; shares are of "of" (the account or the campaign). */
function line(m, of) {
  return [r2(m.cost), share(m.cost, of.cost), m.impr, m.clicks, r2(m.conv), share(m.conv, of.conv), r2(m.value), cpa(m), roas(m)];
}

function sortedKeys(obj, order) {
  return Object.keys(obj).sort(function (a, b) {
    var x = order.indexOf(a), y = order.indexOf(b);
    if (x < 0) x = 99;
    if (y < 0) y = 99;
    return x - y || (a < b ? -1 : a > b ? 1 : 0);
  });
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

function share(part, whole) {
  return whole ? Math.round(part / whole * 1000) / 10 + '%' : '';
}

function cpa(m) {
  return m.conv ? r2(m.cost / m.conv) : '';
}

function roas(m) {
  return m.cost ? r2(m.value / m.cost) : '';
}

function pad(a) {
  var out = a.slice();
  while (out.length < 10) out.push('');
  return out;
}

/** NOT_ELIGIBLE -> Not eligible */
function nice(v) {
  if (v === undefined || v === null || v === '') return 'Unknown';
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
  var width = 0;
  data.forEach(function (row) { width = Math.max(width, row.length); });
  data = data.map(function (row) { var x = row.slice(); while (x.length < width) x.push(''); return x; });
  sh.getRange(1, 1, data.length, width).setValues(data);
  sh.setFrozenRows(1);
  redRows.forEach(function (r) { sh.getRange(r, 1, 1, width).setBackground(RED); });
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
