/**
 * Smart Bidding Without Target: a free Google Ads script by kampaio.com
 *
 * What it does: it finds every enabled campaign on Maximize conversions or
 * Maximize conversion value that has no target CPA or target ROAS set
 * (standard strategies and portfolio strategies, also those shared by a
 * manager account). Google says such a campaign is built to spend the full
 * daily budget. The script emails you these campaigns with their cost,
 * conversions, real CPA and ROAS over the last 30 days, the daily budget,
 * and how much of that budget they spent per day in the last 7 days, so you
 * see where Google spends the whole budget without a ceiling on CPA or ROAS.
 *
 * Campaigns that DO have a target are not judged here: use the Target
 * Deviation script for them (it compares the real CPA or ROAS with the target).
 *
 * What it changes in your account: nothing. It only reads bid strategies,
 * budgets and campaign stats, and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var DAYS = 30;                          // period for cost, conversions, CPA and ROAS, ending yesterday
var BUDGET_DAYS = 7;                    // the last days of the period used to measure how much of the daily budget is spent
var BUDGET_USED_PCT = 90;               // mark "spends the full budget" when average daily spend in BUDGET_DAYS is at least this % of the daily budget; rule of thumb, not a Google number
var MIN_COST = 0;                       // skip campaigns that spent less than this in the period (account currency); 0 = list all with any cost
var ONLY_WHEN_FULL_BUDGET = false;      // true = send the email only when at least one campaign spends the full budget
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

// Scripts return enum names; the numbers are a fallback (BiddingStrategyType in the Google Ads API).
var STRATEGY = { MAXIMIZE_CONVERSIONS: 'Maximize conversions', MAXIMIZE_CONVERSION_VALUE: 'Maximize conversion value' };
var STRATEGY_NUM = { 10: 'MAXIMIZE_CONVERSIONS', 11: 'MAXIMIZE_CONVERSION_VALUE' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) { return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd'); }
  var budgetDays = Math.min(BUDGET_DAYS, DAYS);
  var from = day(DAYS), to = day(1), budgetFrom = day(budgetDays);

  var portfolios = readPortfolios();
  var data = readCampaigns(from, to, budgetFrom);
  var result = sortOut(data, portfolios, budgetDays);

  var head = 'Period: ' + from + ' to ' + to + ' (' + DAYS + ' days). Budget use: average daily spend ' + budgetFrom + ' to ' + to +
    ' (' + budgetDays + ' days) against today\'s daily budget.';
  var notes = [];
  if (result.withTarget.length) notes.push('Have a target, not listed here (see the Target Deviation script): ' + result.withTarget.join(', '));
  if (result.unknown.length) notes.push('Portfolio strategy could not be read, target unknown: ' + result.unknown.join(', '));
  if (result.small.length) notes.push('Spent under ' + MIN_COST + ' in the period, not listed: ' + result.small.join(', '));

  var full = result.found.filter(function (c) { return c.full; });
  if (!result.found.length || (ONLY_WHEN_FULL_BUDGET && !full.length)) {
    Logger.log('OK: ' + (result.found.length ? 'no campaign without a target spends ' + BUDGET_USED_PCT + '% or more of its budget.' :
      'no enabled campaign on Maximize conversions or Maximize conversion value without a target.') + ' ' + head +
      (result.found.length ? '\nWithout a target: ' + result.found.map(function (c) { return c.name; }).join(', ') : '') +
      (notes.length ? '\n' + notes.join('\n') : ''));
    return;
  }

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    'NO TARGET CPA OR TARGET ROAS (' + result.found.length + ', ' + full.length + ' of them spend the full budget)\n\n' +
    result.found.map(function (c) { return describe(c, cur, budgetDays); }).join('\n\n') + '\n\n' +
    (notes.length ? notes.join('\n') + '\n\n' : '') +
    'Google: Maximize conversions and Maximize conversion value without a target are "designed to spend the full daily budget".' +
    '\nWith a target CPA or ROAS the goal becomes the average CPA or ROAS you set, "rather than spending your full budget".' +
    '\nCPA = cost / conversions. ROAS = conversion value / cost x 100%. Both from the "Conversions" columns; conversions of the last days still come in.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  var subject = 'Smart Bidding without target: ' + result.found.length + ' campaign' + (result.found.length > 1 ? 's' : '') +
    (full.length ? ', ' + full.length + ' spending the full budget' : '') + ' in ' + account.getName();
  MailApp.sendEmail(EMAIL, subject, body);
}

/** Portfolio strategies this account can use (its own and those shared by a manager), with type and targets. */
function readPortfolios() {
  var out = {};
  var rows = AdsApp.search(
    "SELECT accessible_bidding_strategy.resource_name, accessible_bidding_strategy.name, accessible_bidding_strategy.type, " +
    "accessible_bidding_strategy.maximize_conversions.target_cpa_micros, accessible_bidding_strategy.maximize_conversion_value.target_roas " +
    "FROM accessible_bidding_strategy");
  while (rows.hasNext()) {
    var s = rows.next().accessibleBiddingStrategy;
    out[s.resourceName] = { name: s.name, type: strategyKey(s.type), target: pickTarget(s) };
  }
  return out;
}

/** Enabled campaigns by day: strategy, target, budget and stats. Returns campaigns and the spend of each budget. */
function readCampaigns(from, to, budgetFrom) {
  var campaigns = {}, budgets = {};
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.bidding_strategy_type, campaign.accessible_bidding_strategy, " +
    "campaign.maximize_conversions.target_cpa_micros, campaign.maximize_conversion_value.target_roas, " +
    "campaign_budget.resource_name, campaign_budget.amount_micros, campaign_budget.period, campaign_budget.explicitly_shared, " +
    "segments.date, metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM campaign WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = r.campaign, b = r.campaignBudget || {};
    var cost = Number(r.metrics.costMicros) / 1e6;
    var recent = r.segments.date >= budgetFrom;
    // budget spend counts every enabled campaign on it, also those filtered out by name
    var bk = b.resourceName || c.resourceName;
    var bu = budgets[bk] || (budgets[bk] = { recentCost: 0, campaigns: {} });
    if (recent) bu.recentCost += cost;
    bu.campaigns[c.name] = true;
    var x = campaigns[c.resourceName] || (campaigns[c.resourceName] = {
      name: c.name, type: strategyKey(c.biddingStrategyType), portfolio: c.accessibleBiddingStrategy || '',
      target: pickTarget(c), budgetKey: bk, budget: micros(b.amountMicros), period: String(b.period || 'DAILY'),
      shared: b.explicitlyShared === true || b.explicitlyShared === 'true',
      cost: 0, conv: 0, value: 0, recentCost: 0
    });
    x.cost += cost;
    x.conv += Number(r.metrics.conversions);
    x.value += Number(r.metrics.conversionsValue);
    if (recent) x.recentCost += cost;
  }
  return { campaigns: campaigns, budgets: budgets };
}

function sortOut(data, portfolios, budgetDays) {
  var out = { found: [], withTarget: [], unknown: [], small: [] };
  for (var key in data.campaigns) {
    var c = data.campaigns[key];
    if (!wanted(c.name)) continue;
    if (c.portfolio) {
      var p = portfolios[c.portfolio];
      if (!p) { if (STRATEGY[c.type]) out.unknown.push(c.name); continue; }
      c.type = p.type || c.type;
      c.target = p.target;
      c.portfolioName = p.name;
    }
    if (!STRATEGY[c.type]) continue;               // other strategies (Target impression share, Manual CPC, ...) are not this script's business
    if (c.target) { out.withTarget.push(c.name + ' (' + (c.target.kind === 'CPA' ? 'target CPA ' + c.target.value.toFixed(2) : 'target ROAS ' + Math.round(c.target.value * 100) + '%') + ')'); continue; }
    if (c.cost <= 0 || c.cost < MIN_COST) { if (MIN_COST) out.small.push(c.name); continue; }
    var bu = data.budgets[c.budgetKey];
    c.sharedWith = Object.keys(bu.campaigns).filter(function (n) { return n !== c.name; });
    c.daily = c.period.indexOf('DAILY') !== -1 || c.period === '2';
    if (c.daily && c.budget > 0) {
      c.avgSpend = bu.recentCost / budgetDays;     // a shared budget is spent by all its campaigns together
      c.usedPct = Math.round(c.avgSpend / c.budget * 100);
      c.full = c.usedPct >= BUDGET_USED_PCT;
    }
    out.found.push(c);
  }
  out.found.sort(function (a, b) { return b.cost - a.cost; });
  return out;
}

/** Target CPA (account currency) or target ROAS (ratio, 4 = 400%); null when none is set (Google returns 0). */
function pickTarget(s) {
  var cpa = micros(s.maximizeConversions && s.maximizeConversions.targetCpaMicros);
  if (cpa) return { kind: 'CPA', value: cpa };
  var roas = Number(s.maximizeConversionValue && s.maximizeConversionValue.targetRoas);
  if (roas) return { kind: 'ROAS', value: roas };
  return null;
}

function strategyKey(t) { var s = String(t); return STRATEGY_NUM[s] || s; }
function micros(x) { return x ? Number(x) / 1e6 : 0; }

function describe(c, cur, budgetDays) {
  var money = function (x) { return cur + ' ' + x.toFixed(2); };
  var t = c.name + (c.full ? '   << SPENDS THE FULL BUDGET' : '') +
    '\n  ' + STRATEGY[c.type] + ', no target ' + (c.type === 'MAXIMIZE_CONVERSIONS' ? 'CPA' : 'ROAS') +
    (c.portfolioName ? ' (portfolio strategy "' + c.portfolioName + '")' : ' (campaign strategy)') +
    '\n  Cost ' + money(c.cost) + ' | Conversions ' + round1(c.conv) + ' | CPA ' + (c.conv ? money(c.cost / c.conv) : 'no conversions') +
    (c.value ? ' | Conv. value ' + money(c.value) + ' | ROAS ' + Math.round(c.value / c.cost * 100) + '%' : ' | no conversion value');
  if (!c.daily) t += '\n  Budget: not a daily budget (total budget over the campaign dates), budget use not measured';
  else if (!c.budget) t += '\n  Budget: no daily amount read, budget use not measured';
  else t += '\n  Daily budget ' + money(c.budget) + (c.sharedWith.length ? ' (shared with: ' + c.sharedWith.join(', ') + ')' : '') +
    ' | average spend per day, last ' + budgetDays + ' days: ' + money(c.avgSpend) + ' = ' + c.usedPct + '% of the budget';
  return t;
}

function round1(x) { return Math.round(x * 10) / 10; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}
