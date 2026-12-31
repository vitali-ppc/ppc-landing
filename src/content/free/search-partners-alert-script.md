# Search Partners Alert: a free Google Ads script that emails you when Search partners do worse than Google Search

Search campaigns include Google search partners by default: sites outside Google that show your search ads and charge you per click. In the interface their results hide in one campaign total unless you segment the report by network. This script splits every enabled Search, Shopping and Performance Max campaign into Google Search and Search partners, puts the two side by side and emails you when Search partners spent real money and brought no conversions, a much higher CPA or a much lower ROAS.

- **What it compares:** per campaign over the last 30 days, for Google Search and for Search partners: cost, clicks, CTR, CPC, conversions, CPA, ROAS, and the share of the campaign's search cost that went to Search partners. It also reads whether the campaign has Search partners switched on.
- **When it emails:** Search partners spent at least 20 (account currency) and brought 0 conversions, or their CPA is 1.5 times the Google Search CPA or more, or their ROAS is 1.5 times lower or more.
- **Which campaigns:** enabled Search and Shopping campaigns, where you can switch Search partners off. Performance Max is compared too, but it has no "Include Google search partners" checkbox, so the email lists it in its own section.
- **What it changes:** nothing. It reads campaign stats and sends one email. It never switches Search partners off for you.
- **Time to set up:** 5 minutes.

**How it differs from the other free scripts.** [PMax Channel Split](/free/pmax-channel-split-script) covers Performance Max only and spreads its cost over all channels (Google Search, Search partners, Display, YouTube, Discover, Gmail, Maps) in a sheet; it flags any channel that spent without converting. This script covers Search and Shopping campaigns first, where Search partners are a setting you can turn off, and compares only two networks head to head with a CPA and ROAS ratio. [Unknown Search Terms Share](/free/unknown-search-terms-share-script) also adds up Google Search and Search partners, but as one total, to measure what the search terms report hides; it does not judge either network.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Search Partners Alert" and paste the code below.
3. Put your email in `EMAIL` at the top.
4. Click **Authorize now**, then **Preview**. The Logs show one line per campaign with both networks side by side, and "OK" or "ALERT".
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `search-partners-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the alert goes; several addresses separated by commas; empty = Logs only |
| DAYS | 30 | the last N days, ending yesterday |
| INCLUDE_SHOPPING | true | Shopping campaigns too; false = Search campaigns only |
| INCLUDE_PMAX | true | Performance Max too, in its own section of the email |
| MIN_PARTNER_COST | 20 | a campaign is judged only when Search partners spent at least this in the period (account currency) |
| CPA_RATIO | 1.5 | alert when the Search partners CPA is this many times the Google Search CPA or more |
| ROAS_RATIO | 1.5 | alert when the Google Search ROAS is this many times the Search partners ROAS or more |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

`DAYS`, `MIN_PARTNER_COST`, `CPA_RATIO` and `ROAS_RATIO` are a **rule of thumb**, not a Google number. Google publishes no "acceptable" gap between the two networks. Search partners often get few conversions, so a small `MIN_PARTNER_COST` gives alerts built on one or two conversions; raise it in big accounts.

## How it counts

- **One query.** The campaign report, enabled campaigns only, split by `segments.ad_network_type`, limited to `SEARCH` (Google Search) and `SEARCH_PARTNERS`. Display, YouTube and the other networks are not read.
- **Switched on or off.** `campaign.network_settings.target_search_network` is the campaign setting "Include Google search partners". The Logs show "on" or "off" for Search and Shopping, and "no checkbox" for Performance Max.
- **CPA** = cost / conversions, **ROAS** = conversion value / cost, **CTR** = clicks / impressions, **CPC** = cost / clicks, each per network.
- **Which rule applies.** With 0 Search partners conversions, the alert is "0 conversions". Otherwise the CPA rule needs conversions on Google Search, and the ROAS rule needs conversion value on Google Search; a lead account without values is judged by CPA only. When Google Search has no conversions but Search partners do, there is nothing worse to report.
- **Conversions are the "Conversions" column**, by date of the click.

## What the email shows

- One block per flagged campaign: the reason (for example "CPA 2.5x the Google Search CPA"), then the Google Search line and the Search partners line with cost, clicks, CTR, CPC, conversions, CPA and ROAS, and the Search partners share of cost.
- Search and Shopping campaigns first, under "you can turn Search partners off". Performance Max campaigns after them, in their own section.
- No email when nothing is flagged; the Logs say "OK" and how many Search and Shopping campaigns have Search partners off.

## When you get an alert

1. **Check how many conversions it rests on.** Two Search partners conversions against twenty on Google Search is a weak signal. Wait one more week, or use a longer `DAYS`, before you act.
2. **Search and Shopping: switch Search partners off for that campaign.** Campaigns, hover over the campaign, click the gear icon, open **Networks**, uncheck **Include Google search partners**, **Save**. Google's Help gives these steps on the page "About the Google Search Network". It is a per-campaign setting, so the other campaigns keep it.
3. **Or keep them and watch.** Search partners are often cheaper per click. If their CPA is close to Google Search and they add conversions you would not get otherwise, the alert threshold may simply be too strict for that campaign.
4. **Performance Max: there is no on/off checkbox.** Google's Help page on Performance Max describes channel prioritization instead: Search partners and the Google Display Network can get separate priority tiers and an optional daily budget. That is the lever for Performance Max. Google also lists, for Performance Max only, the partner sites where your ads ran, so you can see which sites the money went to.
5. **After switching off, compare the Google Search line** a few weeks later: conversions should not fall by more than Search partners brought.

## Limits

- **Small numbers.** Search partners usually get a small part of the traffic. On the account we tested, the biggest campaign sent 1.6% of its search cost to Search partners. With few conversions the CPA and ROAS of Search partners swing from week to week; the email reminds you of that.
- **Enabled campaigns only.** A paused campaign is not read, even if it spent in the period.
- **Performance Max:** compared, never with advice to switch off. Whether your account can exclude Search partners in Performance Max is not something the API shows; Google's Help describes priority tiers and budgets, not an opt-out.
- **No sheet.** The full comparison is in the Logs; the email lists only flagged campaigns.
- Only Search, Shopping and (optional) Performance Max. Smart, Demand Gen and other types are not read.
- One account at a time. It does not run at manager account (MCC) level.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| What Search partners are | [Search partners: Definition](https://support.google.com/google-ads/answer/2616017?hl=en) | "Sites in the Search Network that partner with Google to show ads." |
| On by default; how to turn off | [About the Google Search Network](https://support.google.com/google-ads/answer/1722047?hl=en) | "When you create a campaign for the Search Network, search partners are included by default."; steps: gear icon, Networks, "Include Google search partners", Save |
| Site list only in Performance Max | same page | Google Ads "doesn't provide information detailing the website where your ad was shown" unless "you are running a Performance Max campaign" |
| Search and Shopping have the setting | [View or change campaign network settings, Google Ads Editor](https://support.google.com/google-ads/editor/answer/48538?hl=en) | for Search and Shopping campaigns: "Enable or disable "Include search partners"" |
| Performance Max: priority tiers, not a checkbox | [About Performance Max campaigns](https://support.google.com/google-ads/answer/10724817?hl=en) | "Search partners and the Google Display Network can be configured with separate priority tiers" (with an optional daily budget) |
| `campaign.network_settings.target_search_network` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Whether ads will be served on sites in the Google Search Partners Network (requires target_google_search to also be true)." |
| Not `target_partner_search_network` | [Campaign.NetworkSettings, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/Campaign.NetworkSettings) | "This does not control whether ads will be served on Google Search Partners Network; use target_search_network for that instead." |
| `segments.ad_network_type` values | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Ad network type."; values include SEARCH, SEARCH_PARTNERS, CONTENT, YOUTUBE |
| `campaign.status`, `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The status of the campaign."; "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case in the query" |
| `MailApp.sendEmail` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |
| Leader version | [Search Partner Alerts, nilsrooijmans.com](https://nilsrooijmans.com/google-ads-script-search-partner-alerts/) | compares cost per conversion of Search partners and Google Search per campaign, threshold 20% difference, at least 50 Search partners clicks, 365 days by default, sheet plus email |

The script's query ran read-only on one real Google Ads account through the API, with the script's own filters (1 to 30 December 2026, Search, Shopping and Performance Max, enabled, `metrics.impressions > 0`): 10 rows, 5 campaigns (2 Search, 3 Performance Max), each with a Google Search and a Search partners row. All 5 have `target_search_network` true. No Shopping campaign was enabled. With the defaults nothing is flagged:

- pMax / DE: Search partners USD 457.14 of 28707.98 search cost (1.6%), 435 clicks, CTR 0.1% against 2.1% on Google Search, CPC 1.05 against 1.34, 11 conversions, CPA 41.56 against 39.94 (1.04x), ROAS 3.2 against 3.3. Judged, OK.
- pMax_Swedish-Wall_DE: Search partners USD 28.21, 2 conversions, CPA 14.11 against 47.21. Judged, better than Google Search.
- pMax / AT: Search partners USD 8.77, 12 clicks, 0 conversions; Brand / DE: USD 0.86, 1 conversion; Brand / AT: 30 impressions, 0 clicks, USD 0. All three below USD 20, not judged.

In a separate query of the same period with paused campaigns included, all 10 Shopping campaigns of the account (all paused) had `target_search_network` false, and all 6 Performance Max campaigns had it true.

Local test on 3 data sets (mock of AdsApp and MailApp, node): the real account's 10 rows with the defaults → 5 campaigns, numbers as above, "OK", no email; the same rows with `MIN_PARTNER_COST` 5 → 1 email, pMax / AT "0 conversions from USD 8.77" in the Performance Max section and no Search section; made-up campaigns with enum values as numbers and no `EMAIL` → a Search campaign with CPA 1.2x (not flagged) but ROAS 2x lower (flagged), a lead campaign without values flagged at CPA 2.5x, a campaign with 0 Google Search conversions but 2 on Search partners left OK, a Shopping campaign with Search partners off shown as "off", a Performance Max campaign flagged for no conversion value on Search partners and listed after the Search campaigns, no email, no crash. A fourth run with no data logs "nothing to compare". Not yet run inside Google Ads Scripts itself.
