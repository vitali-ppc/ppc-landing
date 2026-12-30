# Target Deviation: a free Google Ads script that emails you when a campaign misses its target CPA or ROAS

You set a target CPA of 40 and the campaign quietly runs at 58. Or a target ROAS of 400% that hasn't been reached for a month. Smart Bidding aims at the target, it does not promise it, and nobody gets told when the gap grows. This script compares the real CPA or ROAS of every campaign with the target in its bid strategy and emails you only the ones that are off.

- **What it checks:** every enabled campaign with a target CPA or target ROAS, both standard strategies and portfolio strategies (also those shared from a manager account). A portfolio is judged as a whole, because Google aims at its target across all its campaigns together.
- **Which days:** the last 14 days, leaving out the 3 most recent ones, because their conversions are still coming in.
- **When it alerts:** the real CPA is more than 20% above the target, or the real ROAS is more than 20% below it. Campaigns with fewer than 5 conversions in the period are skipped.
- **What it changes:** nothing. It reads bid strategies and campaign stats and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Target Deviation" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the limits if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: every campaign with a target is within 20% of it." or the list of campaigns.
5. On the Scripts page, set Frequency to **Weekly** (or **Daily** if you want to know sooner).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `target-deviation.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| DAYS | 14 | how many days the real CPA or ROAS is measured on |
| FRESH_DAYS | 3 | the most recent days left out, because their conversions still come in |
| DEVIATION_PCT | 20 | alert when the real number is more than this % away from the target |
| MIN_CONVERSIONS | 5 | skip campaigns or portfolios with fewer conversions in the period |
| MIN_COST | 0 (off) | skip campaigns or portfolios that spent less than this in the period (account currency) |
| ALERT_BETTER_TOO | false | `true` also lists campaigns that beat the target by more than `DEVIATION_PCT` |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. Google only says to leave the most recent conversion delay out of the period; how many days that is depends on how long your customers take to buy. If most of your conversions come a week after the click, set `FRESH_DAYS` to 7. With few conversions a 20% gap is often just chance, which is why the minimum exists.

## What the email shows

Campaigns that miss the target, with the most expensive first. For each: the real CPA or ROAS, the target, the gap in % and the cost, the conversions (and conversion value for ROAS). For a portfolio: the numbers of the portfolio as a whole, then each of its campaigns with its own cost and CPA or ROAS, so you see which one pulls it down.

With `ALERT_BETTER_TOO = true`, a second group lists campaigns that beat the target by more than the limit. When it is off, they are still named in one line at the bottom. At the bottom you also see which campaigns have no target and which had too few conversions to judge.

No email when everything is within the limit; the Logs still show "OK".

## When you get an alert

1. **CPA above target or ROAS below it:** first check that conversion tracking works: Goals > Conversions > Summary shows the status of each action. A tag that stopped firing looks exactly like a campaign that stopped converting.
2. **Tracking is fine:** look at Change history for the period: a new target, a budget change, new assets or a wider match type. Check the bid strategy status: "Learning" after a change means the numbers are not settled yet.
3. **The gap lasts weeks:** the target is likely not reachable at this budget and in this auction. Either move the target closer to what the campaign really does, or work on what drives the number: landing page, offer, product feed, search terms.
4. **Beating the target by a lot:** a CPA far below target or a ROAS far above it can mean the target holds back volume. If you want more conversions, try loosening the target in small steps.

## Limits

- Targets are read at campaign and portfolio level. A target set on an ad group overrides the campaign target, but this script does not read it.
- A portfolio from a manager account can use a different currency than your account. The script compares the numbers as they are, without converting.
- The target is the one set today. If you changed it during the period, the real number is compared with the new target.
- Conversion value and conversions come from the "Conversions" columns, the ones Smart Bidding uses. Actions that are not included in "Conversions" are not counted.
- Only enabled campaigns. A campaign that has no data in the period is not listed at all.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaign.targetRoas.targetRoas`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `campaign.maximize_conversions.target_cpa_micros` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "specified in micro units of the bidding strategy's currency" |
| `campaign.maximize_conversion_value.target_roas` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If set, the bid strategy will maximize revenue while averaging the target return on ad spend." |
| `campaign.target_cpa.target_cpa_micros`, `campaign.target_roas.target_roas` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The chosen revenue (based on conversion data) per unit of spend." |
| `campaign.accessible_bidding_strategy`, `campaign.bidding_strategy_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Empty, if the campaign does not use a portfolio strategy." |
| `accessible_bidding_strategy.*` targets, name, type | [accessible_bidding_strategy fields, v26](https://developers.google.com/google-ads/api/fields/v26/accessible_bidding_strategy) | "includes strategies owned by managers of the customer and shared with this customer" |
| `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If you use conversion-based bidding, your bid strategies will optimize for these conversions." |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| ROAS in % = conversion value / cost x 100 | [About Target ROAS bidding](https://support.google.com/google-ads/answer/6268637?hl=en) | "$5 USD in sales ÷ $1 USD in ad spend x 100% = 500% target ROAS" |
| Leave the most recent days out | [About Target ROAS bidding](https://support.google.com/google-ads/answer/6268637?hl=en) | "excludes the most recent conversion delay period" |
| Target CPA is an average, not a promise | [About Target CPA bidding](https://support.google.com/google-ads/answer/6268632?hl=en) | "you set your desired average cost per conversion" |
| Conversions are counted on the click date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | "calculated based on the time of the click" |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Both GAQL queries ran read-only on a real Google Ads account through the API (December 2026): 6 enabled campaigns for 13 to 26 December, one of them with a target CPA, and 8 portfolio strategies, none used by an enabled campaign. Targets that are not set come back as 0, and the script treats 0 as "no target".

Local test on 3 data sets (mock of AdsApp and MailApp, node): the real campaign data with the target moved to 60 → CPA 58.74 is within 20%, no email; the real data as it is → CPA 58.74 against a target of 40 (+47%), 1 email; a portfolio with target ROAS 400% over two campaigns at 500% and 200% → judged together at 275% (-31%), listed with both campaigns, plus a campaign beating its target CPA by 40% (listed with `ALERT_BETTER_TOO`), one with 3 conversions skipped and one filtered out by name. Not yet run inside Google Ads Scripts itself.
