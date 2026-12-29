# Budget Pacing: a free Google Ads script that emails you when a budget runs too fast or too slow

Google can spend up to 2 times your average daily budget on a given day, and up to 30.4 times it in a month. So a budget can run ahead for a week and then go quiet, or underspend all month while you think it is capped. This script checks every day how far each daily budget is from an even pace and emails you the ones that drift.

- **What it checks:** each daily budget used by an enabled campaign. Plan to date = daily budget x 30.4 x days passed / days in the month. Alert when spend to date is more than 15% above that plan or more than 30% below it.
- **What it changes:** nothing. It reads budgets and spend and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Budget Pacing" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: every daily budget is on pace" or the list of budgets.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `budget-pacing.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| OVER_PCT | 15 | alert when spend to date is this % above the even pace |
| UNDER_PCT | 30 | alert when spend to date is this % below the even pace |
| MIN_PLAN | 50 | ignore budgets whose plan to date is below this (account currency) |

Defaults are a **rule of thumb**, not a Google number. Spend days count from the 1st of the month to yesterday: today is not finished yet. On the 1st the script only logs that there is nothing to check.

## What the email shows

For each budget off pace: spend to date, plan to date, the difference in %, the projected spend for the month, the monthly limit (30.4 x daily budget) and the campaigns that share the budget. A shared budget is counted once, with all its campaigns.

## When you get an alert

1. **Too fast:** open the campaign and look at what changed: a new keyword, a wider match type, a higher target, a seasonal spike. If the pace is fine for you, raise OVER_PCT.
2. **Too slow:** check the campaign status and the "Limited by" column. Low search volume, a low target CPA or ROAS, or disapproved ads keep a campaign from spending its budget.
3. If you changed the budget during the month, the plan uses the current budget, so the first days after the change can look off pace.

## Limits

- Only daily budgets. Campaign total budgets (one amount for a fixed period) are skipped.
- The plan uses Google's monthly limit for most campaigns (30.4 x average daily budget). Google says you never pay more than that in a month, so a budget slightly above the even pace near the end of the month is normal.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Daily and monthly spending limits | [About average daily budgets](https://support.google.com/google-ads/answer/6385083?hl=en) | you never pay more than two times your average daily budget on a day and 30.4 times it in a month, for most campaigns |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaignBudget.amountMicros`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `campaign_budget.period` tells a daily budget (DAILY) from a campaign total budget (CUSTOM_PERIOD); `amount_micros` is the daily amount | [CampaignBudget fields](https://developers.google.com/google-ads/api/fields/latest/campaign_budget) | period: "Period over which to spend the budget"; amount_micros: "The effective monthly spend is capped at 30.4 times this daily amount" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Local test on 3 data sets (mock of AdsApp, node): one budget 24% ahead and one 56% behind → 1 email with both; a healthy account with a shared budget, a tiny budget and a campaign total budget → no email; the 1st of the month → no email. Not yet run inside a real Google Ads account.
