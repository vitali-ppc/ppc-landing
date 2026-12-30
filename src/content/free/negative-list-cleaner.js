/**
 * Negative List Cleaner: a free Google Ads script by kampaio.com
 *
 * What it does: finds negative keywords you can delete without changing
 * which searches are blocked. Two kinds: exact duplicates (same words and
 * match type in the same place, capital letters ignored) and negatives that
 * a broader negative already covers. Example: a broad negative free makes
 * the phrase negative "free shipping" in the same campaign unnecessary.
 * It follows Google's rules for negatives: a broad negative blocks searches
 * with all its words in any order, a phrase negative its words in the same
 * order, an exact negative only the same words. Negatives do not match
 * close variants, so free does not cover "frees".
 * It reads every place a negative can live: ad groups, campaigns, negative
 * keyword lists (and which campaigns they are attached to) and the
 * account-level list. A negative in an ad group is also checked against its
 * campaign, the lists attached to that campaign and the account-level list.
 * It also counts how full each list is: Google allows 5,000 negatives per
 * list and 1,000 in the account-level list.
 * Everything goes to a Google Sheet. If you set EMAIL, you get a short
 * summary when something is found.
 *
 * What it changes in your account: nothing. It only reads negative keywords,
 * writes to a spreadsheet and sends an email. It never removes a negative:
 * you decide. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the short summary (comma-separate several); empty = no email, sheet only
var LIST_ALERT_SHARE = 0.8;           // flag a list filled to this share of Google's limit (0.8 = 80%); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
var MAX_ROWS = 5000;                  // rows in the Redundant tab
// ------------------------------

var LIST_LIMIT = 5000;                // Google: 5,000 keywords per negative keyword list (Help 6372658)
var ACCOUNT_LIST_LIMIT = 1000;        // Google: 1,000 negative keywords in the account-level list (Help 11396330)
var MAX_LISTS = 20;                   // Google: 20 negative keyword lists per account (Help 6372658)
// Campaign types the account-level list applies to (Help 11396330): Search, Performance Max, App, Shopping, Smart, Local.
var ACCOUNT_LIST_TYPES = ['SEARCH', 'PERFORMANCE_MAX', 'MULTI_CHANNEL', 'SHOPPING', 'SMART', 'LOCAL'];
var MATCH = { EXACT: 'Exact', PHRASE: 'Phrase', BROAD: 'Broad' };
var RANK = { a: 0, l: 1, c: 2, g: 3 };   // broader places first: account list, list, campaign, ad group

function main() {
  var account = AdsApp.currentAccount();
  var filtered = !!(CAMPAIGN_NAME_CONTAINS || CAMPAIGN_NAME_DOES_NOT_CONTAIN);
  var campaigns = {};   // campaign id -> { name, type, keep }
  var scopes = {};      // scope key -> { key, kind, label, negs: [], index: {} }
  var seq = 0;
  var r, rows, cid, sid;

  function campaign(row) {
    var id = String(row.campaign.id);
    if (!campaigns[id]) campaigns[id] = { name: String(row.campaign.name), type: String(row.campaign.advertisingChannelType), keep: keep(row.campaign.name) };
    return id;
  }
  function scope(key, kind, label) {
    return scopes[key] || (scopes[key] = { key: key, kind: kind, label: label, negs: [], index: {} });
  }
  function add(sc, info, extra) {
    var n = kw(info);
    if (!n.words.length) return;
    n.scope = sc.key; n.order = seq++;
    for (var x in extra) n[x] = extra[x];
    sc.negs.push(n);
  }

  // 1. Negative keyword lists and the account-level list.
  var lists = {};       // shared set id -> { name, type, count, campaigns: [] }
  rows = AdsApp.search(
    "SELECT shared_set.id, shared_set.name, shared_set.type, shared_set.status FROM shared_set " +
    "WHERE shared_set.status = 'ENABLED' AND shared_set.type IN ('NEGATIVE_KEYWORDS', 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS')");
  while (rows.hasNext()) {
    r = rows.next();
    sid = String(r.sharedSet.id);
    lists[sid] = { id: sid, name: String(r.sharedSet.name), type: String(r.sharedSet.type), count: 0, campaigns: [] };
  }
  var listIds = Object.keys(lists).sort(function (a, b) { return a.length - b.length || (a < b ? -1 : a > b ? 1 : 0); });

  // 2. Which campaigns each list is attached to (all campaigns that are not removed, also outside the name filter).
  var campLists = {};   // campaign id -> list ids
  rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, shared_set.id, shared_set.type, shared_set.status, " +
    "campaign_shared_set.status FROM campaign_shared_set WHERE campaign_shared_set.status = 'ENABLED' AND campaign.status != 'REMOVED' " +
    "AND shared_set.type = 'NEGATIVE_KEYWORDS' AND shared_set.status = 'ENABLED'");
  while (rows.hasNext()) {
    r = rows.next();
    sid = String(r.sharedSet.id);
    if (!lists[sid]) continue;
    cid = campaign(r);
    if (lists[sid].campaigns.indexOf(cid) < 0) lists[sid].campaigns.push(cid);
    (campLists[cid] = campLists[cid] || []).push(sid);
  }

  // 3. Account-level list: it is attached to the account itself.
  var accountLists = [];
  rows = AdsApp.search(
    "SELECT customer_negative_criterion.type, customer_negative_criterion.negative_keyword_list.shared_set " +
    "FROM customer_negative_criterion WHERE customer_negative_criterion.type = 'NEGATIVE_KEYWORD_LIST'");
  while (rows.hasNext()) {
    r = rows.next();
    var rn = r.customerNegativeCriterion && r.customerNegativeCriterion.negativeKeywordList
      ? String(r.customerNegativeCriterion.negativeKeywordList.sharedSet || '') : '';
    sid = rn.split('/').pop();
    if (sid && lists[sid] && accountLists.indexOf(sid) < 0) accountLists.push(sid);
  }

  // 4. Words in the lists. Lists are read in id order, so the older list keeps a duplicate.
  listIds.forEach(function (id) {
    var L = lists[id];
    scope((accountLists.indexOf(id) >= 0 || L.type === 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS' ? 'a:' : 'l:') + id,
      accountLists.indexOf(id) >= 0 || L.type === 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS' ? 'a' : 'l',
      (L.type === 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS' ? 'Account list: ' : 'List: ') + L.name);
  });
  var listRows = {};
  rows = AdsApp.search(
    "SELECT shared_set.id, shared_set.type, shared_set.status, shared_criterion.type, shared_criterion.keyword.text, shared_criterion.keyword.match_type " +
    "FROM shared_criterion WHERE shared_criterion.type = 'KEYWORD' AND shared_set.status = 'ENABLED' " +
    "AND shared_set.type IN ('NEGATIVE_KEYWORDS', 'ACCOUNT_LEVEL_NEGATIVE_KEYWORDS')");
  while (rows.hasNext()) {
    r = rows.next();
    sid = String(r.sharedSet.id);
    if (!lists[sid]) continue;
    lists[sid].count++;
    (listRows[sid] = listRows[sid] || []).push(r.sharedCriterion.keyword);
  }
  listIds.forEach(function (id) {
    var sc = scopes['a:' + id] || scopes['l:' + id];
    (listRows[id] || []).forEach(function (info) { add(sc, info, {}); });
  });

  // 5. Campaign negatives.
  rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign_criterion.keyword.text, " +
    "campaign_criterion.keyword.match_type, campaign_criterion.negative, campaign_criterion.status FROM campaign_criterion " +
    "WHERE campaign_criterion.type = 'KEYWORD' AND campaign_criterion.negative = TRUE AND campaign_criterion.status != 'REMOVED' " +
    "AND campaign.status != 'REMOVED'");
  while (rows.hasNext()) {
    r = rows.next();
    cid = campaign(r);
    if (!campaigns[cid].keep) continue;
    add(scope('c:' + cid, 'c', 'Campaign: ' + campaigns[cid].name), r.campaignCriterion.keyword, { campaignId: cid });
  }

  // 6. Ad group negatives.
  rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, ad_group.id, ad_group.name, ad_group.status, " +
    "ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, ad_group_criterion.negative, ad_group_criterion.status " +
    "FROM ad_group_criterion WHERE ad_group_criterion.type = 'KEYWORD' AND ad_group_criterion.negative = TRUE " +
    "AND ad_group_criterion.status != 'REMOVED' AND ad_group.status != 'REMOVED' AND campaign.status != 'REMOVED'");
  while (rows.hasNext()) {
    r = rows.next();
    cid = campaign(r);
    if (!campaigns[cid].keep) continue;
    var gid = String(r.adGroup.id);
    add(scope('g:' + gid, 'g', 'Ad group: ' + campaigns[cid].name + ' > ' + r.adGroup.name), r.adGroupCriterion.keyword, { campaignId: cid });
  }

  // 7. Index every negative by its first word: a negative can only cover another if all its words are in it.
  Object.keys(scopes).forEach(function (k) {
    var sc = scopes[k];
    sc.negs.forEach(function (n) { (sc.index[n.words[0]] = sc.index[n.words[0]] || []).push(n); });
  });

  function eligible(id) { return campaigns[id] && ACCOUNT_LIST_TYPES.indexOf(campaigns[id].type) >= 0; }
  var accountKeys = accountLists.map(function (id) { return 'a:' + id; });
  var whereCache = {};
  // Places whose negatives apply everywhere this place applies, each with the reason.
  function coveringPlaces(key, campaignId) {
    if (whereCache[key]) return whereCache[key];
    var out = [{ key: key, why: 'in the same place' }];
    var kind = key.charAt(0), id = key.slice(2);
    if (kind === 'g' || kind === 'c') {
      if (kind === 'g') out.push({ key: 'c:' + campaignId, why: 'campaign negatives apply to every ad group in the campaign' });
      (campLists[campaignId] || []).forEach(function (s) {
        out.push({ key: 'l:' + s, why: 'the list is attached to this campaign' });
      });
      if (eligible(campaignId)) accountKeys.forEach(function (a) {
        out.push({ key: a, why: 'the account-level list applies to this campaign type' });
      });
    } else if (kind === 'l') {
      var mine = lists[id].campaigns;
      if (mine.length) {
        listIds.forEach(function (m) {
          if (m === id || !scopes['l:' + m]) return;
          var theirs = lists[m].campaigns;
          if (mine.every(function (c) { return theirs.indexOf(c) >= 0; })) {
            out.push({ key: 'l:' + m, why: 'that list is attached to every campaign this list is attached to (' + mine.length + ')' });
          }
        });
        if (mine.length === 1) out.push({ key: 'c:' + mine[0], why: 'this list is attached only to that campaign' });
        if (mine.every(eligible)) accountKeys.forEach(function (a) {
          out.push({ key: a, why: 'every campaign with this list also gets the account-level list' });
        });
      }
    } else {
      accountKeys.forEach(function (a) { if (a !== key) out.push({ key: a, why: 'both are account-level lists' }); });
    }
    whereCache[key] = out;
    return out;
  }
  function placeCovers(placeKey, of) {
    return coveringPlaces(of.scope, of.campaignId).some(function (p) { return p.key === placeKey; });
  }
  function rank(n) { return RANK[n.scope.charAt(0)] * 1e9 + n.order; }
  // In the same place a broad negative is kept over the one-word phrase negative that equals it.
  function keptOver(a, b) {
    if (a.scope === b.scope && a.match !== b.match) return a.match === 'BROAD';
    return rank(a) < rank(b);
  }

  // 8. Which negatives to check: places inside the campaign filter. Lists only if attached to a campaign that passes it.
  var checked = [];
  Object.keys(scopes).forEach(function (k) {
    var sc = scopes[k];
    if (sc.kind === 'l' && filtered && !lists[k.slice(2)].campaigns.some(function (c) { return campaigns[c].keep; })) return;
    checked = checked.concat(sc.negs);
  });

  // 9. First pass: every negative that covers it from a place that applies wherever it applies.
  checked.forEach(function (a) {
    a.coverers = [];
    var seen = {};
    coveringPlaces(a.scope, a.campaignId).forEach(function (p) {
      var sc = scopes[p.key];
      if (!sc) return;
      a.uniq.forEach(function (w) {
        (sc.index[w] || []).forEach(function (b) {
          if (b === a || seen[b.order]) return;
          seen[b.order] = true;
          if (!covers(b, a)) return;
          // Two negatives that cover each other from places that cover each other: keep the broader place, then the older one.
          if (covers(a, b) && placeCovers(a.scope, b) && keptOver(a, b)) return;
          a.coverers.push({ neg: b, why: p.why });
        });
      });
    });
    a.redundant = a.coverers.length > 0;
  });

  // 10. Second pass: name a coverer that stays, so deleting every row keeps the same searches blocked.
  var found = [];
  checked.forEach(function (a) {
    if (!a.redundant) return;
    a.coverers.sort(function (x, y) {
      return (x.neg.redundant ? 1 : 0) - (y.neg.redundant ? 1 : 0) || rank(x.neg) - rank(y.neg);
    });
    var c = a.coverers[0];
    found.push({ a: a, b: c.neg, reason: reason(c.neg, a) + '; ' + c.why });
  });
  found.sort(function (x, y) { return rank(x.a) - rank(y.a); });
  var dup = found.filter(function (f) { return /^Duplicate/.test(f.reason); }).length;

  // 11. How full each list is.
  var perList = {};
  found.forEach(function (f) { var id = f.a.scope.slice(2); if (f.a.scope.charAt(0) === 'l' || f.a.scope.charAt(0) === 'a') perList[id] = (perList[id] || 0) + 1; });
  var listTable = listIds.map(function (id) {
    var L = lists[id], acc = scopes['a:' + id] ? true : false;
    var limit = acc ? ACCOUNT_LIST_LIMIT : LIST_LIMIT;
    var names = L.campaigns.map(function (c) { return campaigns[c].name; });
    return { name: L.name, kind: acc ? 'Account-level list' : 'Negative keyword list', count: L.count, limit: limit, share: L.count / limit,
      campaigns: acc ? 'whole account' : (names.length ? names.length + ': ' + names.slice(0, 20).join(', ') + (names.length > 20 ? ', ...' : '') : 'not attached'),
      redundant: perList[id] || 0 };
  });
  var full = listTable.filter(function (t) { return t.share >= LIST_ALERT_SHARE; });
  var listCount = listTable.filter(function (t) { return t.kind === 'Negative keyword list'; }).length;

  // 12. Spreadsheet.
  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Negative list cleaner: ' + account.getName());
  write(ss, 'Summary', [
    ['What', 'Value'],
    ['Negative keywords checked', checked.length],
    ['Redundant negatives', found.length],
    ['of which exact duplicates', dup],
    ['of which covered by a broader negative', found.length - dup],
    ['Negative keyword lists in the account', listCount + ' of ' + MAX_LISTS + ' allowed'],
    ['Lists at ' + Math.round(LIST_ALERT_SHARE * 100) + '% of the limit or more', full.length],
    ['Campaign filter', filtered ? 'contains "' + CAMPAIGN_NAME_CONTAINS + '", does not contain "' + CAMPAIGN_NAME_DOES_NOT_CONTAIN + '"' : 'none'],
    ['Changes made in the account', 'none: delete negatives yourself']
  ]);
  write(ss, 'Redundant', [['Redundant negative', 'Match type', 'Where', 'Covered by', 'Its match type', 'Where', 'Reason']].concat(found.length
    ? found.slice(0, MAX_ROWS).map(function (f) {
      return [f.a.raw, MATCH[f.a.match] || f.a.match, scopes[f.a.scope].label, f.b.raw, MATCH[f.b.match] || f.b.match, scopes[f.b.scope].label, f.reason];
    })
    : [['No redundant negative found', '', '', '', '', '', '']]));
  write(ss, 'Lists', [['List', 'Kind', 'Negatives', 'Google limit', 'Share of limit', 'Redundant in it', 'Attached to campaigns']].concat(listTable.length
    ? listTable.map(function (t) { return [t.name, t.kind, t.count, t.limit, Math.round(t.share * 1000) / 10 + '%', t.redundant, t.campaigns]; })
    : [['No negative keyword list in this account', '', '', '', '', '', '']]));

  Logger.log('Negatives checked: ' + checked.length + '. Redundant: ' + found.length + ' (' + dup + ' exact duplicates, ' + (found.length - dup) + ' covered by a broader negative).');
  listTable.forEach(function (t) { Logger.log(t.kind + ' "' + t.name + '": ' + t.count + ' of ' + t.limit + ' (' + Math.round(t.share * 1000) / 10 + '%), redundant ' + t.redundant + '.'); });
  Logger.log('Spreadsheet: ' + ss.getUrl());

  if (!found.length && !full.length) {
    Logger.log('OK: no redundant negative, no list near its limit.');
    return;
  }
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n\n' +
    found.length + ' of ' + checked.length + ' negative keywords can be deleted without changing which searches are blocked (' +
    dup + ' exact duplicates, ' + (found.length - dup) + ' covered by a broader negative).\n' +
    (full.length ? '\nLists near Google\'s limit:\n' + full.map(function (t) {
      return '  ' + t.name + ': ' + t.count + ' of ' + t.limit + ' (' + Math.round(t.share * 1000) / 10 + '%), ' + t.redundant + ' of them redundant.';
    }).join('\n') + '\n' : '') +
    (found.length ? '\nFirst ones:\n' + found.slice(0, 10).map(function (f) {
      return '  ' + show(f.a) + ' (' + scopes[f.a.scope].label + ') is covered by ' + show(f.b) + ' (' + scopes[f.b.scope].label + ').';
    }).join('\n') + '\n' : '') +
    '\nNothing was changed in the account. Full list: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'Negative list cleaner: ' + account.getName(), body);
}

/**
 * Negative keyword as Google compares it: lower case, single spaces, no quotes
 * or brackets, no old "+" modifier. Google ignores words starting with "-" and
 * the "site:" operator in negatives (Help 2453972), so they are dropped too.
 * A one-word phrase negative blocks the same searches as a one-word broad one.
 */
function kw(info) {
  info = info || {};
  var raw = String(info.text || '').trim();
  var clean = raw.replace(/^["\[]+|["\]]+$/g, '').replace(/\s+/g, ' ').trim();
  var words = raw.toLowerCase().replace(/^["\[]+|["\]]+$/g, '').split(/\s+/).map(function (w) {
    return w.replace(/^\+/, '');
  }).filter(function (w) { return w && w.charAt(0) !== '-' && w.indexOf('site:') !== 0; });
  var match = String(info.matchType || '');
  var eff = match === 'PHRASE' && words.length === 1 ? 'BROAD' : match;
  var uniq = words.filter(function (w, i) { return words.indexOf(w) === i; });
  return { raw: raw, clean: clean, words: words, uniq: uniq, text: words.join(' '), match: match, eff: eff,
    canon: eff === 'BROAD' ? 'B|' + uniq.slice().sort().join(' ') : eff + '|' + words.join(' ') };
}

/** Does negative b block every search that negative a blocks? Google's rules, no close variants. */
function covers(b, a) {
  if (b.eff === 'BROAD') return b.uniq.every(function (w) { return a.uniq.indexOf(w) >= 0; });
  if (b.eff === 'PHRASE') return a.eff !== 'BROAD' && (' ' + a.text + ' ').indexOf(' ' + b.text + ' ') >= 0;
  if (b.eff === 'EXACT') return a.eff === 'EXACT' && a.text === b.text;
  return false;
}

function reason(b, a) {
  if (b.canon === a.canon) {
    if (b.match !== a.match) return 'Duplicate: a one-word phrase negative blocks the same searches as a broad one';
    if (b.clean !== a.clean && b.clean.toLowerCase() === a.clean.toLowerCase()) return 'Duplicate: same words and match type, only capital letters differ';
    if (b.text !== a.text) return 'Duplicate: same words in another order, broad match ignores the order';
    return 'Duplicate: same words and match type';
  }
  if (b.eff === 'BROAD' && b.match === 'PHRASE') return 'Phrase negative ' + show(b) + ' is one word, so it already blocks every search with that word';
  if (b.eff === 'BROAD') return 'Broad negative ' + show(b) + ' already blocks every search with all its words, in any order';
  return 'Phrase negative ' + show(b) + ' already blocks every search with its words in this order';
}

function show(n) {
  return n.match === 'EXACT' ? '[' + n.clean + ']' : n.match === 'PHRASE' ? '"' + n.clean + '"' : n.clean;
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
