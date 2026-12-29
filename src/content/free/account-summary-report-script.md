# Account Summary Report: a free Google Ads script that emails you yesterday's numbers against last week and keeps a daily history

Opening Google Ads every morning to see how yesterday went takes ten clicks and a date picker. This script does it for you: one email with yesterday's account totals next to the same weekday last week and the usual day, the last 7 days against the 7 before, and the campaigns that spent the most. A Google Sheet keeps one row per day, so after a month you have a history you can chart.

- **What it shows:** cost, impressions, clicks, CTR, average CPC, conversions, conversion value, CPA, ROAS and search impression share. Yesterday is compared with the same weekday last week, the daily average of the 7 days before and the daily average of the 30 days before. Then the last 7 days against the previous 7, and the top 5 campaigns by cost yesterday with their change against last week.
- **One conversion action, if you want:** leave `CONVERSION_ACTION_NAME` empty to use the Conversions column as Google Ads shows it, or name one action (for example your purchase) to count only that one.
- **What it changes:** nothing. It reads stats, writes to a spreadsheet and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Account Summary Report" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the link of the new spreadsheet and the full report. Paste that link into `SPREADSHEET_URL`, so the next runs write to the same sheet.
5. On the Scripts page, set Frequency to **Daily**, 3 am or later. For a weekly email, choose **Weekly** on Monday: the "last 7 days" block then covers the full week.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `account-summary-report.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the report goes; several addresses separated by commas; `''` = no email, sheet only |
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| CONVERSION_ACTION_NAME | '' (Conversions column) | the exact name of one conversion action, as in Goals > Conversions, to count only that one |
| TOP_CAMPAIGNS | 5 | how many campaigns the top-by-cost table lists |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. The "last 3 days still grow" note in the email is also a rule of thumb: how long conversions keep coming in depends on how long your customers take to decide.

## What the email shows

Three tables:

1. **Yesterday** against the same weekday last week, the daily average of the 7 days before yesterday, and the daily average of the 30 days before yesterday, with the change in % for each. Comparing with the same weekday matters: Monday and Saturday are rarely alike.
2. **Last 7 days** against the 7 days before them, in totals.
3. **Top 5 campaigns by cost yesterday**: cost, cost on the same day last week and the change, conversions, CPA and ROAS.

CTR, CPC, CPA and ROAS of a period are worked out from its totals (all clicks divided by all impressions, and so on), not by averaging daily rates. Search impression share for a period comes from Google for that whole period. Google reports anything below 10% as "<10%", and the email shows it that way.

The footer says that conversions are counted on the click date, so the last days can still grow, and, if you set `CONVERSION_ACTION_NAME`, how CPA and ROAS were worked out.

No email when the account had no impressions and no cost yesterday; the Logs say so and the sheet is still updated.

## What the sheet shows

A "Daily" tab with one row per day: Date, Cost, Impressions, Clicks, CTR %, Avg. CPC, Conversions, Conv. value, CPA, ROAS, Search impr. share %. The first run fills the last 31 days at once, so you have a month of history from day one. Every run rewrites the last 31 days and keeps all older rows: conversions that arrive late are filled in, and nothing is counted twice if the script runs twice a day. Insert a chart on the tab and it updates itself.

## When a number moves

1. **Cost down, impressions down:** check budgets, payment status and whether a campaign was paused. The top campaigns table shows which one moved.
2. **Cost up, conversions flat:** look at CPC first. If CPC jumped, check bid strategy changes and the auction insights; if clicks jumped, check search terms for new, unrelated queries.
3. **Conversions down, cost normal:** check conversion tracking first (Goals > Conversions > Summary shows the status of each action). If yesterday is low but the 7-day block is fine, wait two or three days: late conversions often fill the gap.
4. **Search impression share down:** the table does not say why. Look at "Search lost IS (budget)" and "Search lost IS (rank)" in the campaigns view: budget means you ran out of money, rank means bids or ad quality.

## Limits

- One account per run. For a manager account, the script has to run inside each account (or use Google's manager version).
- **With `CONVERSION_ACTION_NAME` set**, cost cannot be split by conversion action in Google Ads, so CPA and ROAS use the total cost of the campaigns read. If other actions also bring value, CPA looks higher and ROAS lower than they really are. The action is counted from All conversions, so it shows up even if it is a secondary action (the regular Conversions column would show 0 for it).
- If you change `CONVERSION_ACTION_NAME` later, only the last 31 days are rewritten with the new count. Older rows keep the old one. The column header names the action in use.
- **With a campaign filter**, search impression share is left out: Google gives it per campaign or for the whole account, and campaign shares cannot be added up correctly.
- Search impression share counts Search campaigns only. Performance Max, Shopping and Display are not in it.
- Campaign names are matched as they are today. A renamed campaign shows under its new name for all days.
- Plain email tables; no charts in the email. Google's own Account Summary Report has charts in its sheet template.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Date to which metrics apply. yyyy-MM-dd format" |
| `metrics.cost_micros`, `impressions`, `clicks` on `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `metrics.conversions`, `metrics.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| `metrics.all_conversions`, `metrics.all_conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "This includes all conversions regardless of the value of include_in_conversions_metric." |
| `segments.conversion_action_name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Conversion action name." |
| `metrics.search_impression_share` on `customer` | [customer fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer) | "Any value below 0.1 is reported as 0.0999." |
| Conversions are counted on the click date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | default conversion columns use the time of the click |
| Run daily, 3 am or later | [Account Summary Report](https://developers.google.com/google-ads/scripts/docs/solutions/account-summary) | "Google Ads statistics may be delayed up to 3 hours" |
| `MailApp.sendEmail(recipient, subject, body, options)` with `htmlBody` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | "if set, devices capable of rendering HTML will use it instead of the required body argument" |
| `SpreadsheetApp.create`, `openByUrl` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | create and open a spreadsheet |

The queries ran read-only on a real Google Ads account through the API (December 2026). Daily campaign stats, 29 November to 28 December: 339 rows in 21 campaigns; their sum for 28 December (cost 957.80, 13.39 conversions) matched the account total from the `customer` resource exactly. Daily search impression share from `customer`: 29 rows, two of them 0.0999. The same query without the date segment for 21 to 27 December returned one row, 48.8%. With `segments.conversion_action_name`, the API refused `metrics.cost_micros` in the same query ("unsupported metrics: 'cost_micros'") and asked for the segment to be in SELECT when it is in WHERE, so the script runs a second query with both rules. A secondary purchase action on that account showed 0 in `metrics.conversions` and 8.45 in `metrics.all_conversions` for one campaign on one day, which is why the script uses All conversions for a named action.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node, on the real numbers above): no stats yesterday → 31 days saved to the sheet, no email; a normal day → 1 email with all three tables, yesterday's row 957.80 cost and 13.39 conversions, "<10" saved for a 0.0999 day, pMax / DE first in the top campaigns; one secondary conversion action with a campaign filter on an existing sheet → only that action counted (10.45), CPA from the total cost of the 3 matching campaigns, search impression share left out with a note, an older row kept and no day doubled. Not yet run inside Google Ads Scripts itself.
