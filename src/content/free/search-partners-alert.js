/**
 * Search Partners Alert: a free Google Ads script by kampaio.com
 *
 * What it does: for every enabled Search and Shopping campaign, compares
 * Google Search with Search partners over the last N days: cost, clicks,
 * CTR, CPC, conversions, CPA, ROAS and the share of cost that went to
 * Search partners. It also reads whether the campaign has Search partners
 * switched on. You get an email when Search partners spent at least
 * MIN_PARTNER_COST and either brought 0 conversions, or their CPA is
 * CPA_RATIO times the Google Search CPA (or worse), or their ROAS is
 * ROAS_RATIO times lower than on Google Search (or worse).
 * Performance Max campaigns are compared too (INCLUDE_PMAX), but they have
 * no "Include Google search partners" checkbox, so the email marks them apart.
 *
 * What it changes in your account: nothing. It only reads reports and
 * sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly.
 */

// ---- Settings: edit these ----
var EMAIL = 'you@example.com';        // where to send the alert (comma-separate several); empty = Logs only
var DAYS = 30;                        // the last N days, ending yesterday
var INCLUDE_SHOPPING = true;          // true = Shopping campaigns too; false = Search campaigns only
var INCLUDE_PMAX = true;              // true = Performance Max too (no on/off checkbox for Search partners there, see the page)
var MIN_PARTNER_COST = 20;            // a campaign is judged only when Search partners spent at least this (account currency); rule of thumb, not a Google number
var CPA_RATIO = 1.5;                  // alert when the Search partners CPA is this many times the Google Search CPA or more (1.5 = 50% higher); rule of thumb, not a Google number
var ROAS_RATIO = 1.5;                 // alert when the Google Search ROAS is this many times the Search partners ROAS or more (1.5 = partners a third lower); rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

var CHANNEL = { SEARCH: 'Search', SHOPPING: 'Shopping', PERFORMANCE_MAX: 'Performance Max' };

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var types = ['SEARCH'];
  if (INCLUDE_SHOPPING) types.push('SHOPPING');
  if (INCLUDE_PMAX) types.push('PERFORMANCE_MAX');
  var scope = types.map(function (t) { return CHANNEL[t]; }).join(', ');

  // 1. Enabled campaigns, split by network: Google Search and Search partners only.
  var camps = {}; // campaign id -> { google, partners }
  var rows = AdsApp.search(
    "SELECT campaign.id, campaign.name, campaign.advertising_channel_type, campaign.status, " +
    "campaign.network_settings.target_search_network, segments.ad_network_type, metrics.impressions, metrics.clicks, " +
    "metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign " +
    "WHERE campaign.advertising_channel_type IN ('" + types.join("','") + "') AND campaign.status = 'ENABLED' " +
    "AND segments.ad_network_type IN ('SEARCH','SEARCH_PARTNERS') " +
    "AND segments.date BETWEEN '" + from + "' AND '" + to + "' AND metrics.impressions > 0");
  var rowCount = 0;
  while (rows.hasNext()) {
    var r = rows.next();
    if (!keep(r.campaign.name)) continue;
    rowCount++;
    var id = String(r.campaign.id);
    var c = camps[id] || (camps[id] = {
      name: String(r.campaign.name), channel: channel(r.campaign.advertisingChannelType),
      partnersOn: r.campaign.networkSettings ? r.campaign.networkSettings.targetSearchNetwork === true ||
        String(r.campaign.networkSettings.targetSearchNetwork) === 'true' : false,
      google: zero(), partners: zero()
    });
    var net = String(r.segments.adNetworkType);
    addTo(net === 'SEARCH_PARTNERS' || net === '3' ? c.partners : c.google, r.metrics);
  }
  var list = values(camps);
  Logger.log('Period ' + from + ' to ' + to + ' (' + scope + ', enabled). Campaigns: ' + list.length + '. Rows read: ' + rowCount + '.');
  if (!list.length) {
    Logger.log('No enabled campaigns with impressions on Google Search in this period: nothing to compare. No email.');
    return;
  }

  // 2. Judge each campaign: partners must have spent MIN_PARTNER_COST; then 0 conversions, CPA or ROAS.
  list.forEach(function (x) {
    x.share = x.google.cost + x.partners.cost > 0 ? x.partners.cost / (x.google.cost + x.partners.cost) : 0;
    x.reasons = [];
    if (x.partners.cost < MIN_PARTNER_COST) return;
    var g = x.google, p = x.partners;
    if (p.conv === 0) {
      x.reasons.push('0 conversions from ' + cur + ' ' + r2(p.cost));
    } else {
      if (g.conv > 0 && p.cost / p.conv >= CPA_RATIO * (g.cost / g.conv)) {
        x.reasons.push('CPA ' + r2((p.cost / p.conv) / (g.cost / g.conv)) + 'x the Google Search CPA');
      }
      if (g.value > 0 && g.cost > 0) {
        var gRoas = g.value / g.cost, pRoas = p.value / p.cost;
        if (gRoas >= ROAS_RATIO * pRoas) {
          x.reasons.push(pRoas > 0 ? 'ROAS ' + r2(gRoas / pRoas) + 'x lower than on Google Search' : 'no conversion value on Search partners');
        }
      }
    }
  });
  list.sort(function (a, b) { return b.partners.cost - a.partners.cost; });

  list.forEach(function (x) {
    Logger.log(x.name + ' (' + x.channel + ', Search partners ' + (x.channel === CHANNEL.PERFORMANCE_MAX ? 'no checkbox' : x.partnersOn ? 'on' : 'off') +
      '): Google Search ' + stats(x.google, cur) + ' | Search partners ' + stats(x.partners, cur) + ' | partners share of cost ' + pct(x.share) +
      (x.reasons.length ? ' | ALERT: ' + x.reasons.join('; ') : x.partners.cost < MIN_PARTNER_COST ? ' | below ' + cur + ' ' + MIN_PARTNER_COST + ', not judged' : ' | OK'));
  });

  var off = list.filter(function (x) { return x.channel !== CHANNEL.PERFORMANCE_MAX && !x.partnersOn; });
  var flagged = list.filter(function (x) { return x.reasons.length; });
  if (!flagged.length) {
    Logger.log('OK: no campaign where Search partners spent ' + cur + ' ' + MIN_PARTNER_COST + '+ and did worse than Google Search by the settings. ' +
      off.length + ' Search/Shopping campaign(s) have Search partners off. No email.');
    return;
  }

  // 3. Email: campaigns you can switch off first, Performance Max apart.
  var canSwitch = flagged.filter(function (x) { return x.channel !== CHANNEL.PERFORMANCE_MAX; });
  var pmax = flagged.filter(function (x) { return x.channel === CHANNEL.PERFORMANCE_MAX; });
  var block = function (x) {
    return '  ' + x.name + ' (' + x.channel + '): ' + x.reasons.join('; ') + '\n' +
      '    Google Search:   ' + stats(x.google, cur) + '\n' +
      '    Search partners: ' + stats(x.partners, cur) + '\n' +
      '    Search partners share of cost: ' + pct(x.share);
  };
  var body = 'Account: ' + account.getName() + ' (' + account.getCustomerId() + ')\n' +
    'Period: ' + from + ' to ' + to + ', enabled ' + scope + ' campaigns.\n' +
    'Rule: Search partners spent ' + cur + ' ' + MIN_PARTNER_COST + '+ and brought 0 conversions, or a CPA ' + CPA_RATIO +
    'x the Google Search CPA or more, or a ROAS ' + ROAS_RATIO + 'x lower or more.\n\n' +
    (canSwitch.length
      ? 'Search and Shopping campaigns (you can turn Search partners off in the campaign settings, Networks):\n' +
        canSwitch.map(block).join('\n\n') + '\n\n'
      : '') +
    (pmax.length
      ? 'Performance Max campaigns (no "Include Google search partners" checkbox; see the page for what you can do):\n' +
        pmax.map(block).join('\n\n') + '\n\n'
      : '') +
    'Small numbers swing: check the number of Search partners conversions before you act.\n' +
    'Nothing was changed in the account.\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) {
    MailApp.sendEmail(EMAIL, 'Search partners did worse than Google Search in ' + flagged.length + ' campaign(s): ' + account.getName(), body);
  }
}

function zero() {
  return { impr: 0, clicks: 0, cost: 0, conv: 0, value: 0 };
}

function addTo(t, m) {
  t.impr += Number(m.impressions);
  t.clicks += Number(m.clicks);
  t.cost += Number(m.costMicros) / 1e6;
  t.conv += Number(m.conversions);
  t.value += Number(m.conversionsValue);
}

/** One side as text: cost, clicks, CTR, CPC, conversions, CPA, ROAS. */
function stats(s, cur) {
  return 'cost ' + cur + ' ' + r2(s.cost) + ', ' + s.clicks + ' clicks, CTR ' + (s.impr ? pct(s.clicks / s.impr) : '-') +
    ', CPC ' + (s.clicks ? r2(s.cost / s.clicks) : '-') + ', ' + r2(s.conv) + ' conv., CPA ' + (s.conv ? r2(s.cost / s.conv) : '-') +
    ', ROAS ' + (s.cost ? r2(s.value / s.cost) : '-');
}

function channel(t) {
  var s = String(t);
  if (s === 'SHOPPING' || s === '4') return CHANNEL.SHOPPING;
  if (s === 'PERFORMANCE_MAX' || s === '10') return CHANNEL.PERFORMANCE_MAX;
  return CHANNEL.SEARCH;
}

function keep(name) {
  var n = String(name).toLowerCase();
  if (CAMPAIGN_NAME_CONTAINS && n.indexOf(CAMPAIGN_NAME_CONTAINS.toLowerCase()) < 0) return false;
  if (CAMPAIGN_NAME_DOES_NOT_CONTAIN && n.indexOf(CAMPAIGN_NAME_DOES_NOT_CONTAIN.toLowerCase()) >= 0) return false;
  return true;
}

function values(map) {
  return Object.keys(map).map(function (k) { return map[k]; });
}

function pct(x) {
  return Math.round(x * 1000) / 10 + '%';
}

function r2(x) {
  return Math.round(x * 100) / 100;
}
