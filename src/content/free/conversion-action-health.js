/**
 * Conversion Action Health: a free Google Ads script by kampaio.com
 *
 * What it does: checks every enabled conversion action (not every campaign)
 * once a day and emails you when one of them stops recording. For each
 * action it counts conversions in the last RECENT_DAYS days and compares
 * them with what the BASELINE_DAYS before would lead you to expect. Alert
 * when an action that normally records several conversions in that time
 * has recorded none, or fell by more than DROP_ALERT_PCT percent. The
 * email also lists enabled actions that recorded nothing in the whole
 * period, and shows how much all actions changed together, so a drop of
 * the whole account (season, budget) is not taken for broken tracking.
 *
 * Why per action: one action can break (a purchase tag removed from the
 * thank-you page, an upload that stopped) while others, like add to cart
 * or a second purchase action, keep the campaign's conversions above zero.
 * A campaign-level check does not see that.
 *
 * Counts use "all conversions by conversion date": every action, primary
 * or not, on the day the conversion happened, not the day of the click.
 * So a stop shows up in the recent days right away.
 *
 * What it changes in your account: nothing. It only reads conversion
 * actions and conversion stats and sends one email. Safe to run with
 * "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the alert (comma-separate several)
var RECENT_DAYS = 3;                  // window to check, ending yesterday (today is incomplete)
var BASELINE_DAYS = 28;               // the window before it, used as "normal"
var MIN_EXPECTED = 3;                 // judge an action only if the baseline says at least this many conversions in RECENT_DAYS (rule of thumb, not a Google number)
var DROP_ALERT_PCT = 80;              // also alert when an action recorded this much less than expected; 0 = alert only on zero (rule of thumb, not a Google number)
var PRIMARY_ONLY = false;             // true = watch only primary actions (the ones bidding uses); false = all enabled actions
var LIST_NEVER_RECORDED = true;       // true = the email also lists enabled actions with 0 conversions in both windows (they do not trigger an email on their own)
var CAMPAIGN_NAME_CONTAINS = '';      // count only conversions from campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip conversions from campaigns whose name contains this text; empty = skip none
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  function day(offset) {
    return Utilities.formatDate(new Date(now.getTime() - offset * DAY), tz, 'yyyy-MM-dd');
  }
  var recentFrom = day(RECENT_DAYS), recentTo = day(1);
  var baseFrom = day(RECENT_DAYS + BASELINE_DAYS), baseTo = day(RECENT_DAYS + 1);

  // 1. Enabled conversion actions and their settings.
  var actions = {};   // resource name -> action
  var rows = AdsApp.search(
    'SELECT conversion_action.resource_name, conversion_action.name, conversion_action.status, conversion_action.type, ' +
    'conversion_action.category, conversion_action.primary_for_goal, conversion_action.include_in_conversions_metric, ' +
    'conversion_action.counting_type, conversion_action.origin ' +
    "FROM conversion_action WHERE conversion_action.status = 'ENABLED'");
  while (rows.hasNext()) {
    var a = rows.next().conversionAction;
    var primary = a.primaryForGoal === true || String(a.primaryForGoal) === 'true';
    if (PRIMARY_ONLY && !primary) continue;
    actions[String(a.resourceName)] = {
      name: String(a.name), type: String(a.type), category: String(a.category), counting: String(a.countingType),
      origin: String(a.origin), primary: primary,
      inConversions: a.includeInConversionsMetric === true || String(a.includeInConversionsMetric) === 'true',
      base: 0, recent: 0, baseCamps: {}
    };
  }

  // 2. Conversions by conversion date, per campaign and conversion action, for both windows.
  readStats(actions, baseFrom, baseTo, 'base');
  readStats(actions, recentFrom, recentTo, 'recent');

  // 3. Judge each action.
  var stopped = [], dropped = [], small = [], never = [], changes = [];
  Object.keys(actions).forEach(function (id) {
    var a = actions[id];
    a.expected = a.base / BASELINE_DAYS * RECENT_DAYS;
    if (a.base === 0 && a.recent === 0) { never.push(a); return; }
    if (a.expected < MIN_EXPECTED) { small.push(a); return; }
    a.change = a.recent / a.expected - 1;
    changes.push(a.change);
    if (a.recent === 0) stopped.push(a);
    else if (DROP_ALERT_PCT > 0 && a.change <= -DROP_ALERT_PCT / 100) dropped.push(a);
  });
  var byExpected = function (x, y) { return (y.primary - x.primary) || (y.expected - x.expected); };
  stopped.sort(byExpected);
  dropped.sort(byExpected);
  var med = median(changes);

  var judged = changes.length;
  Logger.log('Recent ' + recentFrom + ' to ' + recentTo + ', baseline ' + baseFrom + ' to ' + baseTo + '. Enabled actions watched: ' +
    Object.keys(actions).length + '; judged: ' + judged + '; too small to judge: ' + small.length + '; nothing in either window: ' + never.length +
    '. Median change of judged actions: ' + pct(med) + '.');
  Object.keys(actions).forEach(function (id) {
    var a = actions[id];
    Logger.log('  ' + a.name + ' (' + a.category + (a.primary ? ', primary' : '') + '): ' + r1(a.recent) + ' recent, ' + r1(a.expected) +
      ' expected, ' + r1(a.base) + ' in the baseline' + (a.change !== undefined ? ', change ' + pct(a.change) : ''));
  });

  if (!stopped.length && !dropped.length) {
    Logger.log('OK: no conversion action stopped recording' + (DROP_ALERT_PCT > 0 ? ' or fell by more than ' + DROP_ALERT_PCT + '%' : '') + '.' +
      (never.length ? ' Enabled actions with nothing in either window: ' + never.map(function (a) { return a.name; }).join(', ') + '.' : ''));
    return;
  }

  // 4. The email.
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Last ' + RECENT_DAYS + ' days: ' + recentFrom + ' to ' + recentTo + '. Compared with the ' + BASELINE_DAYS + ' days before (' + baseFrom + ' to ' + baseTo + ').\n' +
    'Counts are all conversions by conversion date.' + (CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN ? ' Only campaigns your name filter keeps.' : '') + '\n\n';
  if (stopped.length) body += 'STOPPED: recorded 0 conversions in the last ' + RECENT_DAYS + ' days:\n' + stopped.map(line).join('\n') + '\n\n';
  if (dropped.length) body += 'DROPPED by more than ' + DROP_ALERT_PCT + '%:\n' + dropped.map(line).join('\n') + '\n\n';
  // Did the other actions fall too? Then it is more likely traffic than one broken action.
  var others = [];
  Object.keys(actions).forEach(function (id) {
    var a = actions[id];
    if (a.change !== undefined && stopped.indexOf(a) < 0 && dropped.indexOf(a) < 0) others.push(a.change);
  });
  var om = median(others);
  if (om === null) body += 'No other judged action to compare with.\n\n';
  else body += 'The other ' + others.length + ' judged action(s): median change ' + pct(om) + '. ' +
    (om <= -0.5
      ? 'They fell a lot too: that points to less traffic (season, budget, paused campaigns) more than to one broken action.\n\n'
      : 'They held up much better: that points to the flagged action itself (tag, upload, settings).\n\n');
  if (LIST_NEVER_RECORDED && never.length) {
    body += 'Enabled, but 0 conversions in all ' + (RECENT_DAYS + BASELINE_DAYS) + ' days (no alert, just so you know):\n' +
      never.map(function (a) { return '- ' + a.name + ' (' + a.type + ', ' + a.category + (a.primary ? ', PRIMARY' : '') + ')'; }).join('\n') + '\n\n';
  }
  body += 'Check first: Goals > Conversions > Summary, the Status column of the flagged action.\n' +
    'Website tag: complete a test conversion with Google Tag Assistant. Uploaded or imported action: check the upload or the connection that sends it.\n' +
    'Note: by conversion date the recent days are not waiting for late conversions, but uploaded conversions can still arrive a day or two late.\n' +
    'Nothing was changed in the account.\nConversion Action Health by kampaio.com';

  Logger.log(body);
  var n = stopped.length + dropped.length;
  if (EMAIL && EMAIL.indexOf('@') > 0 && EMAIL !== 'you@example.com') {
    MailApp.sendEmail(EMAIL, 'Google Ads alert: ' + n + ' conversion action(s) stopped or dropped in ' + account.getName(), body);
  } else {
    Logger.log('Set EMAIL at the top of the script to get this by email.');
  }
}

function readStats(actions, from, to, key) {
  var rows = AdsApp.search(
    'SELECT campaign.name, segments.conversion_action, segments.conversion_action_name, metrics.all_conversions_by_conversion_date ' +
    "FROM campaign WHERE segments.date BETWEEN '" + from + "' AND '" + to + "'");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var a = actions[String(r.segments.conversionAction)];
    if (!a) continue;   // removed, hidden or (with PRIMARY_ONLY) secondary action
    var c = Number(r.metrics.allConversionsByConversionDate) || 0;
    a[key] += c;
    if (key === 'base') a.baseCamps[r.campaign.name] = (a.baseCamps[r.campaign.name] || 0) + c;
  }
}

function line(a) {
  var top = Object.keys(a.baseCamps).sort(function (x, y) { return a.baseCamps[y] - a.baseCamps[x]; }).slice(0, 3)
    .map(function (c) { return c + ' ' + r1(a.baseCamps[c]); }).join(', ');
  return '- ' + a.name + ': ' + r1(a.recent) + ' in the last ' + RECENT_DAYS + ' days, about ' + r1(a.expected) + ' expected (' + r1(a.base) +
    ' in the ' + BASELINE_DAYS + ' days before)' + (a.change !== undefined && a.recent > 0 ? ', ' + pct(a.change) : '') + '.\n' +
    '  ' + (a.primary ? 'PRIMARY (bidding uses it)' : 'secondary') + ', ' + (a.inConversions ? 'counted in "Conversions"' : 'not in "Conversions"') +
    ', ' + a.category + ', ' + a.type + ', ' + a.counting + '.' + (top ? '\n  Used to record most in: ' + top + '.' : '');
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function median(a) {
  if (!a.length) return null;
  var s = a.slice().sort(function (x, y) { return x - y; });
  var m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function pct(x) {
  if (x === null || x === undefined) return 'n/a';
  var v = Math.round(x * 1000) / 10;
  return (v > 0 ? '+' : '') + v + '%';
}

function r1(x) {
  return Math.round(x * 10) / 10;
}
