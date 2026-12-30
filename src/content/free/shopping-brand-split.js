/**
 * Shopping Brand Split: a free Google Ads script by kampaio.com
 *
 * What it does: reads the search terms of your Shopping and Performance Max
 * campaigns over the last 30 days and sorts every search term into one of
 * three buckets: brand (it contains one of your BRAND_TERMS), competitor
 * (it contains one of your COMPETITOR_TERMS) or non-brand (everything else).
 * Brand words are matched as whole words, and spelling apart or joined
 * counts as the same ("good evas" finds "goodevas" and the other way
 * round). It writes one Google Sheet: cost, share of cost, clicks,
 * conversions, conversion value, CPA and ROAS of each bucket, for the whole
 * account and for every campaign, plus a tab with each search term and its
 * bucket. People who search your brand name were going to buy from you
 * anyway, so their sales make a campaign's ROAS look better than the
 * campaign really is. The non-brand line shows what the campaign earns on
 * new customers. A campaign where brand search terms take BRAND_SHARE_ALERT
 * or more of the cost is highlighted, and if you set EMAIL you get a short
 * summary by email when that happens.
 *
 * What it changes in your account: nothing. It only reads search term
 * reports, writes to a spreadsheet and sends an email. It never adds
 * negative keywords or brand exclusions: you decide. Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var BRAND_TERMS = [];                 // required: your brand name and its common misspellings, e.g. ['goodevas', 'good evas', 'godevas', 'goodevans']; a word written apart also finds it joined, and the other way round
var COMPETITOR_TERMS = [];            // optional: competitor brand names, e.g. ['brandx', 'brand y']; empty = no competitor bucket
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // search terms from the last N days, ending yesterday
var BRAND_SHARE_ALERT = 0.2;          // highlight a campaign where brand search terms take this share of its search term cost or more (0.2 = 20%); rule of thumb, not a Google number
var MIN_CAMPAIGN_COST = 50;           // only highlight campaigns whose search terms cost at least this much in the period (account currency); rule of thumb, not a Google number
var INCLUDE_SHOPPING = true;          // read standard Shopping campaigns
var INCLUDE_PMAX = true;              // read Performance Max campaigns
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 5000;                  // rows on the Search terms tab, most expensive first (the totals always use every search term)
// ------------------------------

var BUCKETS = ['Brand', 'Competitor', 'Non-brand'];
var TYPE = { SHOPPING: 'Shopping', PMAX: 'Performance Max' };
var RED = '#fce8e6';

function main() {
  var account = AdsApp.currentAccount();
  var cur = account.getCurrencyCode();
  var brand = prepare(BRAND_TERMS);
  var competitor = prepare(COMPETITOR_TERMS);
  if (!brand.length) {
    Logger.log('BRAND_TERMS is empty. Add your brand name and its misspellings at the top of the script, then run it again. Nothing was read or written.');
    return;
  }
  var tz = account.getTimeZone();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0";
  var metricFields = 'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value';

  var terms = {};      // campaign type | campaign | search term -> totals
  var rowsRead = 0;

  // 1. Standard Shopping: search terms by ad group, added up per campaign.
  if (INCLUDE_SHOPPING) {
    var rows = AdsApp.search('SELECT campaign.name, campaign.advertising_channel_type, search_term_view.search_term, ' + metricFields +
      " FROM search_term_view WHERE campaign.advertising_channel_type = 'SHOPPING' AND " + dates);
    while (rows.hasNext()) {
      var r = rows.next();
      if (!keep(r.campaign.name)) continue;
      rowsRead++;
      add(terms, TYPE.SHOPPING, String(r.campaign.name), String(r.searchTermView.searchTerm), r.metrics);
    }
  }

  // 2. Performance Max: search terms by campaign (Performance Max is not in search_term_view).
  if (INCLUDE_PMAX) {
    rows = AdsApp.search('SELECT campaign.name, campaign.advertising_channel_type, campaign_search_term_view.search_term, ' + metricFields +
      " FROM campaign_search_term_view WHERE campaign.advertising_channel_type = 'PERFORMANCE_MAX' AND " + dates);
    while (rows.hasNext()) {
      r = rows.next();
      if (!keep(r.campaign.name)) continue;
      rowsRead++;
      add(terms, TYPE.PMAX, String(r.campaign.name), String(r.campaignSearchTermView.searchTerm), r.metrics);
    }
  }

  var list = values(terms);
  if (!list.length) {
    Logger.log('Nothing to report: no Shopping or Performance Max search terms from ' + from + ' to ' + to + '.');
    return;
  }

  // 3. Bucket every search term and add up per campaign and per campaign type.
  var byCampaign = {};   // type | campaign -> { type, name, all, Brand, Competitor, Non-brand }
  var byType = {};       // type -> same
  var total = group('', '');
  list.forEach(function (t) {
    var hit = match(t.term, brand);
    t.bucket = hit ? 'Brand' : 'Non-brand';
    t.word = hit || '';
    if (!hit && competitor.length) {
      hit = match(t.term, competitor);
      if (hit) { t.bucket = 'Competitor'; t.word = hit; }
    }
    var c = byCampaign[t.type + '|' + t.campaign] || (byCampaign[t.type + '|' + t.campaign] = group(t.type, t.campaign));
    var ty = byType[t.type] || (byType[t.type] = group(t.type, 'All ' + t.type));
    [c, ty, total].forEach(function (g) { sum(g.all, t); sum(g[t.bucket], t); });
  });

  var campaigns = values(byCampaign).sort(function (a, b) { return b.all.cost - a.all.cost; });
  var flagged = campaigns.filter(function (c) {
    return c.all.cost >= MIN_CAMPAIGN_COST && c.all.cost > 0 && c.Brand.cost / c.all.cost >= BRAND_SHARE_ALERT;
  });
  list.sort(function (a, b) { return b.cost - a.cost; });

  // 4. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Shopping brand split: ' + account.getName());
  var buckets = competitor.length ? BUCKETS : ['Brand', 'Non-brand'];
  var head = ['Campaign', 'Bucket', 'Cost (' + cur + ')', 'Share of cost', 'Impressions', 'Clicks', 'Conversions',
    'Share of conversions', 'Conv. value (' + cur + ')', 'CPA (' + cur + ')', 'ROAS'];

  var summary = [['Period', from + ' to ' + to], ['Brand terms', BRAND_TERMS.join(', ')],
    ['Competitor terms', COMPETITOR_TERMS.length ? COMPETITOR_TERMS.join(', ') : 'off'],
    ['Search term rows read', rowsRead], ['Changes made in the account', 'none'], [''], head];
  total.name = 'All campaigns';
  var types = values(byType);
  var groups = types.length > 1 ? types.concat([total]) : types;
  groups.forEach(function (g) { summary = summary.concat(lines(g, buckets)); });
  summary.push(['']);
  summary.push(['Campaigns where brand takes ' + pct(BRAND_SHARE_ALERT) + '+ of the cost', flagged.length]);
  write(ss, 'Summary', summary, []);

  var camp = [head.slice(0, 1).concat(['Campaign type']).concat(head.slice(1)).concat(['Problem'])];
  var red = [];
  campaigns.forEach(function (c) {
    var isFlagged = flagged.indexOf(c) >= 0;
    lines(c, buckets).forEach(function (line) {
      var row = [line[0], c.type].concat(line.slice(1));
      row.push(isFlagged && line[1] === 'Brand' ? 'Brand takes ' + line[3] + ' of the cost' : '');
      camp.push(row);
      if (isFlagged && line[1] === 'Brand') red.push(camp.length);
    });
  });
  write(ss, 'Campaigns', camp, red);

  var termRows = [['Search term', 'Bucket', 'Matched word', 'Campaign type', 'Campaign', 'Impressions', 'Clicks',
    'Cost (' + cur + ')', 'Conversions', 'Conv. value (' + cur + ')', 'CPA (' + cur + ')', 'ROAS']];
  list.slice(0, MAX_ROWS).forEach(function (t) {
    termRows.push([t.term, t.bucket, t.word, t.type, t.campaign, t.impr, t.clicks, r2(t.cost), r2(t.conv), r2(t.value), cpa(t), roas(t)]);
  });
  write(ss, 'Search terms', termRows, []);

  // 5. Logs and email.
  Logger.log('Period ' + from + ' to ' + to + '. Search term rows read: ' + rowsRead + ', unique search terms per campaign: ' + list.length + '.');
  buckets.forEach(function (b) {
    var m = total[b];
    Logger.log(b + ': ' + cur + ' ' + r2(m.cost) + ' (' + share(m.cost, total.all.cost) + ' of cost), ROAS ' + show(roas(m)) + ', CPA ' + show(cpa(m)) + '.');
  });
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flagged.length) {
    Logger.log('OK: no campaign where brand search terms take ' + pct(BRAND_SHARE_ALERT) + ' or more of the cost.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Shopping and Performance Max search terms from ' + from + ' to ' + to + '.\n\n' +
    'Campaigns that spend ' + pct(BRAND_SHARE_ALERT) + ' or more of their search term cost on brand searches (' + flagged.length + '):\n' +
    flagged.slice(0, 15).map(function (c) {
      return '  ' + c.name + ' (' + c.type + '): brand ' + cur + ' ' + r2(c.Brand.cost) + ' = ' + share(c.Brand.cost, c.all.cost) +
        ' of ' + cur + ' ' + r2(c.all.cost) + '; ROAS brand ' + show(roas(c.Brand)) + ', non-brand ' + show(roas(c['Non-brand'])) + '.';
    }).join('\n') + '\n\nWhole account:\n' +
    buckets.map(function (b) {
      return '  ' + b + ': ' + cur + ' ' + r2(total[b].cost) + ' (' + share(total[b].cost, total.all.cost) + '), ROAS ' + show(roas(total[b])) + ', CPA ' + show(cpa(total[b]));
    }).join('\n') +
    '\n\nNothing was changed in the account. Full sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Brand share of Shopping and PMax in ' + account.getName(), body);
}

/** Brand words in matching form: lower case, punctuation removed, spaces removed ("good evas" -> "goodevas"). */
function prepare(list) {
  return list.map(function (w) { return norm(w).replace(/ /g, ''); }).filter(Boolean);
}

/**
 * Returns the brand word found in the search term, or ''. Whole words only, but one, two or three
 * neighbouring words of the search term are also tried joined, so "good evas" finds "goodevas" and the
 * other way round. A brand word of 6+ letters also counts at the start of a longer word ("goodevaskids");
 * rule of thumb, not a Google rule.
 */
function match(term, list) {
  var w = norm(term).split(' ').filter(Boolean);
  for (var n = 1; n <= 3; n++) {
    for (var i = 0; i + n <= w.length; i++) {
      var joined = w.slice(i, i + n).join('');
      for (var k = 0; k < list.length; k++) {
        if (joined === list[k]) return list[k];
        if (n === 1 && list[k].length >= 6 && joined.indexOf(list[k]) === 0) return list[k];
      }
    }
  }
  return '';
}

function norm(s) {
  return String(s).toLowerCase().replace(/[.,!?;:"'()\[\]{}+\/\\|&*#@%=<>~`^_-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function add(map, type, campaign, term, m) {
  var key = type + '|' + campaign + '|' + term;
  var t = map[key] || (map[key] = { type: type, campaign: campaign, term: term, impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 });
  t.impr += Number(m.impressions) || 0;
  t.clicks += Number(m.clicks) || 0;
  t.cost += (Number(m.costMicros) || 0) / 1e6;
  t.conv += Number(m.conversions) || 0;
  t.value += Number(m.conversionsValue) || 0;
}

function zero() {
  return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 };
}

function group(type, name) {
  return { type: type, name: name, all: zero(), Brand: zero(), Competitor: zero(), 'Non-brand': zero() };
}

function sum(a, t) {
  a.impr += t.impr; a.clicks += t.clicks; a.cost += t.cost; a.conv += t.conv; a.value += t.value;
}

/** Sheet lines of one group: one per bucket, then "All". */
function lines(g, buckets) {
  return buckets.concat(['All']).map(function (b) {
    var m = b === 'All' ? g.all : g[b];
    return [g.name, b, r2(m.cost), share(m.cost, g.all.cost), m.impr, m.clicks, r2(m.conv),
      share(m.conv, g.all.conv), r2(m.value), cpa(m), roas(m)];
  });
}

function cpa(m) {
  return m.conv > 0 ? r2(m.cost / m.conv) : '';
}

function roas(m) {
  return m.cost > 0 ? r2(m.value / m.cost) : '';
}

/** Empty CPA or ROAS (no conversions, no cost) as text in the Logs and email. */
function show(x) {
  return x === '' ? 'n/a' : x;
}

function share(part, whole) {
  return whole > 0 ? pct(part / whole) : '';
}

function pct(x) {
  return Math.round(x * 1000) / 10 + '%';
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function values(map) {
  return Object.keys(map).map(function (k) { return map[k]; });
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
