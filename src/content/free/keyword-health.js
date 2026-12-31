/**
 * Keyword Health: a free Google Ads script by kampaio.com
 *
 * What it does: reads every enabled keyword in enabled ad groups of enabled
 * Search campaigns and runs three checks:
 *  1. Status: keywords Google itself marks as not showing or limited, with
 *     the reason Google gives: "Low search volume" (rarely served), below
 *     first page bid, rarely shown due to low Quality Score, disapproved,
 *     restricted, under review, or blocked by a campaign negative keyword.
 *  2. Match type vs. name: ad groups or campaigns whose name says "exact",
 *     "phrase" or "broad" but hold keywords of another match type.
 *  3. Spend without conversions: enabled keywords that cost at least
 *     MIN_COST_NO_CONV over the last DAYS days and brought 0 conversions.
 * It writes one tab per check plus a summary to a Google Sheet, remembers
 * what it found, and emails you when there is a problem it did not find on
 * the last run.
 *
 * Not checked here (other free kampaio scripts do it): keywords with 0
 * impressions (Zero Impressions Alert), Quality Score history and drops
 * (Quality Score Tracker), the same keyword added twice (Duplicate Keywords).
 *
 * What it changes in your account: nothing. It only reads keywords and
 * their stats, writes to a spreadsheet and sends an email. It never pauses
 * a keyword or changes a match type: you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = 'you@example.com';        // where to send the alert (comma-separate several); empty = no email, sheet only
var EMAIL_ONLY_NEW = true;            // true = email only when a problem is new since the last run; false = email every run with problems
var DAYS = 30;                        // impressions, cost and conversions of the last N days, ending yesterday
var CHECK_STATUS = true;              // check 1: keywords Google marks as not showing or limited
var CHECK_MATCH_NAMES = true;         // check 2: match type does not fit the ad group or campaign name
var EXACT_WORDS = ['exact'];          // words in names that mean "exact match only"; whole words, not case-sensitive
var PHRASE_WORDS = ['phrase'];        // words in names that mean "phrase match only"
var BROAD_WORDS = ['broad'];          // words in names that mean "broad match only"
var CHECK_SPEND_NO_CONV = true;       // check 3: keywords with cost and 0 conversions
var MIN_COST_NO_CONV = 50;            // list a keyword with 0 conversions when it cost at least this in DAYS (account currency); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 2000;                  // rows per tab
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var HELP_STATUS = 'https://support.google.com/google-ads/answer/2453978';

// Primary status reasons Google gives for a keyword (AdGroupCriterionPrimaryStatusReason), in words.
var REASONS = {
  AD_GROUP_CRITERION_RARELY_SERVED: { group: 'Not showing', text: 'Low search volume (rarely served)',
    todo: 'Too few searches on Google. Bid, Quality Score and ads do not change it. Broaden the match type or replace it with a more common phrase; if you leave it, it does no harm.',
    help: 'https://support.google.com/google-ads/answer/2616014' },
  AD_GROUP_CRITERION_DISAPPROVED: { group: 'Not showing', text: 'Disapproved',
    todo: 'Breaks an advertising policy. Hover the status in Google Ads for the policy, fix the keyword or its final URL, or appeal.', help: HELP_STATUS },
  AD_GROUP_CRITERION_RESTRICTED: { group: 'Not showing', text: 'Restricted',
    todo: 'A policy limits where or when it can show. Hover the status in Google Ads for the policy.', help: HELP_STATUS },
  CAMPAIGN_CRITERION_NEGATIVE: { group: 'Not showing', text: 'Blocked by a campaign negative keyword',
    todo: 'A negative keyword at campaign level blocks it. Remove one of the two (the Negative Keyword Conflicts script lists them all).', help: HELP_STATUS },
  AD_GROUP_CRITERION_PENDING_REVIEW: { group: 'Under review', text: 'Pending review',
    todo: 'Google has not reviewed it yet. Check again in a day.', help: HELP_STATUS },
  AD_GROUP_CRITERION_UNDER_REVIEW: { group: 'Under review', text: 'Under review',
    todo: 'Google is reviewing it. Check again in a day.', help: HELP_STATUS },
  AD_GROUP_CRITERION_BELOW_FIRST_PAGE_BID: { group: 'Limited', text: 'Below first page bid estimate',
    todo: 'Shows, but not on the first page of results, likely due to Ad Rank. Work on bid and Quality Score (ad relevance, landing page, expected CTR).', help: HELP_STATUS },
  AD_GROUP_CRITERION_LOW_QUALITY: { group: 'Limited', text: 'Rarely shown due to low Quality Score',
    todo: 'Improve ad relevance, landing page experience and expected CTR, or replace it with a more relevant keyword.', help: HELP_STATUS }
};
var SKIP_REASONS = { CAMPAIGN_ENDED: 'campaign ended', CAMPAIGN_PENDING: 'campaign not started yet' };
var GROUP_ORDER = { 'Not showing': 0, 'Under review': 1, 'Limited': 2, 'Other': 3 };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var live = "ad_group_criterion.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND campaign.status = 'ENABLED' " +
    "AND campaign.advertising_channel_type = 'SEARCH'";

  // 1. Every enabled keyword, with the status Google gives it.
  var rows = AdsApp.search(
    "SELECT campaign.name, campaign.status, campaign.advertising_channel_type, ad_group.name, ad_group.status, " +
    "ad_group_criterion.resource_name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.status, ad_group_criterion.system_serving_status, ad_group_criterion.approval_status, " +
    "ad_group_criterion.primary_status, ad_group_criterion.primary_status_reasons, ad_group_criterion.quality_info.quality_score " +
    "FROM ad_group_criterion WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = FALSE AND " + live);
  var keywords = {};
  var count = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var c = r.adGroupCriterion;
    var match = String(c.keyword.matchType);
    keywords[c.resourceName] = { id: String(c.resourceName), text: String(c.keyword.text), match: match, matchLabel: MATCH[match] || match,
      campaign: String(r.campaign.name), adGroup: String(r.adGroup.name), serving: String(c.systemServingStatus || ''),
      approval: String(c.approvalStatus || ''), primary: String(c.primaryStatus || ''), reasons: list(c.primaryStatusReasons),
      qs: c.qualityInfo && c.qualityInfo.qualityScore ? Number(c.qualityInfo.qualityScore) : '', m: { impr: 0, clicks: 0, cost: 0, conv: 0 } };
    count++;
  }

  // 2. Their numbers over the period.
  var stats = AdsApp.search(
    "SELECT campaign.name, campaign.status, campaign.advertising_channel_type, ad_group_criterion.resource_name, ad_group_criterion.keyword.text, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions FROM keyword_view " +
    "WHERE segments.date BETWEEN '" + from + "' AND '" + to + "' AND " + live);
  while (stats.hasNext()) {
    var s = stats.next();
    var k = keywords[s.adGroupCriterion.resourceName];
    if (!k) continue;
    k.m.impr += Number(s.metrics.impressions);
    k.m.clicks += Number(s.metrics.clicks);
    k.m.cost += Number(s.metrics.costMicros) / 1e6;
    k.m.conv += Number(s.metrics.conversions);
  }

  // 3. The three checks.
  var statusFound = [], skipped = [], matchFound = [], unclear = [], spendFound = [];
  values(keywords).forEach(function (k) {
    if (CHECK_STATUS) {
      var skip = k.reasons.filter(function (x) { return SKIP_REASONS[x]; });
      if (skip.length) skipped.push(k.campaign + ' (' + SKIP_REASONS[skip[0]] + ')');
      else statusProblems(k).forEach(function (p) { statusFound.push(p); });
    }
    if (CHECK_MATCH_NAMES) {
      var exp = expected(k.adGroup), where = 'ad group';
      if (exp.types.length === 0) { exp = expected(k.campaign); where = 'campaign'; }
      if (exp.types.length > 1) unclear.push(k.campaign + ' > ' + k.adGroup);
      else if (exp.types.length === 1 && exp.types[0] !== k.match) {
        matchFound.push({ k: k, key: k.id + '|MATCH|' + exp.types[0], where: where, word: exp.word, expect: MATCH[exp.types[0]] });
      }
    }
    if (CHECK_SPEND_NO_CONV && k.m.conv === 0 && k.m.cost >= MIN_COST_NO_CONV && k.m.cost > 0) {
      spendFound.push({ k: k, key: k.id + '|NOCONV' });
    }
  });
  statusFound.sort(function (a, b) { return GROUP_ORDER[a.group] - GROUP_ORDER[b.group] || b.k.m.cost - a.k.m.cost || b.k.m.impr - a.k.m.impr; });
  matchFound.sort(function (a, b) { return b.k.m.cost - a.k.m.cost; });
  spendFound.sort(function (a, b) { return b.k.m.cost - a.k.m.cost; });
  skipped = unique(skipped);
  unclear = unique(unclear);

  // 4. Spreadsheet: what was found last time, then the new tabs.
  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL) : SpreadsheetApp.create('Keyword health: ' + account.getName());
  var seen = {};
  var last = ss.getSheetByName('Last run');
  if (last && last.getLastRow() > 1) {
    last.getRange(2, 1, last.getLastRow() - 1, 1).getValues().forEach(function (v) { if (v[0]) seen[String(v[0])] = true; });
  }
  var all = statusFound.concat(matchFound, spendFound);
  all.forEach(function (p) { p.isNew = !seen[p.key]; });
  var fresh = all.filter(function (p) { return p.isNew; });
  var gone = Object.keys(seen).length - all.filter(function (p) { return seen[p.key]; }).length;

  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Run', Utilities.formatDate(now, tz, 'yyyy-MM-dd HH:mm')],
    ['Period for the numbers', from + ' to ' + to],
    ['Enabled keywords read (enabled ad groups, enabled Search campaigns)', count],
    ['Status: not showing', CHECK_STATUS ? countGroup(statusFound, 'Not showing') : 'not checked'],
    ['Status: under review', CHECK_STATUS ? countGroup(statusFound, 'Under review') : 'not checked'],
    ['Status: limited', CHECK_STATUS ? countGroup(statusFound, 'Limited') : 'not checked'],
    ['Status: other', CHECK_STATUS ? countGroup(statusFound, 'Other') : 'not checked'],
    ['Skipped: campaign ended or not started', skipped.length ? skipped.join(', ') : 'none'],
    ['Match type does not fit the name', CHECK_MATCH_NAMES ? matchFound.length : 'not checked'],
    ['Names with two match type words (not checked)', CHECK_MATCH_NAMES ? (unclear.length ? unclear.join(', ') : 'none') : ''],
    ['Cost ' + MIN_COST_NO_CONV + '+ and 0 conversions', CHECK_SPEND_NO_CONV ? spendFound.length : 'not checked'],
    ['New since the last run', fresh.length],
    ['Found last run, gone now', gone],
    ['Changes made in the account', 'none'],
    ['Keyword status explained by Google', HELP_STATUS]
  ]);
  var shead = ['New', 'Group', 'Campaign', 'Ad group', 'Keyword', 'Match type', 'Google status', 'Reason', 'What to do', 'Google Help',
    'Quality Score', 'Impressions', 'Cost (' + cur + ')'];
  write(ss, 'Status', [shead].concat(statusFound.length ? statusFound.slice(0, MAX_ROWS).map(function (p) {
    return [p.isNew ? 'new' : '', p.group, p.k.campaign, p.k.adGroup, p.k.text, p.k.matchLabel, words(p.k.primary), p.text, p.todo, p.help,
      p.k.qs, p.k.m.impr, r2(p.k.m.cost)];
  }) : [fill([CHECK_STATUS ? 'Every keyword is eligible' : 'Not checked'], shead.length)]));
  var mhead = ['New', 'Campaign', 'Ad group', 'Keyword', 'Match type', 'Name says', 'Word found in', 'Impressions', 'Cost (' + cur + ')', 'Conversions'];
  write(ss, 'Match type', [mhead].concat(matchFound.length ? matchFound.slice(0, MAX_ROWS).map(function (p) {
    return [p.isNew ? 'new' : '', p.k.campaign, p.k.adGroup, p.k.text, p.k.matchLabel, p.expect + ' ("' + p.word + '")', p.where,
      p.k.m.impr, r2(p.k.m.cost), r2(p.k.m.conv)];
  }) : [fill([CHECK_MATCH_NAMES ? 'Every keyword fits its name (or no name says a match type)' : 'Not checked'], mhead.length)]));
  var nhead = ['New', 'Campaign', 'Ad group', 'Keyword', 'Match type', 'Quality Score', 'Impressions', 'Clicks', 'Cost (' + cur + ')', 'Conversions'];
  write(ss, 'No conversions', [nhead].concat(spendFound.length ? spendFound.slice(0, MAX_ROWS).map(function (p) {
    return [p.isNew ? 'new' : '', p.k.campaign, p.k.adGroup, p.k.text, p.k.matchLabel, p.k.qs, p.k.m.impr, p.k.m.clicks, r2(p.k.m.cost), 0];
  }) : [fill([CHECK_SPEND_NO_CONV ? 'No keyword cost ' + MIN_COST_NO_CONV + ' or more without a conversion' : 'Not checked'], nhead.length)]));
  write(ss, 'Last run', [['Problem key (used to find new problems; do not edit)']].concat(all.length
    ? all.map(function (p) { return [p.key]; }) : [['']]));

  Logger.log('Period ' + from + ' to ' + to + '. Enabled keywords read: ' + count + '.');
  Logger.log('Status: ' + statusFound.length + ', match type vs. name: ' + matchFound.length + ', cost without conversions: ' +
    spendFound.length + '. New since the last run: ' + fresh.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!all.length) {
    Logger.log('OK: no keyword problem found.' + (skipped.length ? ' Skipped: ' + skipped.join(', ') : ''));
    return;
  }
  var send = EMAIL_ONLY_NEW ? fresh : all;
  if (!send.length) {
    Logger.log('No new problem since the last run (' + all.length + ' known, see the sheet). No email.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    (EMAIL_ONLY_NEW ? send.length + ' new keyword problem' + (send.length === 1 ? '' : 's') + ' since the last run (' + all.length + ' in total).'
      : all.length + ' keyword problem' + (all.length === 1 ? '' : 's') + '.') + ' Numbers for ' + from + ' to ' + to + '.\n\n' +
    section('STATUS GOOGLE GIVES', send.filter(function (p) { return p.type === 'status'; }), function (p) {
      return '[' + p.group + '] ' + label(p.k) + ': ' + p.text + '. ' + numbers(p.k, cur) + '\n  ' + p.todo;
    }) +
    section('MATCH TYPE DOES NOT FIT THE NAME', send.filter(function (p) { return p.where; }), function (p) {
      return label(p.k) + ': the ' + p.where + ' name says "' + p.word + '", the keyword is ' + p.k.matchLabel + '. ' + numbers(p.k, cur);
    }) +
    section('COST WITHOUT CONVERSIONS', send.filter(function (p) { return p.key.indexOf('|NOCONV') > 0; }), function (p) {
      return label(p.k) + ': ' + numbers(p.k, cur);
    }) +
    'Nothing was changed in the account. Full list: ' + ss.getUrl() +
    '\nKeyword statuses explained by Google: ' + HELP_STATUS + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) {
    MailApp.sendEmail(EMAIL, 'Keyword health: ' + send.length + (EMAIL_ONLY_NEW ? ' new' : '') + ' problem' + (send.length === 1 ? '' : 's') +
      ' in ' + account.getName(), body);
  }
}

/** Status problems of one keyword: one per reason Google gives, or one line for a status without a known reason. */
function statusProblems(k) {
  var out = [];
  var codes = k.reasons.slice();
  if (k.serving === 'RARELY_SERVED' && codes.indexOf('AD_GROUP_CRITERION_RARELY_SERVED') < 0) codes.push('AD_GROUP_CRITERION_RARELY_SERVED');
  if (k.approval === 'DISAPPROVED' && codes.indexOf('AD_GROUP_CRITERION_DISAPPROVED') < 0) codes.push('AD_GROUP_CRITERION_DISAPPROVED');
  codes.forEach(function (code) {
    var x = REASONS[code];
    if (x) out.push({ type: 'status', k: k, key: k.id + '|' + code, group: x.group, text: x.text, todo: x.todo, help: x.help });
  });
  if (!out.length && k.primary && k.primary !== 'ELIGIBLE' && k.primary !== 'UNSPECIFIED' && k.primary !== 'UNKNOWN') {
    out.push({ type: 'status', k: k, key: k.id + '|' + k.primary, group: 'Other', text: 'Status ' + words(k.primary) +
      (k.reasons.length ? ' (' + k.reasons.map(words).join(', ') + ')' : ''),
      todo: 'Hover the status in the Keywords page of Google Ads for the reason.', help: HELP_STATUS });
  }
  return out;
}

/** Which match types a name asks for: whole words from EXACT_WORDS, PHRASE_WORDS, BROAD_WORDS. */
function expected(name) {
  var n = ' ' + String(name).toLowerCase() + ' ';
  var types = [], word = '';
  [['EXACT', EXACT_WORDS], ['PHRASE', PHRASE_WORDS], ['BROAD', BROAD_WORDS]].forEach(function (t) {
    for (var i = 0; i < t[1].length; i++) {
      var w = String(t[1][i]).toLowerCase();
      if (!w) continue;
      var at = n.indexOf(w);
      while (at >= 0) {
        if (!isWordChar(n.charAt(at - 1)) && !isWordChar(n.charAt(at + w.length))) { types.push(t[0]); word = word || t[1][i]; return; }
        at = n.indexOf(w, at + 1);
      }
    }
  });
  return { types: types, word: word };
}

function isWordChar(ch) {
  return /[a-z0-9]/.test(ch) || (ch > '\u007f' && ch.toLowerCase() !== ch.toUpperCase());
}

function section(title, items, line) {
  if (!items.length) return '';
  return title + ' (' + items.length + ')\n' + items.slice(0, 25).map(line).join('\n') +
    (items.length > 25 ? '\n... and ' + (items.length - 25) + ' more in the sheet' : '') + '\n\n';
}

function label(k) {
  var t = k.match === 'EXACT' ? '[' + k.text + ']' : k.match === 'PHRASE' ? '"' + k.text + '"' : k.text;
  return k.campaign + ' > ' + k.adGroup + ' > ' + t;
}

function numbers(k, cur) {
  return k.m.impr + ' impr., ' + k.m.clicks + ' clicks, ' + cur + ' ' + r2(k.m.cost) + ', ' + r2(k.m.conv) + ' conv.' +
    (k.qs !== '' ? ', QS ' + k.qs : '');
}

function countGroup(found, g) {
  return unique(found.filter(function (p) { return p.group === g; }).map(function (p) { return p.k.id; })).length;
}

/** Repeated enum field as an array of names (Scripts may return a list, one value or nothing). */
function list(x) {
  if (!x) return [];
  if (typeof x === 'string') return [x];
  var out = [];
  for (var i = 0; i < x.length; i++) out.push(String(x[i]));
  return out;
}

function words(code) {
  var t = String(code).toLowerCase().replace(/^ad_group_criterion_/, '').replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function unique(arr) {
  var seen = {};
  return arr.filter(function (x) { if (seen[x]) return false; seen[x] = true; return true; });
}

function values(map) {
  return Object.keys(map).map(function (k) { return map[k]; });
}

function fill(row, len) {
  while (row.length < len) row.push('');
  return row;
}

function write(ss, name, data) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  sh.getRange(1, 1, data.length, data[0].length).setValues(data);
  sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
