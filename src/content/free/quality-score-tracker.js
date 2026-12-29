/**
 * Quality Score Tracker: a free Google Ads script by kampaio.com
 *
 * What it does: once a day it saves the Quality Score of every enabled
 * keyword in your enabled Search campaigns to a Google Sheet, together with
 * its three parts (expected CTR, ad relevance, landing page experience),
 * impressions and cost of the last 30 days. Day after day the sheet becomes
 * a history: a "Summary" tab with the impression-weighted Quality Score per
 * campaign and for the account, and a "Latest" tab with today's keywords
 * sorted by cost and the weakest part named. It emails you when a keyword
 * that costs money loses points, or when the account average drops.
 *
 * What it changes in your account: nothing. It only reads keyword data,
 * writes to a spreadsheet and sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send drop alerts (comma-separate several); empty = no email
var QS_DROP = 2;                      // alert when a keyword lost this many Quality Score points since the last snapshot
var MIN_COST = 20;                    // only alert on keywords that cost at least this much in the last 30 days (account currency)
var ACCOUNT_DROP = 0.5;               // alert when the account's weighted Quality Score fell by this much since the last snapshot
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var DAYS = 30; // impressions and cost are summed over the last 30 days, ending yesterday
var ACCOUNT = '(Account)';
var PART = { ABOVE_AVERAGE: 'Above average', AVERAGE: 'Average', BELOW_AVERAGE: 'Below average' };
var HEAD = ['Date', 'Campaign', 'Ad group', 'Keyword', 'Match type', 'Quality Score',
  'Expected CTR', 'Ad relevance', 'Landing page exp.', 'Impressions (30 days)', 'Cost (30 days)'];

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  var keywords = readKeywords(from, to);
  if (!keywords.length) {
    Logger.log('No enabled keyword with impressions in enabled Search campaigns from ' + from + ' to ' + to + '. Nothing saved.');
    return;
  }

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Quality Score history: ' + account.getName());

  // History: keep every earlier day, replace today's rows if the script runs twice a day.
  var hist = ss.getSheetByName('History') || ss.insertSheet('History');
  hist.getRange('A:A').setNumberFormat('@');
  var old = hist.getLastRow() > 1 ? hist.getRange(2, 1, hist.getLastRow() - 1, HEAD.length).getValues() : [];
  old.forEach(function (r) { r[0] = asDate(r[0], tz); });
  var firstToday = -1;
  for (var i = 0; i < old.length; i++) if (old[i][0] === today) { firstToday = i; break; }
  if (firstToday >= 0) {
    hist.deleteRows(firstToday + 2, old.length - firstToday);
    old = old.slice(0, firstToday);
  }
  if (!old.length) {
    hist.clear();
    hist.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
    hist.setFrozenRows(1);
  }
  var todayRows = keywords.map(function (k) {
    return [today, k.campaign, k.adGroup, k.text, k.match, k.qs === null ? '' : k.qs,
      k.ctr, k.ad, k.page, k.impr, r2(k.cost)];
  });
  hist.getRange(hist.getLastRow() + 1, 1, todayRows.length, HEAD.length).setValues(todayRows);
  HEAD[HEAD.length - 1] = 'Cost (30 days, ' + cur + ')';
  hist.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);

  // The last snapshot before today, to compare with.
  var prevDate = '';
  old.forEach(function (r) { if (r[0] < today && r[0] > prevDate) prevDate = r[0]; });
  var prev = {};
  old.forEach(function (r) { if (r[0] === prevDate && r[5] !== '') prev[key(r[1], r[2], r[3], r[4])] = Number(r[5]); });

  // Summary: impression-weighted Quality Score per campaign and for the account, per date.
  var all = old.concat(todayRows);
  var summary = weighted(all);
  var sumRows = [['Date', 'Campaign', 'Weighted Quality Score', 'Keywords with a score', 'Keywords without a score (not enough data)', 'Impressions (30 days)']];
  Object.keys(summary).sort().reverse().forEach(function (d) {
    Object.keys(summary[d]).sort(function (a, b) { return a === ACCOUNT ? -1 : b === ACCOUNT ? 1 : a < b ? -1 : 1; }).forEach(function (c) {
      var s = summary[d][c];
      sumRows.push([d, c, s.impr ? r2(s.qsImpr / s.impr) : '', s.scored, s.unscored, s.impr]);
    });
  });
  write(ss, 'Summary', sumRows);

  // Latest: today's keywords by cost, with the part to work on.
  var latest = keywords.slice().sort(function (a, b) { return b.cost - a.cost; });
  write(ss, 'Latest', [['Campaign', 'Ad group', 'Keyword', 'Match type', 'Quality Score', 'Previous (' + (prevDate || 'none') + ')',
    'Weakest part', 'Expected CTR', 'Ad relevance', 'Landing page exp.', 'Impressions (30 days)', 'Cost (30 days, ' + cur + ')']]
    .concat(latest.map(function (k) {
      var p = prev[key(k.campaign, k.adGroup, k.text, k.match)];
      return [k.campaign, k.adGroup, k.text, k.match, k.qs === null ? 'not enough data' : k.qs, p === undefined ? '' : p,
        weakest(k), k.ctr, k.ad, k.page, k.impr, r2(k.cost)];
    })));

  // Alerts.
  var drops = [];
  if (prevDate) {
    latest.forEach(function (k) {
      var p = prev[key(k.campaign, k.adGroup, k.text, k.match)];
      if (k.qs !== null && p !== undefined && k.cost >= MIN_COST && p - k.qs >= QS_DROP) drops.push({ k: k, prev: p });
    });
  }
  var accNow = summary[today] && summary[today][ACCOUNT];
  var accPrev = prevDate && summary[prevDate] && summary[prevDate][ACCOUNT];
  var qNow = accNow && accNow.impr ? accNow.qsImpr / accNow.impr : null;
  var qPrev = accPrev && accPrev.impr ? accPrev.qsImpr / accPrev.impr : null;
  var accountDrop = qNow !== null && qPrev !== null && qPrev - qNow >= ACCOUNT_DROP;

  var scored = keywords.filter(function (k) { return k.qs !== null; }).length;
  Logger.log('Saved ' + keywords.length + ' keywords for ' + today + ' (' + scored + ' with a Quality Score, ' + (keywords.length - scored) + ' without: not enough data).');
  Logger.log('Account weighted Quality Score: ' + (qNow === null ? 'none' : r2(qNow)) + (qPrev === null ? '' : ', last snapshot ' + prevDate + ': ' + r2(qPrev)) + '.');
  if (!prevDate) Logger.log('First snapshot: nothing to compare with yet. Drops are checked from the next run.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!drops.length && !accountDrop) {
    Logger.log('OK: no Quality Score drop beyond your limits.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Today ' + today + ' compared with the last snapshot on ' + prevDate + '.\n\n';
  if (accountDrop) body += 'Account weighted Quality Score: ' + r2(qPrev) + ' -> ' + r2(qNow) + '\n\n';
  if (drops.length) {
    body += 'Keywords that lost ' + QS_DROP + '+ points and cost ' + cur + ' ' + MIN_COST + '+ in the last ' + DAYS + ' days:\n' +
      drops.map(function (d) {
        return '  ' + d.k.text + ' [' + d.k.match + '] in ' + d.k.campaign + ' > ' + d.k.adGroup + ': ' + d.prev + ' -> ' + d.k.qs +
          ', cost ' + cur + ' ' + r2(d.k.cost) + ', weakest part: ' + weakest(d.k);
      }).join('\n') + '\n\n';
  }
  body += 'Sheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Quality Score drop in ' + account.getName(), body);
}

/** Enabled keywords of enabled Search campaigns with their Quality Score and 30-day impressions and cost. */
function readKeywords(from, to) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT campaign.name, ad_group.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.quality_info.quality_score, ad_group_criterion.quality_info.search_predicted_ctr, " +
    "ad_group_criterion.quality_info.creative_quality_score, ad_group_criterion.quality_info.post_click_quality_score, " +
    "metrics.impressions, metrics.cost_micros FROM keyword_view " +
    "WHERE campaign.advertising_channel_type = 'SEARCH' AND campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' " +
    "AND ad_group_criterion.status = 'ENABLED' AND ad_group_criterion.negative = FALSE " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  var inc = CAMPAIGN_NAME_CONTAINS.toLowerCase();
  var exc = CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase();
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name);
    if (inc && name.toLowerCase().indexOf(inc) < 0) continue;
    if (exc && name.toLowerCase().indexOf(exc) >= 0) continue;
    var c = r.adGroupCriterion;
    var q = c.qualityInfo || {};
    var qs = q.qualityScore === undefined || q.qualityScore === null || q.qualityScore === '' ? null : Number(q.qualityScore);
    out.push({
      campaign: name, adGroup: String(r.adGroup.name), text: String(c.keyword.text), match: String(c.keyword.matchType),
      qs: qs, ctr: PART[q.searchPredictedCtr] || '', ad: PART[q.creativeQualityScore] || '', page: PART[q.postClickQualityScore] || '',
      impr: Number(r.metrics.impressions), cost: Number(r.metrics.costMicros) / 1e6
    });
  }
  return out;
}

/** { date: { campaign or ACCOUNT: { qsImpr, impr, scored, unscored } } } from History rows. */
function weighted(rows) {
  var out = {};
  rows.forEach(function (r) {
    var d = out[r[0]] || (out[r[0]] = {});
    [r[1], ACCOUNT].forEach(function (c) {
      var s = d[c] || (d[c] = { qsImpr: 0, impr: 0, scored: 0, unscored: 0 });
      if (r[5] === '' || r[5] === null) { s.unscored++; return; }
      s.scored++;
      s.qsImpr += Number(r[5]) * Number(r[9]);
      s.impr += Number(r[9]);
    });
  });
  return out;
}

function weakest(k) {
  var parts = [['Expected CTR', k.ctr], ['Ad relevance', k.ad], ['Landing page', k.page]];
  var below = parts.filter(function (p) { return p[1] === 'Below average'; });
  if (below.length) return below.map(function (p) { return p[0]; }).join(', ');
  var avg = parts.filter(function (p) { return p[1] === 'Average'; });
  if (avg.length) return avg.map(function (p) { return p[0]; }).join(', ') + ' (average)';
  return k.qs === null ? 'not enough data' : 'none below average';
}

function key(c, g, t, m) {
  return [c, g, t, m].join('|');
}

function asDate(v, tz) {
  return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v);
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
