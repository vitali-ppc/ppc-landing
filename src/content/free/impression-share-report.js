/**
 * Impression Share Report: a free Google Ads script by kampaio.com
 *
 * What it does: once a week it writes the search impression share of every
 * enabled Search, Shopping and Performance Max campaign to a Google Sheet,
 * week by week for the last 8 full weeks (Monday to Sunday): impression
 * share, impression share lost to budget, impression share lost to rank,
 * top and absolute top impression share, next to cost, conversions, CPA and
 * ROAS. So you see which campaigns lose more to budget and which to rank,
 * and whether it is getting worse. It flags two cases from the last full
 * week: a campaign that loses a lot to budget while its CPA or ROAS is good
 * (money left on the table), and a campaign that loses a lot to rank (bids,
 * targets or ad quality). Flags can also go to your email.
 *
 * What it changes in your account: nothing. It only reads campaign stats,
 * writes to a spreadsheet and, if you set EMAIL, sends one email. Safe to run
 * with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly, on Monday or later (the last full week ends on Sunday).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';               // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                         // where to send the flags (comma-separate several); empty = no email, sheet and Logs only
var WEEKS = 8;                          // how many full weeks (Monday to Sunday) to show, the last one ending last Sunday
var METRIC = 'CPA';                     // what "good" means for the budget flag: 'CPA' (cost / conversions) or 'ROAS' (conversion value / cost)
var TARGET = 0;                         // your CPA (account currency) or ROAS (in %, e.g. 400) that counts as good; 0 = the average of all listed campaigns
var BUDGET_LOST_PCT = 20;               // flag "lost to budget" when last week's Search lost IS (budget) is at least this %; rule of thumb, not a Google number
var RANK_LOST_PCT = 30;                 // flag "lost to rank" when last week's Search lost IS (rank) is at least this %; rule of thumb, not a Google number
var RISE_POINTS = 10;                   // mark "getting worse" when last week is this many points above the average of the earlier weeks; rule of thumb, not a Google number
var INCLUDE_PMAX = true;                // false = Search and Shopping only
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var TYPE = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };
var TYPE_NUM = { 2: 'SEARCH', 4: 'SHOPPING', 10: 'PERFORMANCE_MAX' }; // AdvertisingChannelType numbers, a fallback
// Google: the "Lost IS (budget)" column "is incompatible with the bid strategy" for these two. Scripts return names; numbers are a fallback.
var NO_BUDGET_IS = { MAXIMIZE_CONVERSIONS: true, MAXIMIZE_CONVERSION_VALUE: true, 10: true, 11: true };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var weeks = lastWeeks(Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd'));
  var from = weeks[0], to = addDays(weeks[weeks.length - 1], 6);
  var lastWeek = weeks[weeks.length - 1];

  var camps = readCampaigns(from, to);
  var list = [];
  for (var k in camps) list.push(camps[k]);
  if (!list.length) {
    Logger.log('No enabled ' + (INCLUDE_PMAX ? 'Search, Shopping or Performance Max' : 'Search or Shopping') +
      ' campaign with impressions from ' + from + ' to ' + to + '. Nothing saved.');
    return;
  }

  // The yardstick for "good": your TARGET, or the average of all listed campaigns over the whole period.
  var tot = { cost: 0, conv: 0, value: 0 };
  list.forEach(function (c) { tot.cost += c.cost; tot.conv += c.conv; tot.value += c.value; });
  var good = TARGET ? (METRIC === 'ROAS' ? TARGET / 100 : TARGET) :
    (METRIC === 'ROAS' ? (tot.cost ? tot.value / tot.cost : 0) : (tot.conv ? tot.cost / tot.conv : 0));
  var goodText = METRIC === 'ROAS' ? 'ROAS ' + Math.round(good * 100) + '%' : 'CPA ' + cur + ' ' + good.toFixed(2);
  goodText += TARGET ? ' (your TARGET)' : ' (average of the listed campaigns, ' + from + ' to ' + to + ')';

  list.forEach(function (c) { judge(c, lastWeek, good); });
  list.sort(function (a, b) { return b.cost - a.cost; });

  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('Impression share report: ' + account.getName());
  write(ss, 'Summary', summaryRows(list, weeks, cur, goodText));
  write(ss, 'Weekly', weeklyRows(list, weeks, cur));
  write(ss, 'Trend', trendRows(list, weeks));

  var flagged = list.filter(function (c) { return c.flags.length; });
  var head = 'Weeks ' + from + ' to ' + to + ' (' + weeks.length + ' full weeks). Flags use the last week, ' + lastWeek + ' to ' + to + '.';
  Logger.log('Saved ' + list.length + ' campaigns. ' + head + ' Good = ' + goodText + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flagged.length) {
    Logger.log('OK: no campaign lost ' + BUDGET_LOST_PCT + '%+ to budget with a good ' + METRIC + ', or ' + RANK_LOST_PCT + '%+ to rank, last week.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\nGood ' + METRIC + ' = ' + goodText + '\n\n' +
    flagged.map(function (c) { return describe(c, cur); }).join('\n\n') + '\n\n' +
    'Search lost IS (budget): "The percentage of time that your ads weren\'t shown on the Search Network due to insufficient budget."' +
    '\nSearch lost IS (rank): "The percentage of time that your ads weren\'t shown on the Search Network due to poor Ad Rank in the auction." (Google Ads Help)' +
    '\nGoogle reports impression share below 10% as <10% and lost impression share above 90% as >90%.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) {
    var budgetN = flagged.filter(function (c) { return c.budgetFlag; }).length, rankN = flagged.filter(function (c) { return c.rankFlag; }).length;
    MailApp.sendEmail(EMAIL, 'Impression share: ' + (budgetN ? budgetN + ' lost to budget' : '') + (budgetN && rankN ? ', ' : '') +
      (rankN ? rankN + ' lost to rank' : '') + ' in ' + account.getName(), body);
  }
}

/** Mondays of the last WEEKS full weeks, the last one starting 6 days before last Sunday. */
function lastWeeks(today) {
  var d = new Date(today + 'T12:00:00Z');
  var dow = d.getUTCDay();                                  // 0 = Sunday
  var lastMonday = addDays(today, -(dow === 0 ? 7 : dow) - 6);
  var out = [];
  for (var i = WEEKS - 1; i >= 0; i--) out.push(addDays(lastMonday, -7 * i));
  return out;
}

function addDays(ymd, n) {
  return new Date(new Date(ymd + 'T12:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10);
}

/** Enabled campaigns by week with cost, conversions and the impression share metrics. */
function readCampaigns(from, to) {
  var types = INCLUDE_PMAX ? "'SEARCH', 'SHOPPING', 'PERFORMANCE_MAX'" : "'SEARCH', 'SHOPPING'";
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.advertising_channel_type, campaign.bidding_strategy_type, campaign.status, " +
    "segments.week, metrics.impressions, metrics.cost_micros, metrics.conversions, metrics.conversions_value, " +
    "metrics.search_impression_share, metrics.search_budget_lost_impression_share, metrics.search_rank_lost_impression_share, " +
    "metrics.search_top_impression_share, metrics.search_absolute_top_impression_share " +
    "FROM campaign WHERE campaign.status = 'ENABLED' AND campaign.advertising_channel_type IN (" + types + ") " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  var out = {};
  while (rows.hasNext()) {
    var r = rows.next();
    var c = r.campaign, m = r.metrics;
    if (!wanted(c.name)) continue;
    var type = TYPE_NUM[String(c.advertisingChannelType)] || String(c.advertisingChannelType);
    var x = out[c.resourceName] || (out[c.resourceName] = {
      name: String(c.name), type: type, strategy: String(c.biddingStrategyType), cost: 0, conv: 0, value: 0, weeks: {}
    });
    var w = { cost: Number(m.costMicros) / 1e6, conv: Number(m.conversions), value: Number(m.conversionsValue), impr: Number(m.impressions),
      is: share(m.searchImpressionShare), budget: share(m.searchBudgetLostImpressionShare), rank: share(m.searchRankLostImpressionShare),
      top: share(m.searchTopImpressionShare), absTop: share(m.searchAbsoluteTopImpressionShare) };
    // Performance Max returns 0 for top and absolute top impression share: not reported, not "never on top".
    if (type === 'PERFORMANCE_MAX') { if (w.top === 0) w.top = null; if (w.absTop === 0) w.absTop = null; }
    x.weeks[String(r.segments.week)] = w;
    x.cost += w.cost; x.conv += w.conv; x.value += w.value;
  }
  return out;
}

/** A share 0..1 as returned by the API, or null when Google gives none. */
function share(v) {
  if (v === undefined || v === null || v === '' || v === '--') return null;
  var n = Number(v);
  return isNaN(n) ? null : n;
}

/** Percent for the sheet: a number, or "<10" / ">90" for Google's capped values, '' when not reported. */
function pct(v, kind) {
  if (v === null || v === undefined) return '';
  if (kind === 'lost' && v > 0.9) return '>90';     // reported as 0.9001
  if (kind === 'share' && v > 0 && v < 0.1) return '<10'; // reported as 0.0999
  return Math.round(v * 1000) / 10;
}
function pctText(v, kind) { var p = pct(v, kind); return p === '' ? 'n/a' : p + '%'; }

function judge(c, lastWeek, good) {
  c.cpa = c.conv ? c.cost / c.conv : null;
  c.roas = c.cost ? c.value / c.cost : null;
  c.isGood = METRIC === 'ROAS' ? (c.roas !== null && c.value > 0 && c.roas >= good) : (c.cpa !== null && c.cpa <= good);
  c.last = c.weeks[lastWeek] || null;
  c.flags = [];
  c.noBudgetIs = !!NO_BUDGET_IS[c.strategy];
  var earlier = [];
  for (var wk in c.weeks) if (wk !== lastWeek) earlier.push(c.weeks[wk]);
  c.prevBudget = mean(earlier, 'budget');
  c.prevRank = mean(earlier, 'rank');
  if (!c.last) { c.main = 'no data last week'; return; }
  var b = c.last.budget, r = c.last.rank;
  // under 10% lost in total is called "little loss"; rule of thumb, not a Google number
  c.main = b === null && r === null ? 'not reported' : (b || 0) + (r || 0) < 0.1 ? 'little loss' : (b || 0) > (r || 0) ? 'budget' : 'rank';
  c.budgetRise = b !== null && c.prevBudget !== null && (b - c.prevBudget) * 100 >= RISE_POINTS;
  c.rankRise = r !== null && c.prevRank !== null && (r - c.prevRank) * 100 >= RISE_POINTS;
  c.budgetFlag = !c.noBudgetIs && b !== null && b * 100 >= BUDGET_LOST_PCT && c.isGood;
  c.rankFlag = r !== null && r * 100 >= RANK_LOST_PCT;
  if (c.budgetFlag) c.flags.push('LOST TO BUDGET with a good ' + METRIC);
  if (c.rankFlag) c.flags.push('LOST TO RANK');
}

/** Simple mean of weekly shares (capped values count as 0.0999 / 0.9001). */
function mean(list, f) {
  var s = 0, n = 0;
  list.forEach(function (w) { if (w[f] !== null) { s += w[f]; n++; } });
  return n ? s / n : null;
}

function summaryRows(list, weeks, cur, goodText) {
  var rows = [['Campaign', 'Type', 'Bid strategy', 'Cost (' + cur + ')', 'Conversions', 'Conv. value (' + cur + ')', 'CPA', 'ROAS (%)',
    'Good ' + METRIC + '?', 'Search IS last week (%)', 'Lost IS budget last week (%)', 'Lost IS budget, earlier weeks avg (%)',
    'Lost IS rank last week (%)', 'Lost IS rank, earlier weeks avg (%)', 'Loses more to', 'Flag', 'Note']];
  list.forEach(function (c) {
    var l = c.last || {};
    var note = [];
    if (c.noBudgetIs) note.push('Google does not recommend Lost IS (budget) with this bid strategy; use the budget simulator');
    if (c.budgetRise) note.push('budget loss getting worse');
    if (c.rankRise) note.push('rank loss getting worse');
    rows.push([c.name, TYPE[c.type] || c.type, c.strategy, r2(c.cost), r2(c.conv), r2(c.value), c.cpa === null ? '' : r2(c.cpa),
      c.roas === null || !c.value ? '' : Math.round(c.roas * 100), c.isGood ? 'yes' : 'no', pct(l.is, 'share'), pct(l.budget, 'lost'),
      pct(c.prevBudget, 'lost'), pct(l.rank, 'lost'), pct(c.prevRank, 'lost'), c.main, c.flags.join('; '), note.join('; ')]);
  });
  rows.push(['Weeks ' + weeks[0] + ' to ' + addDays(weeks[weeks.length - 1], 6) + '. Good ' + METRIC + ' = ' + goodText +
    '. "<10" and ">90" are Google\'s capped values.'].concat(blank(16)));
  return rows;
}

function weeklyRows(list, weeks, cur) {
  var rows = [['Campaign', 'Type', 'Week (Monday)', 'Cost (' + cur + ')', 'Conversions', 'Conv. value (' + cur + ')', 'CPA', 'ROAS (%)',
    'Search IS (%)', 'Lost IS budget (%)', 'Lost IS rank (%)', 'Top IS (%)', 'Abs. top IS (%)']];
  list.forEach(function (c) {
    weeks.forEach(function (wk) {
      var w = c.weeks[wk];
      if (!w) return;
      rows.push([c.name, TYPE[c.type] || c.type, wk, r2(w.cost), r2(w.conv), r2(w.value), w.conv ? r2(w.cost / w.conv) : '',
        w.cost && w.value ? Math.round(w.value / w.cost * 100) : '', pct(w.is, 'share'), pct(w.budget, 'lost'), pct(w.rank, 'lost'),
        pct(w.top, 'share'), pct(w.absTop, 'share')]);
    });
  });
  return rows;
}

/** Two blocks, campaigns down and weeks across: lost to budget, then lost to rank. Easy to chart. */
function trendRows(list, weeks) {
  var rows = [];
  [['Search lost IS (budget), %', 'budget'], ['Search lost IS (rank), %', 'rank']].forEach(function (b, i) {
    if (i) rows.push(blank(weeks.length + 1));
    rows.push([b[0]].concat(weeks));
    list.forEach(function (c) {
      rows.push([c.name].concat(weeks.map(function (wk) { return c.weeks[wk] ? pct(c.weeks[wk][b[1]], 'lost') : ''; })));
    });
  });
  return rows;
}

function describe(c, cur) {
  var l = c.last;
  var money = function (x) { return cur + ' ' + x.toFixed(2); };
  return c.name + '   << ' + c.flags.join(', ') +
    '\n  ' + (TYPE[c.type] || c.type) + ', ' + c.strategy +
    '\n  Last week: Search IS ' + pctText(l.is, 'share') + ' | lost to budget ' + pctText(l.budget, 'lost') +
    (c.prevBudget === null ? '' : ' (earlier weeks avg ' + pctText(c.prevBudget, 'lost') + ')') +
    ' | lost to rank ' + pctText(l.rank, 'lost') + (c.prevRank === null ? '' : ' (earlier weeks avg ' + pctText(c.prevRank, 'lost') + ')') +
    (c.budgetRise ? '\n  Budget loss is getting worse' : '') + (c.rankRise ? '\n  Rank loss is getting worse' : '') +
    (c.noBudgetIs ? '\n  Lost IS (budget) not judged: Google calls that column incompatible with ' + c.strategy : '') +
    '\n  All weeks: cost ' + money(c.cost) + ' | conversions ' + r2(c.conv) + ' | CPA ' + (c.cpa === null ? 'no conversions' : money(c.cpa)) +
    (c.value ? ' | ROAS ' + Math.round(c.roas * 100) + '%' : ' | no conversion value');
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var first = ss.getSheetByName('Sheet1');
  if (first && ss.getSheets().length > 1 && first.getLastRow() === 0) ss.deleteSheet(first);
}

function r2(x) { return Math.round(x * 100) / 100; }
