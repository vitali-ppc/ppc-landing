# MCC Overview: a free Google Ads script that puts every client account of your manager account in one Google Sheet

If you manage ten or forty accounts, the manager account's own overview shows cost and clicks, but not what you check every morning: did anything stop spending, did anything jump, is anything spending without converting, is anything running into its budgets. This script runs once in the manager account (MCC), reads every client account and writes one sheet with a row per account and a column of flags. An email lists only the flagged accounts.

- **What each row shows:** account name, customer ID, currency, cost yesterday against the same day last week, cost, clicks, conversions, CPA, conversion value and ROAS for the last 7 days against the 7 days before, the same for the month to date against the same days of last month, the sum of daily campaign budgets, yesterday's cost as a % of those budgets, and the month pace.
- **What gets flagged:** an account that spent nothing yesterday but did in the 7 days before; yesterday's cost 50% above or below the daily average of the 7 days before; cost with 0 conversions in the last 7 days; yesterday's cost at 90% or more of the daily budgets.
- **Currencies:** totals are shown per currency only. A manager account often holds accounts in USD, EUR and others; the script never adds them into one number.
- **Optional:** only the accounts that carry one manager account label, and an email every day or only when something is flagged.
- **What it changes:** nothing in any account. It reads stats and budgets, writes to a spreadsheet and sends one email.
- **Time to set up:** 5 minutes.

**How it differs from the other free scripts.** [Account Summary Report](/free/account-summary-report-script) is for one account: a detailed daily email with yesterday against last week, the 7-day and 30-day averages and the top campaigns. This script gives one line per account for many accounts, with the same metric definitions (CPA = cost / conversions, ROAS = conversion value / cost, rates worked out from totals, conversions by click date), and flags instead of a long report. [Budget Pacing](/free/budget-pacing-script) and [Monthly Budget Tracker](/free/monthly-budget-tracker-script) look at the budgets of one account in detail; here the month pace is one column, worked out the same way as in Budget Pacing (daily budget x 30.4 x days passed / days in the month).

## Install

1. Sign in to your **manager account** (not a client account). Click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "MCC Overview" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now. If you only want some clients, give them a label in the manager account and put its name in `ACCOUNT_LABEL`.
4. Click **Authorize now**, then **Preview**. The Logs show how many client accounts were found, one line per account and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs write to the same sheet.
5. On the Scripts page, set Frequency to **Daily**, 3 am or later.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `mcc-overview.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the summary goes; several addresses separated by commas; `''` = no email, sheet only |
| EMAIL_WHEN | 'FLAGS' | `'FLAGS'` = email only when at least one account is flagged; `'ALWAYS'` = every run |
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| ACCOUNT_LABEL | '' (all) | only client accounts with this manager account label, exact name |
| SPEND_CHANGE_PCT | 50 | flag when yesterday's cost is this % above or below the daily average of the 7 days before |
| BUDGET_USED_PCT | 90 | flag when yesterday's cost reached this % of the sum of daily budgets |
| CAMPAIGN_NAME_CONTAINS | '' (all) | in every account, only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | in every account, skip campaigns whose name contains this text |

`SPEND_CHANGE_PCT` and `BUDGET_USED_PCT` are a **rule of thumb**, not a Google number. Google allows a campaign to spend up to 2 times its average daily budget on one day, so a single day above 100% is normal; the flag tells you the account is spending at the edge of its budgets, not that something is broken. 30.4 is Google's number: the monthly limit is 30.4 times the average daily budget.

## How it works

- **Which accounts.** All client accounts under the manager account, at every level of the hierarchy. Google leaves out sub-manager accounts and, by default, closed, canceled and suspended accounts. With `ACCOUNT_LABEL`, only the accounts that carry that label.
- **Up to 50 accounts** are read in parallel with `executeInParallel`. With a callback, Google lets such a script run up to 60 minutes.
- **More than 50 accounts:** Google's `executeInParallel` refuses more than 50 accounts ("an exception is thrown and no accounts are processed"), so the script reads them one by one instead, within the normal 30-minute limit. When less than 3 minutes are left, it stops reading, writes the sheet, and marks the accounts it did not reach as SKIPPED. If you see SKIPPED, split the accounts with labels and run one copy of the script per label.
- **Each account in its own time zone.** "Yesterday" is yesterday in that account's time zone, and the sheet shows the date used.
- **Two queries per account.** One reads cost, clicks, conversions and conversion value per campaign per day, from the first day of last month (or 14 days back, whichever is earlier) to yesterday. All campaigns are read, enabled or paused, so a campaign paused yesterday still counts for the days it ran. The other reads the daily budget of each enabled campaign. Campaigns that have ended or not started yet are left out, a shared budget is counted once, and total budgets over dates (not daily) are named in the Flags column but not added.
- **Periods.** Last 7 days = the 7 days ending yesterday; previous 7 days = the 7 before them. Month to date = from the 1st of yesterday's month to yesterday; it is compared with the same days of the month before (on the 31st, the shorter month stops at its last day).
- **Month pace** = cost month to date / (daily budgets x 30.4 x days passed / days in the month). 100% means on track for the monthly limit of the budgets as they are today.

## What the sheet shows

**Overview tab**, rewritten on every run: one row per account, sorted by currency and then by month-to-date cost. Columns: Account, Customer ID, Currency, Yesterday (the date), Cost yesterday, vs same day last week %, Cost last 7 days, vs previous 7 days %, Clicks last 7 days, Conversions last 7 days, vs previous 7 days %, CPA last 7 days, Conv. value last 7 days, ROAS last 7 days %, Cost month to date, vs same days last month %, Conversions month to date, CPA month to date, Conv. value month to date, ROAS month to date %, Daily budgets (sum), Yesterday cost / daily budgets %, Planned to date (budgets x 30.4), Month pace %, Flags, Status.

Status is OK, flagged, "no cost in the period" (an account that spent nothing in the whole period read; not flagged, so dormant accounts do not fill your email), ERROR (with Google's message, for example missing access) or SKIPPED. Under the accounts, a block of **totals per currency**: how many accounts, cost, clicks, conversions, CPA, conversion value and ROAS, one line per currency.

**History tab:** one row per account per day with yesterday's cost, clicks, conversions and conversion value. Running twice on the same day replaces that day's rows, so nothing is counted twice.

## What the email shows

The manager account name, how many accounts were read, then each flagged account with its flags, yesterday's cost, the last 7 days' cost and conversions. Then the totals per currency, the number of accounts without cost, the accounts that could not be read, and the sheet link.

With `EMAIL_WHEN = 'FLAGS'` there is no email when nothing is flagged; the Logs say "OK: no account flagged."

## When an account is flagged

1. **No cost yesterday:** open the account and check, in this order, billing (a declined card or an expired prepayment stops everything), policy (disapproved ads or a suspended Merchant Center), and whether someone paused the campaigns. The Change history in that account shows who changed what.
2. **Cost far above or below the 7-day average:** a jump often means a budget or bid strategy change, a new campaign, or a seasonal day; a drop often means a budget was lowered, ads were disapproved or a feed broke. Run [Anomaly Alert](/free/anomaly-alert-script) in that account to see which campaign moved.
3. **0 conversions in 7 days with cost:** check conversion tracking first (Goals > Conversions > Summary in that account). If tracking works, the account is spending without results; look at search terms and the most expensive campaigns.
4. **Yesterday's cost at 90% or more of the daily budgets:** the account is limited by budget or close to it. If CPA and ROAS are good, the budget may be holding back sales; if not, the budget is the only thing stopping more waste. In both cases it is a decision to make, not a bug.

## Limits

- **Budgets are read as they are today.** If budgets were changed during the month, the month pace mixes old spend with new budgets. On the real account below, December spend was planned with higher budgets earlier in the month, so the pace shows 292% against today's budgets.
- **Conversions by click date.** The last few days can still grow, so "0 conversions in 7 days" in a small account with long decision times can be early. Look at the account before you act.
- **No total across currencies.** If you need one number in one currency, convert it yourself in the sheet with an exchange rate you choose; the script does not guess rates.
- **Sub-manager accounts are not rows.** Their client accounts are read like any other client.
- **More than 50 accounts:** read one by one and may hit the 30-minute limit, see above. Each account gets its own quota from Google.
- Budget sums count enabled campaigns that can still serve. A campaign whose budget is limited by other means (portfolio bid strategy targets, ad schedule) still counts with its full budget.
- No charts; insert a chart on the History tab if you want one.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| `AdsManagerApp.accounts()`, `withCondition`, `select` | [Ads Manager Scripts](https://developers.google.com/google-ads/scripts/docs/concepts/manager-scripts) | "By default, closed, canceled, and suspended accounts are not returned."; "After you select a client account, any further API calls apply to the client account" |
| Sub-managers are not returned | [AdsManagerApp](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp) | "MCC Accounts that manage other accounts (i.e. Client Managers) are not returned." |
| `executeInParallel`: at most 50 accounts | [ManagedAccountSelector](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_managedaccountselector) | "If the selector contains more than 50 accounts, an exception is thrown and no accounts are processed." |
| 30 minutes, 60 with a callback | [Limits](https://developers.google.com/google-ads/scripts/docs/limits) | "Ads Manager scripts can normally execute for a maximum of 30 minutes"; with `executeInParallel` and a callback "it can execute up to a maximum of 60 minutes" |
| Per-account quota | same page | "Each account processed by an Ads Manager script gets its own quota" |
| `ExecutionResult` statuses | [ExecutionResult](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_executionresult) | OK, ERROR, "TIMEOUT - execution has failed to finish because it ran out of time." |
| Label filter: `accountLabels()`, `AccountLabel.accounts()` | [AccountLabelSelector](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_accountlabelselector), [AccountLabel](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_accountlabel) | `withCondition("Name CONTAINS 'priority'")`; accounts() "Returns the selector of all accounts to which the account label is applied." |
| `getRemainingTime()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns the remaining time in seconds the script is allowed to execute." |
| `segments.date`, `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value`, `customer.currency_code` | [customer fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer) | "Date to which metrics apply."; "The sum of your cost-per-click (CPC) and cost-per-thousand impressions..."; "Immutable. The currency in which the account operates." |
| `campaign.serving_status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Output only. The ad serving status of the campaign."; values ENDED NONE PENDING SERVING SUSPENDED |
| `campaign_budget.amount_micros`, `period`, `resource_name` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "The average daily amount to be spent by the campaign. This field is used when the CampaignBudget period is set to DAILY" |
| 30.4 days per month | [About average daily budgets](https://support.google.com/google-ads/answer/6385083?hl=en) | "Your daily spending limit (two times your average daily budget for most campaigns)"; "Your monthly spending limit (30.4 times your average daily budget for most campaigns)" |
| `AdsApp.search`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case in the query" |
| `MailApp.sendEmail`, `SpreadsheetApp` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app), [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | send an email; create and open a spreadsheet |
| Leader version | [adsscripts.com scripts list](https://adsscripts.com/scripts), [OptiScore Tracker - MCC](https://adsscripts.com/scripts/google-ads-scripts/optiscore-tracker-mcc) | 4 scripts tagged MCC, none of them a cross-account overview. The closest, OptiScore Tracker MCC, filters accounts by a label, checks "up to 50 accounts in 1x" one by one, and writes an account overview sheet plus one Drive folder per account with optimization score and campaign data. No cost, conversions or budget columns. |

The queries ran read-only on a real manager account through the API (31 December 2026), no change anywhere. `customer_client` from the manager account: 67 rows, the manager itself included. Of these, 44 are enabled client accounts, which is what `AdsManagerApp.accounts()` returns by default: 27 in USD, 14 in UAH, 2 in GBP, 1 in EUR. The rest: 3 manager accounts (the top one included), 15 canceled, 5 closed. 44 is under 50, so on this manager account the script would use `executeInParallel`. Four currencies in one manager account is why there is no grand total.

Per account, on 3 clients in 3 currencies:

- **goodevas.de (USD, New York time):** daily account totals 1 November to 30 December: 59 rows (no row for 4 December: no stats that day). The script's campaign query for 30 December: 5 rows, sum USD 815.94, equal to the account total for that day. Budget query: 5 enabled campaigns, all serving, daily budgets USD 710.49. Through the script's logic: last 7 days USD 6175.74 and 84.41 conversions (cost -60% against the 7 days before), month to date USD 61004.56 (+23% against 1 to 30 November), ROAS month to date 326%, yesterday 115% of the daily budgets, flagged with the defaults.
- **goodevas.uk (GBP, London time):** 60 daily rows. Budget query: 5 enabled campaigns, one of them (Pmax_Rizdvo_UK, GBP 72.00) has ended and is left out, so daily budgets are GBP 242.00. Yesterday GBP 219.71 = 91% of them, flagged with the defaults. Last 7 days GBP 1857.60, month to date GBP 17493.87.
- **goodevas.ua (UAH):** 0 rows in both queries: "no cost in the period", not flagged.

The full period of the campaign query (1 November to 30 December, per campaign per day) was not pulled through the API for this page; the daily account totals from the `customer` resource were used for the same days. On 30 December, the one day checked both ways, the two match to the cent.

Local test on 3 data sets plus a label check (mock of AdsManagerApp, AdsApp, SpreadsheetApp and MailApp, node): the 3 real accounts with `BUDGET_USED_PCT` 120 → numbers as above, read in parallel, three currency total rows and no grand total, "OK", no email; the same accounts with the defaults → 1 email, goodevas.de (115%) and goodevas.uk (91%) flagged for budget use, goodevas.ua counted as without cost; 52 made-up accounts in EUR and USD with no `EMAIL` → read one by one, not in parallel, flags for no cost yesterday (EUR 700.00 in the 7 days before), 0 conversions with EUR 700.00 cost, cost +160% against the 7-day average, a shared budget counted once, a total budget named and not summed, one account with an authorization error shown as ERROR, the last 2 accounts SKIPPED when the time ran short, the History tab keeping an older day and replacing the same day instead of doubling it. An unknown label reads nothing; a label on one account reads only that account. Not yet run inside Google Ads Scripts itself.
