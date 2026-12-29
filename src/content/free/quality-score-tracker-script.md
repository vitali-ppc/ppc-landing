# Quality Score Tracker: a free Google Ads script that saves your Quality Score every day and emails you when it drops

Quality Score changes quietly. A landing page gets slower, an ad gets edited, a competitor improves, and a keyword that used to be a 7 is a 4 a month later. Google Ads keeps past values in its "(hist.)" columns, but nobody opens them every morning, and they do not tell you which of your expensive keywords just lost points. This script does: every day it saves the Quality Score of each keyword with its three parts to a Google Sheet, adds up a weighted average per campaign and for the account, and emails you when a keyword that costs money drops.

- **What it saves:** Quality Score (1 to 10) and its three parts, expected CTR, ad relevance and landing page experience, for every enabled keyword in enabled Search campaigns, with impressions and cost of the last 30 days.
- **What it adds up:** an impression-weighted Quality Score per campaign and for the whole account, per day. A keyword with 5,000 impressions counts more than one with 50.
- **When it alerts:** a keyword that cost 20 or more in the last 30 days lost 2 or more points since the last snapshot, or the account's weighted score fell by 0.5 or more.
- **What it changes:** nothing. It reads keyword data, writes to a spreadsheet and sends an email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Quality Score Tracker" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many keywords were saved and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script: otherwise every run starts a new, empty spreadsheet and there is no history.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `quality-score-tracker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet that keeps the history; empty creates a new one and logs its link |
| EMAIL | empty | where alerts go; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| QS_DROP | 2 | alert when a keyword lost this many points since the last snapshot |
| MIN_COST | 20 | only alert on keywords that cost at least this much in the last 30 days (account currency) |
| ACCOUNT_DROP | 0.5 | alert when the account's weighted Quality Score fell by this much |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Brand"; empty = skip none |

Defaults are a **rule of thumb**, not a Google number. A 1 point move happens often and means little on its own, which is why the keyword alert starts at 2 points and only on keywords that spend.

## What the sheet shows

- **History:** one line per keyword per day: date, campaign, ad group, keyword, match type, Quality Score, the three parts, impressions and cost of the last 30 days. Every run adds today's lines and keeps the old ones. If the script runs twice in one day, today's lines are replaced, not doubled.
- **Summary:** per date, the weighted Quality Score for the account (first line) and for each campaign, how many keywords have a score and how many do not.
- **Latest:** today's keywords sorted by cost, with the score from the last snapshot next to it and the weakest part named: the parts rated "Below average", or the "Average" ones if nothing is below average.

A keyword without enough data has no Quality Score. The sheet leaves the cell empty, writes "not enough data" in Latest, and leaves the keyword out of the weighted average instead of counting it as zero.

## When Quality Score drops

1. **Look at which part fell**, not at the number. The three parts point to different work.
2. **Expected CTR below average:** the ad is not what people expect for that search. Check the search terms the keyword brings in and whether the headlines use the words people search with.
3. **Ad relevance below average:** the ad talks about something broader than the keyword. Often the keyword sits in an ad group with too many different themes: give it its own ad group and ad.
4. **Landing page experience below average:** the page does not show what the ad promised, or it is slow or hard to use on a phone. Check the final URL first: rule out a changed or redirected page before anything else.
5. **The account average fell but no single keyword alerted:** look at Summary by campaign to find where it moved, and at Change history for the same days.

Judge the fix by cost and conversions, not by the score. Google calls Quality Score a diagnostic tool, not a key performance indicator.

## Limits

- The first run has nothing to compare with. Alerts start from the second day.
- Only enabled keywords in enabled ad groups of enabled Search campaigns, and only keywords that had impressions in the last 30 days. Performance Max, Shopping and Display have no keyword Quality Score.
- The script saves the score Google shows today. It does not fill in the days before you installed it; for those, use the "(hist.)" columns in the Google Ads interface.
- A keyword that is renamed, moved to another ad group or changes match type starts a new line, so it has no "previous" score on its first day.
- History grows by one line per keyword per day, and a Google Sheet has a cell limit. For large accounts, use a campaign filter or start a new sheet from time to time.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Quality Score is 1 to 10, built from expected CTR, ad relevance and landing page experience; a keyword without enough exact searches shows a dash; "(hist.)" columns hold past values | [About Quality Score for Search campaigns](https://support.google.com/google-ads/answer/6167118?hl=en) | checked on 2026-12-25 for the kampaio glossary (quality-score); a fresh fetch on 2026-12-29 was refused by Google's rate limit |
| `keyword_view` can be selected with `campaign`, `ad_group` and `ad_group_criterion` fields | [keyword_view fields](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | "Attributed resources ... ad_group ad_group_criterion ... campaign" |
| `ad_group_criterion.quality_info.quality_score` | [ad_group_criterion fields](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "This field may not be populated if Google does not have enough information" |
| `quality_info.search_predicted_ctr`, `.creative_quality_score`, `.post_click_quality_score` | [ad_group_criterion fields](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The clickthrough rate (CTR) compared to that of other advertisers"; values ABOVE_AVERAGE, AVERAGE, BELOW_AVERAGE |
| `ad_group_criterion.keyword.text`, `.keyword.match_type`, `.status`, `.negative` | [ad_group_criterion fields](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The match type of the keyword." BROAD, EXACT, PHRASE |
| `campaign.advertising_channel_type`, `campaign.status`, `ad_group.status` | [campaign fields](https://developers.google.com/google-ads/api/fields/v26/campaign), [ad_group fields](https://developers.google.com/google-ads/api/fields/v26/ad_group) | "The primary serving target for ads within the campaign."; status ENABLED, PAUSED, REMOVED |
| `metrics.impressions`, `metrics.cost_micros` on `keyword_view` | [keyword_view fields](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The same query, read-only, on one real Google Ads account (enabled Search keywords, 29 November to 28 December 2026) returned 4 keywords, all with Quality Score 10 and all three parts "Above average". Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): first run on an empty spreadsheet → tabs History, Summary and Latest created, no email; next day with one keyword costing 330 going from 7 to 4 → 1 email naming it and the account average 8.65 → 7.34, a cheap keyword with the same drop left out, and a second run on the same day did not double the rows; keywords without a Quality Score → saved as "not enough data", left out of the average, no crash, and the campaign name filters kept a Brand keyword out. Not yet run inside Google Ads Scripts itself.
