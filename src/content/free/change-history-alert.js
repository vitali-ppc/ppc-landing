/**
 * Change History Alert: a free Google Ads script by kampaio.com
 *
 * What it does: reads the account's change history for the last 24 hours
 * and emails you who changed what, in plain words: budgets (old -> new),
 * campaigns paused or enabled, target CPA and target ROAS (old -> new),
 * ad groups and keywords paused or enabled. Changes are grouped by user.
 * Changes Google applied by itself (auto-applied recommendations) get
 * their own section.
 *
 * What it changes in your account: nothing. It only reads the change
 * history and sends one email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily (LOOKBACK_HOURS = 24) or Hourly (LOOKBACK_HOURS = 1).
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';    // where to send the alert (comma-separate several)
var LOOKBACK_HOURS = 24;          // read changes from the last N hours; match it to the schedule (Daily = 24, Hourly = 1)
var KNOWN_USERS = [];             // e.g. ['you@example.com', 'colleague@example.com']: people who are allowed to change the account
var ONLY_UNKNOWN_USERS = false;   // true = leave out changes by KNOWN_USERS; false = list them in their own section
var IGNORE_CLIENT_TYPES = [];     // leave out changes made through these tools, e.g. ['GOOGLE_ADS_SCRIPTS'] to hide your own scripts
var GOOGLE_AUTO_CLIENT_TYPES = ['GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION']; // shown as "Google applied automatically"
var CAMPAIGN_NAME_CONTAINS = '';          // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';  // skip campaigns whose name contains this (empty = skip none)
var SHOW_OTHER_CHANGES = true;    // true = also count other changes (ads, assets, targeting) per user
// ------------------------------

var MAX_ROWS = 10000; // Google allows at most 10,000 change rows per query

var CLIENT_NAMES = {
  GOOGLE_ADS_WEB_CLIENT: 'Google Ads website',
  GOOGLE_ADS_API: 'Google Ads API (a tool or app)',
  GOOGLE_ADS_SCRIPTS: 'Google Ads scripts',
  GOOGLE_ADS_AUTOMATED_RULE: 'automated rule',
  GOOGLE_ADS_BULK_UPLOAD: 'bulk upload',
  GOOGLE_ADS_MOBILE_APP: 'Google Ads mobile app',
  GOOGLE_ADS_RECOMMENDATIONS: 'applied recommendation',
  GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION: 'auto-applied recommendation',
  SEARCH_ADS_360_POST: 'Search Ads 360',
  SEARCH_ADS_360_SYNC: 'Search Ads 360 sync',
  INTERNAL_TOOL: 'Google internal tool',
  OTHER: 'other'
};
var STATUS_NAMES = { 2: 'ENABLED', 3: 'PAUSED', 4: 'REMOVED' }; // some responses give the number, not the name

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var hours = Math.min(Math.max(LOOKBACK_HOURS, 1), 24 * 29); // change history is limited to the past 30 days
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - hours * 3600 * 1000), tz, 'yyyy-MM-dd HH:mm:ss');
  var to = Utilities.formatDate(now, tz, 'yyyy-MM-dd HH:mm:ss');

  var events = readChanges(from, to);
  var groups = groupChanges(events, cur);

  var head = 'Changes from ' + from + ' to ' + to + ' (account time zone).';
  if (!groups.length) {
    Logger.log('OK: no changes to report. ' + head);
    return;
  }
  var total = 0;
  var blocks = groups.map(function (g) {
    total += g.lines.length + g.other;
    var out = g.title + '\n' + g.lines.map(function (l) { return '  ' + l; }).join('\n');
    if (g.other) out += (g.lines.length ? '\n' : '') + '  + ' + g.other + ' other change(s): ' + describeCounts(g.otherTypes);
    return out;
  });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' + head + '\n\n' +
    blocks.join('\n\n') +
    '\n\nFull details: Tools > Change history in Google Ads.' +
    '\nChanges made in Google Ads Editor are not available to scripts and are not in this email.' +
    '\nScript by kampaio.com';
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Change alert: ' + total + ' change(s) in ' + account.getName(), body);
}

/** Change events in the window, newest first. */
function readChanges(from, to) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT change_event.change_date_time, change_event.user_email, change_event.client_type, " +
    "change_event.change_resource_type, change_event.change_resource_name, change_event.resource_change_operation, " +
    "change_event.changed_fields, change_event.old_resource, change_event.new_resource, campaign.name, ad_group.name " +
    "FROM change_event " +
    "WHERE change_event.change_date_time >= '" + from + "' AND change_event.change_date_time <= '" + to + "' " +
    "ORDER BY change_event.change_date_time DESC LIMIT " + MAX_ROWS);
  while (rows.hasNext()) {
    var r = rows.next();
    var e = r.changeEvent || {};
    out.push({
      time: String(e.changeDateTime || '').slice(0, 16),
      user: e.userEmail || '',
      client: e.clientType || 'UNSPECIFIED',
      type: e.changeResourceType || '',
      resourceName: e.changeResourceName || '',
      op: e.resourceChangeOperation || '',
      fields: fieldList(e.changedFields),
      old: e.oldResource || {},
      neu: e.newResource || {},
      campaign: (r.campaign && r.campaign.name) || '',
      adGroup: (r.adGroup && r.adGroup.name) || ''
    });
  }
  if (out.length >= MAX_ROWS) Logger.log('Note: hit the limit of ' + MAX_ROWS + ' changes; older ones in the window are not shown.');
  return out;
}

function groupChanges(events, cur) {
  var byKey = {};
  var order = [];
  var keywordNames = lookupKeywords(events);
  var known = KNOWN_USERS.map(function (u) { return String(u).toLowerCase(); });
  events.forEach(function (e) {
    if (IGNORE_CLIENT_TYPES.indexOf(e.client) >= 0) return;
    if (!campaignAllowed(e.campaign)) return;
    var auto = GOOGLE_AUTO_CLIENT_TYPES.indexOf(e.client) >= 0;
    var isKnown = !auto && e.user && known.indexOf(e.user.toLowerCase()) >= 0;
    if (isKnown && ONLY_UNKNOWN_USERS) return;
    var key = auto ? 'Google applied automatically' :
      (e.user || 'Unknown user') + (isKnown ? ' (known user)' : '');
    var g = byKey[key];
    if (!g) {
      g = byKey[key] = { title: key, rank: auto ? 1 : (isKnown ? 2 : 0), lines: [], other: 0, otherTypes: {} };
      order.push(g);
    }
    var text = describe(e, cur, keywordNames);
    if (text) {
      g.lines.push(e.time + '  ' + text + (auto ? '' : '  [' + (CLIENT_NAMES[e.client] || e.client) + ']'));
    } else if (SHOW_OTHER_CHANGES) {
      g.other++;
      g.otherTypes[e.type] = (g.otherTypes[e.type] || 0) + 1;
    }
  });
  return order.filter(function (g) { return g.lines.length || g.other; })
    .sort(function (a, b) { return a.rank - b.rank; }); // unknown users first, then Google, then known users
}

/** One plain sentence for the changes we explain; null for the rest. */
function describe(e, cur, keywordNames) {
  var c = "'" + (e.campaign || 'unnamed') + "'";
  var o, n, parts = [];
  if (e.type === 'CAMPAIGN_BUDGET') {
    o = pick(e.old, 'campaignBudget', 'campaign_budget');
    n = pick(e.neu, 'campaignBudget', 'campaign_budget');
    if (has(e.fields, 'amountMicros')) {
      var who = e.campaign ? 'Budget of campaign ' + c : 'A shared budget';
      if (e.op === 'CREATE') return who + ' set to ' + money(val(n, 'amountMicros', 'amount_micros'), cur);
      return who + ' changed from ' + money(val(o, 'amountMicros', 'amount_micros'), cur) +
        ' to ' + money(val(n, 'amountMicros', 'amount_micros'), cur);
    }
    return null;
  }
  if (e.type === 'CAMPAIGN') {
    o = pick(e.old, 'campaign');
    n = pick(e.neu, 'campaign');
    if (e.op === 'CREATE') return 'Campaign ' + c + ' created (' + status(val(n, 'status')) + ')';
    if (e.op === 'REMOVE') return 'Campaign ' + c + ' removed';
    if (has(e.fields, 'status')) parts.push(statusSentence('Campaign ' + c, val(o, 'status'), val(n, 'status')));
    if (has(e.fields, 'targetCpa.targetCpaMicros') || has(e.fields, 'maximizeConversions.targetCpaMicros')) {
      parts.push('Target CPA of ' + c + ' changed from ' +
        money(first(sub(o, 'targetCpa', 'target_cpa', 'targetCpaMicros', 'target_cpa_micros'),
          sub(o, 'maximizeConversions', 'maximize_conversions', 'targetCpaMicros', 'target_cpa_micros')), cur) + ' to ' +
        money(first(sub(n, 'targetCpa', 'target_cpa', 'targetCpaMicros', 'target_cpa_micros'),
          sub(n, 'maximizeConversions', 'maximize_conversions', 'targetCpaMicros', 'target_cpa_micros')), cur));
    }
    if (has(e.fields, 'targetRoas.targetRoas') || has(e.fields, 'maximizeConversionValue.targetRoas')) {
      parts.push('Target ROAS of ' + c + ' changed from ' +
        roas(first(sub(o, 'targetRoas', 'target_roas', 'targetRoas', 'target_roas'),
          sub(o, 'maximizeConversionValue', 'maximize_conversion_value', 'targetRoas', 'target_roas'))) + ' to ' +
        roas(first(sub(n, 'targetRoas', 'target_roas', 'targetRoas', 'target_roas'),
          sub(n, 'maximizeConversionValue', 'maximize_conversion_value', 'targetRoas', 'target_roas'))));
    }
    return parts.length ? parts.join('; ') : null;
  }
  if (e.type === 'AD_GROUP') {
    o = pick(e.old, 'adGroup', 'ad_group');
    n = pick(e.neu, 'adGroup', 'ad_group');
    var ag = "Ad group '" + (e.adGroup || 'unnamed') + "' in " + c;
    if (e.op === 'REMOVE') return ag + ' removed';
    if (e.op === 'UPDATE' && has(e.fields, 'status')) return statusSentence(ag, val(o, 'status'), val(n, 'status'));
    return null;
  }
  if (e.type === 'AD_GROUP_CRITERION') {
    o = pick(e.old, 'adGroupCriterion', 'ad_group_criterion');
    n = pick(e.neu, 'adGroupCriterion', 'ad_group_criterion');
    var kwText = keywordNames[e.resourceName];
    if (!kwText) return null; // not a keyword (product group, audience...) or no longer readable
    var kw = "Keyword '" + kwText + "' in '" + (e.adGroup || 'unnamed') + "' / " + c;
    if (e.op === 'REMOVE') return kw + ' removed';
    if (e.op === 'UPDATE' && has(e.fields, 'status')) return statusSentence(kw, val(o, 'status'), val(n, 'status'));
    return null;
  }
  return null;
}

/** Keyword text for criterion changes (the change itself only carries the changed fields). */
function lookupKeywords(events) {
  var names = {};
  var wanted = [];
  events.forEach(function (e) {
    if (e.type === 'AD_GROUP_CRITERION' && e.resourceName && wanted.indexOf(e.resourceName) < 0 &&
        (e.op === 'REMOVE' || has(e.fields, 'status'))) wanted.push(e.resourceName);
  });
  for (var i = 0; i < wanted.length; i += 500) {
    var chunk = wanted.slice(i, i + 500).map(function (r) { return "'" + r + "'"; }).join(', ');
    var rows = AdsApp.search(
      "SELECT ad_group_criterion.resource_name, ad_group_criterion.keyword.text FROM ad_group_criterion " +
      "WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.resource_name IN (" + chunk + ")");
    while (rows.hasNext()) {
      var r = rows.next();
      var k = r.adGroupCriterion || {};
      if (k.keyword && k.keyword.text) names[k.resourceName] = k.keyword.text;
    }
  }
  return names;
}

function campaignAllowed(name) {
  var n = String(name || '').toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

// ---- small helpers ----
function fieldList(f) {
  if (!f) return [];
  if (typeof f === 'string') return f.split(',');
  if (f.paths) return f.paths;
  return [];
}
function has(fields, name) {
  var snake = name.replace(/[A-Z]/g, function (m) { return '_' + m.toLowerCase(); });
  return fields.indexOf(name) >= 0 || fields.indexOf(snake) >= 0;
}
function pick(obj, a, b) { return (obj && (obj[a] || (b && obj[b]))) || {}; }
function val(obj, a, b) { return obj[a] !== undefined ? obj[a] : (b ? obj[b] : undefined); }
function sub(obj, a, b, c, d) { var s = obj[a] || obj[b]; return s ? val(s, c, d) : undefined; }
function first(x, y) { return x !== undefined ? x : y; }
function money(micros, cur) {
  if (micros === undefined || micros === null || micros === '') return 'not set';
  return (Number(micros) / 1e6).toFixed(2) + ' ' + cur;
}
function roas(x) {
  if (x === undefined || x === null || x === '') return 'not set';
  return Math.round(Number(x) * 100) + '%';
}
function status(s) { var t = STATUS_NAMES[s] || s || 'unknown'; return String(t).toLowerCase(); }
function statusSentence(what, oldS, newS) {
  var n = status(newS);
  if (n === 'paused') return what + ' paused';
  if (n === 'enabled') return what + ' enabled' + (status(oldS) === 'paused' ? ' (was paused)' : '');
  if (n === 'removed') return what + ' removed';
  return what + ' status changed from ' + status(oldS) + ' to ' + n;
}
function describeCounts(types) {
  var NAMES = { AD: 'ads', AD_GROUP_AD: 'ads', AD_GROUP: 'ad group settings', AD_GROUP_CRITERION: 'keywords/targeting',
    CAMPAIGN: 'campaign settings', CAMPAIGN_CRITERION: 'campaign targeting', CAMPAIGN_BUDGET: 'budget settings',
    ASSET: 'assets', AD_GROUP_ASSET: 'assets', CAMPAIGN_ASSET: 'assets', CUSTOMER_ASSET: 'assets',
    AD_GROUP_BID_MODIFIER: 'bid adjustments' };
  var merged = {};
  for (var t in types) { var k = NAMES[t] || t.toLowerCase(); merged[k] = (merged[k] || 0) + types[t]; }
  var out = [];
  for (var m in merged) out.push(m + ' ' + merged[m]);
  return out.join(', ');
}
