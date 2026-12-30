# Ad Performance: a free Google Ads script that compares the ads inside each ad group and marks the best and the worst

Google Ads shows every ad's numbers in the Ads table, but it does not line the ads of one ad group up against each other, and it does not tell you whether a gap between two ads is big enough to trust. This script does both for every enabled ad group, once a week: one Google Sheet with each ad's results over the last 30 days, the best and the worst ad per ad group, and a plain note on whether the gap is likely real or could be chance.

- **What it shows:** per enabled ad: impressions, its share of the ad group's impressions, clicks, CTR, conversions, conversion rate, cost, cost per conversion, conversion value, value per impression and conversions per 1000 impressions.
- **What it marks:** the best and the worst ad in each ad group by one metric you choose (default: conversions per impression; CTR in an ad group without conversions), only when every enabled ad in the group has at least 1,000 impressions. Next to it: "Likely real" or "Could be chance", from a standard statistical test.
- **What it flags:** ad groups with only one enabled ad, ad groups where one ad gets more than 90% of the impressions (with the ad rotation setting), and ad groups where the worst ad is clearly behind the best one.
- **What it changes:** nothing. It reads ads and stats, writes to a spreadsheet and, if you want, sends one short email. It never pauses an ad.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

Our [RSA Overview](/free/rsa-overview-script) checks how each responsive search ad is built (Ad Strength, headlines, pins); this script ignores how ads are built and compares what they bring in against the other ads of the same ad group.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Ad Performance" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a short summary by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many ad groups were judged and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL` and save, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly** (or **Monthly** for a small account, where ads need longer to collect impressions).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `ad-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the summary goes; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to compare, ending yesterday |
| METRIC | 'CONV_PER_IMPR' | what "best" means: 'CONV_PER_IMPR' (conversions / impressions), 'CTR' (clicks / impressions), 'CONV_RATE' (conversions / clicks) or 'VALUE_PER_IMPR' (conversion value / impressions) |
| MIN_IMPRESSIONS | 1000 | best and worst are marked only when every enabled ad in the ad group has at least this many impressions; the 90% check also needs this many in the ad group |
| TOP_SHARE | 0.9 | flag an ad group where one ad gets more than this share of the impressions |
| CHANNELS | 'SEARCH' | campaign types to check; 'SEARCH,DISPLAY,DEMAND_GEN' adds Display and Demand Gen |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

`MIN_IMPRESSIONS` and `TOP_SHARE` are a **rule of thumb**, not a Google number. Why conversions per impression by default: an ad with a high CTR but buyers who do not buy wins on CTR and loses money; conversions per impression counts both the click and what happens after it. If an ad group has no conversions in the period, the script falls back to CTR and says so in "Metric used". With 'VALUE_PER_IMPR' an ad group without conversion value also falls back to CTR.

**How "Likely real" is decided.** The script takes the best and the worst ad and asks: if both ads were in truth equally good, how often would luck alone give a gap this big? That is a two-proportion z-test, the usual test for comparing two rates such as CTR. A z of 1.96 or more means less than 5 times in 100, and the sheet says "Likely real". Below that it says "Could be chance: wait for more data". The test needs at least 10 clicks or conversions in the two ads together (rule of thumb, not a Google number). Conversion value is an amount, not a count, so 'VALUE_PER_IMPR' gets no test. Conversions can be fractions (data-driven attribution), so the test is an approximation.

## What the sheet shows

- **Summary:** account, period and currency; how many ad groups and ads were checked, how many ad groups were judged and how many of those have a gap that is likely real, how many have too few impressions, only one ad, or one ad over 90% of impressions; the metric used.
- **Ad groups:** one line per ad group, most expensive first: enabled ads, impressions, cost, conversions, the top ad's share of impressions, ad rotation, metric used, best ad ID, worst ad ID, how much better the best is ("+296%"), "Is the gap real?" and flags. Where the ad group was not judged, "Is the gap real?" says why, for example "Too few impressions to judge: ad 807766762761 has 231". Flagged lines are red.
- **Ads:** one line per enabled ad, grouped by ad group, most impressions first: campaign, ad group, ad ID, ad type, first headline (for responsive search ads), final URL, impressions, share of ad group impressions, clicks, CTR, conversions, conversion rate, cost, cost per conversion, conversion value, value per impression, conversions per 1000 impressions and a "Mark" column. The best ad is green, the worst red.

Ad rotation is read from the ad group; when the ad group has no setting of its own, from the campaign. "Smart Bidding: Google uses Optimize" is added for Target CPA, Target ROAS, Maximize conversions and Maximize conversion value. Every run rewrites all three tabs.

## What the email shows

Sent only when at least one ad group is flagged and `EMAIL` is set. The subject says how many ad groups to look at. The body lists up to 15 of them, most expensive first, each with its flags; where the worst ad is clearly behind, both ads with their numbers and the z value. No email when nothing is flagged; the Logs still show "OK".

## When an ad group is flagged

1. **Worst ad clearly behind the best one:** look at what differs between the two ads: the offer, the first headline, the final URL. Write a new ad that takes the best ad's angle further, then pause the worst one by hand if you agree. The script will not do it for you. Do not pause the worst ad when it is the only one with a different landing page you need, for example a sale page in December; compare after the season instead.
2. **"Could be chance":** do nothing yet. Let the ads collect more impressions and look again next week. Pausing an ad on a gap that could be luck throws away a test halfway.
3. **Only 1 enabled ad:** write a second ad with a different angle. With one ad there is nothing to learn from and nothing for Google to choose between.
4. **One ad gets more than 90% of the impressions:** with "Optimize", Google shows the ad it expects to do better more often, so the others collect few impressions and may never reach `MIN_IMPRESSIONS`. That is the setting working, not a fault. If you want an even test, Google offers "Do not optimize" (in the ad group or campaign settings, Additional settings > Ad rotation), but it is not recommended for most advertisers and Smart Bidding always uses "Optimize". With "Do not optimize" and still more than 90% on one ad, check the other ads: Google's Help says ads of low quality can still get fewer impressions even under even rotation.
5. **A new ad shows 0 impressions and blocks the verdict:** that is expected in the first days. The ad group is judged again once every ad passes `MIN_IMPRESSIONS`.

## Limits

- Only enabled ads in enabled ad groups of enabled campaigns. A paused ad is not compared, even if it ran during the period.
- Performance Max has asset groups, not ads, and is not checked. Shopping is left out by default, because a Shopping ad group usually has one product ad and every ad group would be flagged.
- An ad's numbers include every position and device it showed on. Two ads in one ad group can serve to different searches under "Optimize", so a gap is not a clean A/B test; the z-test assumes it is.
- The best ad of an ad group is only the best of the ads you have. A group where all ads are weak still gets a "best".
- Conversions are counted on the click date, so the last days of the period can still grow.
- A responsive search ad's numbers are the whole ad, not single headlines. Which headline works is a different question (Google's asset report).
- The sheet is rewritten every run and keeps no history; copy the file to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `ad_group_ad.status`, values ENABLED, PAUSED, REMOVED | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The status of the ad." |
| `ad_group_ad.ad.id`, `ad_group_ad.ad.type` (RESPONSIVE_SEARCH_AD, EXPANDED_DYNAMIC_SEARCH_AD, RESPONSIVE_DISPLAY_AD, DEMAND_GEN_MULTI_ASSET_AD and more) | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "Output only. The ID of the ad."; "Output only. The type of ad." |
| `ad_group_ad.ad.final_urls` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The list of possible final URLs after all cross-domain redirects for the ad." |
| `ad_group_ad.ad.responsive_search_ad.headlines` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "List of text assets for headlines." |
| `metrics.impressions`, `metrics.clicks`, `metrics.cost_micros` on `ad_group_ad` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | impressions: "The number of times your ad has appeared on a search results page or website on the Google Network." |
| `metrics.conversions`, `metrics.conversions_value` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The value of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| CTR = clicks / impressions (the script computes it from the two) | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | `metrics.ctr`: "The number of clicks your ad receives (Clicks) divided by the number of times your ad is shown (Impressions)." |
| `segments.date` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "Date to which metrics apply. yyyy-MM-dd format" |
| `ad_group.ad_rotation_mode`, values OPTIMIZE, ROTATE_FOREVER, UNSPECIFIED; `ad_group.status` | [ad_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group) | "The ad rotation mode of the ad group." |
| What OPTIMIZE and ROTATE_FOREVER mean | [AdGroupAdRotationMode, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/AdGroupAdRotationModeEnum.AdGroupAdRotationMode) | "Optimize ad group ads based on clicks or conversions."; "Rotate evenly forever." |
| `campaign.ad_serving_optimization_status`, values OPTIMIZE, CONVERSION_OPTIMIZE, ROTATE, ROTATE_INDEFINITELY, UNAVAILABLE | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The ad serving optimization status of the campaign." |
| `campaign.advertising_channel_type` (SEARCH, DISPLAY, DEMAND_GEN), `campaign.status`, `campaign.bidding_strategy_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| "Optimize" and "Do not optimize"; Smart Bidding uses Optimize; uneven impressions under even rotation | [Use ad rotation](https://support.google.com/google-ads/answer/112876?hl=en) | "Google Ads will automatically use the "Optimize" ad rotation setting"; "Do not optimize" isn't recommended for most advertisers |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Google's own sample | [Ad Performance Report](https://developers.google.com/google-ads/scripts/docs/solutions/ad-performance) | adds up the last 7 days by headline and by final URL across the whole account, with distribution charts in a template spreadsheet; it does not compare ads inside an ad group |

Both queries ran read-only on one real Google Ads account through the API, with the script's filters (enabled Search campaigns, ad groups and ads, 30 November to 29 December 2026): the ads query returned 6 enabled responsive search ads in 2 ad groups (Brand / DE and Brand / AT), both ad groups with no rotation of their own and the campaigns on OPTIMIZE; the stats query returned 6 rows, 11,270 impressions, cost 993.72 USD and 46.78 conversions. In Brand / DE all 3 ads passed 1,000 impressions: best 5.76 conversions per 1000 impressions, worst 1.46, z = 2.49, so "Likely real". In Brand / AT the ads had 641, 265 and 231 impressions, so no verdict. No ad group had a single ad or one ad over 90% (top shares 41% and 56%).

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real account with the Brand / DE conversions moved close together → z = 0.28, "Could be chance", Brand / AT "Too few impressions to judge", no email; the real account's rows as they are → Brand / DE best and worst marked green and red, "Likely real (z = 2.49)", rotation "Optimize (campaign)", 1 email without Brand / AT; edge cases with `METRIC = 'CONV_RATE'`, a name filter and no `EMAIL` → single-ad group flagged, an ad with 95% of impressions under "Do not optimize (ad group)" flagged, an ad group without conversions judged on CTR (z = 6.32) with the Smart Bidding note, a new ad with 0 impressions blocking the verdict, the Brand campaign left out, body in the Logs and no email. Not yet run inside Google Ads Scripts itself.
