/**
 * Audience Performance: a free Google Ads script by kampaio.com
 *
 * What it does: for the last 30 days it reads every audience segment added
 * to your ad groups and campaigns (remarketing and customer lists, affinity
 * and in-market segments, custom segments, combined segments, detailed
 * demographics) and writes to a Google Sheet: the audience name, whether it
 * is set to "Targeting" or "Observation", its bid adjustment, impressions,
 * clicks, cost, conversions, CPA, ROAS and how far it is from the average of
 * its own ad group or campaign. A "Flagged" tab lists the audiences with
 * enough clicks that are much better or much worse than that average, with
 * what you could do about it, in words. Optionally it emails you the list.
 *
 * Performance Max audience signals are not in the report: Google reports no
 * performance per signal, and Performance Max can show ads outside them.
 *
 * What it changes in your account: nothing. It only reads stats and
 * settings, writes to a spreadsheet and sends an email. It never touches
 * bids or audiences. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly (or Weekly).
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the flagged audiences (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var METRIC = 'CPA';                   // 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost): what "better" and "worse" are based on
var MIN_CLICKS = 100;                 // an audience needs at least this many clicks before it is flagged; rule of thumb, not a Google number
var DIFF_ALERT = 0.3;                 // flag when the audience is at least 30% better or worse than its ad group or campaign; rule of thumb, not a Google number
var INCLUDE_PAUSED = false;           // true = also campaigns and ad groups that are paused today (they may have run during the period)
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

// Bid strategies that use audience bid adjustments (Help: About bid adjustments). TARGET_SPEND = Maximize clicks.
// Target CPA, Target ROAS, Maximize conversions, Maximize conversion value and Target impression share do not.
var USES_AUDIENCE_ADJ = { MANUAL_CPC: 1, MANUAL_CPM: 1, MANUAL_CPV: 1, TARGET_SPEND: 1 };
var TYPE_NAME = { USER_LIST: 'Your data / remarketing', USER_INTEREST: 'Interest or in-market', CUSTOM_AUDIENCE: 'Custom segment',
  COMBINED_AUDIENCE: 'Combined segment', AUDIENCE: 'Audience', CUSTOM_AFFINITY: 'Custom affinity', CUSTOM_INTENT: 'Custom intent', LIFE_EVENT: 'Life event' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var useRoas = String(METRIC).toUpperCase() === 'ROAS';
  var label = useRoas ? 'ROAS' : 'CPA (' + cur + ')';
  var status = INCLUDE_PAUSED ? "IN ('ENABLED', 'PAUSED')" : "= 'ENABLED'";
  var dates = "segments.date BETWEEN '" + from + "' AND '" + to + "'";

  var list = readAudiences('AD_GROUP', status, dates).concat(readAudiences('CAMPAIGN', status, dates));
  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;
  if (!list.length) {
    Logger.log(head);
    Logger.log('No audience segment with impressions in ' + (INCLUDE_PAUSED ? 'enabled or paused' : 'enabled') +
      ' campaigns and ad groups read. Performance Max audience signals are never in this report. Nothing saved.');
    return;
  }
  var parents = readParents(status, dates);
  resolveNames(list);

  var flagged = [];
  list.forEach(function (a) {
    a.parent = parents[a.level + a.parentId] || empty();
    a.avg = metricOf(a.parent, useRoas);
    a.gap = gapVsAverage(a.s, a.avg, useRoas);
    a.adjRule = USES_AUDIENCE_ADJ[a.strategy] ? 'Yes' : 'No';
    a.verdict = verdict(a, useRoas);
    if (a.verdict) flagged.push(a);
  });
  list.sort(function (x, y) { return y.s.cost - x.s.cost; });
  flagged.sort(function (x, y) { return (y.s.cost - x.s.cost); });

  var W = 20;
  var note = 'Nothing was changed in the account. "vs average" = the audience ' + (useRoas ? 'ROAS' : 'CPA') +
    ' compared with its whole ad group (or campaign, for campaign audiences); positive is better. One person can be in several audiences, so the rows do not add up to the total. ' +
    'Performance Max audience signals are not here: Google reports no performance per signal.';
  var rows = [[head].concat(blank(W - 1)), [note].concat(blank(W - 1)), [''].concat(blank(W - 1)),
    ['Level', 'Campaign', 'Ad group', 'Campaign type', 'Bid strategy', 'Audience', 'Audience type', 'Mode', 'Bid adjustment',
      'Bid strategy uses audience adjustments?', 'Impressions', 'Clicks', 'Cost', 'Conversions', 'Conv. value', 'CPA', 'ROAS',
      'Average ' + label, 'vs average', 'Flag']];
  list.forEach(function (a) {
    rows.push([a.level === 'AD_GROUP' ? 'Ad group' : 'Campaign', a.campaign, a.adGroup, a.channel, a.strategy, a.name, TYPE_NAME[a.type] || a.type,
      a.mode, a.adj, a.adjRule, a.s.impr, a.s.clicks, r2(a.s.cost), r2(a.s.conv), r2(a.s.value),
      a.s.conv ? r2(a.s.cost / a.s.conv) : '', a.s.cost && a.s.value ? r2(a.s.value / a.s.cost) : '',
      a.avg ? r2(a.avg) : 'none', a.gap === null ? (a.s.clicks && !a.s.conv && !useRoas && a.avg ? 'no conversions' : '') : pct(a.gap), a.verdict || '']);
  });
  var better = flagged.filter(function (a) { return a.better; }).length;
  rows[2][0] = 'Audiences: ' + list.length + '. Flagged (' + MIN_CLICKS + '+ clicks, ' + Math.round(DIFF_ALERT * 100) + '%+ away from the average): ' +
    flagged.length + ' (' + better + ' better, ' + (flagged.length - better) + ' worse).';

  var F = 11;
  var flagRows = [[head].concat(blank(F - 1)),
    ['Audiences with ' + MIN_CLICKS + '+ clicks whose ' + (useRoas ? 'ROAS' : 'CPA') + ' is ' + Math.round(DIFF_ALERT * 100) +
      '%+ better or worse than their ad group or campaign. Suggestions are words only; the script changed nothing.'].concat(blank(F - 1)),
    [rows[2][0]].concat(blank(F - 1)),
    ['Campaign', 'Ad group', 'Audience', 'Mode', 'Bid adjustment', 'Clicks', 'Cost', 'Audience ' + label, 'Average ' + label, 'vs average', 'What you could do']];
  flagged.forEach(function (a) {
    flagRows.push([a.campaign, a.adGroup, a.name, a.mode, a.adj, a.s.clicks, r2(a.s.cost), ownMetric(a.s, useRoas), r2(a.avg),
      a.gap === null ? 'no conversions' : pct(a.gap), a.verdict]);
  });
  if (!flagged.length) flagRows.push(['No audience with ' + MIN_CLICKS + '+ clicks is ' + Math.round(DIFF_ALERT * 100) + '% or more away from its average.'].concat(blank(F - 1)));

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Audience performance: ' + account.getName());
  write(ss, 'Audiences', rows);
  write(ss, 'Flagged', flagRows);

  Logger.log(head);
  Logger.log(rows[2][0]);
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flagged.length) {
    Logger.log('OK: no audience with enough clicks is far from its ad group or campaign average.');
    return;
  }
  var body = head + '\n\n' + rows[2][0] + '\n\n' +
    flagged.slice(0, 20).map(function (a) {
      return '  ' + a.campaign + (a.adGroup ? ' > ' + a.adGroup : '') + ': ' + a.name + ' (' + a.mode + ', adjustment ' + a.adj + '): ' +
        label + ' ' + ownMetric(a.s, useRoas) + ' vs average ' + r2(a.avg) + ', ' + a.s.clicks + ' clicks, cost ' + cur + ' ' + r2(a.s.cost) +
        '\n    ' + a.verdict;
    }).join('\n') + (flagged.length > 20 ? '\n  ... and ' + (flagged.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. Audience bid adjustments are set by hand in the Audiences table of the ad group or campaign.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Audience performance: ' + better + ' better, ' + (flagged.length - better) +
    ' worse than average in ' + account.getName(), body);
}

/** Audience rows of ad groups (ad_group_audience_view) or campaigns (campaign_audience_view). */
function readAudiences(level, status, dates) {
  var ag = level === 'AD_GROUP';
  var crit = ag ? 'ad_group_criterion' : 'campaign_criterion';
  var q = 'SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.bidding_strategy_type, ' +
    (ag ? 'ad_group.id, ad_group.name, ad_group.status, ad_group.targeting_setting.target_restrictions, '
        : 'campaign.targeting_setting.target_restrictions, ') +
    crit + '.criterion_id, ' + crit + '.type, ' + crit + '.display_name, ' + crit + '.bid_modifier, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
    'FROM ' + (ag ? 'ad_group_audience_view' : 'campaign_audience_view') +
    ' WHERE campaign.status ' + status + (ag ? ' AND ad_group.status ' + status : '') + ' AND ' + dates + ' AND metrics.impressions > 0';
  var out = [], rows = AdsApp.search(q);
  while (rows.hasNext()) {
    var r = rows.next();
    var name = String(r.campaign.name);
    if (!wanted(name)) continue;
    var c = ag ? r.adGroupCriterion : r.campaignCriterion;
    var setting = ag ? r.adGroup.targetingSetting : r.campaign.targetingSetting;
    var mod = Number(c.bidModifier);
    var m = r.metrics;
    out.push({ level: level, parentId: ag ? String(r.adGroup.id) : String(r.campaign.id), campaign: name, adGroup: ag ? String(r.adGroup.name) : '',
      channel: String(r.campaign.advertisingChannelType), strategy: String(r.campaign.biddingStrategyType),
      type: String(c.type), name: String(c.displayName || c.criterionId), mode: audienceMode(setting),
      adj: mod > 0 ? pct(mod - 1) : 'none',   // 0 or missing = no adjustment set
      s: { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
        conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 } });
  }
  return out;
}

/** Totals of every ad group and campaign over the period: the average an audience is compared with. */
function readParents(status, dates) {
  var p = {};
  [['AD_GROUP', 'SELECT ad_group.id, campaign.status, ad_group.status, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
     'FROM ad_group WHERE campaign.status ' + status + ' AND ad_group.status ' + status + ' AND ' + dates + ' AND metrics.impressions > 0'],
   ['CAMPAIGN', 'SELECT campaign.id, campaign.status, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
     'FROM campaign WHERE campaign.status ' + status + ' AND ' + dates + ' AND metrics.impressions > 0']].forEach(function (x) {
    var rows = AdsApp.search(x[1]);
    while (rows.hasNext()) {
      var r = rows.next(), m = r.metrics;
      var id = x[0] === 'AD_GROUP' ? String(r.adGroup.id) : String(r.campaign.id);
      p[x[0] + id] = { impr: Number(m.impressions) || 0, clicks: Number(m.clicks) || 0, cost: (Number(m.costMicros) || 0) / 1e6,
        conv: Number(m.conversions) || 0, value: Number(m.conversionsValue) || 0 };
    }
  });
  return p;
}

/** Interest and in-market segments can come back as "uservertical::90212": look their names up in user_interest. */
function resolveNames(list) {
  var ids = {};
  list.forEach(function (a) { var m = /^[a-z_]+::(\d+)$/i.exec(a.name); if (m) ids[m[1]] = 1; });
  var keys = Object.keys(ids);
  if (!keys.length) return;
  var names = {};
  var rows = AdsApp.search('SELECT user_interest.user_interest_id, user_interest.name FROM user_interest WHERE user_interest.user_interest_id IN (' + keys.join(', ') + ')');
  while (rows.hasNext()) {
    var r = rows.next();
    names[String(r.userInterest.userInterestId)] = String(r.userInterest.name);
  }
  list.forEach(function (a) { var m = /^[a-z_]+::(\d+)$/i.exec(a.name); if (m && names[m[1]]) a.name = names[m[1]]; });
}

/** "Targeting" or "Observation" from the AUDIENCE line of the targeting setting. bid_only true = Observation. */
function audienceMode(setting) {
  var list = (setting && setting.targetRestrictions) || [];
  for (var i = 0; i < list.length; i++) {
    var d = String(list[i].targetingDimension);
    if (d === 'AUDIENCE' || d === '3') return list[i].bidOnly === true || String(list[i].bidOnly) === 'true' ? 'Observation' : 'Targeting';
  }
  return 'Not stated';
}

/** Flag text, or '' when the audience is not flagged. */
function verdict(a, useRoas) {
  if (a.s.clicks < MIN_CLICKS || !a.avg) return '';
  var noData = useRoas ? !a.s.cost : false;
  if (noData) return '';
  var worseNoConv = a.gap === null;       // CPA mode: clicks but no conversions
  if (!worseNoConv && Math.abs(a.gap) < DIFF_ALERT) return '';
  a.better = !worseNoConv && a.gap > 0;
  var where = a.level === 'AD_GROUP' ? 'ad group' : 'campaign';
  var t;
  if (a.better) {
    t = 'Better than its ' + where + '. ';
    if (a.mode === 'Observation') t += a.adjRule === 'Yes' ? 'Candidate for a higher bid adjustment.' : 'Your bid strategy ignores audience bid adjustments; it could get its own ad group or campaign that targets it.';
    else if (a.mode === 'Targeting') t += a.adjRule === 'Yes' ? 'Candidate for a higher bid adjustment or more budget.' : 'Candidate for more budget.';
    else t += 'Check its mode in Google Ads before acting.';
  } else {
    t = (worseNoConv ? 'No conversions, ' + where + ' has some. ' : 'Worse than its ' + where + '. ');
    if (a.mode === 'Observation') t += a.adjRule === 'Yes' ? 'Candidate for a lower bid adjustment or an exclusion.' : 'Your bid strategy ignores audience bid adjustments; the lever is an exclusion.';
    else if (a.mode === 'Targeting') t += a.adjRule === 'Yes' ? 'Candidate for a lower bid adjustment or removing it from targeting.' : 'Candidate for removing it from targeting.';
    else t += 'Check its mode in Google Ads before acting.';
  }
  return t;
}

function metricOf(s, useRoas) { return useRoas ? (s.cost ? s.value / s.cost : 0) : (s.conv ? s.cost / s.conv : 0); }
function ownMetric(s, useRoas) { return useRoas ? (s.cost ? r2(s.value / s.cost) : 'none') : (s.conv ? r2(s.cost / s.conv) : 'no conversions'); }

/** Audience vs average: positive = better. CPA: average / audience - 1. ROAS: audience / average - 1. */
function gapVsAverage(s, avg, useRoas) {
  if (!avg) return null;
  if (useRoas) return s.cost ? s.value / s.cost / avg - 1 : null;
  return s.conv ? avg / (s.cost / s.conv) - 1 : null;
}

function empty() { return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 }; }
function pct(x) { var p = Math.round(x * 100); return (p > 0 ? '+' : '') + p + '%'; }
function blank(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(4);
  var blankSheet = ss.getSheetByName('Sheet1');
  if (blankSheet && ss.getSheets().length > 1 && blankSheet.getLastRow() === 0) ss.deleteSheet(blankSheet);
  return sh;
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
