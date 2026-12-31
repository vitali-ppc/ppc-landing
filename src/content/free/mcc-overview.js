/**
 * MCC Overview: a free Google Ads script by kampaio.com
 *
 * What it does: runs in a Google Ads manager account (MCC) and writes one
 * Google Sheet with every client account in a row: cost yesterday, last 7
 * days and month to date, clicks, conversions, CPA, conversion value and
 * ROAS, the change against the previous period, the sum of daily campaign
 * budgets and the spend pace for the month. Each account gets flags when it
 * spent nothing yesterday, when yesterday's cost moved far from its usual
 * day, when it spent with 0 conversions in the last 7 days, or when
 * yesterday's cost nearly used its daily budgets. Totals are shown per
 * currency only: accounts in different currencies are never added together.
 * Optional: only accounts with one manager account label, and an email.
 *
 * What it changes in your accounts: nothing. It only reads stats and
 * budgets, writes to a spreadsheet and sends one email. Safe to run with
 * "Preview".
 *
 * Install: in the MANAGER account, Tools > Bulk actions > Scripts > + >
 * paste > Authorize > Preview. Schedule: Daily, 3 am or later.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the summary (comma-separate several); empty = no email, sheet only
var EMAIL_WHEN = 'FLAGS';             // 'FLAGS' = only when at least one account is flagged; 'ALWAYS' = every run
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var ACCOUNT_LABEL = '';               // only client accounts with this manager account label (exact name); empty = all client accounts
var SPEND_CHANGE_PCT = 50;            // flag when yesterday's cost is this % above or below the daily average of the 7 days before; rule of thumb, not a Google number
var BUDGET_USED_PCT = 90;             // flag when yesterday's cost reached this % of the sum of daily budgets; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // in every account, only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // in every account, skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var PARALLEL_MAX = 50;      // Google: executeInParallel works on at most 50 accounts; above that the script reads them one by one
var RESERVE_SECONDS = 180;  // one-by-one mode: stop reading accounts when less than this is left of the 30 minutes, so the sheet is still written
var DAYS_PER_MONTH = 30.4;  // Google: monthly limit = 30.4 x the average daily budget

var HEAD = ['Account', 'Customer ID', 'Currency', 'Yesterday',
  'Cost yesterday', 'vs same day last week %',
  'Cost last 7 days', 'vs previous 7 days %', 'Clicks last 7 days', 'Conversions last 7 days', 'vs previous 7 days %',
  'CPA last 7 days', 'Conv. value last 7 days', 'ROAS last 7 days %',
  'Cost month to date', 'vs same days last month %', 'Conversions month to date', 'CPA month to date',
  'Conv. value month to date', 'ROAS month to date %',
  'Daily budgets (sum)', 'Yesterday cost / daily budgets %', 'Planned to date (budgets x 30.4)', 'Month pace %',
  'Flags', 'Status'];

function main() {
  if (typeof AdsManagerApp === 'undefined') {
    throw new Error('This script must run in a manager account (MCC). For one account use the Account Summary Report script.');
  }
  var selector = AdsManagerApp.accounts();
  if (ACCOUNT_LABEL) {
    var labels = AdsManagerApp.accountLabels().withCondition("Name = '" + ACCOUNT_LABEL.replace(/'/g, "\\'") + "'").get();
    if (!labels.hasNext()) {
      Logger.log('No account label named "' + ACCOUNT_LABEL + '" in this manager account. Check the name, or leave ACCOUNT_LABEL empty. Nothing read.');
      return;
    }
    selector = labels.next().accounts();
  }
  var list = [];
  var it = selector.get();
  while (it.hasNext()) list.push(it.next());
  if (!list.length) {
    Logger.log('No client accounts found' + (ACCOUNT_LABEL ? ' with the label "' + ACCOUNT_LABEL + '"' : '') + '. Nothing read.');
    return;
  }
  Logger.log(list.length + ' client accounts' + (ACCOUNT_LABEL ? ' with the label "' + ACCOUNT_LABEL + '"' : '') + '.');

  if (list.length <= PARALLEL_MAX) {
    // Up to 50 accounts: read them in parallel; with a callback the script may run 60 minutes.
    selector.executeInParallel('processAccount', 'report');
    return;
  }

  // More than 50 accounts: read them one by one within the 30 minutes.
  Logger.log('More than ' + PARALLEL_MAX + ' accounts: reading them one by one. Accounts not reached in time are listed in the sheet as SKIPPED.');
  var managerName = AdsApp.currentAccount().getName();
  var results = [];
  for (var i = 0; i < list.length; i++) {
    var acc = list[i];
    if (AdsApp.getExecutionInfo().getRemainingTime() < RESERVE_SECONDS) {
      results.push(fakeResult(acc.getCustomerId(), 'SKIPPED', null, 'not read: the 30-minute limit was close'));
      continue;
    }
    try {
      AdsManagerApp.select(acc);
      results.push(fakeResult(acc.getCustomerId(), 'OK', processAccount(), null));
    } catch (e) {
      results.push(fakeResult(acc.getCustomerId(), 'ERROR', null, String(e && e.message || e)));
    }
  }
  report(results, managerName);
}

/** Runs inside one client account. Returns one row of numbers as JSON text. */
function processAccount() {
  var acc = AdsApp.currentAccount();
  var tz = acc.getTimeZone();
  var today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var y = addDays(today, -1);
  var monthStart = y.slice(0, 8) + '01';
  var dayOfMonth = Number(y.slice(8, 10));
  var monthDays = daysInMonth(monthStart);
  var prevStart = addMonths(monthStart, -1);
  var prevEnd = prevStart.slice(0, 8) + pad(Math.min(dayOfMonth, daysInMonth(prevStart)));
  var from = prevStart < addDays(y, -13) ? prevStart : addDays(y, -13);

  var byDay = {};
  var q = AdsApp.search('SELECT segments.date, campaign.name, metrics.cost_micros, metrics.clicks, metrics.conversions, ' +
    "metrics.conversions_value FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + y + "'");
  while (q.hasNext()) {
    var r = q.next();
    if (!nameOk(r.campaign.name)) continue;
    var d = String(r.segments.date);
    var t = byDay[d] || (byDay[d] = blank());
    t.cost += Number(r.metrics.costMicros || 0) / 1e6;
    t.clicks += Number(r.metrics.clicks || 0);
    t.conv += Number(r.metrics.conversions || 0);
    t.value += Number(r.metrics.conversionsValue || 0);
  }
  function sum(a, b) {
    var s = blank();
    Object.keys(byDay).forEach(function (d) {
      if (d >= a && d <= b) { s.cost += byDay[d].cost; s.clicks += byDay[d].clicks; s.conv += byDay[d].conv; s.value += byDay[d].value; }
    });
    return s;
  }

  // Daily budgets of enabled campaigns that can still serve; a shared budget is counted once.
  var budgets = {}, budgetSum = 0, custom = 0;
  var b = AdsApp.search('SELECT campaign.name, campaign.serving_status, campaign_budget.resource_name, ' +
    "campaign_budget.amount_micros, campaign_budget.period FROM campaign WHERE campaign.status = 'ENABLED'");
  while (b.hasNext()) {
    var x = b.next();
    if (!nameOk(x.campaign.name)) continue;
    var serving = String(x.campaign.servingStatus);
    if (serving === 'ENDED' || serving === 'PENDING') continue;
    var rn = String(x.campaignBudget.resourceName);
    if (budgets[rn]) continue;
    budgets[rn] = true;
    if (String(x.campaignBudget.period) === 'CUSTOM_PERIOD') { custom++; continue; }
    budgetSum += Number(x.campaignBudget.amountMicros || 0) / 1e6;
  }

  return JSON.stringify({
    name: acc.getName(), id: acc.getCustomerId(), currency: acc.getCurrencyCode(), yesterday: y,
    dayOfMonth: dayOfMonth, monthDays: monthDays,
    y: sum(y, y), w: sum(addDays(y, -7), addDays(y, -7)), b7: sum(addDays(y, -7), addDays(y, -1)),
    l7: sum(addDays(y, -6), y), p7: sum(addDays(y, -13), addDays(y, -7)),
    mtd: sum(monthStart, y), pm: sum(prevStart, prevEnd), all: sum(from, y),
    budgetSum: budgetSum, budgetCount: Object.keys(budgets).length - custom, customBudgets: custom
  });
}

/** Runs once in the manager account with the results of all client accounts. */
function report(results, managerName) {
  var mgr = AdsApp.currentAccount();
  managerName = managerName || mgr.getName();
  var tz = mgr.getTimeZone();
  var runDate = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var rows = [], problems = [];
  results.forEach(function (res) {
    if (res.getStatus() === 'OK' && res.getReturnValue()) rows.push(evaluate(JSON.parse(res.getReturnValue())));
    else problems.push({ id: res.getCustomerId(), status: res.getStatus(), error: res.getError() || '' });
  });
  rows.sort(function (a, b) {
    if (a.d.currency !== b.d.currency) return a.d.currency < b.d.currency ? -1 : 1;
    return b.d.mtd.cost - a.d.mtd.cost;
  });

  // Totals per currency only.
  var totals = {};
  rows.forEach(function (r) {
    var c = r.d.currency;
    var t = totals[c] || (totals[c] = { n: 0, y: 0, l7: blank(), mtd: blank() });
    t.n++; t.y += r.d.y.cost; add(t.l7, r.d.l7); add(t.mtd, r.d.mtd);
  });
  var currencies = Object.keys(totals).sort();

  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('MCC overview: ' + managerName);
  var sh = ss.getSheetByName('Overview') || ss.insertSheet('Overview');
  var out = [HEAD];
  rows.forEach(function (r) { out.push(sheetRow(r)); });
  problems.forEach(function (p) {
    var line = blankLine(); line[1] = p.id; line[24] = p.error; line[25] = p.status; out.push(line);
  });
  out.push(blankLine());
  var note = blankLine();
  note[0] = 'Totals per currency (accounts in different currencies are not added together). Run ' + runDate + '.';
  out.push(note);
  var th = blankLine();
  ['Currency', 'Accounts', '', '', 'Cost yesterday', '', 'Cost last 7 days', '', 'Clicks last 7 days', 'Conversions last 7 days', '',
    'CPA last 7 days', 'Conv. value last 7 days', 'ROAS last 7 days %', 'Cost month to date', '', 'Conversions month to date',
    'CPA month to date', 'Conv. value month to date', 'ROAS month to date %'].forEach(function (h, i) { th[i] = h; });
  out.push(th);
  currencies.forEach(function (c) {
    var t = totals[c], l = blankLine();
    l[0] = c; l[1] = t.n; l[4] = r2(t.y); l[6] = r2(t.l7.cost); l[8] = t.l7.clicks; l[9] = r2(t.l7.conv);
    l[11] = num(cpa(t.l7)); l[12] = r2(t.l7.value); l[13] = num(roas(t.l7));
    l[14] = r2(t.mtd.cost); l[16] = r2(t.mtd.conv); l[17] = num(cpa(t.mtd)); l[18] = r2(t.mtd.value); l[19] = num(roas(t.mtd));
    out.push(l);
  });
  sh.clear();
  sh.getRange(1, 1, out.length, HEAD.length).setValues(out);
  sh.setFrozenRows(1);
  sh.getRange('B:B').setNumberFormat('@');

  // History: one row per account per day; a second run on the same day replaces that day's rows.
  var hh = ['Date', 'Customer ID', 'Account', 'Currency', 'Cost', 'Clicks', 'Conversions', 'Conv. value'];
  var hs = ss.getSheetByName('History') || ss.insertSheet('History');
  var keep = [], fresh = {};
  rows.forEach(function (r) { fresh[r.d.yesterday + '|' + r.d.id] = true; });
  if (hs.getLastRow() > 1) {
    hs.getRange(2, 1, hs.getLastRow() - 1, hh.length).getValues().forEach(function (v) {
      var d = v[0] instanceof Date ? Utilities.formatDate(v[0], tz, 'yyyy-MM-dd') : String(v[0]);
      if (d && !fresh[d + '|' + v[1]]) keep.push([d].concat(v.slice(1)));
    });
  }
  rows.forEach(function (r) {
    keep.push([r.d.yesterday, r.d.id, r.d.name, r.d.currency, r2(r.d.y.cost), r.d.y.clicks, r2(r.d.y.conv), r2(r.d.y.value)]);
  });
  keep.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : (a[1] < b[1] ? -1 : 1); });
  hs.clear();
  hs.getRange(1, 1, keep.length + 1, hh.length).setValues([hh].concat(keep));
  hs.setFrozenRows(1);
  hs.getRange('A:B').setNumberFormat('@');
  var blankTab = ss.getSheetByName('Sheet1');
  if (blankTab && ss.getSheets().length > 1 && blankTab.getLastRow() === 0) ss.deleteSheet(blankTab);

  var flagged = rows.filter(function (r) { return r.flags.length; });
  var idle = rows.filter(function (r) { return r.status === 'no cost in the period'; });
  Logger.log('Accounts read: ' + rows.length + '. Flagged: ' + flagged.length + '. No cost in the period: ' + idle.length +
    '. Not read: ' + problems.length + '.');
  rows.forEach(function (r) {
    Logger.log(r.d.name + ' (' + r.d.id + ', ' + r.d.currency + '): yesterday ' + money(r.d.y.cost) + ', last 7 days ' + money(r.d.l7.cost) +
      ', month to date ' + money(r.d.mtd.cost) + ', budgets ' + money(r.d.budgetSum) + (r.flags.length ? ' | ' + r.flags.join('; ') : ' | ' + r.status));
  });
  problems.forEach(function (p) { Logger.log(p.id + ': ' + p.status + ' ' + p.error); });
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!EMAIL || (EMAIL_WHEN !== 'ALWAYS' && !flagged.length)) {
    if (!flagged.length) Logger.log('OK: no account flagged.' + (EMAIL && EMAIL_WHEN !== 'ALWAYS' ? ' No email sent.' : ''));
    return;
  }
  var lines = [];
  lines.push('Manager account: ' + managerName + '. Accounts read: ' + rows.length + '.');
  lines.push('');
  lines.push(flagged.length ? flagged.length + ' account(s) flagged:' : 'No account flagged.');
  flagged.forEach(function (r) {
    lines.push('- ' + r.d.name + ' (' + r.d.id + '): ' + r.flags.join('; ') + '. Yesterday ' + money(r.d.y.cost, r.d.currency) +
      ', last 7 days ' + money(r.d.l7.cost, r.d.currency) + ', ' + fmtNum(r.d.l7.conv) + ' conversions.');
  });
  lines.push('');
  lines.push('Totals per currency (not added across currencies):');
  currencies.forEach(function (c) {
    var t = totals[c];
    lines.push('- ' + c + ', ' + t.n + ' account(s): yesterday ' + money(t.y, c) + ', last 7 days ' + money(t.l7.cost, c) + ', ' +
      fmtNum(t.l7.conv) + ' conversions, month to date ' + money(t.mtd.cost, c) + ', ROAS month to date ' + pctText(roas(t.mtd)) + '.');
  });
  if (idle.length) lines.push('', idle.length + ' account(s) had no cost in the period read, not flagged.');
  if (problems.length) {
    lines.push('', 'Not read: ' + problems.map(function (p) { return p.id + ' (' + p.status + ')'; }).join(', ') + '.');
  }
  lines.push('', 'Sheet: ' + ss.getUrl(), 'Script by kampaio.com');
  var text = lines.join('\n');
  Logger.log(text);
  MailApp.sendEmail(EMAIL, 'MCC overview ' + runDate + ': ' + flagged.length + ' of ' + rows.length + ' accounts flagged', text);
}

/** Adds the flags to one account's numbers. */
function evaluate(d) {
  var flags = [];
  var avg7 = d.b7.cost / 7;
  if (!d.all.cost) return { d: d, flags: flags, status: 'no cost in the period' };
  if (!d.y.cost && d.b7.cost > 0) flags.push('no cost yesterday (' + money(d.b7.cost, d.currency) + ' in the 7 days before)');
  if (d.y.cost > 0 && avg7 > 0) {
    var ch = (d.y.cost - avg7) / avg7 * 100;
    if (Math.abs(ch) >= SPEND_CHANGE_PCT) flags.push('cost yesterday ' + (ch > 0 ? '+' : '') + Math.round(ch) + '% vs the 7-day average of ' + money(avg7, d.currency));
  }
  if (d.l7.cost > 0 && !d.l7.conv) flags.push('0 conversions in the last 7 days with ' + money(d.l7.cost, d.currency) + ' cost');
  if (d.budgetSum > 0 && d.y.cost >= d.budgetSum * BUDGET_USED_PCT / 100) {
    flags.push('yesterday cost ' + Math.round(d.y.cost / d.budgetSum * 100) + '% of daily budgets (' + money(d.budgetSum, d.currency) + ')');
  }
  return { d: d, flags: flags, status: flags.length ? 'flagged' : 'OK' };
}

function sheetRow(r) {
  var d = r.d;
  var plan = d.budgetSum * DAYS_PER_MONTH * d.dayOfMonth / d.monthDays;
  return [d.name || '(no name)', d.id, d.currency, d.yesterday,
    r2(d.y.cost), num(change(d.y.cost, d.w.cost)),
    r2(d.l7.cost), num(change(d.l7.cost, d.p7.cost)), d.l7.clicks, r2(d.l7.conv), num(change(d.l7.conv, d.p7.conv)),
    num(cpa(d.l7)), r2(d.l7.value), num(roas(d.l7)),
    r2(d.mtd.cost), num(change(d.mtd.cost, d.pm.cost)), r2(d.mtd.conv), num(cpa(d.mtd)), r2(d.mtd.value), num(roas(d.mtd)),
    d.budgetSum ? r2(d.budgetSum) : '', d.budgetSum ? Math.round(d.y.cost / d.budgetSum * 100) : '',
    d.budgetSum ? r2(plan) : '', d.budgetSum ? Math.round(d.mtd.cost / plan * 100) : '',
    r.flags.join('; ') + (d.customBudgets ? (r.flags.length ? '; ' : '') + d.customBudgets + ' total budget(s) over dates not in the sum' : ''),
    r.status];
}

function fakeResult(id, status, value, error) {
  return { getCustomerId: function () { return id; }, getStatus: function () { return status; },
    getReturnValue: function () { return value; }, getError: function () { return error; } };
}

function nameOk(name) {
  var n = String(name).toLowerCase();
  var inc = CAMPAIGN_NAME_CONTAINS.toLowerCase(), exc = CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase();
  return (!inc || n.indexOf(inc) >= 0) && (!exc || n.indexOf(exc) < 0);
}

function blank() { return { cost: 0, clicks: 0, conv: 0, value: 0 }; }
function add(t, s) { t.cost += s.cost; t.clicks += s.clicks; t.conv += s.conv; t.value += s.value; }
function cpa(s) { return s.conv ? s.cost / s.conv : null; }
function roas(s) { return s.cost ? s.value / s.cost * 100 : null; }
function change(a, b) { return b ? (a - b) / b * 100 : null; }
function num(x) { return x === null ? '' : r2(x); }
function r2(x) { return Math.round(x * 100) / 100; }
function blankLine() { var l = []; for (var i = 0; i < HEAD.length; i++) l.push(''); return l; }
function money(x, cur) { return (cur ? cur + ' ' : '') + x.toFixed(2); }
function fmtNum(x) { return String(Math.round(x * 10) / 10); }
function pctText(x) { return x === null ? '-' : Math.round(x) + '%'; }
function pad(n) { return (n < 10 ? '0' : '') + n; }

/** Date helpers on 'yyyy-MM-dd' text, in whole days, so time zones cannot shift them. */
function addDays(s, n) {
  var t = new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1, Number(s.slice(8, 10))) + n * 86400000);
  return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
}
function addMonths(s, n) {
  var t = new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1 + n, 1));
  return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-01';
}
function daysInMonth(s) {
  return new Date(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)), 0)).getUTCDate();
}
