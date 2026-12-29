/**
 * Daily Budget Overdelivery Alert: a free Google Ads script by kampaio.com
 *
 * What it does: every morning it compares what each daily budget actually
 * spent with the budget itself, in three windows: yesterday, the last
 * 7 days and the month so far. It emails you the budgets where Google
 * spent clearly more than you set, with the campaigns on that budget and
 * their bidding strategy. Shared budgets are handled as one budget: the
 * spend of all campaigns on it is added up.
 *
 * Not the same as our Budget Pacing script: Budget Pacing asks "will this
 * month end on plan?" (too fast and too slow), this one asks "on which
 * days and weeks did Google spend more than the daily budget?".
 *
 * What it changes in your account: nothing. It only reads budgets,
 * campaigns and cost and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (after 3 am, so yesterday's cost is complete).
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var DAY_RATIO = 1.5;                    // alert when yesterday's spend is above this x the daily budget
var WEEK_RATIO = 1.2;                   // alert when the last 7 days spent above this x (7 x daily budget)
var MIN_EXTRA = 10;                     // ignore overspend smaller than this amount (account currency)
var CAMPAIGN_NAME_CONTAINS = '';        // only budgets used by a campaign whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var MONTH_FACTOR = 30.4; // Google: monthly charge limit = 30.4 x average daily budget for most campaigns

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();

  var yesterday = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var weekStart = Utilities.formatDate(new Date(now.getTime() - 7 * DAY), tz, 'yyyy-MM-dd');
  var monthStart = yesterday.slice(0, 8) + '01';           // month of yesterday: on the 1st this is the whole last month
  var daysInMonthSoFar = Number(yesterday.slice(8, 10));
  var from = weekStart < monthStart ? weekStart : monthStart;

  var budgets = readBudgets();
  addSpend(budgets, from, yesterday, weekStart, monthStart);
  // Change history only goes back 30 days: start there if the month window is older
  var changeFrom = Utilities.formatDate(new Date(now.getTime() - 29 * DAY), tz, 'yyyy-MM-dd');
  var today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  addBudgetChanges(budgets, from < changeFrom ? changeFrom : from, today);

  var alerts = [];
  for (var key in budgets) {
    var b = budgets[key];
    var a = check(b, daysInMonthSoFar, monthStart);
    if (a.length) { b.why = a; alerts.push(b); }
  }

  var period = 'Yesterday ' + yesterday + ', last 7 days ' + weekStart + ' to ' + yesterday +
    ', month so far ' + monthStart + ' to ' + yesterday + ' (' + daysInMonthSoFar + ' days).';
  if (!alerts.length) {
    Logger.log('OK: no daily budget overspent above your limits. ' + Object.keys(budgets).length + ' budget(s) checked. ' + period);
    return;
  }
  alerts.sort(function (x, y) { return y.worst - x.worst; });

  var lines = alerts.map(function (b) {
    var d = b.daily;
    var monthCap = d * MONTH_FACTOR;
    return b.name + (b.shared ? ' (shared budget, ' + b.refCount + ' campaign(s))' : '') +
      '\n  Daily budget: ' + money(d, cur) + '. Over: ' + b.why.join(', ') + '.' +
      '\n  Yesterday:      ' + money(b.day, cur) + ' = ' + ratio(b.day, d) + ' the daily budget' +
      '\n  Last 7 days:    ' + money(b.week, cur) + ' = ' + ratio(b.week, d * 7) + ' (7 x budget = ' + money(d * 7, cur) + ')' +
      '\n  Month so far:   ' + money(b.month, cur) + ' = ' + ratio(b.month, d * daysInMonthSoFar) +
      ' budget x ' + daysInMonthSoFar + ' days; ' + Math.round(b.month / monthCap * 100) + '% of the monthly limit ' + money(monthCap, cur) +
      (b.changes.length ? '\n  Budget amount changed on ' + b.changes.join(', ') + ': ratios use today\'s amount, so windows with a change are approximate.' : '') +
      '\n  Campaigns: ' + b.campaigns.map(function (c) {
        return c.name + ' [' + c.bidding + ']' + (c.enabled ? '' : ' (not enabled now)') + ' ' + money(c.week, cur) + ' in 7 days';
      }).join('; ');
  });

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + period + '\n\n' +
    lines.join('\n\n') +
    '\n\nGoogle may spend up to 2 x the average daily budget on a single day, and you are not charged more than 30.4 x it in a month.' +
    '\nThe script uses the current budget amount; if you changed a budget during these days, the ratios are off for those days.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Budget overdelivery: ' + alerts.length + ' budget(s) overspent in ' + account.getName(), body);
}

/** Daily budgets used by enabled campaigns that pass the name filter. */
function readBudgets() {
  var out = {};
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.bidding_strategy_type, campaign_budget.resource_name, campaign_budget.name, " +
    "campaign_budget.amount_micros, campaign_budget.period, campaign_budget.explicitly_shared, campaign_budget.reference_count " +
    "FROM campaign WHERE campaign.status = 'ENABLED'");
  while (rows.hasNext()) {
    var r = rows.next();
    if (r.campaignBudget.period !== 'DAILY') continue; // campaign total budgets have no daily amount
    if (!wanted(r.campaign.name)) continue;
    var key = r.campaignBudget.resourceName;
    var b = out[key] || (out[key] = {
      name: r.campaignBudget.name,
      daily: Number(r.campaignBudget.amountMicros) / 1e6,
      shared: r.campaignBudget.explicitlyShared === true || r.campaignBudget.explicitlyShared === 'true',
      refCount: Number(r.campaignBudget.referenceCount) || 1,
      day: 0, week: 0, month: 0, campaigns: [], byName: {}, changes: []
    });
    addCampaign(b, r.campaign.name, r.campaign.biddingStrategyType, true);
  }
  return out;
}

/** Cost per day for every campaign (any status) on these budgets, so a shared budget gets the spend of all its campaigns. */
function addSpend(budgets, from, yesterday, weekStart, monthStart) {
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.bidding_strategy_type, campaign_budget.resource_name, segments.date, metrics.cost_micros " +
    "FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + yesterday + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var b = budgets[r.campaignBudget.resourceName];
    if (!b) continue;
    var cost = Number(r.metrics.costMicros) / 1e6;
    var date = r.segments.date;
    var c = addCampaign(b, r.campaign.name, r.campaign.biddingStrategyType, false);
    if (date === yesterday) b.day += cost;
    if (date >= weekStart) { b.week += cost; c.week += cost; }
    if (date >= monthStart) b.month += cost;
  }
}

/** Dates on which each budget was changed (Change history: last 30 days only). */
function addBudgetChanges(budgets, from, to) {
  var rows = AdsApp.search(
    "SELECT change_event.change_date_time, change_event.change_resource_name FROM change_event " +
    "WHERE change_event.change_date_time >= '" + from + "' AND change_event.change_date_time <= '" + to + " 23:59:59' " +
    "AND change_event.change_resource_type = 'CAMPAIGN_BUDGET' LIMIT 10000");
  while (rows.hasNext()) {
    var r = rows.next();
    var b = budgets[r.changeEvent.changeResourceName];
    var date = String(r.changeEvent.changeDateTime).slice(0, 10);
    if (b && b.changes.indexOf(date) === -1) b.changes.push(date);
  }
  for (var k in budgets) budgets[k].changes.sort();
}

function addCampaign(b, name, bidding, enabled) {
  var c = b.byName[name];
  if (!c) {
    c = b.byName[name] = { name: name, bidding: bidding || 'UNKNOWN', enabled: enabled, week: 0 };
    b.campaigns.push(c);
  }
  if (enabled) c.enabled = true;
  return c;
}

/**
 * Which windows are over the limits. Month: only above the 30.4 limit (pace within the month is
 * Budget Pacing's job), and not when the budget was changed this month (the limit then mixes amounts).
 */
function check(b, daysInMonthSoFar, monthStart) {
  var d = b.daily;
  var why = [];
  b.worst = 0;
  if (!(d > 0)) return why;
  if (b.day > d * DAY_RATIO && b.day - d >= MIN_EXTRA) {
    why.push('yesterday ' + ratio(b.day, d));
    b.worst = Math.max(b.worst, b.day / d);
  }
  if (b.week > d * 7 * WEEK_RATIO && b.week - d * 7 >= MIN_EXTRA) {
    why.push('last 7 days ' + ratio(b.week, d * 7));
    b.worst = Math.max(b.worst, b.week / (d * 7));
  }
  var cap = d * MONTH_FACTOR;
  var changedThisMonth = b.changes.some(function (c) { return c >= monthStart; });
  if (b.month > cap && b.month - cap >= MIN_EXTRA && !changedThisMonth) {
    why.push('month so far above the 30.4 x monthly limit');
    b.worst = Math.max(b.worst, b.month / (d * daysInMonthSoFar));
  }
  return why;
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function ratio(spent, plan) { return plan > 0 ? (spent / plan).toFixed(2) + 'x' : 'n/a'; }

function money(x, cur) { return cur + ' ' + x.toFixed(2); }
