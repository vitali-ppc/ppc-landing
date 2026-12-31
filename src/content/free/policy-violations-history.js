/**
 * Policy Violations History: a free Google Ads script by kampaio.com
 *
 * What it does: once a day it reads every policy finding on your ads and
 * assets (the policy, its effect, the evidence, the approval status and the
 * campaign) and keeps a log of them in a Google Sheet: the day each finding
 * first appeared, the last day it was seen, and the day it disappeared, with
 * how it ended (fixed, item removed, or no longer tracked). Google Ads stops
 * showing a disapproval once it is fixed, and the API keeps no policy history,
 * so this log is the only record you will have. From it the script builds a
 * summary: findings per policy and month, repeat offenders (the same policy
 * coming back on the same ad, asset or landing page) and how long fixes took.
 * Once a month it emails a summary of the month before: new, fixed, still
 * open, most frequent policies.
 *
 * It is not a daily alert. For an email the day an ad or asset gets
 * disapproved, use Disapproved Ads Alert: kampaio.com/free/disapproved-ads-alert-script
 *
 * What it changes in your account: nothing. It only reads ads, assets and
 * their policy status, writes to a spreadsheet and sends one email a month.
 * It never edits, pauses or appeals anything. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Daily.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';               // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                         // where to send the monthly summary (comma-separate several); empty = no email
var MONTHLY_EMAIL_DAY = 1;              // day of the month the summary of the previous month is sent (1 to 28)
var INCLUDE_LIMITED = true;             // true = also log "Eligible (limited)" findings, not only "Disapproved"
var INCLUDE_ASSETS = true;              // true = also log Performance Max assets and sitelinks, callouts and other assets
var INCLUDE_PAUSED = true;              // true = also log paused ads, ad groups and campaigns, so pausing does not look like a fix
var MONTHS_IN_SUMMARY = 12;             // how many months the Summary tab shows; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';        // only campaigns whose name contains this (empty = all)
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = '';// skip campaigns whose name contains this (empty = none skipped)
// ------------------------------

var ALERT_URL = 'https://kampaio.com/free/disapproved-ads-alert-script';
var HELP_URL = 'https://support.google.com/google-ads/answer/9338593';
// policy findings that do not limit serving; they are not logged (same rule as Disapproved Ads Alert)
var NOT_LIMITING = { DESCRIPTIVE: true, BROADENING: true, UNSPECIFIED: true, UNKNOWN: true };
// enum numbers from the Google Ads API protos, used only if a value comes back as a number
var TYPE_BY_NUMBER = { 0: 'UNSPECIFIED', 1: 'UNKNOWN', 2: 'PROHIBITED', 4: 'LIMITED', 5: 'DESCRIPTIVE', 6: 'BROADENING', 7: 'AREA_OF_INTEREST_ONLY', 8: 'FULLY_LIMITED' };
var APPROVAL_BY_NUMBER = { 2: 'DISAPPROVED', 3: 'APPROVED_LIMITED', 4: 'APPROVED', 5: 'AREA_OF_INTEREST_ONLY' };
var REVIEW_BY_NUMBER = { 2: 'REVIEW_IN_PROGRESS', 3: 'REVIEWED', 4: 'UNDER_APPEAL', 5: 'ELIGIBLE_MAY_SERVE' };
var HEAD = ['Finding key', 'First seen', 'Last seen', 'Closed on', 'How it ended', 'Days open', 'Occurrence',
  'Already open on first run', 'Item type', 'Item', 'Campaign', 'Where', 'Policy', 'Effect', 'Approval status',
  'Review status', 'Evidence', 'Landing page'];
var C = {}; HEAD.forEach(function (h, i) { C[h] = i; });
var DAY = 24 * 60 * 60 * 1000;

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var now = new Date();
  var today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');

  // 1. Today's findings: same policy fields as Disapproved Ads Alert, but paused items too.
  var statuses = ["'DISAPPROVED'"];
  if (INCLUDE_LIMITED) statuses.push("'APPROVED_LIMITED'", "'AREA_OF_INTEREST_ONLY'");
  var approvalIn = '(' + statuses.join(',') + ')';
  var statusIn = INCLUDE_PAUSED ? "('ENABLED','PAUSED')" : "('ENABLED')";
  var items = readAds(approvalIn, statusIn);
  if (INCLUDE_ASSETS) {
    items = items.concat(readAssetGroupAssets(approvalIn, statusIn))
      .concat(readLinkedAssets('ad_group_asset', approvalIn, statusIn))
      .concat(readLinkedAssets('campaign_asset', approvalIn, statusIn))
      .concat(readLinkedAssets('customer_asset', approvalIn, statusIn));
  }
  var found = {};
  items.forEach(function (it) { findings(it).forEach(function (f) { found[f.key] = f; }); });
  var foundKeys = Object.keys(found);

  // 2. The log: update open findings, close the ones that are gone, add new ones.
  var ss = SPREADSHEET_URL ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('Policy violations history: ' + account.getName());
  var logSh = ss.getSheetByName('Log') || ss.insertSheet('Log');
  logSh.getRange('B:D').setNumberFormat('@');
  var log = logSh.getLastRow() > 1 ? logSh.getRange(2, 1, logSh.getLastRow() - 1, HEAD.length).getValues() : [];
  log.forEach(function (r) { for (var c = C['First seen']; c <= C['Closed on']; c++) r[c] = asDate(r[c], tz); });
  var firstRun = log.length === 0 && !readState(ss).started;

  var open = {}, episodes = {};
  log.forEach(function (r, i) {
    episodes[r[0]] = (episodes[r[0]] || 0) + 1;
    if (!r[C['Closed on']]) open[r[0]] = i;
  });
  var gone = Object.keys(open).filter(function (k) { return !found[k]; });
  var ended = gone.length ? howEnded(gone.map(function (k) { return log[open[k]]; })) : {};
  var newToday = [], closedToday = [], cameBack = [];
  Object.keys(open).forEach(function (k) {
    var r = log[open[k]];
    if (found[k]) {
      var f = found[k];
      r[C['Last seen']] = today;
      r[C['Approval status']] = f.status; r[C['Review status']] = f.review; r[C['Evidence']] = f.evidence;
      r[C['Effect']] = f.effect; r[C['Item']] = f.label; r[C['Campaign']] = f.campaign;
      if (f.page) r[C['Landing page']] = f.page;
    } else {
      r[C['Closed on']] = today;
      r[C['How it ended']] = ended[k] || 'Gone (could not check)';
      closedToday.push(r);
    }
    r[C['Days open']] = days(r[C['First seen']], r[C['Closed on']] || today);
  });
  foundKeys.forEach(function (k) {
    if (open[k] !== undefined) return;
    var f = found[k];
    var occ = (episodes[k] || 0) + 1;
    var row = [k, today, today, '', '', 0, occ, firstRun ? 'yes' : '', f.kind, f.label, f.campaign, f.where,
      f.topic, f.effect, f.status, f.review, f.evidence, f.page];
    log.push(row);
    newToday.push(row);
    if (occ > 1) cameBack.push(row);
  });

  logSh.clear();
  logSh.getRange('B:D').setNumberFormat('@');
  logSh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]);
  if (log.length) logSh.getRange(2, 1, log.length, HEAD.length).setValues(log);
  logSh.setFrozenRows(1);

  // 3. Today's snapshot, daily counts, summary.
  write(ss, 'Today', [['Date', 'Item type', 'Item', 'Campaign', 'Where', 'Policy', 'Effect', 'Approval status', 'Review status', 'Evidence', 'Landing page']]
    .concat(foundKeys.map(function (k) {
      var f = found[k];
      return [today, f.kind, f.label, f.campaign, f.where, f.topic, f.effect, f.status, f.review, f.evidence, f.page];
    })), true);
  var dis = foundKeys.filter(function (k) { return found[k].status === 'DISAPPROVED'; }).length;
  saveDaily(ss, tz, [today, foundKeys.length, dis, foundKeys.length - dis, newToday.length, closedToday.length]);
  writeSummary(ss, log, today);

  Logger.log('Today ' + today + ': ' + foundKeys.length + ' policy findings (' + dis + ' disapproved, ' + (foundKeys.length - dis) +
    ' limited) on ' + items.length + ' ads and assets. New: ' + newToday.length + ', closed: ' + closedToday.length +
    (cameBack.length ? ', came back: ' + cameBack.length : '') + '.');
  if (firstRun) Logger.log('First run: findings that are open today are logged with "Already open on first run" = yes. Their real start date is unknown, so they are left out of the fix time numbers.');
  Logger.log('Spreadsheet: ' + ss.getUrl());

  // 4. Monthly email about the previous calendar month, once.
  var state = readState(ss);
  var month = prevMonth(today);
  var dayOfMonth = Number(today.slice(8, 10));
  if (!EMAIL) { saveState(ss, state.lastEmail || ''); Logger.log('No EMAIL set: monthly summary not sent.'); return; }
  if (dayOfMonth < MONTHLY_EMAIL_DAY || state.lastEmail === month || firstRun) {
    saveState(ss, firstRun ? month : (state.lastEmail || ''));
    Logger.log('Monthly summary: ' + (firstRun ? 'not on the first run (nothing to compare with yet).' : state.lastEmail === month ? 'nothing to send for ' + month + ' (already sent, or the month ended before the first run).' : 'next one on day ' + MONTHLY_EMAIL_DAY + '.'));
    return;
  }
  var body = monthlyBody(account, log, month, ss.getUrl());
  Logger.log(body);
  MailApp.sendEmail(EMAIL, 'Policy violations in ' + account.getName() + ', ' + month + ': ' + monthCounts(log, month).fresh + ' new, ' +
    monthCounts(log, month).fixed + ' fixed', body);
  saveState(ss, month);
}

/** Ads with the chosen approval statuses. Same policy fields as Disapproved Ads Alert. */
function readAds(approvalIn, statusIn) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT ad_group_ad.resource_name, campaign.name, campaign.status, ad_group.name, ad_group.status, ad_group_ad.status, " +
    "ad_group_ad.ad.id, ad_group_ad.ad.type, ad_group_ad.ad.final_urls, ad_group_ad.ad.responsive_search_ad.headlines, " +
    "ad_group_ad.policy_summary.approval_status, ad_group_ad.policy_summary.review_status, ad_group_ad.policy_summary.policy_topic_entries " +
    "FROM ad_group_ad WHERE ad_group_ad.status IN " + statusIn + " AND ad_group.status IN " + statusIn + " AND campaign.status IN " + statusIn +
    " AND ad_group_ad.policy_summary.approval_status IN " + approvalIn);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var ad = r.adGroupAd.ad || {};
    var p = r.adGroupAd.policySummary || {};
    var heads = (ad.responsiveSearchAd && ad.responsiveSearchAd.headlines) || [];
    out.push({
      id: r.adGroupAd.resourceName, kind: 'Ad', campaign: r.campaign.name, where: 'ad group "' + r.adGroup.name + '"',
      label: 'Ad ' + ad.id + ' (' + nice(ad.type) + ')' + (heads.length && heads[0].text ? ': "' + heads[0].text + '"' : ''),
      url: (ad.finalUrls || [])[0] || '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** Performance Max assets: the policy status is per asset in each asset group. */
function readAssetGroupAssets(approvalIn, statusIn) {
  var out = [];
  var rows = AdsApp.search(
    "SELECT asset_group_asset.resource_name, campaign.name, campaign.status, asset_group.name, asset_group.status, asset_group_asset.status, " +
    "asset_group_asset.field_type, asset.id, asset.name, asset.type, asset.text_asset.text, " +
    "asset_group_asset.policy_summary.approval_status, asset_group_asset.policy_summary.review_status, asset_group_asset.policy_summary.policy_topic_entries " +
    "FROM asset_group_asset WHERE asset_group_asset.status IN " + statusIn + " AND asset_group.status IN " + statusIn + " AND campaign.status IN " + statusIn +
    " AND asset_group_asset.policy_summary.approval_status IN " + approvalIn);
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var p = r.assetGroupAsset.policySummary || {};
    out.push({
      id: r.assetGroupAsset.resourceName, kind: 'Performance Max asset', campaign: r.campaign.name,
      where: 'asset group "' + r.assetGroup.name + '"', label: assetLabel(r.assetGroupAsset.fieldType, r.asset),
      url: '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** Assets linked to ad groups, campaigns or the account. The policy status is the asset's own. */
function readLinkedAssets(resource, approvalIn, statusIn) {
  var out = [];
  var level = resource === 'ad_group_asset' ? 'adGroupAsset' : resource === 'campaign_asset' ? 'campaignAsset' : 'customerAsset';
  if (level === 'customerAsset' && CAMPAIGN_NAME_CONTAINS) return out; // account assets belong to no single campaign
  var fields = resource + '.resource_name, ' + resource + '.status, ' + resource + '.field_type, asset.id, asset.name, asset.type, asset.text_asset.text, ' +
    'asset.sitelink_asset.link_text, asset.callout_asset.callout_text, asset.structured_snippet_asset.header, asset.final_urls, ' +
    'asset.policy_summary.approval_status, asset.policy_summary.review_status, asset.policy_summary.policy_topic_entries';
  var where = resource + '.status IN ' + statusIn + ' AND asset.policy_summary.approval_status IN ' + approvalIn;
  if (level === 'adGroupAsset') { fields = 'campaign.name, campaign.status, ad_group.name, ad_group.status, ' + fields; where += ' AND ad_group.status IN ' + statusIn + ' AND campaign.status IN ' + statusIn; }
  if (level === 'campaignAsset') { fields = 'campaign.name, campaign.status, ' + fields; where += ' AND campaign.status IN ' + statusIn; }
  var rows = AdsApp.search('SELECT ' + fields + ' FROM ' + resource + ' WHERE ' + where);
  while (rows.hasNext()) {
    var r = rows.next();
    var campaign = r.campaign ? r.campaign.name : 'Account level (all campaigns)';
    if (r.campaign && !wanted(campaign)) continue;
    var p = r.asset.policySummary || {};
    out.push({
      id: r[level].resourceName, kind: level === 'adGroupAsset' ? 'Ad group asset' : level === 'campaignAsset' ? 'Campaign asset' : 'Account asset',
      campaign: campaign,
      where: level === 'adGroupAsset' ? 'ad group "' + r.adGroup.name + '"' : level === 'campaignAsset' ? 'campaign asset' : 'account asset',
      label: assetLabel(r[level].fieldType, r.asset),
      url: (r.asset.finalUrls || [])[0] || '', status: p.approvalStatus, review: p.reviewStatus, topics: p.policyTopicEntries
    });
  }
  return out;
}

/** One finding per item and policy topic that limits serving. */
function findings(it) {
  var status = enumText(it.status, APPROVAL_BY_NUMBER);
  var review = nice(enumText(it.review, REVIEW_BY_NUMBER));
  var list = (it.topics || []).map(function (t) {
    return { topic: t.topic || 'UNKNOWN', type: enumText(t.type || t.type_, TYPE_BY_NUMBER), ev: (t.evidences || []) };
  }).filter(function (t) { return !NOT_LIMITING[t.type]; });
  if (!list.length) list = [{ topic: 'NO_REASON_GIVEN', type: status === 'DISAPPROVED' ? 'PROHIBITED' : 'LIMITED', ev: [] }];
  return list.map(function (t) {
    var page = '';
    t.ev.forEach(function (e) {
      if (!page && e.destinationNotWorking && e.destinationNotWorking.expandedUrl) page = e.destinationNotWorking.expandedUrl;
    });
    return {
      key: it.id + '|' + t.topic, kind: it.kind, label: it.label, campaign: it.campaign, where: it.where,
      topic: nice(t.topic), effect: nice(t.type), status: status, review: review,
      evidence: t.ev.map(evidence).filter(String).join('; '), page: page || it.url
    };
  });
}

/** For findings that disappeared: was the item fixed, removed, or did it leave the tracked scope? */
function howEnded(rows) {
  var byRes = {}, out = {};
  rows.forEach(function (r) {
    var id = String(r[0]).split('|')[0];
    var res = id.indexOf('/adGroupAds/') > 0 ? 'ad_group_ad' : id.indexOf('/assetGroupAssets/') > 0 ? 'asset_group_asset' :
      id.indexOf('/adGroupAssets/') > 0 ? 'ad_group_asset' : id.indexOf('/campaignAssets/') > 0 ? 'campaign_asset' : 'customer_asset';
    (byRes[res] = byRes[res] || {})[id] = true;
  });
  var tracked = INCLUDE_PAUSED ? { ENABLED: true, PAUSED: true } : { ENABLED: true };
  Object.keys(byRes).forEach(function (res) {
    var ids = Object.keys(byRes[res]);
    var level = res.replace(/_([a-z])/g, function (m, c) { return c.toUpperCase(); });
    var parents = res === 'ad_group_ad' || res === 'ad_group_asset' ? ['adGroup', 'campaign'] : res === 'asset_group_asset' ? ['assetGroup', 'campaign'] :
      res === 'campaign_asset' ? ['campaign'] : [];
    var fields = [res + '.resource_name', res + '.status'];
    if (parents.indexOf('adGroup') >= 0) fields.push('ad_group.status');
    if (parents.indexOf('assetGroup') >= 0) fields.push('asset_group.status');
    if (parents.indexOf('campaign') >= 0) fields.push('campaign.status', 'campaign.name');
    var seen = {};
    for (var i = 0; i < ids.length; i += 500) {
      var chunk = ids.slice(i, i + 500);
      try {
        var q = AdsApp.search('SELECT ' + fields.join(', ') + ' FROM ' + res + " WHERE " + res + ".resource_name IN ('" + chunk.join("','") + "')");
        while (q.hasNext()) {
          var r = q.next();
          var st = [r[level].status].concat(parents.map(function (p) { return r[p].status; }));
          var how;
          if (st.indexOf('REMOVED') >= 0) how = 'Item removed';
          else if (st.some(function (s) { return !tracked[s]; })) how = 'No longer tracked (paused)';
          else if (r.campaign && !wanted(r.campaign.name)) how = 'No longer tracked (campaign filter)';
          else if (res === 'customer_asset' && CAMPAIGN_NAME_CONTAINS) how = 'No longer tracked (campaign filter)';
          else how = 'Fixed';
          seen[r[level].resourceName] = how;
        }
      } catch (e) {
        Logger.log('Could not check ' + res + ': ' + e);
        chunk.forEach(function (id) { seen[id] = 'Gone (could not check)'; });
      }
    }
    ids.forEach(function (id) { if (!seen[id]) seen[id] = 'Item removed'; });
    rows.forEach(function (r) { var id = String(r[0]).split('|')[0]; if (seen[id]) out[r[0]] = seen[id]; });
  });
  return out;
}

/** Summary tab: per policy and month, repeat offenders, how long fixes took. */
function writeSummary(ss, log, today) {
  var months = [], m = today.slice(0, 7);
  for (var i = 0; i < MONTHS_IN_SUMMARY; i++) { months.unshift(m); m = prevMonth(m + '-01'); }
  var width = Math.max(months.length + 2, 6);
  var rows = [];
  function add(cells) { var r = cells.slice(0, width); while (r.length < width) r.push(''); rows.push(r); }

  add(['Policy findings per month (a finding counts in every month it was open)']);
  add(['Policy'].concat(months).concat(['Total findings']));
  var topics = {};
  log.forEach(function (r) {
    var t = topics[r[C['Policy']]] || (topics[r[C['Policy']]] = { months: {}, total: 0 });
    t.total++;
    months.forEach(function (mo) { if (openIn(r, mo, today)) t.months[mo] = (t.months[mo] || 0) + 1; });
  });
  var names = Object.keys(topics).sort(function (a, b) { return topics[b].total - topics[a].total; });
  names.forEach(function (n) { add([n].concat(months.map(function (mo) { return topics[n].months[mo] || 0; })).concat([topics[n].total])); });
  if (!names.length) add(['No policy findings logged yet.']);
  add(['']);

  add(['How long fixes took (findings that ended as "Fixed"; findings already open on the first run are left out)']);
  add(['Policy', 'Fixed', 'Median days', 'Longest days', 'Still open', 'Open since']);
  names.forEach(function (n) {
    var fixed = log.filter(function (r) { return r[C['Policy']] === n && r[C['How it ended']] === 'Fixed' && r[C['Already open on first run']] !== 'yes'; })
      .map(function (r) { return Number(r[C['Days open']]); }).sort(function (a, b) { return a - b; });
    var still = log.filter(function (r) { return r[C['Policy']] === n && !r[C['Closed on']]; });
    var since = still.map(function (r) { return r[C['First seen']]; }).sort()[0] || '';
    add([n, fixed.length, fixed.length ? median(fixed) : '', fixed.length ? fixed[fixed.length - 1] : '', still.length, since]);
  });
  add(['']);

  add(['Repeat offenders: the same policy came back on the same item']);
  add(['Item', 'Campaign', 'Policy', 'Times', 'First seen', 'Last seen']);
  var byKey = {};
  log.forEach(function (r) { (byKey[r[0]] = byKey[r[0]] || []).push(r); });
  var repeats = Object.keys(byKey).filter(function (k) { return byKey[k].length > 1; })
    .sort(function (a, b) { return byKey[b].length - byKey[a].length; });
  repeats.forEach(function (k) {
    var l = byKey[k], last = l[l.length - 1];
    add([last[C['Item']], last[C['Campaign']], last[C['Policy']], l.length, l[0][C['First seen']], last[C['Last seen']]]);
  });
  if (!repeats.length) add(['None so far.']);
  add(['']);

  add(['Repeat landing pages: the same policy on the same page, on 2 or more items or 2 or more times']);
  add(['Landing page', 'Policy', 'Items', 'Findings', 'First seen', 'Last seen']);
  var byPage = {};
  log.forEach(function (r) {
    if (!r[C['Landing page']]) return;
    var k = r[C['Landing page']] + '|' + r[C['Policy']];
    var p = byPage[k] || (byPage[k] = { page: r[C['Landing page']], topic: r[C['Policy']], items: {}, n: 0, first: r[C['First seen']], last: r[C['Last seen']] });
    p.items[String(r[0]).split('|')[0]] = true; p.n++;
    if (r[C['First seen']] < p.first) p.first = r[C['First seen']];
    if (r[C['Last seen']] > p.last) p.last = r[C['Last seen']];
  });
  var pages = Object.keys(byPage).filter(function (k) { return byPage[k].n > 1; }).sort(function (a, b) { return byPage[b].n - byPage[a].n; });
  pages.forEach(function (k) { var p = byPage[k]; add([p.page, p.topic, Object.keys(p.items).length, p.n, p.first, p.last]); });
  if (!pages.length) add(['None so far.']);
  write(ss, 'Summary', rows, false);
}

/** The monthly email: new, fixed, removed, still open, top policies, repeats. */
function monthlyBody(account, log, month, url) {
  var c = monthCounts(log, month);
  var top = {};
  c.openRows.forEach(function (r) { top[r[C['Policy']]] = (top[r[C['Policy']]] || 0) + 1; });
  var topList = Object.keys(top).sort(function (a, b) { return top[b] - top[a]; }).slice(0, 5);
  var back = log.filter(function (r) { return r[C['First seen']].slice(0, 7) === month && Number(r[C['Occurrence']]) > 1; });
  var stillOpen = log.filter(function (r) { return !r[C['Closed on']]; });
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Policy findings on ads and assets in ' + month + ':\n\n' +
    '  New this month: ' + c.fresh + '\n' +
    '  Fixed this month: ' + c.fixed + (c.fixedDays.length ? ' (median ' + median(c.fixedDays) + ' days from first seen to fixed, over ' + c.fixedDays.length + ' that started after the script was installed)' : '') + '\n' +
    '  Ended because the item was removed: ' + c.removed + '\n' +
    '  Still open today: ' + stillOpen.length + '\n\n';
  if (topList.length) body += 'Most frequent policies in ' + month + ':\n' + topList.map(function (t) { return '  ' + t + ': ' + top[t]; }).join('\n') + '\n\n';
  if (back.length) body += 'Came back this month (the same policy on the same item again):\n' + back.slice(0, 20).map(function (r) {
    return '  ' + r[C['Item']] + ', ' + r[C['Campaign']] + ': ' + r[C['Policy']] + ' (time ' + r[C['Occurrence']] + ')';
  }).join('\n') + '\n\n';
  if (stillOpen.length) body += 'Open the longest:\n' + stillOpen.sort(function (a, b) { return a[C['First seen']] < b[C['First seen']] ? -1 : 1; })
    .slice(0, 10).map(function (r) {
      return '  ' + r[C['Item']] + ', ' + r[C['Campaign']] + ': ' + r[C['Policy']] + ', since ' + r[C['First seen']] +
        (r[C['Already open on first run']] === 'yes' ? ' or earlier' : '');
    }).join('\n') + '\n\n';
  body += 'Full log and summary: ' + url + '\n' +
    'For a daily alert when something gets disapproved: ' + ALERT_URL + '\n' +
    'Google help on fixing and appeals: ' + HELP_URL + '\n' +
    'Script by kampaio.com';
  return body;
}

function monthCounts(log, month) {
  var out = { fresh: 0, fixed: 0, removed: 0, fixedDays: [], openRows: [] };
  log.forEach(function (r) {
    if (r[C['First seen']].slice(0, 7) === month && r[C['Already open on first run']] !== 'yes') out.fresh++;
    var closedIn = String(r[C['Closed on']]).slice(0, 7) === month;
    if (closedIn && r[C['How it ended']] === 'Fixed') {
      out.fixed++;
      if (r[C['Already open on first run']] !== 'yes') out.fixedDays.push(Number(r[C['Days open']]));
    }
    if (closedIn && r[C['How it ended']] === 'Item removed') out.removed++;
    if (openIn(r, month, '9999-12-31')) out.openRows.push(r);
  });
  out.fixedDays.sort(function (a, b) { return a - b; });
  return out;
}

/** True when the finding was open on at least one day of the month. */
function openIn(r, month, today) {
  var end = r[C['Closed on']] || today;
  return r[C['First seen']].slice(0, 7) <= month && end.slice(0, 7) >= month;
}

function saveDaily(ss, tz, row) {
  var head = ['Date', 'Open findings', 'Disapproved', 'Limited', 'New', 'Closed'];
  var sh = ss.getSheetByName('Daily') || ss.insertSheet('Daily');
  sh.getRange('A:A').setNumberFormat('@');
  var old = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, head.length).getValues() : [];
  old = old.filter(function (r) { return asDate(r[0], tz) !== row[0]; }).map(function (r) { r[0] = asDate(r[0], tz); return r; });
  old.push(row);
  sh.clear();
  sh.getRange('A:A').setNumberFormat('@');
  sh.getRange(1, 1, old.length + 1, head.length).setValues([head].concat(old));
  sh.setFrozenRows(1);
}

function readState(ss) {
  var sh = ss.getSheetByName('State');
  if (!sh || sh.getLastRow() < 2) return { started: false, lastEmail: '' };
  var v = sh.getRange(2, 1, 1, 2).getValues()[0];
  return { started: true, lastEmail: String(v[1] || '') };
}

function saveState(ss, lastEmail) {
  var sh = ss.getSheetByName('State') || ss.insertSheet('State');
  sh.getRange('B:B').setNumberFormat('@');
  sh.getRange(1, 1, 2, 2).setValues([['Started', 'Last monthly email (month)'], ['yes', lastEmail]]);
}

/** "Sitelink "Free delivery" (id 123)", or "Youtube video, id 456" when the asset has no text. */
function assetLabel(fieldType, a) {
  var t = (a.textAsset && a.textAsset.text) || (a.sitelinkAsset && a.sitelinkAsset.linkText) ||
    (a.calloutAsset && a.calloutAsset.calloutText) || (a.structuredSnippetAsset && a.structuredSnippetAsset.header) || a.name;
  return nice(fieldType || a.type) + (t ? ' "' + t + '" (id ' + a.id + ')' : ', id ' + a.id);
}

function evidence(e) {
  if (e.textList && e.textList.texts) return 'text "' + e.textList.texts.join('", "') + '"';
  if (e.websiteList && e.websiteList.websites) return 'website ' + e.websiteList.websites.join(', ');
  if (e.destinationTextList && e.destinationTextList.destinationTexts) return 'on the landing page "' + e.destinationTextList.destinationTexts.join('", "') + '"';
  if (e.destinationNotWorking) {
    var d = e.destinationNotWorking;
    return (d.expandedUrl || 'landing page') + ' did not load' +
      (d.httpErrorCode ? ' (HTTP ' + d.httpErrorCode + ')' : d.dnsErrorType ? ' (' + nice(d.dnsErrorType).toLowerCase() + ')' : '') +
      (d.device ? ' on ' + nice(d.device).toLowerCase() : '');
  }
  if (e.destinationMismatch && e.destinationMismatch.urlTypes) return 'URLs do not match: ' + e.destinationMismatch.urlTypes.map(nice).join(', ').toLowerCase();
  if (e.languageCode) return 'language ' + e.languageCode;
  return '';
}

function enumText(v, map) {
  if (v === undefined || v === null || v === '') return 'UNSPECIFIED';
  return typeof v === 'number' || /^\d+$/.test(String(v)) ? (map[Number(v)] || 'UNKNOWN') : String(v);
}

/** "TRADEMARKS_IN_AD_TEXT" -> "Trademarks in ad text" */
function nice(s) {
  if (!s) return 'unknown';
  var t = String(s).toLowerCase().replace(/_/g, ' ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function wanted(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) === -1) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) !== -1) return false;
  return true;
}

function prevMonth(dateStr) {
  var y = Number(dateStr.slice(0, 4)), m = Number(dateStr.slice(5, 7)) - 1;
  if (m === 0) { y--; m = 12; }
  return y + '-' + (m < 10 ? '0' : '') + m;
}

function days(from, to) {
  return Math.round((Date.parse(to + 'T00:00:00Z') - Date.parse(from + 'T00:00:00Z')) / DAY);
}

function median(sorted) {
  var n = sorted.length;
  return n % 2 ? sorted[(n - 1) / 2] : Math.round((sorted[n / 2 - 1] + sorted[n / 2]) / 2 * 10) / 10;
}

function asDate(v, tz) {
  return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v || '');
}

function write(ss, name, data, frozen) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.clear();
  var w = data[0].length;
  sh.getRange(1, 1, data.length, w).setValues(data.map(function (r) { var x = r.slice(0, w); while (x.length < w) x.push(''); return x; }));
  if (frozen) sh.setFrozenRows(1);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}
