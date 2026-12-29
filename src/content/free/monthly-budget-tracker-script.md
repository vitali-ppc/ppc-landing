# Monthly Budget Tracker: a free Google Ads script that emails you when the account will miss its monthly budget

Google Ads works with daily budgets, but most clients and finance teams think in months. This script adds up what the whole account has spent this month, every campaign type included, forecasts where the month will end, and emails you when that forecast is more than 10% over or under your monthly budget.

- **What it checks:** the cost of every campaign in the account this month, enabled or paused, Search, Shopping, Performance Max, Demand Gen, Display and Video. Cost is read from the campaign report, so Performance Max and Demand Gen are counted. Many older budget scripts add up spend with campaign selectors, and Nils Rooijmans notes that those miss Performance Max, Demand Gen, Discovery and Local cost.
- **What it tells you:** spend so far and the % of the budget used, what you should have spent by yesterday at an even pace, two forecasts for the month end (last 7 days pace and month pace), and the daily spend that lands exactly on the budget.
- **When it alerts:** the 7-day forecast is more than `ALERT_PCT` (10%) over or under the budget, or the budget is already used up. With `ALWAYS_EMAIL = true` you get the report every day.
- **What it changes:** nothing. It reads campaign cost and sends one email. It never pauses a campaign: some budget scripts can, ours leaves that decision to you.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Monthly Budget Tracker" and paste the code below.
3. Put your email in `EMAIL` and your monthly budget in `MONTHLY_BUDGET` (account currency) at the top.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: forecast ... is within 10% of the budget" with the full report, or the report that would be emailed.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `monthly-budget-tracker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the email goes; several addresses separated by commas |
| MONTHLY_BUDGET | 1000 | what you plan to spend this calendar month, in the account currency |
| ALERT_PCT | 10 | email when the 7-day forecast is more than this % over or under the budget |
| ALWAYS_EMAIL | false | true = send the report every day, also when the month is on track |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text, e.g. one country or one client |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. Set it lower if your client counts every euro. The forecast uses the last 7 full days, so one quiet weekend does not swing it. The month starts and ends in the account time zone, not in yours or the server's.

## What the email shows

- Status: OVER, UNDER, BUDGET USED UP or ON TRACK, with the forecast's difference from the budget in %.
- Spent this month so far, with today until now shown apart (today is not finished, so it is left out of the averages).
- Expected by end of yesterday: budget x full days passed / days in the month.
- Forecast, last 7 days pace: spend to yesterday + average of the last 7 full days x days left. Early in the month the 7 days reach back into last month, so the forecast works from the 1st.
- Forecast, month pace: spend to yesterday / days passed x days in the month. Shown next to the first one: when the two differ a lot, spend has sped up or slowed down recently.
- To land on the budget: the average daily spend for the rest of the month that ends exactly on `MONTHLY_BUDGET`.
- Spend this month by campaign type, so you can see that Performance Max, Shopping and the rest are all in the total.

Example from a real account (December 2026, seen on the 29th): spent USD 60,121 so far, 7-day forecast USD 63,058, month pace USD 65,848. The two forecasts are USD 2,790 apart because spend fell after December 22.

## When you get an alert

1. **OVER:** look at the "To land on the budget" line. Lower the daily budgets (or the shared budget) of the campaigns that carry most of the spend so their sum is close to that number. Check the campaign type list first: a new Performance Max or Demand Gen campaign is a common cause.
2. **UNDER:** check whether campaigns are limited by targets (tROAS or tCPA set too strict), paused, or disapproved, before you raise budgets. Spending more only helps where the extra clicks pay off.
3. **BUDGET USED UP:** decide whether to pause campaigns for the rest of the month or accept the overspend. The script will not do it for you. Google can spend up to 2 times a campaign's average daily budget on one day, so a budget can run out faster than a daily check shows; run the script hourly in the last days of a tight month.
4. **The forecast swings a lot from day to day:** your spend is uneven (sales, weekends). Use the month pace line as a second opinion, or raise `ALERT_PCT`.

## Limits

- One budget for the whole account (or for the campaigns your name filters select). For several budgets in one account, install a copy per group of campaigns with different name filters.
- Cost is the Google Ads cost column. Your invoice can differ: taxes and billing adjustments are not in it.
- Today's cost in Google Ads can lag behind, so "today until now" can be lower than what has really been spent.
- Campaigns paused during the month still count: they spent the money. If you use name filters, an old campaign with a matching name counts too.
- A forecast is a straight line from recent spend. It does not know about a sale next week or a budget change you plan.
- It reports, it does not act: no campaign is paused or changed.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaign.advertisingChannelType`, `row.metrics.costMicros`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `campaign.name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The name of the campaign." |
| `campaign.advertising_channel_type` (PERFORMANCE_MAX, DEMAND_GEN, SHOPPING, SEARCH, DISPLAY, VIDEO ...) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `metrics.cost_micros` on `campaign`, filterable (`> 0`) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." Filterable: True |
| `segments.date` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Date to which metrics apply. yyyy-MM-dd format" |
| Account time zone for month boundaries | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | getTimeZone(): "Returns the POSIX time zone of the account." |
| Account currency in the email | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | getCurrencyCode(): "Returns the currency code of the account." |
| `Utilities.formatDate(date, timeZone, format)` | [Utilities](https://developers.google.com/apps-script/reference/utilities/utilities) | "Formats date according to specification described in Java SE SimpleDateFormat class." |
| Up to 2x the daily budget on one day | [About average daily budgets](https://support.google.com/google-ads/answer/6385083?hl=en) | you never pay more than two times your average daily budget on a day, for most campaigns |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The GAQL query ran read-only on a real Google Ads account through the API (December 1 to 29, 2026): 305 rows (campaign x day) from 20 campaigns of 4 types: Performance Max, Shopping, Search, Display. 14 of those 20 campaigns are paused now but spent this month, USD 20,811 of USD 60,121 (35%); a filter on enabled campaigns would have hidden that, so the script reads every status. The campaign rows add up to exactly the account total from the `customer` report (USD 60,121.29 for the month, USD 645.68 for December 29).

Local test on 3 data sets (mock of AdsApp, Utilities and MailApp, node), the first two on the real daily totals of that account: budget USD 63,000 on December 29 → 7-day forecast USD 63,058, on track, no email; budget USD 55,000 on December 20 with Brand campaigns filtered out → OVER email, forecast USD 70,618 (+28%), no Search line in the type list; edge case at 03:00 UTC on January 1, which is still December 31 in New York → the script counts it as day 31 of 31 and sends BUDGET USED UP, and a run on January 1 (no full day yet) forecasts from the last 7 days of December and shows the month pace as "n/a on the 1st". Not yet run inside Google Ads Scripts itself.
