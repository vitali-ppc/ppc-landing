# Smart Bidding Without Target: a free Google Ads script that emails you which campaigns spend the full budget with no CPA or ROAS ceiling

Maximize conversions and Maximize conversion value work in two ways. With a target CPA or target ROAS, Google aims at that average. Without one, Google says the strategy is "designed to spend the full daily budget", whatever each conversion costs. Sometimes that is what you want; often it is a campaign someone launched in a hurry and never came back to. This script lists every campaign that runs this way, with what it spent, what it brought and how much of its budget it uses.

- **What it checks:** every enabled campaign on Maximize conversions or Maximize conversion value without a target CPA or target ROAS, both standard strategies and portfolio strategies (also those shared from a manager account).
- **What it shows:** cost, conversions, real CPA, conversion value and real ROAS over the last 30 days, the daily budget, and the average daily spend of the last 7 days as a % of that budget. Campaigns at 90% or more are marked "spends the full budget".
- **When it emails:** when at least one such campaign exists (or, if you want, only when one of them spends the full budget).
- **What it changes:** nothing. It reads bid strategies, budgets and campaign stats and sends one email.
- **Time to set up:** 5 minutes.

How it differs from [Target Deviation](/free/target-deviation-script): that script takes campaigns **with** a target and tells you when the real CPA or ROAS is more than 20% off it. This one takes the campaigns **without** a target, the ones Target Deviation skips and only names in a line at the bottom. Run both and every Maximize conversions or conversion value campaign is covered once.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Smart Bidding Without Target" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the limits if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no enabled campaign on Maximize conversions or Maximize conversion value without a target." or the list of campaigns.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `smart-bidding-without-target.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| DAYS | 30 | period for cost, conversions, CPA and ROAS, ending yesterday |
| BUDGET_DAYS | 7 | the last days of the period used to measure how much of the daily budget is spent |
| BUDGET_USED_PCT | 90 | mark "spends the full budget" when the average daily spend in `BUDGET_DAYS` is at least this % of the daily budget |
| MIN_COST | 0 (all) | skip campaigns that spent less than this in the period (account currency) |
| ONLY_WHEN_FULL_BUDGET | false | `true` sends the email only when at least one campaign spends the full budget |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. Google does not say at what share a budget counts as "fully spent"; 90% over a week leaves room for days that run a little short. 7 days is long enough to smooth out one odd day and short enough to follow a budget you changed recently.

## What the email shows

The campaigns without a target, the most expensive first. For each: which strategy (Maximize conversions or Maximize conversion value, campaign strategy or the name of the portfolio), cost, conversions, CPA, conversion value and ROAS for the period, then the daily budget and the average daily spend of the last 7 days in money and in % of the budget. Campaigns at or above 90% carry the mark "SPENDS THE FULL BUDGET". A shared budget is measured with the spend of all enabled campaigns on it, and the email names the others.

At the bottom: the Maximize conversions and conversion value campaigns that do have a target (with the target), so you know they were seen and belong to Target Deviation, and any campaign whose portfolio strategy could not be read.

No email when there is no such campaign; the Logs still show "OK".

## When you get an alert

1. **Decide whether "spend everything" is what you want.** For a campaign that must spend its budget (a launch, a sale week), Maximize conversions without a target does exactly that. Leave it, and use the budget as your control.
2. **If you have a CPA or ROAS you must not exceed,** compare it with the real CPA or ROAS in the email. Google itself says: if you have an ROI goal, use Target CPA or Target ROAS. Setting the target changes the goal from spending the budget to reaching your average CPA or ROAS. Start near what the campaign really does now, not at your dream number: a target far from reality cuts volume hard.
3. **"Spends the full budget" with a CPA or ROAS that is fine:** the budget, not the bidding, is what limits the campaign. If you want more of the same, raise the budget in steps and watch CPA or ROAS, since the extra money buys the more expensive clicks.
4. **Low budget use without a target:** the campaign does not find enough auctions to spend its budget. A target would not change that; look at targeting, feed or assets.

## Limits

- The budget is the one set today. If you changed it during the last 7 days, the % compares old spend with the new budget. On real data this shows up as more than 100%: Google may spend up to 2 times the daily budget on a single day, so a week at 141% usually means the budget was lowered recently.
- Campaigns with a total budget over their dates (not a daily budget) are listed, but budget use is not measured.
- Targets are read at campaign and portfolio level. A target set on an ad group is not read.
- The "Lost IS (budget)" column is not used: Google says it is "incompatible with the bid strategy" for Maximize conversions. The script measures spend against the budget instead.
- CPA and ROAS of the last days are a little too high (CPA) or too low (ROAS), because conversions are counted on the click date and still come in. For the decision in step 2, look at a period that ended a few days ago.
- Only enabled campaigns with data in the period. Other strategies (Target impression share, Maximize clicks, Manual CPC, the older standalone Target CPA and Target ROAS) are not listed.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Maximize conversions without a target spends the full budget | [About Maximize conversions bidding](https://support.google.com/google-ads/answer/7381968?hl=en) | "designed to spend the full daily budget" |
| What a target changes | [About Maximize conversions bidding](https://support.google.com/google-ads/answer/7381968?hl=en) | "rather than spending your full budget to maximize conversions" |
| Lost IS (budget) does not fit these strategies | [About Maximize conversions bidding](https://support.google.com/google-ads/answer/7381968?hl=en) | "the column is incompatible with the bid strategy" |
| Maximize conversion value without a target ROAS | [About Maximize conversion value bidding](https://support.google.com/google-ads/answer/7684216?hl=en) | "tries to fully spend your average daily budget" |
| With a target ROAS it behaves like Target ROAS | [About Maximize conversion value bidding](https://support.google.com/google-ads/answer/7684216?hl=en) | "with a set target ROAS will behave like a Target ROAS strategy" |
| Up to 2 times the daily budget on one day | [About average daily budgets](https://support.google.com/google-ads/answer/6385083?hl=en) | you never pay more than two times your average daily budget on a day, for most campaigns |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `campaign.bidding_strategy_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Output only. The type of bidding strategy." |
| `campaign.maximize_conversions.target_cpa_micros` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If set, the bid strategy will get as many conversions as possible at or below the target" |
| `campaign.maximize_conversion_value.target_roas` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget." |
| `campaign.accessible_bidding_strategy` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Empty, if the campaign does not use a portfolio strategy." |
| `campaign_budget.*` can be selected with `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | campaign_budget is an attributed resource: "Fields from the preceding resources can be selected along with this resource" |
| `campaign_budget.amount_micros` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "The average daily amount to be spent by the campaign." |
| `campaign_budget.period` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "Period over which to spend the budget. Defaults to DAILY" (values DAILY, CUSTOM_PERIOD) |
| `campaign_budget.explicitly_shared` | [campaign_budget fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_budget) | "If true, the budget was created with the purpose of sharing across one or more campaigns." |
| `accessible_bidding_strategy.type` and targets | [accessible_bidding_strategy fields, v26](https://developers.google.com/google-ads/api/fields/v26/accessible_bidding_strategy) | "Output only. The type of the bidding strategy." (MAXIMIZE_CONVERSIONS, MAXIMIZE_CONVERSION_VALUE among the values) |
| Enum values MAXIMIZE_CONVERSIONS (10), MAXIMIZE_CONVERSION_VALUE (11) | [BiddingStrategyType, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/BiddingStrategyTypeEnum.BiddingStrategyType) and the v26 proto on github.com/googleapis | "automatically maximizes number of conversions given a daily budget" |
| `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value`, `segments.date BETWEEN` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign), [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Both GAQL queries ran read-only on a real Google Ads account through the API (December 2026), exactly as the script sends them, for 1 to 30 December. The campaign query returned 144 rows (one per campaign and day) for 5 enabled campaigns. Two of them run Maximize conversion value without a target ROAS: pMax / DE (cost 29,131.05 USD, ROAS 327%, budget 360 USD per day, average spend of the last 7 days 506.97 USD = 141%) and pMax_Swedish-Wall_DE (cost 7,399.99 USD, ROAS 475%, budget 178 USD per day, 231.51 USD = 130%). One runs Maximize conversions with a target CPA of 40 USD (pMax / AT), and two run Target impression share. The portfolio query returned 8 strategies (6 Target CPA, 2 Maximize clicks), none of them Maximize conversions or conversion value and none used by an enabled campaign. Targets that are not set come back as 0, and the script treats 0 as "no target".

Local test on 3 data sets (mock of AdsApp and MailApp, node): the real data with a target ROAS of 300% put on both pMax campaigns → no email, "OK" in the Logs with the 3 targeted campaigns named; the real data as it is → 1 email with pMax / DE and pMax_Swedish-Wall_DE, both marked "spends the full budget", pMax / AT named as having a target; an edge set: a manager portfolio with numeric strategy enums on a shared budget of 100 used by three campaigns (90 a day together → marked full, even with one campaign filtered out by name), a campaign with a total budget (listed, budget use not measured) and one whose portfolio cannot be read (named at the bottom), plus the same without the shared campaigns and `ONLY_WHEN_FULL_BUDGET = true` → no email. Not yet run inside Google Ads Scripts itself.
