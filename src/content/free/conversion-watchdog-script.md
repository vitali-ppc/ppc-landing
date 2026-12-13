# Conversion Watchdog: a free Google Ads script that emails you when tracking breaks

A campaign that used to get conversions keeps spending, but conversions drop to zero. Most of the time this is broken tracking (a removed tag, a new thank-you page, a consent banner update), and Smart Bidding keeps spending while it learns from nothing. This script checks every day and emails you.

- **What it checks:** each enabled campaign. Alert when, in the last 3 days, it spent at least 50 (your currency) with 0 conversions, while in the 28 days before it had at least 5 conversions.
- **What it changes:** nothing. It reads campaign stats and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Conversion Watchdog" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no campaign is spending without conversions." or the list of campaigns.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `conversion-watchdog.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| RECENT_DAYS | 3 | the window that must have 0 conversions, ending yesterday |
| BASELINE_DAYS | 28 | the window before it, used as "normal" |
| MIN_RECENT_SPEND | 50 | ignore campaigns that spent less |
| MIN_BASELINE_CONV | 5 | only watch campaigns that really converted before |

Defaults are a **rule of thumb**, not a Google number. If your customers take more than 3 days to convert, raise RECENT_DAYS: Google Ads reports conversions on the date of the click, so recent days fill in later.

## When you get an alert

1. Goals > Conversions > Summary: look at the Status column of your primary actions ([troubleshooter](https://support.google.com/google-ads/troubleshooter/10028419?hl=en)).
2. Make a test conversion on your site with Google Tag Assistant.
3. Check recent site changes: new checkout, new thank-you page, new consent banner.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.metrics.costMicros`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `Utilities.formatDate(date, timeZone, format)` | [Apps Script Utilities](https://developers.google.com/apps-script/reference/utilities/utilities) | formats a date in a time zone |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |
| Conversions are counted on the click date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | default conversion columns use the time of the click, "by conv. time" columns use the time of the conversion |

Local test on 3 data sets (mock of AdsApp, node): broken Shopping campaign → 1 email; healthy account → no email; new campaign with no history and a tiny-spend campaign → no email. Not yet run inside a real Google Ads account.
