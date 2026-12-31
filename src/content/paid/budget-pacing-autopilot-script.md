# Budget Pacing Autopilot: a Google Ads script that keeps a monthly budget on target by itself

You agreed a monthly budget with a client or with finance. Google Ads only knows daily budgets: on one day a campaign may spend up to 2 times its daily budget, and over the month up to 30.4 times it. So you set the budgets on the 1st, check them every few days, nudge them up when the month runs slow, cut them when it runs hot, and on a busy month you pause campaigns by hand on the 28th and forget to switch them on again on the 1st. This script does that work for you. On every run it looks at what the month has spent, works out what each day may still cost, sets the daily budgets for today, pauses at the limit, and switches back on what it paused when the new month starts.

- **What it controls:** one money target for the month (`MONTHLY_BUDGET`) across all campaigns you pick: by name, by label, or the whole account. Search, Shopping, Performance Max, Demand Gen, Display and Video are all counted, because spend is read from the campaign report.
- **How it sets budgets:** money left this month / days left, weighted by day of the week if you want (more on Saturdays, less on Mondays). Today's amount is split between the daily budgets by each budget's share of this month's spend. A shared budget is changed once, with the spend of all its campaigns.
- **Safety limits:** a budget never moves more than 20% in one day, never goes below 5, is raised at most once a day, and no budget goes up on a day the month needs less money (or down on a day it needs more). All of these are settings.
- **Pause and resume:** when the month's spend reaches 100% of the target, it pauses the campaigns and puts its own label `kampaio-paced` on them. When a new month starts it re-enables only the campaigns that carry this label: a campaign you paused yourself stays paused.
- **What it changes:** daily budget amounts, campaign status (pause, re-enable) and the one label it creates. With `PREVIEW_MODE = true` (the default) it changes **nothing**: it writes what it would do to the Log tab and the email. Every real or would-be action goes to the Log tab with time, entity, old value, new value, reason and applied yes / no.
- **Time to set up:** 10 minutes, then a few days in Preview mode.

## What this adds over the free scripts

It builds on four of our free scripts, which only tell you:

- [Budget Pacing](/free/budget-pacing-script) emails you which daily budgets run too fast or too slow against an even pace. Here the same pace is the input, and the script sets the budgets itself.
- [Monthly Budget Tracker](/free/monthly-budget-tracker-script) forecasts where the account will end the month and on purpose never pauses anything. This script acts on that forecast: it pauses at your limit and resumes on the 1st.
- [Budget Overdelivery Alert](/free/budget-overdelivery-alert-script) shows the days when Google spent more than the daily budget. This script uses the same rule (up to 2 times on one day) to warn how far today could take the month, and the pause line is the hard stop.
- [MCC Overview](/free/mcc-overview-script) shows the month pace of many accounts as one column. This script manages one account at a time.

The leaders in this job, and what they do (from their own pages, December 2026):

| Leader | What it does | Price (market.md) |
|---|---|---|
| Google Flexible Budgets (free solution script) | spreads a fixed total over a date range for **one campaign**, evenly or weighted to the end; sets the budget to zero when the total is reached | free |
| Optmyzr Reach Target Monthly Spend | moves campaign or shared budgets towards a monthly target; even, front-loaded, back-loaded or by day-of-week potential; rollover of unspent money; **does not pause** | in Optmyzr plans from $209/month |
| Optmyzr Pause When Things Spend Too Much (Flexible Budgets) | pauses an item over its budget, emails, re-enables in the next period; does not move budgets | same plans |
| PaceWise Auto-Pause / Auto-Pacing | pauses tracked campaigns at 100% of the client budget; adjusts daily budgets within set limits; audit trail; every 15 minutes; Google, Microsoft, Meta, TikTok | $45 a month billed yearly, $55 monthly, up to $10,000 ad spend |
| Brainlabs Budget Manager (free script) | an MCC sheet: download all budgets, type new amounts, upload them; no automatic pacing | free |

What you get here in one script: pacing and pausing together (Optmyzr splits them into two scripts, Google's free script only zeroes one campaign), the whole account or any set of campaigns instead of one campaign, shared budgets changed once, day-of-week weights, a hard limit per day on every change, a preview mode and a Log of every action, and resume that only touches what the script paused. It is a script in your own account: no data leaves Google Ads, no monthly fee.

What the leaders have that this script does not: PaceWise works across Google, Microsoft, Meta and TikTok in one dashboard, updates every 15 minutes and has custom billing cycles with rollover; Optmyzr has front-loaded and back-loaded curves, a day-of-week pattern it learns from past weeks, and rollover of last month's unspent money. Ours runs at most hourly (the Google Ads Scripts limit), uses day-of-week weights you set, and works on calendar months. Google Ads Scripts cannot reach other ad platforms.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Budget Pacing Autopilot" and paste the code below.
3. Set `MONTHLY_BUDGET` (account currency) and your email at the top. To manage only some campaigns, fill `CAMPAIGN_NAME_CONTAINS`, `CAMPAIGN_NAME_DOES_NOT_CONTAIN` or `CAMPAIGN_LABEL`. Leave `PREVIEW_MODE = true`.
4. Click **Authorize now**, then **Preview**. The Logs show the link of the new spreadsheet with the Log tab; paste it into `SPREADSHEET_URL`. Then you see either "OK: nothing to change." with the month's numbers, or the list of what the script would do.
5. On the Scripts page, set Frequency to **Hourly** (or Daily, early in the morning). Let it run a few days in Preview mode, read the Log tab, and only then set `PREVIEW_MODE = false`.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `budget-pacing-autopilot.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| MONTHLY_BUDGET | 0 (must be set) | the most the campaigns in scope may cost this calendar month, account currency |
| PREVIEW_MODE | true | `true` changes nothing and only logs and emails what it would do; `false` makes the changes |
| SPREADSHEET_URL | '' | spreadsheet with the Log tab; empty = a new one is created in Preview. Required for live changes |
| EMAIL | you@example.com | where the report goes; several addresses separated by commas; empty = no email |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| CAMPAIGN_LABEL | '' (none needed) | only campaigns with this label |
| DAY_OF_WEEK_WEIGHTS | all 1 | money per weekday relative to each other; SAT: 1.5 gives Saturday 50% more than a day with 1 |
| MAX_DAILY_CHANGE_PCT | 20 | a budget moves at most this % in one day, up or down, counted from its amount at the start of the day |
| MIN_DAILY_BUDGET | 5 | never set a daily budget below this, account currency |
| MIN_CHANGE_PCT | 5 | leave a budget alone when the new amount is less than this % away from the current one |
| PAUSE_AT_PCT | 100 | pause the campaigns when the month's spend reaches this % of MONTHLY_BUDGET |
| RESUME_ON_FIRST | true | when the month's spend is below the pause line again (a new month, or you raised MONTHLY_BUDGET), re-enable the campaigns the script paused |
| PAUSE_LABEL | kampaio-paced | the label the script creates and puts on campaigns it pauses; it only re-enables campaigns with this label |

`MAX_DAILY_CHANGE_PCT`, `MIN_DAILY_BUDGET` and `MIN_CHANGE_PCT` are a **rule of thumb**, not a Google number. Google does not publish how big a budget step is "safe" for Smart Bidding; 20% a day lets a budget double in four days and halve in three, which is fast enough to steer a month and small enough to read the effect in the stats. `PAUSE_AT_PCT` 100 is your own target; set 95 if you want a margin for the hour between two runs.

## How the numbers are worked out

1. **Spent this month** = cost of every campaign in scope, enabled or paused, from the 1st to today (today so far). Campaigns you paused mid-month still count: their money is gone.
2. **Plan for today** = (MONTHLY_BUDGET - spent) x today's weight / sum of the weights of today and every day left. Today counts as a day left, the same way Google does: after a budget change, "your spend for the rest of the month won't exceed your new average daily budget times the number of calendar days left in the month".
3. **Budgets the script does not change** are taken off the plan at today's amount: budgets with no spend this month (nothing to split by), shared budgets also used by an enabled campaign outside your filter (changing them would move someone else's money), and total budgets over campaign dates.
4. **The rest is split** between the other daily budgets by their share of this month's spend. A shared budget is one budget with the spend of all its campaigns in scope.
5. **Limits:** each new amount is held within +/- `MAX_DAILY_CHANGE_PCT` of the amount at the start of the day (read from the Log tab), then raised to `MIN_DAILY_BUDGET` if lower. A budget is not raised when it was already changed today, because Google's daily limit for a day "is based on the highest average daily budget that you chose for that day": raising and then lowering would leave the higher limit in place. No budget goes up when today's plan is below the sum of the current budgets, and none goes down when it is above. Changes below `MIN_CHANGE_PCT` are skipped.
6. **Pause:** when spent >= `PAUSE_AT_PCT`% of MONTHLY_BUDGET, every enabled campaign in scope is paused and gets the label. Budgets are not changed in that run.

## What the email and the Log show

The email comes only when something was done (or would be done in Preview mode). It shows the month: spent, % of the target, money left, days left, the plan for today with the weekday weight, and the sum of the daily budgets before and after the run. Then the campaigns paused or re-enabled, and every budget change with old and new amount and the reason ("share of month spend 6.1% x today's plan 588.98 = 35.87, capped at -20% a day"). At the bottom: budgets left as they are and why, and a warning when today could take the month over the target if Google spends 2 times the daily budgets.

The Log tab has one row per action: time, account, type (Budget, Campaign, Label), entity, resource name, old value, new value, reason, and applied: `yes`, `no (preview)` or `no (error: ...)` with Google's error text. The script also reads this tab to know which budgets it already changed today.

No email when there is nothing to change; the Logs still show "OK: nothing to change." with the month's numbers.

## When you get an alert

1. **In Preview mode, read the Log tab for a few days first.** Check that the campaigns in scope are the right ones and that the amounts look like what you would set by hand. Only then set `PREVIEW_MODE = false`.
2. **Budgets capped at -20% day after day:** the month runs clearly ahead of plan and the step limit holds the script back. That is intended: the pause line is the hard stop. If you want the month to slow faster, raise `MAX_DAILY_CHANGE_PCT`.
3. **"Left as they are because the month needs less money today":** a budget with a big share of the spend would get more by its share, but the month as a whole has to slow down, so nothing goes up today. When this repeats, the other campaigns are already at their minimum; decide yourself which campaign should give way.
4. **Campaigns paused:** the month has reached your target. They come back on the 1st by themselves. To let them run now, raise `MONTHLY_BUDGET`: on the next run the spend is below the pause line again and the script re-enables them. Do not remove the label by hand if you want the script to resume them.
5. **An error in the Log:** Google refused a change (for example a currency or campaign type that does not accept the amount). The rest of the run still goes on; fix that budget by hand or exclude the campaign by name.

## Limits

- One account per copy. In a manager account, put a copy in each client account.
- Runs at most once an hour (Google Ads Scripts' most frequent schedule). Between two runs Google may spend up to 2 times today's daily budgets; with a daily schedule the pause can come up to a day late. You never pay more than Google's spending limits; served cost above them is covered by Google.
- Cost data can lag about 3 hours, so a run just after midnight may still see part of yesterday as "spent".
- The calendar month only. No custom billing cycles and no rollover of last month's unspent money.
- On a day with a weight above the average, Google's own monthly limit for a changed budget (spent + new budget x days left) is briefly above your target; the pause line is what holds the month.
- Shared budgets used by an enabled campaign outside your filter are not changed, only counted. Total budgets over campaign dates are not changed; their spend counts toward the month.
- A budget with no spend this month is left as it is (it has no share to split by), so on the 1st nothing is changed until the month has spend.
- Amounts are rounded to 0.01 of the account currency. For a currency without cents Google may refuse the amount; you see it as an error in the Log.
- Campaigns with ad schedules: Google paces them over calendar days too, not scheduled days, so the plan works the same way.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| Up to 2 times the daily budget on one day, 30.4 times in a month | [About overdelivery and your average daily budget (2375423)](https://support.google.com/google-ads/answer/2375423?hl=en) | "your campaign might spend up to twice your average daily budget" |
| You never pay more than the limits | [About average daily budgets (6385083)](https://support.google.com/google-ads/answer/6385083?hl=en) | "you will never pay more than" the daily and the monthly spending limit |
| After a change, rest of month = new budget x calendar days left | [About spending limits (10486637)](https://support.google.com/google-ads/answer/10486637?hl=en) | "won't exceed your new average daily budget times the number of calendar days left" |
| Daily limit uses the highest budget set that day | [How budget changes take effect (10487143)](https://support.google.com/google-ads/answer/10487143?hl=en) | "based on the highest average daily budget that you chose for that day" |
| Ad schedules: pacing over calendar days | [About spending limits (10486637)](https://support.google.com/google-ads/answer/10486637?hl=en) | "remaining calendar days in the month (not the remaining number of days the campaign is scheduled to run)" |
| Cost data delay about 3 hours | [Flexible Budgets solution](https://developers.google.com/google-ads/scripts/docs/solutions/flexible-budgets) | "reports data such as cost could be delayed by about 3 hours" |
| `AdsApp.search` runs GAQL, fields in lowerCamelCase | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp), [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `AdsApp.mutate` with update + updateMask, remove by resource name, `MutateResult.isSuccessful()` | [Mutate in scripts](https://developers.google.com/google-ads/scripts/docs/features/mutate) | "specify either create , remove , or both update and updateMask" |
| `AdsApp.getExecutionInfo().isPreview()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns true if the script is currently being previewed" |
| `campaign.status` (ENABLED, PAUSED) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The status of the campaign." |
| `campaign.labels` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The resource names of labels attached to this campaign." |
| `campaign.resource_name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "customers/{customer_id}/campaigns/{campaign_id}" |
| `campaign_budget.amount_micros` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "The average daily amount to be spent by the campaign." and "capped at 30.4 times this daily amount" |
| `campaign_budget.period` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "Period over which to spend the budget." (DAILY, CUSTOM_PERIOD) |
| `campaign_budget.explicitly_shared`, `campaign_budget.name` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "If true, the budget was created with the purpose of sharing" |
| `label.name`, `label.resource_name` | [label fields, v26](https://developers.google.com/google-ads/api/fields/v26/label) | "customers/{customer_id}/labels/{label_id}" |
| CampaignLabel: fields `campaign`, `label`; resource name | [CampaignLabel, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/CampaignLabel) | "customers/{customer_id}/campaignLabels/{campaign_id}~{label_id}" |
| `metrics.cost_micros`, `segments.date BETWEEN` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign), [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| Weekday number `u` | [Utilities.formatDate](https://developers.google.com/apps-script/reference/utilities/utilities), [SimpleDateFormat](https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html) | "Day number of week (1 = Monday, ..., 7 = Sunday)" |
| Leaders | [Google Flexible Budgets](https://developers.google.com/google-ads/scripts/docs/solutions/flexible-budgets), [Optmyzr enhanced scripts list](https://help.optmyzr.com/en/articles/5720560-list-of-available-enhanced-scripts-in-optmyzr), [Optmyzr Reach Target Monthly Spend guide](https://help.optmyzr.com/en/articles/3120995-reach-target-monthly-spend-user-guide), [Optmyzr budget scripts FAQ](https://help.optmyzr.com/en/articles/3121005-budget-scripts-faqs), [PaceWise pricing](https://pacewise.app/pricing), [Brainlabs budget-manager.js](https://github.com/Brainlabs-Digital/Google-Ads-Scripts/blob/master/Managing/budget-manager.js) | read December 2026, one page at a time |

The script's three GAQL queries ran read-only on a real Google Ads account through the API on 31 December 2026, exactly as the script sends them, for 1 to 31 December (31 December still running). The campaign query returned 31 campaigns: 5 enabled, 26 paused, every one on its own daily budget (none explicitly shared, none a total budget). The 5 enabled daily budgets add up to 710.49 USD. The spend query returned 31 rows, 20 of them with cost; the month so far cost 61,411.02 USD, of which 40,337.72 USD by the 5 enabled campaigns and 21,073.30 USD by campaigns paused now. The label query returned 1 label, so `kampaio-paced` would be created on the first pause. Nothing was changed in the account.

Local test (mock of AdsApp, MailApp, SpreadsheetApp, node), 3 cases plus variants, all checks pass: (1) nothing to do: three campaigns on 15 December exactly on pace (plan for today 180 = the sum of the budgets), live mode → 0 mutate calls, no email, "OK" in the Logs. (2) problem, the real data above with `MONTHLY_BUDGET` 60,000 (spent 102.4%): in Preview mode 0 mutate calls, 11 would-be rows in the Log and one email naming the 5 enabled campaigns; with `PREVIEW_MODE = false` exactly 11 mutate calls (create the label, pause 5 campaigns, label 5 campaigns) and no budget change; with `MONTHLY_BUDGET` 62,000 (99.1%, 588.98 left on the last day) exactly 4 budget changes, each held at -20% (pMax / AT 57.49 → 45.99, Brand / DE 75 → 60, Brand / AT 40 → 32, pMax_Swedish-Wall_DE 178 → 142.40), pMax / DE not raised although its 72.8% share gives 429.07, and the 2x warning; the Google Ads Preview button with `PREVIEW_MODE = false` → 0 mutate calls. (3) edge: a Saturday with weekend weights 1.5 (plan 700), a shared budget of two campaigns changed once (200 → 240, the +20% cap), a shared budget also used by a campaign outside the filter, a total budget and a budget without spend all left as they are and named, a budget already changed today not raised again; and 1 January: of three paused campaigns only the two with `kampaio-paced` are re-enabled and their label removed (exactly 4 mutate calls, 0 in Preview mode). Not yet run inside Google Ads Scripts itself.
