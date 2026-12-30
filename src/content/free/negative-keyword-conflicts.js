/**
 * Negative Keyword Conflicts: a free Google Ads script by kampaio.com
 *
 * What it does: finds negative keywords that block your own enabled
 * keywords in Search campaigns. It reads the negatives of every level that
 * can block a keyword: the ad group, the campaign, the negative keyword
 * lists attached to the campaign, and the account-level negative keyword
 * list. Each keyword is tested as if its text were the search, with
 * Google's rules for negatives: a broad negative blocks when all its words
 * are there in any order, a phrase negative when its words are there in the
 * same order, an exact negative only when the text is the same. Negatives
 * do not match close variants, so "bag" does not block "bags". Every
 * conflict goes to a Google Sheet with the keyword's cost of the last 30
 * days, the most expensive first. If you set EMAIL, you get a short summary
 * by email when a conflict is found.
 *
 * What it changes in your account: nothing. It only reads keywords and
 * negative keywords, writes to a spreadsheet and sends an email. It never
 * removes a negative or a keyword: you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // keyword cost from the last N days, ending yesterday
var SHOW_PARTIAL = true;              // also list negatives that block only the search typed exactly like a broad or phrase keyword (see the page); false = only negatives that block the keyword
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 5000;                  // rows in the Conflicts tab, most expensive keyword first
// ------------------------------

var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var FULL = 'Blocks the keyword';
var PARTIAL = 'Blocks only the search worded like the keyword';

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');

  // 1. Enabled keywords and ad group negatives in enabled Search campaigns and ad groups.
  var keywords = [];
  var adGroupNeg = {};   // ad group id -> negatives
  var campaigns = {};    // campaign id -> name, only campaigns that pass the filters
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, ad_group.id, ad_group.name, ad_group.status, " +
    "ad_group_criterion.criterion_id, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.negative, ad_group_criterion.status FROM ad_group_criterion " +
    "WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.status = 'ENABLED' AND ad_group.status = 'ENABLED' " +
    "AND campaign.status = 'ENABLED' AND campaign.advertising_channel_type = 'SEARCH'");
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    var cid = String(r.campaign.id), gid = String(r.adGroup.id);
    campaigns[cid] = String(r.campaign.name);
    var k = kw(r.adGroupCriterion.keyword);
    if (!k.text) continue;
    if (String(r.adGroupCriterion.negative) === 'true') {
      k.level = 'Ad group';
      (adGroupNeg[gid] = adGroupNeg[gid] || []).push(k);
    } else {
      k.campaignId = cid; k.adGroupId = gid; k.campaign = String(r.campaign.name); k.adGroup = String(r.adGroup.name);
      k.id = gid + '|' + String(r.adGroupCriterion.criterionId);
      keywords.push(k);
    }
  }

  // 2. Campaign negatives.
  var campaignNeg = {};
  rows = AdsApp.search(
    "SELECT campaign.id, campaign.status, campaign_criterion.keyword.text, campaign_criterion.keyword.match_type, campaign_criterion.negative " +
    "FROM campaign_criterion WHERE campaign_criterion.type = 'KEYWORD' AND campaign_criterion.negative = TRUE AND campaign.status = 'ENABLED'");
  while (rows.hasNext()) {
    r = rows.next();
    cid = String(r.campaign.id);
    if (!campaigns[cid]) continue;
    k = kw(r.campaignCriterion.keyword);
    if (!k.text) continue;
    k.level = 'Campaign';
    (campaignNeg[cid] = campaignNeg[cid] || []).push(k);
  }

  // 3. Negative keyword lists attached to campaigns, and the account-level list.
  var listsOf = {};      // campaign id -> shared set ids
  var listNames = {};    // shared set id -> level label
  var wanted = {};
  rows = AdsApp.search(
    "SELECT campaign.id, shared_set.id, shared_set.name, shared_set.type, campaign_shared_set.status FROM campaign_shared_set " +
    "WHERE campaign_shared_set.status = 'ENABLED' AND shared_set.type = 'NEGATIVE_KEYWORDS' AND shared_set.status = 'ENABLED'");
  while (rows.hasNext()) {
    r = rows.next();
    cid = String(r.campaign.id);
    if (!campaigns[cid]) continue;
    var sid = String(r.sharedSet.id);
    (listsOf[cid] = listsOf[cid] || []).push(sid);
    listNames[sid] = 'List: ' + r.sharedSet.name;
    wanted[sid] = true;
  }
  var accountLists = [];
  rows = AdsApp.search(
    "SELECT customer_negative_criterion.type, customer_negative_criterion.negative_keyword_list.shared_set " +
    "FROM customer_negative_criterion WHERE customer_negative_criterion.type = 'NEGATIVE_KEYWORD_LIST'");
  while (rows.hasNext()) {
    r = rows.next();
    var rn = r.customerNegativeCriterion && r.customerNegativeCriterion.negativeKeywordList
      ? String(r.customerNegativeCriterion.negativeKeywordList.sharedSet || '') : '';
    sid = rn.split('/').pop();
    if (!sid) continue;
    accountLists.push(sid);
    wanted[sid] = true;
  }
  var listNeg = {};      // shared set id -> negatives
  var ids = Object.keys(wanted);
  for (var start = 0; start < ids.length; start += 500) {
    rows = AdsApp.search(
      "SELECT shared_set.id, shared_set.name, shared_set.type, shared_criterion.keyword.text, shared_criterion.keyword.match_type " +
      "FROM shared_criterion WHERE shared_criterion.type = 'KEYWORD' AND shared_set.status = 'ENABLED' " +
      "AND shared_set.id IN (" + ids.slice(start, start + 500).join(',') + ")");
    while (rows.hasNext()) {
      r = rows.next();
      sid = String(r.sharedSet.id);
      if (String(r.sharedSet.type) === 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS') listNames[sid] = 'Account list: ' + r.sharedSet.name;
      else if (!listNames[sid]) listNames[sid] = 'List: ' + r.sharedSet.name;
      k = kw(r.sharedCriterion.keyword);
      if (!k.text) continue;
      (listNeg[sid] = listNeg[sid] || []).push(k);
    }
  }

  // 4. Cost of each keyword in the period.
  var stats = {};
  if (keywords.length) {
    rows = AdsApp.search(
      "SELECT campaign.advertising_channel_type, ad_group.id, ad_group_criterion.criterion_id, metrics.cost_micros, metrics.clicks, metrics.conversions " +
      "FROM keyword_view WHERE campaign.advertising_channel_type = 'SEARCH' AND segments.date BETWEEN '" + from + "' AND '" + to + "'");
    while (rows.hasNext()) {
      r = rows.next();
      var id = String(r.adGroup.id) + '|' + String(r.adGroupCriterion.criterionId);
      var s = stats[id] || (stats[id] = { cost: 0, clicks: 0, conv: 0 });
      s.cost += Number(r.metrics.costMicros) / 1e6;
      s.clicks += Number(r.metrics.clicks);
      s.conv += Number(r.metrics.conversions);
    }
  }

  // 5. Test every keyword against every negative that applies to it.
  var conflicts = [];
  var negativesRead = 0;
  var counted = {};
  keywords.forEach(function (key) {
    var negs = [].concat(adGroupNeg[key.adGroupId] || [], campaignNeg[key.campaignId] || []);
    (listsOf[key.campaignId] || []).concat(accountLists).forEach(function (sid) {
      (listNeg[sid] || []).forEach(function (n) {
        negs.push({ text: n.text, raw: n.raw, match: n.match, level: listNames[sid] || ('List ' + sid) });
      });
    });
    negs.forEach(function (n) {
      var tag = n.level + '|' + n.match + '|' + n.text + '|' + (n.level === 'Ad group' ? key.adGroupId : n.level === 'Campaign' ? key.campaignId : '');
      if (!counted[tag]) { counted[tag] = true; negativesRead++; }
      var effect = blocks(n, key);
      if (!effect || (effect === PARTIAL && !SHOW_PARTIAL)) return;
      var st = stats[key.id] || { cost: 0, clicks: 0, conv: 0 };
      conflicts.push({ neg: n.raw, negMatch: MATCH[n.match] || n.match, level: n.level, keyword: key.raw,
        kwMatch: MATCH[key.match] || key.match, effect: effect, campaign: key.campaign, adGroup: key.adGroup,
        cost: st.cost, clicks: st.clicks, conv: st.conv });
    });
  });
  conflicts.sort(function (a, b) { return b.cost - a.cost || (a.effect === FULL ? -1 : 1) - (b.effect === FULL ? -1 : 1); });
  var full = conflicts.filter(function (c) { return c.effect === FULL; });
  var blockedKeywords = {};
  conflicts.forEach(function (c) { blockedKeywords[c.campaign + '|' + c.adGroup + '|' + c.keyword + '|' + c.kwMatch] = c.cost; });
  var blockedCount = Object.keys(blockedKeywords).length;
  var blockedCost = Object.keys(blockedKeywords).reduce(function (a, x) { return a + blockedKeywords[x]; }, 0);

  // 6. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Negative keyword conflicts: ' + account.getName());
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Cost period', from + ' to ' + to],
    ['Enabled keywords checked', keywords.length],
    ['Negative keywords that apply to them', negativesRead],
    ['Conflicts (negative + keyword pairs)', conflicts.length],
    ['of which block the keyword', full.length],
    ['Keywords with at least one conflict', blockedCount],
    ['Their cost (' + cur + ')', r2(blockedCost)],
    ['Partial conflicts listed', SHOW_PARTIAL ? 'yes' : 'no'],
    ['Changes made in the account', 'none: remove or change negatives yourself']
  ]);
  write(ss, 'Conflicts', [['Negative keyword', 'Negative match type', 'Level or list', 'Blocked keyword', 'Keyword match type',
    'Effect', 'Campaign', 'Ad group', 'Keyword cost (' + cur + ')', 'Clicks', 'Conversions']].concat(conflicts.length
    ? conflicts.slice(0, MAX_ROWS).map(function (c) {
      return [c.neg, c.negMatch, c.level, c.keyword, c.kwMatch, c.effect, c.campaign, c.adGroup, r2(c.cost), c.clicks, r2(c.conv)];
    })
    : [['No conflict: no negative keyword blocks an enabled keyword', '', '', '', '', '', '', '', '', '', '']]));

  Logger.log('Keywords checked: ' + keywords.length + '. Negatives that apply to them: ' + negativesRead + '.');
  Logger.log('Conflicts: ' + conflicts.length + ' (' + full.length + ' block the keyword). Keywords affected: ' + blockedCount + ', their cost ' + cur + ' ' + r2(blockedCost) + ' from ' + from + ' to ' + to + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!conflicts.length) {
    Logger.log('OK: no negative keyword blocks an enabled keyword.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n\n' +
    conflicts.length + ' conflicts: a negative keyword blocks one of your own enabled keywords (' + full.length + ' block the keyword, ' +
    (conflicts.length - full.length) + ' only the search worded like it). ' + blockedCount + ' keywords are affected; they cost ' +
    cur + ' ' + r2(blockedCost) + ' from ' + from + ' to ' + to + '.\n\nFirst ones:\n' +
    conflicts.slice(0, 10).map(function (c) {
      return '  ' + show(c.neg, c.negMatch) + ' (' + c.level + ') blocks ' + show(c.keyword, c.kwMatch) + ' in ' + c.campaign + ' > ' + c.adGroup +
        ': ' + (c.effect === FULL ? 'whole keyword' : 'its own wording only') + ', keyword cost ' + cur + ' ' + r2(c.cost) + '.';
    }).join('\n') +
    '\n\nNothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Negative keyword conflicts in ' + account.getName(), body);
}

/** Keyword text for comparing: lower case, single spaces, no quotes or brackets, no old "+" modifier. */
function kw(info) {
  info = info || {};
  var raw = String(info.text || '').trim();
  var text = raw.toLowerCase().replace(/^["\[]+|["\]]+$/g, '').replace(/(^|\s)\+/g, '$1').replace(/\s+/g, ' ').trim();
  return { raw: raw, text: text, match: String(info.matchType || '') };
}

/**
 * Does the negative block the keyword? The keyword text is treated as the search.
 * Returns FULL when the negative is not stricter than the keyword (the rule of
 * Google's former "Negative keyword conflicts" script), PARTIAL when it only
 * blocks the search worded exactly like a broad or phrase keyword, '' when
 * it does not block it at all.
 */
function blocks(neg, key) {
  var hit;
  if (neg.match === 'BROAD') hit = allWords(neg.text, key.text);
  else if (neg.match === 'PHRASE') hit = (' ' + key.text + ' ').indexOf(' ' + neg.text + ' ') >= 0;
  else if (neg.match === 'EXACT') hit = neg.text === key.text;
  if (!hit) return '';
  var stricter = (key.match === 'BROAD' && neg.match !== 'BROAD') || (key.match === 'PHRASE' && neg.match === 'EXACT');
  return stricter ? PARTIAL : FULL;
}

function allWords(a, b) {
  var bw = b.split(' ');
  return a.split(' ').every(function (w) { return bw.indexOf(w) >= 0; });
}

function show(text, match) {
  return match === 'Exact' ? '[' + text + ']' : match === 'Phrase' ? '"' + text + '"' : text;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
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
