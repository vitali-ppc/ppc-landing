# Target Autopilot: a Google Ads script that moves tROAS and tCPA targets in small, safe steps

Smart Bidding aims at the target you give it, not at the result your business needs. A campaign sits at a target ROAS of 342% and really brings 222%; another beats its goal for weeks and leaves volume on the table because nobody loosened the target. Moving targets by hand every week is slow, and moving them in big jumps resets learning. This script compares every campaign's real ROAS or CPA with your business goal each day and moves the target one small step toward it, inside hard limits, at most once per 14 days.

- **What it steers:** enabled campaigns on Target ROAS, Target CPA, Maximize conversion value with a target ROAS and Maximize conversions with a target CPA, any campaign type (Search, Shopping, Performance Max and others), plus portfolio strategies owned by the account.
- **What it compares:** the real ROAS or CPA over 30 days, leaving out the last 3 days because their conversions still come in, against the goal you write in the "Goals" tab. Not against the current target.
- **What it does:** real result more than 10% better than the goal: loosens the target (more volume). More than 10% worse: tightens it. One step is at most 10%, and the target never leaves your bounds.
- **When it does nothing:** fewer than 30 conversions, bid strategy in learning, a target change in the last 14 days (also one made by hand), the budget is the limit, or your seasonal pause dates.
- **What it changes:** only target ROAS and target CPA, and only after you set `PREVIEW_MODE = false`. Out of the box it changes nothing and only writes what it would do.
- **Time to set up:** 10 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Target Autopilot" and paste the code below. Leave `PREVIEW_MODE = true` and `SPREADSHEET_URL` empty. Put your email in `EMAIL`.
3. Click **Authorize now**, then **Preview**. The Logs show the link to a new spreadsheet. Paste it into `SPREADSHEET_URL`. In its "Goals" tab every campaign with a target is already listed, with the target it had; write your goal next to each one you want steered (ROAS in %, CPA in account currency).
4. Click **Preview** again. The "Proposals" tab and the Logs show what it would change and why. Let it run a few days with `PREVIEW_MODE = true` and read the proposals; when you agree with them, set `PREVIEW_MODE = false`.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `target-autopilot.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| PREVIEW_MODE | true | `true` = change nothing, only write proposals; `false` = really change targets |
| SPREADSHEET_URL | empty | empty = a new spreadsheet is created (link in the Logs); then paste the link here |
| EMAIL | you@example.com | where the summary goes; several addresses separated by commas; empty = sheet only |
| EMAIL_ONLY_WHEN_ACTION | true | `true` = email only when a target is (or would be) changed, or a change failed |
| LOOKBACK_DAYS | 30 | how many days the real ROAS or CPA is measured on |
| CONV_LAG_DAYS | 3 | the most recent days left out, because their conversions still come in |
| COOLDOWN_DAYS | 14 | a campaign is changed at most once in this many days, changes by hand included |
| TOLERANCE_PCT | 10 | nothing happens while the real result is within this % of the goal |
| MAX_STEP_PCT | 10 | one change moves the target by at most this % |
| MIN_CONV | 30 | campaigns or portfolios with fewer conversions in the period are left alone |
| MIN_TARGET_ROAS_PCT / MAX_TARGET_ROAS_PCT | 100 / 1000 | the target ROAS stays between these (in %) |
| MIN_TARGET_CPA / MAX_TARGET_CPA | 1 / 500 | the target CPA stays between these (account currency) |
| MAX_DISTANCE_FROM_GOAL_PCT | 50 | the target never moves further than this % from the goal |
| SKIP_LEARNING | true | leave campaigns alone while their bid strategy status is "Learning" |
| NO_LOOSEN_WHEN_BUDGET_LIMITED | true | do not loosen the target of a campaign limited by budget |
| MAX_CHANGES_PER_RUN | 10 | at most this many changes per run, biggest spenders first |
| SEASONAL_PAUSE | [] (none) | date ranges when nothing is changed, e.g. `[['2026-11-20', '2026-12-02']]` |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. Google only says to leave the most recent conversion delay out; how many days that is depends on your buyers, and our free [Conversion Lag](/free/conversion-lag-script) script measures it: put its "90% within" number into `CONV_LAG_DAYS`. A step of 10% every 14 days moves a target by about a fifth in a month; if that is too fast for you, lower `MAX_STEP_PCT`.

**The Goals tab.** One row per campaign or portfolio: name (exactly as in Google Ads; for a portfolio its strategy name), goal type (ROAS or CPA), goal, and optional min and max target for that row. ROAS can be written as 350, 350% or 3.5, all mean 350%. A row with an empty goal is listed but never changed. The narrowest bound wins: the settings, the row, and `MAX_DISTANCE_FROM_GOAL_PCT` around the goal.

**The seasonal pause** also holds the script when the measured period overlaps a pause range, not only during it. So a Black Friday week in the data does not push your January target.

## What the sheet and the email show

- **Proposals** (rewritten every run): every campaign and portfolio with cost, conversions, conversion value, real ROAS or CPA, goal, current target, new target and a status: "Changed", "Would change", "OK: within 10% of the goal", "Cooldown: target changed on 2026-12-26 by GOOGLE_ADS_WEB_CLIENT, next change possible in 9 days", "Skipped: bid strategy is learning", "Held: beats the goal but is limited by budget", "Held: seasonal pause".
- **Log** (only grows): one row per real or would-be change: date, campaign or portfolio, its resource name, ROAS or CPA, old value, new value, reason, applied (yes / no (preview) / no (error)) and the error text if Google refused it.
- **Goals**: your input. New campaigns with a target are added at the bottom with an empty goal.
- **Email**: each change with old and new target, the reason in one line ("Tighten: real CPA 66.17 is 40% worse than the goal 40.00"), cost and, for ROAS, conversion value; then one line for every other campaign with its status. Subject "Target Autopilot: 2 target(s) changed" or "2 change(s) proposed" in preview.

## When you get an alert

1. **"Would change" in preview:** read the reason. If the goal in the sheet is right and the numbers look normal, the step is what you would do by hand. If a number looks wrong, check conversion tracking first (Goals > Conversions > Summary): a broken tag looks exactly like a campaign that stopped converting, and the script would tighten the target on false data.
2. **"Changed":** nothing to do. The campaign is in cooldown for 14 days; Google's bid strategy may show "Learning" for a while after the change, and the script waits for that too.
3. **Tightening again and again, results do not move:** the goal may not be reachable at this budget and in this auction. Look at the landing page, offer, feed and search terms, or set a more realistic goal.
4. **"Held: limited by budget":** the campaign beats the goal and is limited by budget. A looser target would not buy more; a bigger budget would.
5. **"FAILED":** Google refused the change; the error text is in the Log tab. Most often the strategy was changed meanwhile, or the value is outside what Google allows.

## What this adds over the free scripts

It builds on three of our free scripts, which only report:

- [Target Deviation](/free/target-deviation-script) tells you a campaign misses its target by more than 20%. It compares with the target, changes nothing and does not know your business goal.
- [Smart Bidding Without Target](/free/smart-bidding-without-target-script) lists campaigns with no target at all. Target Autopilot leaves those alone and names them ("no target set"); give them a target first.
- [Conversion Lag](/free/conversion-lag-script) measures how many recent days to leave out; that number goes into `CONV_LAG_DAYS`.

Target Autopilot is the one that acts: goal per campaign from a sheet, steps, bounds, cooldown that also sees changes by hand, learning and budget checks, seasonal pause, a full log, and a preview mode on by default.

Leader versions (from our market check, December 2026):

- **Optmyzr Rule Engine**: custom rules that can change bids and targets, inside plans from $209/month (yearly, up to $25K spend); daily runs only from the Premium plan, Essentials runs weekly or monthly. It is a whole platform; this is one script you own.
- **Frederick Vallaeys "Set tROAS by Min Temp"** (free example script, GitHub gist): multiplies the current target ROAS of one campaign, named in the code, by 1.5 when tomorrow's minimum temperature is below a threshold. No bounds, no cooldown, no goal, and it uses `AdsApp.campaigns()`, which does not return Shopping or Performance Max campaigns. Every run multiplies again.
- **Flowboost "Auto-scale with budget utilization"** (paid, price not public) moves budgets, not targets. Flowboost's **"August 17 Bidding Update Script"** does move targets: when a campaign runs into its budget it raises the target ROAS in small steps, and lowers it back to a floor from a "Targets" tab when the budget is no longer the limit, at most once a day.

What Flowboost's target script has that this one does not: it uses budget use as the signal and raises the target of budget-limited campaigns. This script judges against your business goal and only refuses to loosen a budget-limited campaign. The two answer different questions; do not point both at the same campaigns.

## Limits

- **Portfolio strategies:** only the account's own portfolios are changed. A portfolio shared from a manager account is listed as "belongs to a manager account, change it there". Google's change history (`change_event`) does not record portfolio strategy edits, so for a portfolio the cooldown sees this script's own changes (Log tab) and target changes on its campaigns, but not a change you made by hand on the portfolio itself. After such a change, add a row to the Log tab with that date, the portfolio's resource name and "yes" in Applied.
- **Change history:** Google keeps `change_event` for 30 days, so `COOLDOWN_DAYS` above 29 is read from the Log tab only. Google also says it "may not include every change seen in the web client's Change History".
- **Ad group targets** are not read or changed. An ad group with its own target keeps it.
- **Currency:** CPA is rounded to cents. Goals and bounds are in the account currency.
- **One step per run per campaign,** at most `MAX_CHANGES_PER_RUN` per run, and one run a day. A target far from where it should be takes weeks; that is the point.
- **Only enabled campaigns.** A paused campaign is not read at all.
- **Seasonality adjustments** (Tools > Bid strategies > Advanced controls) are not read. Use `SEASONAL_PAUSE` for the same dates so the script does not fight them.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.mutate(operation)` changes any resource with a Google Ads API operation | [Mutate, Google Ads scripts](https://developers.google.com/google-ads/scripts/docs/features/mutate) | "Specify update in your operation, passing in an object with the resource name specified" and "specify an updateMask" |
| A mutate result can be checked | [Mutate, Google Ads scripts](https://developers.google.com/google-ads/scripts/docs/features/mutate) | `result.isSuccessful()` and `result.getErrorMessages()` |
| Why not `campaign.bidding().setTargetRoas()` | [CampaignBidding reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_campaignbidding) | "Value must be a number (representing percentage) between 1.0 and 100000.0", while the API field is a ratio (next row); the script uses the API field so 3.42 always means 342%, and it works for Shopping and Performance Max too |
| Target ROAS is a ratio: 3.42 = 342% | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | `campaign.target_roas.target_roas`: "The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0" |
| `campaign.maximize_conversion_value.target_roas` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If set, the bid strategy will maximize revenue while averaging the target return on ad spend." |
| `campaign.target_cpa.target_cpa_micros`, `campaign.maximize_conversions.target_cpa_micros` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "specified in micro units of the bidding strategy's currency" |
| `campaign.bidding_strategy_system_status` (learning, limited by budget) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The system status of the campaign's bidding strategy." Values include LEARNING_NEW, LEARNING_SETTING_CHANGE, LEARNING_BUDGET_CHANGE, LIMITED_BY_BUDGET |
| `campaign.bidding_strategy_type`, `campaign.bidding_strategy` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The resource name of the portfolio bidding strategy used by the campaign." |
| `bidding_strategy.*` targets, `status`, `resource_name` | [bidding_strategy fields, v26](https://developers.google.com/google-ads/api/fields/v26/bidding_strategy) | "customers/{customer_id}/biddingStrategies/{bidding_strategy_id}"; status ENABLED / REMOVED |
| `change_event.change_date_time`, `campaign`, `changed_fields`, `client_type`, `change_resource_type`, `resource_change_operation` | [change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event) | `changed_fields`: "A list of fields that are changed in the returned resource."; `client_type`: "Where the change was made through." |
| `change_event` needs a date filter within 30 days and a LIMIT | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | "The date range must be within the past 30 days. The query must also include a LIMIT clause restricting results to at most 10,000 rows." |
| `change_event` has no bidding strategy resource type | [change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event) | `change_resource_type` lists CAMPAIGN, CAMPAIGN_BUDGET, AD_GROUP and others, no BIDDING_STRATEGY (the real query with it was refused: "Invalid enum value") |
| `AdsApp.getExecutionInfo().isPreview()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns true if the script is currently being previewed, or false if it is a live execution." |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value`; `segments.date BETWEEN` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign); [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | "If you use conversion-based bidding, your bid strategies will optimize for these conversions." |
| ROAS in % = conversion value / cost x 100; leave the latest conversion delay out | [About Target ROAS bidding](https://support.google.com/google-ads/answer/6268637?hl=en) | "excludes the most recent conversion delay period" |
| `SpreadsheetApp.create / openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create a spreadsheet, open one by URL; send an email |

All three GAQL queries ran read-only on a real Google Ads account (goodevas.de) through the API on 31 December 2026, with the exact filters the script builds that day:

- campaigns, 28 November to 27 December (30 days, the last 3 left out): **5 enabled campaigns**. One has a target: pMax / AT, Maximize conversions with a target CPA of 40.00, cost USD 2 799.88, 42.3 conversions, real CPA 66.17. pMax / DE and pMax_Swedish-Wall_DE run Maximize conversion value without a target; Brand / DE and Brand / AT run Target impression share. The Shopping campaigns with target ROAS from our market analysis are paused now, so the script does not read them.
- portfolio strategies owned by the account (`bidding_strategy`, status ENABLED): **0 rows**.
- `change_event` for campaign updates, 17 December to 1 January: **14 rows**, all status or tracking template edits, none touching a target or bid strategy, none on the 5 enabled campaigns.

With a goal of CPA 40 in the Goals tab, the script would propose pMax / AT: target CPA 40.00 to 36.00 (real CPA 40% worse than the goal, step capped at 10%).

Local test, 3 cases (mock of AdsApp, SpreadsheetApp and MailApp, node), all checks pass:

1. **Nothing to do:** the real data above with a goal of CPA 65 for pMax / AT (real 66.17, inside 10%), `PREVIEW_MODE = false`: 0 changes, no email, "OK" in Proposals, the other 4 campaigns named with their reason.
2. **Problem:** the real data with goal CPA 40 for pMax / AT, plus Shopping DE with its real December numbers (cost USD 4 965.95, conversion value USD 11 013.00, target ROAS 342%; marked enabled only for the test) and a goal of 300%. `PREVIEW_MODE = true`: **0 mutate calls**, 2 proposals (342% to 376%, 40.00 to 36.00), Log rows "no (preview)". `PREVIEW_MODE = false`: **exactly 2 mutate calls** (`target_roas.target_roas` = 3.76, `maximize_conversions.target_cpa_micros` = 36000000), Log "yes". `PREVIEW_MODE = false` run from the Preview button: 0 mutate calls. The next run with that Log tab: both in cooldown, 0 calls.
3. **Edge:** one account with a target changed by hand 5 days ago (cooldown, 9 days left), a learning campaign, a budget-limited campaign that beats its goal (not loosened), one with 12 conversions, a target at its ceiling, a manager-account portfolio, an own portfolio given as a number enum, a status-only change event (ignored), a name filter and `MAX_CHANGES_PER_RUN = 1`: **exactly 1 mutate call** (portfolio target CPA 40 to 44), the second change held for the next run. The same account inside `SEASONAL_PAUSE`: 0 calls, the would-be value shown. A mutate refused by Google: "FAILED" in the email and the error in the Log.

Not yet run inside Google Ads Scripts itself.
