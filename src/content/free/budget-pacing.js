/**
 * Budget Pacing: a free Google Ads script by kampaio.com
 *
 * What it does: once a day it compares what each daily budget has spent
 * since the 1st of the month with an even pace towards the monthly limit
 * Google uses (30.4 x the average daily budget). It emails you the budgets
 * that run too fast or too slow, with a projection for the month.
 *
 * What it changes in your account: nothing. It only reads budgets and
 * spend and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';  // where to send the alert (comma-separate several)
var OVER_PCT = 15;              // alert when spend is this % above the even pace
var UNDER_PCT = 30;             // alert when spend is this % below the even pace
var MIN_PLAN = 50;              // ignore budgets whose plan to date is below this (account currency)
// ------------------------------

var MONTH_FACTOR = 30.4; // Google: monthly limit = 30.4 x average daily budget for most campaigns

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var now = new Date();

  var today = Number(Utilities.formatDate(now, tz, 'd'));
  var year = Number(Utilities.formatDate(now, tz, 'yyyy'));
  var month = Number(Utilities.formatDate(now, tz, 'M'));
  var daysInMonth = new Date(year, month, 0).getDate();
  var elapsed = today - 1; // full days from the 1st to yesterday
  if (elapsed < 1) {
    Logger.log('Today is the 1st: no full day of this month yet, nothing to check.');
    return;
  }
  var mm = (month < 10 ? '0' : '') + month;
  var from = year + '-' + mm + '-01';
  var to = year + '-' + mm + '-' + (elapsed < 10 ? '0' : '') + elapsed;

  var budgets = readBudgets(from, to);
  var alerts = findAlerts(budgets, elapsed, daysInMonth);

  if (!alerts.length) {
    Logger.log('OK: every daily budget is on pace (' + from + ' to ' + to + ').');
    return;
  }
  var lines = alerts.map(function (a) {
    return (a.over ? 'TOO FAST' : 'TOO SLOW') + ': ' + a.name +
      '\n  Spent ' + money(a.spent, cur) + ' of a plan to date of ' + money(a.plan, cur) +
      ' (' + (a.diff > 0 ? '+' : '') + a.diff + '%).' +
      '\n  Projected month: ' + money(a.projected, cur) + ', monthly limit ' + money(a.limit, cur) + '.' +
      '\n  Campaigns: ' + a.campaigns.join(', ');
  });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + from + ' to ' + to + ' (' + elapsed + ' of ' + daysInMonth + ' days)\n\n' +
    lines.join('\n\n') +
    '\n\nPlan to date = daily budget x 30.4 x days passed / days in month.' +
    '\nIf you changed a budget this month, the plan uses the current budget.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Budget pacing: ' + alerts.length + ' budget(s) off pace in ' + account.getName(), body);
}

/** One entry per daily budget: amount, spend to date, campaigns that share it. */
function readBudgets(from, to) {
  var budgets = {};
  var list = AdsApp.search(
    "SELECT campaign.name, campaign_budget.resource_name, campaign_budget.name, " +
    "campaign_budget.amount_micros, campaign_budget.period " +
    "FROM campaign WHERE campaign.status = 'ENABLED'");
  while (list.hasNext()) {
    var r = list.next();
    if (r.campaignBudget.period !== 'DAILY') continue; // skip campaign total budgets
    var key = r.campaignBudget.resourceName;
    if (!budgets[key]) {
      budgets[key] = { name: r.campaignBudget.name, daily: Number(r.campaignBudget.amountMicros) / 1e6, spent: 0, campaigns: [] };
    }
    budgets[key].campaigns.push(r.campaign.name);
  }
  var spend = AdsApp.search(
    "SELECT campaign_budget.resource_name, metrics.cost_micros FROM campaign " +
    "WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (spend.hasNext()) {
    var s = spend.next();
    var b = budgets[s.campaignBudget.resourceName];
    if (b) b.spent += Number(s.metrics.costMicros) / 1e6;
  }
  return budgets;
}

function findAlerts(budgets, elapsed, daysInMonth) {
  var out = [];
  for (var key in budgets) {
    var b = budgets[key];
    var limit = b.daily * MONTH_FACTOR;
    var plan = limit * elapsed / daysInMonth;
    if (plan < MIN_PLAN) continue;
    var diff = Math.round((b.spent / plan - 1) * 100);
    if (diff > OVER_PCT || diff < -UNDER_PCT) {
      out.push({
        name: b.name, campaigns: b.campaigns, spent: b.spent, plan: plan, limit: limit,
        projected: b.spent / elapsed * daysInMonth, diff: diff, over: diff > 0
      });
    }
  }
  return out.sort(function (a, b) { return Math.abs(b.diff) - Math.abs(a.diff); });
}

function money(x, cur) {
  return cur + ' ' + x.toFixed(2);
}
