# Daily Budget Overdelivery Alert: a free Google Ads script that emails you when Google spends more than your daily budget

You set a daily budget of 100 and a campaign spends 180 on Tuesday. Google is allowed to do that: on a single day it can spend up to 2 times the average daily budget, and over the month you are not charged more than 30.4 times it. Most of the time the high days are balanced by low ones. When they are not, or when a shared budget is drained by one campaign, you only see it on the invoice. This script checks every morning what each daily budget actually spent, yesterday, in the last 7 days and in the month so far, and emails you the budgets that went clearly over.

- **What it checks:** each daily budget used by an enabled campaign. Yesterday's spend against the daily budget, the last 7 days against 7 x the budget, and the month so far against budget x days passed and against the 30.4 x monthly limit. A shared budget is one budget: the spend of all campaigns on it is added up, including campaigns that are paused now but spent in these days.
- **When it alerts:** yesterday above 1.5 x the daily budget, the last 7 days above 1.2 x (7 x budget), or the month so far above the 30.4 x monthly limit. Overspend smaller than 10 in your currency is ignored.
- **How it differs from our [Budget Pacing script](/free/budget-pacing-script):** Budget Pacing asks "will this month end on plan?" and flags too fast and too slow; this one asks "on which days and weeks did Google spend more than the daily budget?".
- **What it changes:** nothing. It reads budgets, campaigns, cost and budget change dates, and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Budget Overdelivery Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the limits if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no daily budget overspent above your limits." or the list of budgets.
5. On the Scripts page, set Frequency to **Daily**, after 3 am, so yesterday's cost is complete.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `budget-overdelivery-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| DAY_RATIO | 1.5 | alert when yesterday's spend is above this x the daily budget |
| WEEK_RATIO | 1.2 | alert when the last 7 days spent above this x (7 x daily budget) |
| MIN_EXTRA | 10 | ignore overspend smaller than this amount (account currency), so tiny budgets do not spam you |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only budgets used by an enabled campaign whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

The 1.5, 1.2 and 10 are a **rule of thumb, not a Google number**. Google's own numbers are the two limits: up to 2 x on a day and 30.4 x in a month. 1.5 sits between a normal busy day and the 2 x ceiling; over 7 days high and low days should even out, so 1.2 already means the budget runs hot. The month check only uses Google's 30.4 x limit; whether the month is ahead of an even pace is what Budget Pacing checks.

## What the email shows

One block per budget that went over, the worst first:

- the budget name, and for a shared budget how many campaigns use it;
- the daily budget and which window is over;
- yesterday, last 7 days and month so far: spend, and the ratio to the budget for that window; for the month also the share of the 30.4 x limit used;
- the dates the budget amount was changed in the period, if any;
- the campaigns on the budget with their bidding strategy and their spend in the last 7 days, so you see which campaign drained a shared budget.

No email when nothing is over; the Logs still show "OK".

## When you get an alert

1. **Yesterday over 1.5 x, rest normal:** usually a busy day (a promotion, a holiday, a news spike). Google evens it out over the month. Check that the extra clicks converted; if they did, nothing to do.
2. **Last 7 days over 1.2 x:** the budget is running hot for a week. Look at the bidding strategy in the email. Maximize conversions or conversion value spend the full budget and use the 2 x room on good days; if a week like this is more than you can afford, lower the daily budget: there is no setting that stops Google from using the 2 x room.
3. **Shared budget over:** look at the per-campaign spend. One campaign taking most of a shared budget is the common case; give it its own budget so it cannot starve the others.
4. **Month so far above the 30.4 x limit:** Google says you are not charged above that limit for the month. Check Billing > Transactions at the start of next month for an overdelivery credit, and if you don't see one, contact Google Ads support.
5. **"Budget amount changed on ..." in the block:** the ratios use today's amount. If you lowered the budget during the window, the past days were measured against the new, smaller amount, so the ratio looks worse than it was.

## Limits

- Uses the current budget amount for every day. Budget history is not available to scripts as amounts, only as change dates, so windows with a change are approximate. The 30.4 x check is skipped for budgets changed this month, because Google's limit then mixes several amounts.
- Change history only goes back 30 days. On the 1st of the month the script checks the whole last month (31 days on some months), and a change on its very first day may be missed.
- Campaign total budgets (CUSTOM_PERIOD) have no daily amount and are skipped.
- Cost of yesterday can still move slightly for a few hours after midnight; run the script in the morning.
- With a campaign name filter, a shared budget is included when one of its campaigns matches, and its spend still counts all campaigns on it.
- Does not look at today's spend. A runaway day is only caught the next morning; use automated rules or Budget Pacing for a closer watch.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Up to 2 x on a day, up to 30.4 x in a month | [About average daily budgets](https://support.google.com/google-ads/answer/6385083?hl=en) | you never pay more than two times your average daily budget on a day and 30.4 times it in a month, for most campaigns (checked for our Budget Pacing page in December 2026; on 29.12 the Help Center returned a captcha to our checker, so it was not re-read that day) |
| 30.4 x monthly limit, said by the API team | [Budgets overview](https://developers.google.com/google-ads/api/docs/campaigns/budgets/overview) | "over the course of a month, you won't pay more than your daily budget times 30.4" |
| `campaign_budget.amount_micros` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "The effective monthly spend is capped at 30.4 times this daily amount." |
| `campaign_budget.period` (DAILY or CUSTOM_PERIOD) | same page | "Period over which to spend the budget. Defaults to DAILY if not specified." |
| `campaign_budget.explicitly_shared` | same page | "If true, the budget was created with the purpose of sharing across one or more campaigns." |
| `campaign_budget.reference_count` | same page | "The number of campaigns actively using the budget." |
| `campaign_budget.resource_name`, `campaign_budget.name` | same page | "The resource name of the campaign budget." |
| `campaign.bidding_strategy_type`, `campaign.status`, `campaign.name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The type of bidding strategy." |
| `metrics.cost_micros`, `segments.date` on campaign | same page | "Date to which metrics apply. yyyy-MM-dd format" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | "segments.date BETWEEN '2026-01-01' AND '2026-01-31'" |
| `change_event.change_date_time`, `.change_resource_name`, `.change_resource_type = 'CAMPAIGN_BUDGET'` | [change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event) | "The type of the changed resource." |
| Change history: date filter within 30 days and LIMIT required | [Change Event](https://developers.google.com/google-ads/api/docs/change-event) | "must filter by date within the past 30 days and be limited to a maximum of 10,000 rows" |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaignBudget.amountMicros`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The three GAQL queries ran read-only on a real Google Ads account through the API (December 2026): 6 enabled campaigns with daily budgets (none shared), 299 campaign-day cost rows for 1 to 28 December, and 41 budget changes in December. Those changes are why the script now reads change dates: 5 of the 6 budgets were changed during the month, and without that a check against today's amount flagged 3 of them as "above the monthly limit" when they were not.

Local test on 3 data sets (mock of AdsApp and MailApp, node): a healthy account, with a campaign total budget that spends far above its amount → no email; a shared budget of 2 enabled campaigns plus a paused one that spent 1.85 x yesterday, and another budget at 1.31 x over 7 days → 1 email with both, per-campaign spend and bidding strategies; the real account data above with the Brand campaigns filtered out → 1 email for 1 budget (1.42 x over 7 days) with its 7 change dates, and no false monthly-limit alert. A run on the 1st of January checked the whole of December. Not yet run inside Google Ads Scripts itself.
