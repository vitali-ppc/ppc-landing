/**
 * Target Deviation: a free Google Ads script by kampaio.com
 *
 * What it does: it reads the target CPA or target ROAS of every enabled
 * campaign (standard strategies and portfolio strategies) and compares it
 * with the real CPA or ROAS over the last 14 days, leaving out the last
 * 3 days because their conversions are still coming in. When the real
 * number is more than 20% worse than the target, it emails you the
 * campaigns, the real number, the target, the gap in % and the cost.
 * A portfolio strategy is judged as a whole, because Google aims at its
 * target across all of its campaigns together.
 *
 * What it changes in your account: nothing. It only reads bid strategies
 * and campaign stats, and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly, or Daily if you want to know sooner.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';          // where to send the alert (comma-separate several)
var DAYS = 14;                          // how many days to judge the real CPA or ROAS on
var FRESH_DAYS = 3;                     // leave out the most recent days, their conversions still come in; rule of thumb, not a Google number
var DEVIATION_PCT = 20;                 // alert when the real number is more than this % away from the target; rule of thumb, not a Google number
var MIN_CONVERSIONS = 5;                // skip campaigns (or portfolios) with fewer conversions in the period; rule of thumb, not a Google number
var MIN_COST = 0;                       // skip campaigns (or portfolios) that spent less than this in the period (account currency); 0 = off
var ALERT_BETTER_TOO = false;           // true = also list campaigns that beat the target by more than DEVIATION_PCT
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) { return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd'); }
  var from = day(FRESH_DAYS + DAYS), to = day(FRESH_DAYS + 1);

  var portfolios = readPortfolios();
  var units = readCampaigns(from, to, portfolios);
  var result = judge(units);

  var head = 'Period: ' + from + ' to ' + to + ' (' + DAYS + ' days, the last ' + FRESH_DAYS + ' days left out because conversions still come in).';
  var notes = [];
  if (result.noTarget.length) notes.push('No CPA or ROAS target, not checked: ' + result.noTarget.join(', '));
  if (result.tooSmall.length) notes.push('Too few conversions (under ' + MIN_CONVERSIONS + ')' + (MIN_COST ? ' or cost under ' + MIN_COST : '') + ', not checked: ' + result.tooSmall.join(', '));
  if (result.betterQuiet.length) notes.push('Beating the target by more than ' + DEVIATION_PCT + '% (set ALERT_BETTER_TOO = true to get them in the alert): ' + result.betterQuiet.join(', '));
  if (result.checked.length) notes.push('Within ' + DEVIATION_PCT + '% of target: ' + result.checked.join(', '));

  if (!result.worse.length && !result.better.length) {
    Logger.log('OK: every campaign with a target is within ' + DEVIATION_PCT + '% of it. ' + head + (notes.length ? '\n' + notes.join('\n') : ''));
    return;
  }

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    (result.worse.length ? 'MISSING THE TARGET (' + result.worse.length + ')\n\n' + result.worse.map(function (u) { return describe(u, cur); }).join('\n\n') + '\n\n' : '') +
    (result.better.length ? 'BEATING THE TARGET BY MORE THAN ' + DEVIATION_PCT + '% (' + result.better.length + '): the target may hold back volume\n\n' +
      result.better.map(function (u) { return describe(u, cur); }).join('\n\n') + '\n\n' : '') +
    (notes.length ? notes.join('\n') + '\n\n' : '') +
    'CPA = cost / conversions. ROAS = conversion value / cost x 100%. Both use the "Conversions" columns, the ones Smart Bidding works with.' +
    '\nConversions are counted on the click date, which is why the last ' + FRESH_DAYS + ' days are left out.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  var subject = 'Target deviation: ' + result.worse.length + ' missing the target' +
    (result.better.length ? ', ' + result.better.length + ' beating it' : '') + ' in ' + account.getName();
  MailApp.sendEmail(EMAIL, subject, body);
}

/** Portfolio strategies this account can use (its own and those shared by a manager), with their targets. */
function readPortfolios() {
  var out = {};
  var rows = AdsApp.search(
    "SELECT accessible_bidding_strategy.resource_name, accessible_bidding_strategy.name, accessible_bidding_strategy.type, " +
    "accessible_bidding_strategy.target_cpa.target_cpa_micros, accessible_bidding_strategy.target_roas.target_roas, " +
    "accessible_bidding_strategy.maximize_conversions.target_cpa_micros, accessible_bidding_strategy.maximize_conversion_value.target_roas " +
    "FROM accessible_bidding_strategy");
  while (rows.hasNext()) {
    var s = rows.next().accessibleBiddingStrategy;
    out[s.resourceName] = { name: s.name, target: pickTarget(s) };
  }
  return out;
}

/** Enabled campaigns with their target and their stats over the period. A portfolio becomes one unit. */
function readCampaigns(from, to, portfolios) {
  var units = {};
  var rows = AdsApp.search(
    "SELECT campaign.resource_name, campaign.name, campaign.bidding_strategy_type, campaign.accessible_bidding_strategy, " +
    "campaign.maximize_conversions.target_cpa_micros, campaign.maximize_conversion_value.target_roas, " +
    "campaign.target_cpa.target_cpa_micros, campaign.target_roas.target_roas, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value " +
    "FROM campaign WHERE campaign.status = 'ENABLED' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    var c = r.campaign;
    if (!wanted(c.name)) continue;
    var stats = {
      name: c.name,
      cost: Number(r.metrics.costMicros) / 1e6,
      conv: Number(r.metrics.conversions),
      value: Number(r.metrics.conversionsValue)
    };
    var key, unit;
    if (c.accessibleBiddingStrategy) {
      key = c.accessibleBiddingStrategy;
      var p = portfolios[key] || { name: 'id ' + key.split('/').pop(), target: null };
      unit = units[key] || (units[key] = { name: 'Portfolio "' + p.name + '"', target: p.target, campaigns: [] });
    } else {
      key = c.resourceName;
      unit = units[key] || (units[key] = { name: c.name, target: pickTarget(c), campaigns: [] });
    }
    unit.campaigns.push(stats);
  }
  return units;
}

/** Target CPA (account currency) or target ROAS (ratio, 4 = 400%) from a campaign or a strategy; null when none is set. */
function pickTarget(s) {
  var cpa = micros(s.targetCpa && s.targetCpa.targetCpaMicros) || micros(s.maximizeConversions && s.maximizeConversions.targetCpaMicros);
  if (cpa) return { kind: 'CPA', value: cpa };
  var roas = Number(s.targetRoas && s.targetRoas.targetRoas) || Number(s.maximizeConversionValue && s.maximizeConversionValue.targetRoas);
  if (roas) return { kind: 'ROAS', value: roas };
  return null;
}

function micros(x) { return x ? Number(x) / 1e6 : 0; }

function judge(units) {
  var out = { worse: [], better: [], betterQuiet: [], noTarget: [], tooSmall: [], checked: [] };
  for (var key in units) {
    var u = units[key];
    u.cost = 0; u.conv = 0; u.value = 0;
    u.campaigns.forEach(function (c) { u.cost += c.cost; u.conv += c.conv; u.value += c.value; });
    if (!u.target) { out.noTarget.push(u.name); continue; }
    if (u.conv < MIN_CONVERSIONS || u.cost <= 0 || u.cost < MIN_COST) { out.tooSmall.push(u.name + ' (' + round1(u.conv) + ' conv.)'); continue; }
    u.actual = u.target.kind === 'CPA' ? u.cost / u.conv : u.value / u.cost;
    u.pct = Math.round((u.actual / u.target.value - 1) * 100);
    // CPA above target is worse; ROAS below target is worse
    var worse = u.target.kind === 'CPA' ? u.pct > DEVIATION_PCT : u.pct < -DEVIATION_PCT;
    var better = u.target.kind === 'CPA' ? u.pct < -DEVIATION_PCT : u.pct > DEVIATION_PCT;
    if (worse) out.worse.push(u);
    else if (better && ALERT_BETTER_TOO) out.better.push(u);
    else if (better) out.betterQuiet.push(u.name + ' (' + sign(u.pct) + '%)');
    else out.checked.push(u.name);
  }
  var bySize = function (a, b) { return b.cost - a.cost; };
  out.worse.sort(bySize);
  out.better.sort(bySize);
  return out;
}

function describe(u, cur) {
  var money = function (x) { return cur + ' ' + x.toFixed(2); };
  var line;
  if (u.target.kind === 'CPA') {
    line = 'CPA ' + money(u.actual) + ' vs target ' + money(u.target.value) + ' (' + sign(u.pct) + '%)';
  } else {
    line = 'ROAS ' + Math.round(u.actual * 100) + '% vs target ' + Math.round(u.target.value * 100) + '% (' + sign(u.pct) + '%)';
  }
  var t = u.name + '\n  ' + line + '\n  Cost ' + money(u.cost) + ' | Conversions ' + round1(u.conv) +
    (u.target.kind === 'ROAS' ? ' | Conv. value ' + money(u.value) : '');
  if (u.campaigns.length > 1 || u.name.indexOf('Portfolio') === 0) {
    t += '\n  Campaigns in it:' + u.campaigns.map(function (c) {
      var a = u.target.kind === 'CPA' ? (c.conv ? 'CPA ' + money(c.cost / c.conv) : 'no conversions') : (c.cost ? 'ROAS ' + Math.round(c.value / c.cost * 100) + '%' : 'no cost');
      return '\n    ' + c.name + ': cost ' + money(c.cost) + ', ' + a;
    }).join('');
  }
  return t;
}

function sign(n) { return (n > 0 ? '+' : '') + n; }
function round1(x) { return Math.round(x * 10) / 10; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}
