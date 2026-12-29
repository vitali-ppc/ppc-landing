# Zero Impressions Alert: a free Google Ads script that emails you when campaigns, ad groups or keywords stop showing

A budget runs out, a payment fails, every ad in an ad group gets disapproved, a keyword drops to "rarely served", and nothing tells you: there is no spend to notice, because nothing shows. This script checks every day which enabled campaigns, ad groups and keywords got 0 impressions over the last 7 days, compares them with the 7 days before, and emails you the list with the reason Google gives.

- **What it checks:** enabled campaigns, enabled ad groups and enabled keywords in enabled campaigns. Each one with 0 impressions over the last `DAYS` full days (7 by default).
- **What the email puts first:** items that had impressions in the previous `DAYS` days and 0 now ("Had 800 impressions before, 0 now"). These just broke. Items at 0 in both periods come after.
- **The reason:** for campaigns, the status and status reasons Google gives (for example "limited (budget constrained)"), the budget and the bid strategy. For ad groups, the status and reasons. For keywords, "rarely served", "disapproved" or "under review" when Google says so, plus the status reasons.
- **What it changes:** nothing. It reads campaigns, ad groups, keywords and impressions, and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Zero Impressions Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Change `DAYS` if 7 days is too short or too long for your account.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: every enabled campaign, ad group and keyword in scope had impressions." or the list.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `zero-impressions-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| DAYS | 7 | look at the last N full days, and compare with the N days before them |
| CHECK_AD_GROUPS | true | also list ad groups with 0 impressions |
| CHECK_KEYWORDS | true | also list keywords with 0 impressions |
| SKIP_NEW_CAMPAIGNS | true | skip campaigns that started serving less than `DAYS` days ago |
| MAX_LINES | 50 | at most this many items per section of the email; the rest is counted as "...and N more" |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. 7 days covers every weekday once, so a campaign that shows only on weekdays or only at weekends is not flagged. For small keywords that get a few impressions a month, 7 days is short: set `DAYS` to 14 or 30, or turn `CHECK_KEYWORDS` off.

## What the email shows

Two blocks. **Stopped showing:** campaigns, ad groups and keywords that had impressions in the previous period and 0 now, the biggest loss first, with "Had N impressions before, 0 now". **0 impressions in both periods:** items that have not shown for at least twice `DAYS` days. Under each item: the status and reasons from Google; for campaigns also the type, bid strategy and daily budget.

To keep the list short, an ad group is listed only if its campaign still shows, and a keyword only if its ad group and campaign still show. If a whole campaign is at 0, you see the campaign, not its 200 keywords.

Campaigns that started less than `DAYS` days ago and campaigns whose end date has passed are not in the list; the email names them in one line at the end.

No email when everything shows; the Logs still show "OK".

## When you get an alert

1. **Campaign stopped showing:** read the status first. "Budget constrained" or "budget misconfigured": check the budget and the billing page (a failed payment stops every campaign). "Bidding strategy misconfigured" or "limited": check the bid strategy and its targets; a target ROAS or CPA far from what the campaign reaches can choke it. "Has ads disapproved": go to the ads and the policy details. In Google Ads, open **Campaigns** and hover the status in the Status column for Google's explanation.
2. **Ad group stopped showing:** usually all its ads are paused, disapproved or under review, or its keywords are all paused. Open **Ad groups**, then the Status column.
3. **Keyword stopped showing:** check whether a negative keyword blocks it, whether a bid change pushed it out, or whether another keyword now takes its searches. Open **Keywords > Search keywords** and hover the Status column.
4. **"Rarely served" keyword at 0 in both periods:** Google sees too little to show it. Merge it into a broader keyword or a close variant that gets searches, or pause it to keep the account clean.
5. **Item at 0 in both periods with no reason:** it may simply have no demand. Decide whether to keep it; this script never pauses anything for you.

## Limits

- Google Ads keeps no creation date for ad groups and keywords. A keyword or ad group added in the last few days to an old campaign shows up in "0 impressions in both periods". Only new campaigns can be skipped, by their start date.
- Status and reasons are what Google reports today, not on the day the item stopped. Google notes that changes "might take a while to be reflected in this status".
- Some status reasons come back as UNKNOWN when they are newer than the API version scripts use; they are left out of the email.
- Performance Max has asset groups, not ad groups or keywords: for it, only the campaign level is checked. Shopping product groups and listing groups are not checked.
- Data for yesterday can still fill in for a few hours; the script reads full days up to yesterday.
- A campaign that runs on an ad schedule outside the period (only on some days of the month, for example) can be listed although it works as planned. Exclude it with `CAMPAIGN_NAME_DOES_NOT_CONTAIN`.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaign.primaryStatus`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| Items with 0 impressions are not returned when the query is segmented, so the script lists items first and counts missing as 0 | [Zero metrics](https://developers.google.com/google-ads/api/docs/reporting/zero-metrics) | "Zero metrics are always excluded when segmenting a report if all selected metrics are zero." |
| `campaign.primary_status`, `campaign.primary_status_reasons` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Provides insight into why a campaign is not serving or not serving optimally." Reasons include BUDGET_CONSTRAINED, BIDDING_STRATEGY_MISCONFIGURED, HAS_ADS_DISAPPROVED |
| `campaign.start_date_time` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The date and time when campaign started in serving." |
| `campaign.bidding_strategy_type`, `campaign.advertising_channel_type`, `campaign.status`, `campaign.name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The type of bidding strategy." |
| `campaign_budget.amount_micros` (attributed resource of campaign) | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "The average daily amount to be spent by the campaign." |
| `ad_group.primary_status`, `ad_group.primary_status_reasons`, `ad_group.status` | [ad_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group) | "Provides aggregated view into why an ad group is not serving or not serving optimally." |
| `ad_group_criterion.system_serving_status` (ELIGIBLE, RARELY_SERVED) | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Serving status of the criterion." |
| `ad_group_criterion.approval_status` (APPROVED, DISAPPROVED, PENDING_REVIEW, UNDER_REVIEW) | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Approval status of the criterion." |
| `ad_group_criterion.primary_status`, `.primary_status_reasons`, `.keyword.text`, `.keyword.match_type`, `.type`, `.negative` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The primary status reasons for the ad group criterion." |
| `keyword_view` with `metrics.impressions` and `ad_group_criterion` fields | [keyword_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | "A keyword view." Attributed resources include ad_group_criterion |
| `metrics.impressions` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The number of times your ad has appeared on a search results page or website on the Google Network." |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The queries ran read-only on a real Google Ads account through the API (December 2026): 6 enabled campaigns (3 Performance Max, 2 Search, 1 Shopping), 3 enabled ad groups, 4 enabled keywords, and impressions for the last 7 days for all three levels. Every item had impressions, so a run on that day would send no email. `campaign.primary_status_reasons` came back with UNKNOWN values next to BUDGET_CONSTRAINED, which is why UNKNOWN is filtered out.

Leaders compared: the "0 impressions" script listed by KlientBoost (freeadwordsscripts.com) checks keywords only and pauses them, with an email that gives a count. Ours never pauses, checks campaigns and ad groups too, compares with the period before so new breakage comes first, and gives the reason Google reports. adsscripts.com and adriaan-dekker.nl did not show a zero impressions script on the pages checked.

Local test on 3 data sets (mock of AdsApp and MailApp, node): every item showing → no email; a campaign that went from 800 to 0 with "budget constrained", a keyword that went from 1500 to 0, a rarely served keyword and an ad group with paused ads at 0 in both periods → 1 email with the two stopped items first, and the keyword inside the dead ad group not repeated; a campaign started 3 days ago, an ended campaign and an excluded campaign at 0 → no email, with the new and ended ones named in the Logs (with `SKIP_NEW_CAMPAIGNS` off the new one is listed). Not yet run inside Google Ads Scripts itself.
