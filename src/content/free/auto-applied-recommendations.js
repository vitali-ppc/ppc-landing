/**
 * Auto-applied Recommendations: a free Google Ads script by kampaio.com
 *
 * What it does: reads the account's change history for the last 7 days and
 * picks out the changes Google made by itself through auto-applied
 * recommendations: new keywords, budgets, bidding targets, ads, assets.
 * Each change is listed with date, campaign, ad group, what kind of object
 * it was and what changed (old -> new, where Google gives it). It also
 * lists which auto-apply types are switched on right now and where to turn
 * them off. One email when something was applied, or when auto-apply is on.
 *
 * What it changes in your account: nothing. It only reads the change
 * history and the auto-apply settings and sends one email. It never turns
 * auto-apply off and never undoes a change: you decide. Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the email (comma-separate several)
var DAYS = 7;                         // changes from the last N days (1 to 29; Google keeps change history for 30 days)
var ALWAYS_LIST_SUBSCRIPTIONS = true; // true = also email when nothing was applied but an auto-apply type is switched on; false = email only when something was applied
var AUTO_CLIENT_TYPES = ['GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION']; // change history "client type" Google uses for auto-applied recommendations
var AUTO_USER_EMAILS = ['Recommendations Auto-Apply']; // the "user" name auto-apply shows in change history (as used by the adsscripts.com script); [] = do not check
var CAMPAIGN_NAME_CONTAINS = '';      // only changes in campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip changes in campaigns whose name contains this text; empty = skip none
var MAX_LINES = 100;                  // most changes listed in the email, newest first
// ------------------------------

var MAX_ROWS = 10000; // Google allows at most 10,000 change rows per query
var STATUS_NAMES = { 2: 'ENABLED', 3: 'PAUSED', 4: 'REMOVED' }; // some responses give the number, not the name
var TYPE_NAMES = {
  AD: 'Ad', AD_GROUP: 'Ad group', AD_GROUP_AD: 'Ad', AD_GROUP_ASSET: 'Ad group asset',
  AD_GROUP_BID_MODIFIER: 'Bid adjustment', AD_GROUP_CRITERION: 'Keyword or ad group targeting',
  ASSET: 'Asset', ASSET_SET: 'Asset set', ASSET_SET_ASSET: 'Asset in set', CAMPAIGN: 'Campaign',
  CAMPAIGN_ASSET: 'Campaign asset', CAMPAIGN_ASSET_SET: 'Campaign asset set', CAMPAIGN_BUDGET: 'Budget',
  CAMPAIGN_CRITERION: 'Campaign targeting', CUSTOMER_ASSET: 'Account asset'
};

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var days = Math.min(Math.max(Math.round(DAYS), 1), 29);
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - days * 24 * 3600 * 1000), tz, 'yyyy-MM-dd HH:mm:ss');
  var to = Utilities.formatDate(now, tz, 'yyyy-MM-dd HH:mm:ss');

  // 1. Which auto-apply types are switched on.
  var subs = readSubscriptions();
  var on = subs.filter(function (s) { return s.status === 'ENABLED'; });

  // 2. Changes made by auto-apply, by client type and by the auto-apply "user" name.
  var seen = {};
  var changes = [];
  var where = "change_event.change_date_time >= '" + from + "' AND change_event.change_date_time <= '" + to + "'";
  if (AUTO_CLIENT_TYPES.length) {
    readChanges(where + ' AND change_event.client_type IN (' + quoteList(AUTO_CLIENT_TYPES) + ')', seen, changes);
  }
  if (AUTO_USER_EMAILS.length) {
    readChanges(where + ' AND change_event.user_email IN (' + quoteList(AUTO_USER_EMAILS) + ')', seen, changes);
  }
  var read = changes.length;
  changes = changes.filter(function (c) { return keep(c.campaign); });
  changes.sort(function (a, b) { return a.time < b.time ? 1 : (a.time > b.time ? -1 : 0); });

  Logger.log('Period ' + from + ' to ' + to + ' (account time zone).');
  Logger.log('Auto-applied changes: ' + changes.length + (read !== changes.length ? ' (' + (read - changes.length) + ' left out by the campaign filters)' : '') + '.');
  Logger.log('Auto-apply types switched on: ' + on.length + (on.length ? ' (' + on.map(function (s) { return s.type; }).join(', ') + ')' : '') + '.');

  if (!changes.length && !(ALWAYS_LIST_SUBSCRIPTIONS && on.length)) {
    Logger.log('OK: nothing was applied automatically' + (on.length ? '' : ' and no auto-apply type is switched on') + '. No email.');
    return;
  }

  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Changes from ' + from + ' to ' + to + ' (account time zone).\n\n';
  if (changes.length) {
    body += 'Google applied ' + n(changes.length, 'change') + ' automatically (newest first):\n' +
      changes.slice(0, MAX_LINES).map(function (c) { return '  ' + describe(c, cur); }).join('\n') + '\n';
    if (changes.length > MAX_LINES) body += '  + ' + (changes.length - MAX_LINES) + ' more: see Tools > Change history.\n';
    body += '\nBy type: ' + countBy(changes, function (c) { return TYPE_NAMES[c.type] || c.type; }) + '\n\n';
  } else {
    body += 'Nothing was applied automatically in this period.\n\n';
  }
  if (on.length) {
    body += 'Auto-apply is switched on for ' + n(on.length, 'recommendation type') + ':\n' +
      on.map(function (s) {
        return '  ' + readable(s.type) + ' (' + s.type + '), on since ' + String(s.created).slice(0, 10) +
          (s.modified ? ', last changed ' + String(s.modified).slice(0, 10) : '');
      }).join('\n') + '\n' +
      'To turn one off: Campaigns > Recommendations > Auto-apply settings, untick it, Save.\n' +
      'To see the list: Admin > Account settings > Auto-apply.\n\n';
  } else {
    body += 'No auto-apply type is switched on right now.\n\n';
  }
  if (changes.length) body += 'To check or undo a single change: Tools > Change history in Google Ads.\n';
  body += 'Nothing was changed in the account by this script.\nScript by kampaio.com';
  Logger.log(body);
  var subject = changes.length
    ? 'Auto-applied recommendations: ' + n(changes.length, 'change') + ' in ' + account.getName()
    : 'Auto-apply is on for ' + n(on.length, 'recommendation type') + ' in ' + account.getName();
  if (EMAIL) MailApp.sendEmail(EMAIL, subject, body);
}

/** Auto-apply subscriptions (one per recommendation type), enabled or paused. */
function readSubscriptions() {
  var out = [];
  try {
    var rows = AdsApp.search(
      'SELECT recommendation_subscription.type, recommendation_subscription.status, ' +
      'recommendation_subscription.create_date_time, recommendation_subscription.modify_date_time ' +
      'FROM recommendation_subscription');
    while (rows.hasNext()) {
      var s = rows.next().recommendationSubscription || {};
      out.push({ type: String(s.type || 'UNKNOWN'), status: String(s.status || ''),
        created: s.createDateTime || '', modified: s.modifyDateTime || '' });
    }
  } catch (e) {
    Logger.log('Could not read the auto-apply settings: ' + e);
  }
  return out;
}

/** Change events matching the WHERE clause; skips rows already read by the other query. */
function readChanges(where, seen, out) {
  var rows = AdsApp.search(
    'SELECT change_event.change_date_time, change_event.user_email, change_event.client_type, ' +
    'change_event.change_resource_type, change_event.change_resource_name, change_event.resource_change_operation, ' +
    'change_event.changed_fields, change_event.old_resource, change_event.new_resource, campaign.name, ad_group.name ' +
    'FROM change_event WHERE ' + where + ' ORDER BY change_event.change_date_time DESC LIMIT ' + MAX_ROWS);
  var count = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    count++;
    var e = r.changeEvent || {};
    var key = [e.changeDateTime, e.changeResourceName, e.resourceChangeOperation].join('|');
    if (seen[key]) continue;
    seen[key] = true;
    out.push({
      time: String(e.changeDateTime || ''),
      type: String(e.changeResourceType || ''),
      op: String(e.resourceChangeOperation || ''),
      fields: fieldList(e.changedFields),
      old: e.oldResource || {},
      neu: e.newResource || {},
      campaign: (r.campaign && r.campaign.name) || '',
      adGroup: (r.adGroup && r.adGroup.name) || ''
    });
  }
  if (count >= MAX_ROWS) Logger.log('Note: hit the limit of ' + MAX_ROWS + ' changes; older ones in the window are not shown. Lower DAYS.');
}

/** One line: time, object, where, what changed. */
function describe(c, cur) {
  var where = c.campaign ? (c.adGroup ? c.campaign + ' > ' + c.adGroup : c.campaign) : 'account level';
  var head = c.time.slice(0, 16) + '  ' + (TYPE_NAMES[c.type] || c.type) + ', ' + where + ': ';
  if (c.op === 'REMOVE') return head + 'removed';
  var o = inner(c.old, c.type);
  var nw = inner(c.neu, c.type);
  var parts = c.fields.slice(0, 5).map(function (f) {
    var nv = show(f, path(nw, f), cur);
    if (c.op === 'CREATE') return f + ' = ' + nv;
    return f + ' ' + show(f, path(o, f), cur) + ' -> ' + nv;
  });
  if (c.fields.length > 5) parts.push('+ ' + (c.fields.length - 5) + ' more fields');
  var what = c.op === 'CREATE' ? 'added' : (c.op === 'UPDATE' ? 'changed' : c.op.toLowerCase());
  return head + what + (parts.length ? ' (' + parts.join('; ') + ')' : '');
}

/** The changed object inside old_resource / new_resource, e.g. campaignBudget for CAMPAIGN_BUDGET. */
function inner(res, type) {
  if (!res) return {};
  var snake = type.toLowerCase();
  var camel = snake.replace(/_([a-z])/g, function (m, ch) { return ch.toUpperCase(); });
  if (res[camel]) return res[camel];
  if (res[snake]) return res[snake];
  var keys = Object.keys(res);
  return keys.length === 1 && typeof res[keys[0]] === 'object' ? res[keys[0]] : res;
}

/** Value at a field path like "targetRoas.targetRoas"; tries lowerCamelCase and snake_case. */
function path(obj, f) {
  var parts = String(f).split('.');
  var v = obj;
  for (var i = 0; i < parts.length; i++) {
    if (v === undefined || v === null) return undefined;
    var p = parts[i];
    var snake = p.replace(/[A-Z]/g, function (m) { return '_' + m.toLowerCase(); });
    v = v[p] !== undefined ? v[p] : v[snake];
  }
  return v;
}

function show(f, v, cur) {
  if (v === undefined || v === null || v === '') return 'not set';
  var last = String(f).split('.').pop();
  if (/micros$/i.test(last) && !isNaN(Number(v))) return (Number(v) / 1e6).toFixed(2) + ' ' + cur;
  if (/^status$/i.test(last)) return String(STATUS_NAMES[v] || v).toLowerCase();
  if (typeof v === 'object') {
    var s = JSON.stringify(v);
    return s.length > 80 ? s.slice(0, 77) + '...' : s;
  }
  return String(v);
}

function fieldList(f) {
  if (!f) return [];
  if (typeof f === 'string') return f.split(',').map(function (x) { return x.trim(); }).filter(String);
  if (f.paths) return f.paths;
  return [];
}

/** USE_BROAD_MATCH_KEYWORD -> "Use broad match keyword". */
function readable(t) {
  var s = String(t).toLowerCase().replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function countBy(list, f) {
  var m = {};
  list.forEach(function (x) { var k = f(x); m[k] = (m[k] || 0) + 1; });
  return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).map(function (k) { return k + ' ' + m[k]; }).join(', ');
}

function quoteList(list) {
  return list.map(function (x) { return "'" + String(x).replace(/'/g, "\\'") + "'"; }).join(', ');
}

function keep(name) {
  var s = String(name || '').toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && s.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && s.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function n(count, word) {
  return count + ' ' + word + (count === 1 ? '' : 's');
}
