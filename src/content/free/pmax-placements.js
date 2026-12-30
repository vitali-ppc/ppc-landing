/**
 * PMax Placements: a free Google Ads script by kampaio.com
 *
 * What it does: once a week it writes one Google Sheet with every website,
 * mobile app and YouTube video where your Performance Max ads showed in the
 * last 30 days, with campaign, placement type, name, URL and impressions.
 * A "Candidates" tab picks out the placements worth a look: mobile apps,
 * names with words you do not want next to your ads (kids content, games,
 * puzzles and so on), names written in a script your customers do not read,
 * domains from your own list, domains outside your list of safe endings,
 * and placements that take a very large share of the impressions.
 * If you set EMAIL, you also get a short summary by email when there are
 * candidates.
 *
 * What it changes in your account: nothing. It only reads the placement
 * report, writes to a spreadsheet and sends an email. It never excludes a
 * placement: you decide, and you add exclusions yourself at account level
 * (Tools > Content suitability > Excluded placements). Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // the last N days, ending yesterday
var MIN_IMPRESSIONS = 10;             // a placement becomes a candidate only with at least this many impressions in DAYS (all campaigns added up); rule of thumb, not a Google number
var SUSPICIOUS_WORDS = [              // a placement whose name or URL contains one of these is a candidate (not case sensitive); edit freely
  'kids', 'kinder', 'cartoon', 'nursery', 'cocomelon', 'baby shark', 'toddler', 'peppa',
  'game', 'games', 'spiele', 'puzzle', 'sudoku', 'solitaire', 'mahjong', 'crossword', 'casino', 'slots',
  'horoscope', 'wallpaper', 'ringtone', 'vpn', 'prank', 'asmr'
];
var FLAG_NON_LATIN_NAMES = true;      // true = names written mostly in another script (Cyrillic, Arabic, Chinese...) are candidates; set false if you sell in such a language
var DOMAINS_TO_FLAG = [];             // your own list of domains to always show as candidates, e.g. ['example.com']; subdomains match too
var SAFE_TLDS = [];                   // if not empty, websites whose ending is not in this list are candidates, e.g. ['.com', '.de', '.org', '.net']; empty = check off
var HIGH_SHARE_PCT = 25;              // a website, app or video with at least this % of all placement impressions is a candidate, to check it is worth it; rule of thumb, not a Google number
var MAX_ALL_ROWS = 20000;             // rows on the "All placements" tab, most impressions first
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var TYPE = { WEBSITE: 'Website', MOBILE_APPLICATION: 'Mobile app', YOUTUBE_VIDEO: 'YouTube video', YOUTUBE_CHANNEL: 'YouTube channel',
  GOOGLE_PRODUCTS: 'Google products', MOBILE_APP_CATEGORY: 'App category' };
var TYPE_ORDER = ['Website', 'Mobile app', 'YouTube video', 'YouTube channel', 'App category', 'Google products', 'Other'];
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  // 1. Placement report: one row per campaign and placement, impressions summed over the period.
  // campaign.advertising_channel_type must be in SELECT to be used in WHERE on this view.
  var rows = AdsApp.search('SELECT campaign.name, campaign.advertising_channel_type, ' +
    'performance_max_placement_view.placement, performance_max_placement_view.placement_type, ' +
    'performance_max_placement_view.display_name, performance_max_placement_view.target_url, metrics.impressions ' +
    'FROM performance_max_placement_view ' +
    "WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND metrics.impressions > 0 " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  var lines = [];
  var byKey = {};
  var order = [];
  var totalImpr = 0;   // websites, apps and videos only: "Google Owned & Operated" is left out of the share
  var googleImpr = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var v = r.performanceMaxPlacementView || {};
    var type = TYPE[v.placementType] || 'Other';
    var impr = Number(r.metrics.impressions || 0);
    var line = { campaign: String(r.campaign.name), type: type, name: String(v.displayName || ''),
      placement: String(v.placement || ''), url: String(v.targetUrl || ''), impr: impr };
    lines.push(line);
    if (type === 'Google products') { googleImpr += impr; continue; }
    totalImpr += impr;
    var key = type + '|' + (line.placement || line.name);
    var p = byKey[key];
    if (!p) {
      p = byKey[key] = { type: type, name: line.name, placement: line.placement, url: line.url, impr: 0, campaigns: [] };
      order.push(key);
    }
    p.impr += impr;
    if (p.campaigns.indexOf(line.campaign) < 0) p.campaigns.push(line.campaign);
  }
  if (!lines.length) {
    Logger.log('No Performance Max placement with impressions from ' + from + ' to ' + to + ' (after the campaign name filters). Nothing to report.');
    return;
  }
  lines.sort(function (a, b) { return b.impr - a.impr; });

  // 2. Candidates: one line per placement, all campaigns added up (account-level exclusions cover every campaign).
  var placements = order.map(function (k) { return byKey[k]; });
  var candidates = [];
  placements.forEach(function (p) {
    p.reasons = reasons(p, totalImpr);
    if (p.reasons.length) candidates.push(p);
  });
  candidates.sort(function (a, b) { return b.impr - a.impr; });

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('PMax Placements: ' + account.getName());

  // Summary
  var sum = [['PMax Placements', 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')', 'Period: ' + from + ' to ' + to],
    ['', '', ''],
    ['Placement type', 'Placements', 'Impressions']];
  TYPE_ORDER.forEach(function (t) {
    if (t === 'Google products') {
      if (googleImpr) sum.push(['Google products (Search, Gmail, Maps...; cannot be excluded)', 1, googleImpr]);
      return;
    }
    var list = placements.filter(function (p) { return p.type === t; });
    if (list.length) sum.push([t, list.length, total(list)]);
  });
  sum.push(['', '', '']);
  sum.push(['Candidate reason', 'Placements', 'Impressions']);
  var kinds = {};
  candidates.forEach(function (p) {
    p.reasons.forEach(function (k) {
      var key = k.replace(/ \(.*\)$/, '').replace(/: .*$/, '');
      var s = kinds[key] || (kinds[key] = { n: 0, impr: 0 });
      s.n++;
      s.impr += p.impr;
    });
  });
  Object.keys(kinds).sort(function (a, b) { return kinds[b].n - kinds[a].n; }).forEach(function (k) {
    sum.push([k, kinds[k].n, kinds[k].impr]);
  });
  sum.push(['All candidates', candidates.length, total(candidates)]);
  write(ss, 'Summary', sum, []);

  // Candidates
  var cand = [['Placement type', 'Name', 'Target URL', 'Placement', 'Impressions', 'Share of placement impressions', 'Campaigns', 'Why it is listed']];
  candidates.forEach(function (p) {
    cand.push([p.type, p.name, p.url, p.placement, p.impr, pct(p.impr, totalImpr), p.campaigns.join(', '), p.reasons.join('; ')]);
  });
  if (!candidates.length) cand.push(['No candidate: no placement with at least ' + MIN_IMPRESSIONS + ' impressions matched a rule.', '', '', '', '', '', '', '']);
  write(ss, 'Candidates', cand, []);

  // All placements
  var all = [['Campaign', 'Placement type', 'Name', 'Target URL', 'Placement', 'Impressions', 'Candidate']];
  var red = [];
  lines.slice(0, MAX_ALL_ROWS).forEach(function (l, i) {
    var p = byKey[l.type + '|' + (l.placement || l.name)];
    var isCand = !!(p && p.reasons.length);
    all.push([l.campaign, l.type, l.name, l.url, l.placement, l.impr, isCand ? 'Yes' : '']);
    if (isCand) red.push(i + 2);
  });
  write(ss, 'All placements', all, red);

  Logger.log('Read ' + lines.length + ' campaign and placement rows, ' + placements.length + ' placements (' + from + ' to ' + to + ').');
  if (lines.length > MAX_ALL_ROWS) Logger.log('All placements tab shows the first ' + MAX_ALL_ROWS + ' rows by impressions.');
  Logger.log('Candidates: ' + candidates.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!candidates.length) {
    Logger.log('OK: no placement matched a rule. Nothing to check.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + from + ' to ' + to + '\n\n' +
    'Placements to check (' + candidates.length + ', most impressions first):\n' +
    candidates.slice(0, 15).map(function (p) {
      return '  ' + p.type + ': ' + (p.name || p.placement) + (p.url && p.url !== p.name ? ' (' + p.url + ')' : '') +
        ', ' + p.impr + ' impressions: ' + p.reasons.join('; ');
    }).join('\n') + (candidates.length > 15 ? '\n  ... and ' + (candidates.length - 15) + ' more in the sheet' : '') + '\n\n' +
    'Nothing was excluded. To exclude: Tools > Content suitability > Excluded placements (applies to Performance Max too).\n' +
    'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'PMax Placements: ' + candidates.length + ' placements to check in ' + account.getName(), body);
}

/** Why one placement is a candidate, as short labels. Empty = not a candidate. */
function reasons(p, totalImpr) {
  var out = [];
  if (p.impr < MIN_IMPRESSIONS) return out;
  if (!p.placement && !p.url) return out; // e.g. "Video no longer available": nothing to exclude
  var text = (p.name + ' ' + p.url + ' ' + p.placement).toLowerCase();
  if (p.type === 'Mobile app' || p.type === 'App category') out.push('Mobile app');
  var words = [];
  SUSPICIOUS_WORDS.forEach(function (w) {
    if (w && hasWord(text, String(w).toLowerCase()) && words.indexOf(w) < 0) words.push(w);
  });
  if (words.length) out.push('Suspicious word: ' + words.join(', '));
  if (FLAG_NON_LATIN_NAMES && nonLatin(p.name)) out.push('Name not in Latin letters');
  var domain = p.type === 'Website' ? domainOf(p.url || p.placement) : '';
  if (domain) {
    DOMAINS_TO_FLAG.forEach(function (d) {
      d = String(d).toLowerCase().replace(/^\.+/, '');
      if (d && (domain === d || endsWith(domain, '.' + d))) out.push('On your domain list: ' + d);
    });
    if (SAFE_TLDS.length) {
      var safe = SAFE_TLDS.some(function (t) { return endsWith(domain, String(t).toLowerCase()); });
      if (!safe) out.push('Domain ending not in SAFE_TLDS');
    }
  }
  var share = totalImpr ? p.impr / totalImpr * 100 : 0;
  if (share >= HIGH_SHARE_PCT) out.push('High share of impressions (' + Math.round(share * 10) / 10 + '%)');
  return out;
}

/** Word match: short words must stand alone ("game" in "sudoku game", not in "endgame-gear"); phrases match anywhere. */
function hasWord(text, w) {
  if (w.indexOf(' ') >= 0 || w.length > 6) return text.indexOf(w) >= 0;
  var re = new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)');
  return re.test(text);
}

/** True when more than half of the letters in the name are outside the Latin alphabet. */
function nonLatin(name) {
  var letters = String(name).replace(/[\s0-9!-\/:-@\[-`{-~\u00a0-\u00bf\u2000-\u2bff\ud800-\udfff\ufe0f]/g, '');
  if (letters.length < 3) return false;
  var latin = letters.replace(/[^A-Za-z\u00c0-\u024f\u1e00-\u1eff]/g, '').length;
  return latin / letters.length < 0.5;
}

function domainOf(s) {
  return String(s).toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[\/?#]/)[0];
}

function endsWith(s, end) {
  return s.length >= end.length && s.slice(s.length - end.length) === end;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function total(list) {
  var s = 0;
  list.forEach(function (x) { s += x.impr; });
  return s;
}

function pct(a, b) {
  return b ? Math.round(a / b * 1000) / 10 + '%' : '';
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
