/**
 * New vs Returning Customers: a free Google Ads script by kampaio.com
 *
 * What it does: for every campaign that spent money or got conversions in
 * the last 30 days it splits conversions and conversion value into new
 * customers, returning customers and Unknown (Google's "New vs. returning
 * customers" segment), and writes them to a Google Sheet with the share of
 * new customers and the cost per new-customer conversion. A "Summary" tab
 * adds the account up. Optionally it emails you the campaigns where
 * returning customers bring a large share of the conversions.
 *
 * When there is data: Google fills the segment only for purchase
 * conversions, after a customer acquisition goal is active, from your
 * customer lists, the new_customer value in your tag or Google's own
 * detection. Without that, most conversions are Unknown. The script then
 * says so in the sheet and never shows "0 new customers".
 *
 * Cost: Google does not split cost by new and returning customers in this
 * segment. "Cost per new-customer conversion" here = ALL the campaign's
 * cost / new-customer conversions. It is not Google's CAC column and it
 * is never a share of cost guessed by the script.
 *
 * What it changes in your account: nothing. It only reads stats, writes to
 * a spreadsheet and sends an email. Safe to run with "Preview".
 *
 * Install: Tools > Bulk actions > Scripts > + > paste > Authorize > Preview.
 * Schedule: Weekly or Monthly.
 */

// ---- Settings: edit these ----
var SPREADSHEET_URL = '';             // leave empty on the first run: a new spreadsheet is created, its link is in the Logs. Then paste it here.
var EMAIL = '';                       // where to send the flags (comma-separate several); empty = no email, sheet only
var DAYS = 30;                        // how many days to add up, ending yesterday
var MIN_LABELLED = 0.5;               // a campaign needs at least 50% of its conversions labelled new or returning to get a share of new customers; rule of thumb, not a Google number
var RETURNING_ALERT = 0.3;            // flag when returning customers bring at least 30% of the labelled conversions; rule of thumb, not a Google number
var MIN_CONVERSIONS = 10;             // a campaign needs at least this many labelled conversions to be flagged; rule of thumb, not a Google number
var CAMPAIGN_NAME_CONTAINS = '';      // only campaigns whose name contains this text; empty = all
var CAMPAIGN_NAME_DOES_NOT_CONTAIN = ''; // skip campaigns whose name contains this text; empty = skip none
// ------------------------------

function main() {
  var account = AdsApp.currentAccount();
  var tz = account.getTimeZone();
  var cur = account.getCurrencyCode();
  var DAY = 24 * 60 * 60 * 1000;
  var now = new Date();
  var from = Utilities.formatDate(new Date(now.getTime() - DAYS * DAY), tz, 'yyyy-MM-dd');
  var to = Utilities.formatDate(new Date(now.getTime() - DAY), tz, 'yyyy-MM-dd');
  var head = 'Account ' + account.getName() + ', ' + from + ' to ' + to + ' (' + DAYS + ' days), ' + cur;
  var where = " WHERE campaign.status IN ('ENABLED', 'PAUSED') AND segments.date BETWEEN '" + from + "' AND '" + to + "'";

  // 1. Cost and total conversions per campaign. Cost cannot be selected together with the customer segment.
  var camps = {}, rowsCost = 0, rowsSeg = 0;
  var rows = AdsApp.search(
    'SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, campaign.bidding_strategy_type, ' +
    'metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM campaign' + where + ' AND metrics.cost_micros > 0');
  while (rows.hasNext()) {
    var r = rows.next();
    if (!wanted(r.campaign.name)) continue;
    var c = camp(camps, r.campaign);
    c.cost += (Number(r.metrics.costMicros) || 0) / 1e6;
    c.conv += Number(r.metrics.conversions) || 0;
    c.value += Number(r.metrics.conversionsValue) || 0;
    c.totalRead = true;
    rowsCost++;
  }

  // 2. Conversions and value split by new vs returning customers.
  rows = AdsApp.search(
    'SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type, segments.new_versus_returning_customers, ' +
    'metrics.conversions, metrics.conversions_value FROM campaign' + where);
  while (rows.hasNext()) {
    var s = rows.next();
    if (!wanted(s.campaign.name)) continue;
    var c2 = camp(camps, s.campaign);
    var type = bucket(s.segments.newVersusReturningCustomers);
    var cv = Number(s.metrics.conversions) || 0, vv = Number(s.metrics.conversionsValue) || 0;
    c2[type].conv += cv;
    c2[type].value += vv;
    if (!c2.totalRead) { c2.segConv += cv; c2.segValue += vv; }   // no cost in the period: totals come from the segments
    rowsSeg++;
  }

  var list = Object.keys(camps).map(function (id) { return finish(camps[id]); })
    .filter(function (c) { return c.cost > 0 || c.conv > 0; });
  if (!list.length) {
    Logger.log('No campaign with cost or conversions from ' + from + ' to ' + to + ' in the campaigns read. Nothing saved.');
    return;
  }
  list.sort(function (a, b) { return b.cost - a.cost; });

  // Account totals.
  var tot = { cost: 0, conv: 0, value: 0, NEW: blank0(), RETURNING: blank0(), UNKNOWN: blank0() };
  var lab = { cost: 0, conv: 0, value: 0, NEW: blank0(), RETURNING: blank0(), UNKNOWN: blank0(), n: 0 };
  list.forEach(function (c) {
    addTo(tot, c);
    if (c.status === 'OK' || c.status === 'FLAG') { addTo(lab, c); lab.n++; }
  });
  var unkShare = tot.conv ? tot.UNKNOWN.conv / tot.conv : 0;
  var noData = tot.conv > 0 && (tot.NEW.conv + tot.RETURNING.conv) < 0.005;
  var note = noData
    ? 'No new vs returning data: all ' + r2(tot.conv) + ' conversions are Unknown. This does NOT mean 0 new customers. ' +
      'Google fills this segment only for purchases, after a customer acquisition goal is active (customer lists, the new_customer tag value or Google detection).'
    : 'Unknown: ' + pct(unkShare) + ' of all conversions. Campaigns where under ' + pct(MIN_LABELLED) + ' of conversions are labelled get no share of new customers.';

  var W = 17;
  var campRows = [[head].concat(blanks(W - 1)),
    ['Nothing was changed in the account. "Cost per new-customer conversion" = ALL campaign cost / new-customer conversions (Google does not split cost by customer type here).'].concat(blanks(W - 1)),
    [note].concat(blanks(W - 1)),
    ['Campaign', 'Type', 'Campaign status', 'Bid strategy', 'Cost', 'Conversions', 'Conv. value', 'New customers (conv.)', 'Returning (conv.)',
      'Unknown (conv.)', 'Labelled share', 'Share of new (of labelled)', 'New customers value', 'Returning value', 'Cost per conversion',
      'Cost per new-customer conversion', 'Status']];
  var flags = [];
  list.forEach(function (c) {
    var shown = c.status === 'OK' || c.status === 'FLAG';
    var nd = c.conv >= 0.005 && c.NEW.conv + c.RETURNING.conv < 0.005;   // all Unknown: write "no data", not 0
    campRows.push([c.name, c.channel, c.campStatus, c.strategy, r2(c.cost), r2(c.conv), r2(c.value),
      nd ? 'no data' : r2(c.NEW.conv), nd ? 'no data' : r2(c.RETURNING.conv), r2(c.UNKNOWN.conv), c.conv ? pct(c.labelled) : '',
      shown ? pct(c.newShare) : '', nd ? 'no data' : r2(c.NEW.value), nd ? 'no data' : r2(c.RETURNING.value),
      c.conv && c.cost ? r2(c.cost / c.conv) : '', shown && c.NEW.conv > 0 ? r2(c.cost / c.NEW.conv) : '', c.text]);
    if (c.status === 'FLAG') flags.push(c);
  });

  var sumRows = [[head].concat(blanks(5)),
    [note].concat(blanks(5)),
    ['Campaigns: ' + list.length + ' (' + lab.n + ' with enough labelled conversions). Rows read: ' + rowsCost + ' cost, ' + rowsSeg + ' segment.'].concat(blanks(5)),
    ['Customer type', 'Conversions', 'Share of conversions', 'Conv. value', 'Share of value', 'Note']];
  [['NEW', 'New customers'], ['RETURNING', 'Returning customers'], ['UNKNOWN', 'Unknown']].forEach(function (t) {
    var nd = noData && t[0] !== 'UNKNOWN';
    sumRows.push([t[1], nd ? 'no data' : r2(tot[t[0]].conv), nd ? '' : (tot.conv ? pct(tot[t[0]].conv / tot.conv) : ''),
      nd ? 'no data' : r2(tot[t[0]].value), nd ? '' : (tot.value ? pct(tot[t[0]].value / tot.value) : ''),
      t[0] === 'UNKNOWN' ? 'not identified as new or returning, or not a purchase' : (t[0] === 'NEW' ? 'includes new with high lifetime value' : '')]);
  });
  sumRows.push(['All', r2(tot.conv), '', r2(tot.value), '', 'cost ' + r2(tot.cost)]);
  sumRows.push([''].concat(blanks(5)));
  if (lab.n) {
    var labConv = lab.NEW.conv + lab.RETURNING.conv;
    sumRows.push(['Only the ' + lab.n + ' campaigns with enough labelled conversions:'].concat(blanks(5)));
    sumRows.push(['Share of new (of labelled)', labConv ? pct(lab.NEW.conv / labConv) : '', '', '', '', '']);
    sumRows.push(['Cost per new-customer conversion', lab.NEW.conv ? r2(lab.cost / lab.NEW.conv) : '', '', '', '', 'all cost of these campaigns / their new-customer conversions']);
    sumRows.push(['Cost per conversion', lab.conv ? r2(lab.cost / lab.conv) : '', '', '', '', '']);
  } else {
    sumRows.push(['No campaign has enough labelled conversions to show a share of new customers.'].concat(blanks(5)));
  }

  var ss = SPREADSHEET_URL
    ? SpreadsheetApp.openByUrl(SPREADSHEET_URL)
    : SpreadsheetApp.create('New vs returning customers: ' + account.getName());
  write(ss, 'Summary', sumRows);
  write(ss, 'By campaign', campRows);

  Logger.log(head);
  Logger.log(sumRows[2][0]);
  Logger.log(note);
  Logger.log('Flags: ' + flags.length + '.');
  Logger.log('Spreadsheet: ' + ss.getUrl());
  if (!flags.length) {
    Logger.log(noData ? 'No email: there is no new vs returning data to judge.' : 'OK: no campaign where returning customers bring ' + pct(RETURNING_ALERT) + '+ of the labelled conversions.');
    return;
  }
  flags.sort(function (a, b) { return b.cost - a.cost; });
  var body = head + '\n\nCampaigns where returning customers bring ' + pct(RETURNING_ALERT) + '+ of the labelled conversions:\n' +
    flags.slice(0, 20).map(function (c) {
      return '  ' + c.name + ': ' + r2(c.RETURNING.conv) + ' returning, ' + r2(c.NEW.conv) + ' new (' + pct(1 - c.newShare) + ' returning), ' +
        r2(c.UNKNOWN.conv) + ' Unknown; cost ' + cur + ' ' + r2(c.cost) + ', cost per new-customer conversion ' +
        (c.NEW.conv > 0 ? cur + ' ' + r2(c.cost / c.NEW.conv) : 'none (no new customers)');
    }).join('\n') + (flags.length > 20 ? '\n  ... and ' + (flags.length - 20) + ' more in the sheet' : '') +
    '\n\nNothing was changed. A high ROAS here may come from people who already buy from you. Cost per new-customer conversion uses all the campaign\'s cost.' +
    '\nSheet: ' + ss.getUrl() + '\nScript by kampaio.com';
  Logger.log(body);
  if (EMAIL) MailApp.sendEmail(EMAIL, 'New vs returning: ' + flags.length + (flags.length > 1 ? ' campaigns' : ' campaign') + ' mostly returning customers in ' + account.getName(), body);
}

/** NEW and NEW_AND_HIGH_LTV are new customers; UNKNOWN, UNSPECIFIED and anything else are Unknown. */
function bucket(v) {
  var s = String(v);
  if (s === 'NEW' || s === 'NEW_AND_HIGH_LTV') return 'NEW';
  if (s === 'RETURNING') return 'RETURNING';
  return 'UNKNOWN';
}

function camp(camps, rc) {
  var id = String(rc.id);
  return camps[id] || (camps[id] = { id: id, name: String(rc.name), channel: String(rc.advertisingChannelType),
    campStatus: String(rc.status), strategy: rc.biddingStrategyType ? String(rc.biddingStrategyType) : '', cost: 0, conv: 0, value: 0,
    segConv: 0, segValue: 0, totalRead: false, NEW: blank0(), RETURNING: blank0(), UNKNOWN: blank0() });
}

/** Unknown = everything not labelled new or returning, so the three always add up to the campaign total. */
function finish(c) {
  if (!c.totalRead) { c.conv = c.segConv; c.value = c.segValue; }
  var known = c.NEW.conv + c.RETURNING.conv, knownV = c.NEW.value + c.RETURNING.value;
  c.UNKNOWN.conv = Math.max(0, c.conv - known);
  c.UNKNOWN.value = Math.max(0, c.value - knownV);
  c.labelled = c.conv ? Math.min(1, known / c.conv) : 0;
  c.newShare = known ? c.NEW.conv / known : 0;
  if (c.conv < 0.005) { c.status = 'NONE'; c.text = 'No conversions'; }
  else if (known < 0.005) { c.status = 'UNKNOWN'; c.text = 'All Unknown: no new vs returning data (not 0 new customers)'; }
  else if (c.labelled < MIN_LABELLED) { c.status = 'UNKNOWN'; c.text = 'Mostly Unknown (' + pct(1 - c.labelled) + '): share of new not shown'; }
  else if (known >= MIN_CONVERSIONS && 1 - c.newShare >= RETURNING_ALERT) { c.status = 'FLAG'; c.text = 'Returning ' + pct(1 - c.newShare) + ' of labelled'; }
  else { c.status = 'OK'; c.text = known < MIN_CONVERSIONS ? 'OK (few labelled conversions)' : 'OK'; }
  return c;
}

function addTo(t, c) {
  t.cost += c.cost; t.conv += c.conv; t.value += c.value;
  ['NEW', 'RETURNING', 'UNKNOWN'].forEach(function (k) { t[k].conv += c[k].conv; t[k].value += c[k].value; });
}
function blank0() { return { conv: 0, value: 0 }; }
function blanks(n) { var a = []; for (var i = 0; i < n; i++) a.push(''); return a; }
function pct(x) { return Math.round(x * 100) + '%'; }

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
