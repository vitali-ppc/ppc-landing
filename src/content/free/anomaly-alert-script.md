# Anomaly Alert: a free Google Ads script that emails you when a campaign suddenly changes

A campaign that doubles its spend overnight, or stops spending, or stops converting, can cost a week of budget before anyone opens the account. This script checks every morning: yesterday against the same weekday of the 4 weeks before, campaign by campaign, and emails you only what moved beyond your limits.

- **What it checks:** cost, clicks and conversions of each enabled campaign. Yesterday is compared with the average of the same weekday over the 4 weeks before, so a quiet Sunday is compared with other Sundays.
- **When it alerts:** cost or clicks 50% above or below the usual, or conversions 60% below the usual.
- **What it changes:** nothing. It reads campaign stats and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Anomaly Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the limits if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no campaign moved beyond your limits." or the list of campaigns.
5. On the Scripts page, set Frequency to **Daily**, in the morning.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `anomaly-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| COST_PCT | 50 | alert when cost is this % above or below the usual |
| CLICKS_PCT | 50 | alert when clicks are this % above or below the usual |
| CONV_DROP_PCT | 60 | alert when conversions are this % below the usual |
| MIN_COST | 20 | skip campaigns whose usual daily cost is below this (account currency) |
| MIN_CLICKS | 20 | skip the clicks check when usual daily clicks are below this |
| MIN_CONV | 3 | skip the conversions check when usual daily conversions are below this |

Defaults are a **rule of thumb**, not a Google number. Small campaigns jump by large percentages on small numbers, which is why the minimums exist.

## What the email shows

For each campaign that moved: the number yesterday, the usual number for that weekday and the change in %. A campaign with no data yesterday counts as zero, so a campaign that stopped spending shows up as -100%. A new campaign with no history is skipped.

## When you get an alert

1. **Cost up:** look at Change history for yesterday: a budget, target or bid change, new keywords or a wider match type. Also check for a seasonal day or a promotion.
2. **Cost or clicks down to zero:** check the campaign status, billing, ad disapprovals and the "Limited by" column.
3. **Conversions down, cost normal:** check conversion tracking first. Goals > Conversions > Summary shows the status of each action. Remember that conversions are counted on the click date, so yesterday can still fill in over the next days.

## Limits

- Compares one day with 4 earlier days. Holidays and promotions make the usual less usual: expect alerts around them.
- Only enabled campaigns. Paused campaigns are not checked.
- The conversions check only alerts on drops, because a rise in conversions is rarely a problem.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.metrics.costMicros`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |
| Conversions are counted on the click date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | default conversion columns use the time of the click |

Local test on 3 data sets (mock of AdsApp, node): a spend spike and a campaign that stopped → 1 email with both; a healthy account with a tiny campaign that jumped 5 times → no email; conversions down 87% with normal cost → 1 email. The same logic on real campaign data of one Google Ads account for 28 December 2026 against the 4 Mondays before flagged 2 of 6 campaigns. Not yet run inside Google Ads Scripts itself.
