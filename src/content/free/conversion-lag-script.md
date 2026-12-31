# Conversion Lag: a free Google Ads script that shows how many days your conversions take to arrive

Google Ads puts a conversion on the date of the click, not on the date of the purchase. So yesterday's cost is complete, but yesterday's conversions are not: some people buy a week or a month later, and those conversions are added to that old date when they come. Judge the last days too early and CPA looks too high, ROAS too low. This script measures how long your conversions really take, for the account and for each campaign, so you know how many recent days to leave out before you decide anything.

- **What it shows:** for clicks from a 90-day period that ended 30 days ago, the share of conversions that came the same day, within 3, 7, 14 and 30 days, and how many days it took until 50%, 90% and 95% of them had arrived. Per campaign and for the whole account, plus every one of Google's "days to conversion" buckets with its running total.
- **What it changes:** nothing. It reads conversion stats, writes a Google Sheet and, if you want, sends one email. It never touches bids, targets or conversion settings.
- **Time to set up:** 5 minutes.

How it differs from the other free scripts: [Conversion Watchdog](/free/conversion-watchdog-script) and [Anomaly Alert](/free/anomaly-alert-script) warn you when conversions drop; this one tells you how long to wait before a drop in the last days means anything. [Target Deviation](/free/target-deviation-script) leaves the most recent days out when it compares results with your targets; the "90% within" number here is what to put into its `FRESH_DAYS`.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Conversion Lag" and paste the code below.
3. Leave `SPREADSHEET_URL` empty for the first run. Put your email in `EMAIL` if you want the summary by email too.
4. Click **Authorize now**, then **Preview**. The Logs show the account's numbers and the link to the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same file.
5. On the Scripts page, set Frequency to **Monthly**. The lag of an account changes slowly; a monthly look is enough.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `conversion-lag.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty = a new spreadsheet is created (link in the Logs); then paste the link here |
| EMAIL | empty (off) | where to send the summary; several addresses separated by commas; empty = sheet only |
| EMAIL_ONLY_WHEN_SLOW | false | false = email on every run; true = email only when the account or a campaign needs more than `SLOW_DAYS` to reach 90% |
| DAYS | 90 | how many days of clicks to read |
| END_DAYS_AGO | 30 | the period ends this many days ago |
| SLOW_DAYS | 14 | a campaign whose 90% takes longer than this gets the note "slow" |
| MIN_CONVERSIONS | 30 | campaigns with fewer conversions in the period are shown, but not judged |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

**Why the period ends 30 days ago.** This is Google's own advice for the "Days to conversion" report: the date range should end "at least 30 days ago (or longer if you have a longer conversion window)". If the period ended yesterday, the clicks of the last weeks would only have their quick conversions so far, and the lag would look shorter than it is. With the default, every click in the period had at least 30 days to convert. If your conversion window is 60 or 90 days and you sell something people think about for weeks, set `END_DAYS_AGO` to 60 or 90.

`DAYS`, `SLOW_DAYS` and `MIN_CONVERSIONS` are a **rule of thumb**, not a Google number. 90 days gives most accounts enough conversions per campaign; 30 conversions is the point below which a single late purchase moves the "90% within" number by a whole bucket.

## What the sheet shows

- **Summary:** the account first, then one line per campaign, most conversions first: campaign type, conversions, conversion value, the share that came the same day (under 1 day), within 3, 7, 14 and 30 days, then "50% within", "90% within" and "95% within" in days, "90% of value within" (expensive orders can take longer than cheap ones), and a note: "slow" when 90% takes more than `SLOW_DAYS`, "too few to judge" under `MIN_CONVERSIONS`, or conversions without a known lag that were left out.
- **Buckets:** for the account and each campaign, all 19 of Google's buckets (under 1 day, 1 to 2 days, and so on up to 13 to 14 days, then 14 to 21, 21 to 30, 30 to 45, 45 to 60 and 60 to 90 days) with conversions, share, running total, conversion value, value share and value running total. Make a chart of the running total column to see the curve.

How to read "90% within 21 days": the bucket in which the running total first reached 90% ends at day 21. Google gives only buckets, not single days after day 14, so the number is the end of a bucket: "within 21 days" can mean anything from day 15 to day 21.

Every run rewrites both tabs with the latest period.

## What the email shows

Sent only when `EMAIL` is set (and, with `EMAIL_ONLY_WHEN_SLOW = true`, only when something is slower than `SLOW_DAYS`). The subject gives the account's "90% within" number. The body has the account's same-day, 7-day and 30-day shares, its 50%, 90% and 95% days, one sentence on what that means for the last days in your account, and the 15 campaigns with the most conversions with their 50 / 90 / 95% days and notes. No email when there are no conversions in the period.

## What to do with the numbers

1. **Leave the last "90% within" days out** when you judge CPA, ROAS or conversions, or compare this week with last week. If the account's 90% takes 21 days, the last 21 days are still missing more than a tenth of their conversions, and the last few days much more.
2. **Wait that long after a change.** A new bid strategy, a new target or a new landing page needs at least that many days, plus the time to collect enough conversions, before its numbers mean anything.
3. **Use it in other checks.** Put the number into `FRESH_DAYS` in [Target Deviation](/free/target-deviation-script), and keep it in mind for any alert that looks at the last days. A campaign with a long lag can look like it stopped converting when it has not.
4. **Compare campaigns.** Brand searches usually convert faster than generic or Shopping traffic: people who search your name already decided. If one campaign is much slower than the others for the same products, look at what it shows and to whom.
5. **Count vs value.** If "90% of value within" is longer than "90% within", your bigger orders take longer. Judge ROAS with a longer wait than CPA.

## Limits

- **Conversions are the "Conversions" column** (actions included in conversions). "All conversions" are not read.
- **Google measures the lag from the ad interaction to the conversion.** The API text for the field says "between the impression and the conversion"; the Help page for the same "Days to conversion" segment describes it from the click. For view-through conversions it is the time from the impression.
- **Buckets end at 90 days.** That is the longest conversion window Google allows. A conversion that comes after your conversion window is not counted at all.
- **Late conversions are slightly undercounted.** With the defaults, the last clicks of the period had 30 days to convert, the first ones 120. Conversions that take 30 to 90 days are therefore partly missing for the later clicks, and the 95% number can be a bucket too short. Set `END_DAYS_AGO` to 90 if those long buckets matter to you.
- **Adjustments are not shown.** Retractions and restatements (for example returns you upload) change conversions afterwards. Google has a separate segment for that, `segments.conversion_or_adjustment_lag_bucket`; this script does not use it.
- **Removed and paused campaigns count** if they had conversions from clicks in the period, so the account line covers all conversions of those days.
- Conversions without a known bucket ("UNKNOWN") are left out of the shares, and the note says how many.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| Conversions are counted on the click date | [About conversion lag reporting](https://support.google.com/google-ads/answer/9347141?hl=en) | "Because Google Ads reports conversions by query date, you may not always see the most updated conversion numbers." |
| Recent days look worse | [Find out how long it takes for your customers to convert](https://support.google.com/google-ads/answer/6239119?hl=en) | "your recent performance might not look as strong, because some of the people who clicked your ad haven't converted yet" |
| End the period 30 days ago | same page | "Check that the date range for your report ends at least 30 days ago (or longer if you have a longer conversion window)" |
| Up to 90 days | same page | "conversions can be reported up to 90 days after the click, depending on the conversion window you've chosen" |
| `segments.conversion_lag_bucket` and the resources it works with | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "An enum value representing the number of days between the impression and the conversion."; selectable with ad_group, ad_group_ad, asset, asset_group, campaign, customer, keyword_view, targeting_expansion_view, webpage_view |
| Bucket limits | [ConversionLagBucket enum, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionLagBucketEnum.ConversionLagBucket) | "Conversion lag bucket from 0 to 1 day. 0 day is included, 1 day is not." ... "from 60 to 90 days" |
| Numeric values of the buckets (2 to 20) | [conversion_lag_bucket.proto, v26](https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v26/enums/conversion_lag_bucket.proto) | LESS_THAN_ONE_DAY = 2 ... SIXTY_TO_NINETY_DAYS = 20 |
| The adjustment segment (not used) | segments fields page | `segments.conversion_or_adjustment_lag_bucket`: "the number of days between the impression and the conversion or between the impression and adjustments to the conversion" |
| `metrics.conversions`, `metrics.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| `campaign.name`, `campaign.advertising_channel_type`, `segments.date` | same page | "The name of the campaign."; "The primary serving target for ads within the campaign."; "Date to which metrics apply." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Other scripts for this | one web search for "Google Ads script conversion lag report" | returned only Google Help pages about the report in the interface; no script version to compare with |

The script's query ran read-only on one real Google Ads account through the API, with the script's own filters (clicks from 3 September to 1 December 2026, the default 90 days ending 30 days before 31 December, conversions above 0): 208 rows, 18 campaigns, 3898.7 conversions, USD 571670.56 conversion value. Account: 64.2% of conversions came the same day, 81.7% within 7 days, 94.1% within 30 days; 50% within 1 day, **90% within 21 days**, 95% within 45 days. The campaign with the most conversions, a Performance Max campaign (1393.23 conversions): **90% within 14 days**, 95% within 30. The main Shopping campaign took longer: 90% within 30 days. A brand Search campaign was the fastest of the judged ones: 90% within 10 days. 8 of the 10 campaigns with 30 or more conversions needed more than 14 days to reach 90%.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): two fast campaigns with `EMAIL_ONLY_WHEN_SLOW` → account 90% within 3 days, "OK", no email, period 2026-09-03 to 2026-12-01 in the query, new spreadsheet created; the real account's 208 rows with `EMAIL` → the numbers above, 1 email with "90% of conversions within 21 days" in the subject, Shopping campaign marked slow, campaigns under 30 conversions marked "too few to judge", 19 bucket rows for the account ending at 100%; numeric bucket and channel values, an UNKNOWN bucket, a name filter and an existing spreadsheet with no `EMAIL` → enums read, UNKNOWN left out and named in the note, filtered campaign gone, no email; and a period with no conversions → one line in the sheet, no email, no crash. Not yet run inside Google Ads Scripts itself.
