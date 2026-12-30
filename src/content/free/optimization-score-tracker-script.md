# Optimization Score Tracker: a free Google Ads script that saves your optimization score every day and shows what is behind it

Google Ads shows the optimization score of today, not of last week. It moves when Google adds new recommendations, when you change something, and also when you dismiss a recommendation. This script keeps the history: every day it saves the score of the account and of each enabled campaign to a Google Sheet, shows how it changed since the last run and since 7 and 30 days ago, lists the open recommendations with Google's own estimate of what each would change, and emails you when the account score drops sharply.

- **What it saves:** the optimization score (0 to 100%) of the account and of every enabled campaign, plus the account's score weight, once per run.
- **What it compares:** today against the last run, against the nearest run 7 days ago and 30 days ago.
- **What it lists:** open recommendations (not dismissed) for the campaigns in the report, by type, with cost, clicks, conversions and conversion value "now" and "after" where Google gives an estimate.
- **When it alerts:** the account score fell by more than 5 points since the last run.
- **What it changes:** nothing. It never applies or dismisses a recommendation. It reads, writes to a spreadsheet and sends an email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

**A higher score is not a goal by itself.** Google calls the score "an estimate of how well your Google Ads account is set to perform", and it goes up both when you apply a recommendation and when you dismiss one. A recommendation can add points and double your cost: on one real account, Google estimated cost for "target all offers" going from 7,446 to 14,818 USD. Judge each recommendation by what it does to cost and conversions, and use the score only to notice that something new appeared.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Optimization Score Tracker" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the account score, how many open recommendations were found and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script: otherwise every run starts a new, empty spreadsheet and there is no history.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `optimization-score-tracker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet that keeps the history; empty creates a new one and logs its link |
| EMAIL | empty | where alerts go; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| DROP_ALERT | 5 | email when the account score fell by more than this many points (out of 100) since the last run |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Brand"; empty = skip none |

The default of 5 points is a **rule of thumb**, not a Google number. Small moves of 1 or 2 points happen when Google refreshes its recommendations and mean little. The campaign filters change which campaigns and recommendations appear in the sheet; the account score itself always covers the whole account, because that is how Google computes it.

## What the sheet shows

- **History:** one line for the account and one per enabled campaign per day: date, level, name, channel, score in %, and the account's score weight. Every run adds today's lines and keeps the old ones. If the script runs twice in one day, today's lines are replaced, not doubled.
- **Latest:** today's score for the account (first line) and each campaign, the change in points since the last run, against 7 days ago and 30 days ago (the dates used are in the column headers), and how many open recommendations touch it.
- **Recommendations:** each open recommendation for the campaigns in the report, sorted by type, with the campaigns it touches and Google's estimate: cost, clicks, conversions and conversion value now and after applying it. An empty cell means Google gives no estimate for that metric, not zero.

A campaign or account that Google does not score shows "not scored", and is never counted as 0.

## When the score drops

1. **Look at the Recommendations tab first.** A drop almost always means Google added recommendations. Read what each would do, not how many points it is worth.
2. **Budget and target recommendations** ("CAMPAIGN_BUDGET", "MARGINAL_ROI_CAMPAIGN_BUDGET", "FORECASTING_SET_TARGET_ROAS" and similar): compare "Cost after" with "Conversions after" or "Conv. value after". If the extra conversions cost more than they are worth to you, dismiss it in Google Ads.
3. **Opt-in recommendations** (search partners, broad match, new bid strategies): often "now" and "after" are the same, which means Google gives no estimate. Decide on your own data or test it with an experiment.
4. **Asset and ad strength recommendations:** usually cheap to do and safe. Do them when the asset makes sense for the product.
5. **No new recommendation, but the score fell:** look at Change history for the same days. Something you changed (paused assets, a removed conversion action, a lower budget) may be behind it.

Dismissing recommendations you do not want is a valid answer: Google's own Help says you can dismiss a recommendation that does not seem relevant, and dismissing also changes the score.

## Limits

- The first run has nothing to compare with. The drop alert starts from the second run; the 7 and 30 day columns fill in after a week and a month.
- Only the account and enabled campaigns. Recommendations that touch only paused or removed campaigns are counted in the Logs, not listed.
- Not every recommendation type is available through the Google Ads API, so the Google Ads interface can show a few more recommendations than the sheet. Google does not say which period the "now" and "after" numbers cover.
- The script saves the score Google shows at the moment it runs. It does not fill in the days before you installed it.
- One account per script. For a manager account with many clients, install it in each account you want to follow.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Optimization score is an estimate, from 0 to 100%; applying or dismissing recommendations changes it; irrelevant ones can be dismissed | [About optimization score](https://support.google.com/google-ads/answer/9061546?hl=en) | "Applying or dismissing these recommendations changes the overall optimization score of your account." |
| `customer.optimization_score`, `customer.optimization_score_weight` | [customer fields](https://developers.google.com/google-ads/api/fields/v26/customer) | "It ranges from 0% (0.0) to 100% (1.0). This field is null for all manager customers, and for unscored non-manager customers." |
| `campaign.optimization_score`, `campaign.resource_name`, `campaign.status`, `campaign.advertising_channel_type` | [campaign fields](https://developers.google.com/google-ads/api/fields/v26/campaign) | "This field is null for unscored campaigns." |
| `recommendation.type`, `recommendation.campaign`, `recommendation.campaigns` | [recommendation fields](https://developers.google.com/google-ads/api/fields/v26/recommendation) | "The campaigns targeted by this recommendation." (set for budget types; single `campaign` for the others) |
| `recommendation.dismissed` is filterable, so dismissed ones can be left out | [recommendation fields](https://developers.google.com/google-ads/api/fields/v26/recommendation) | "Whether the recommendation is dismissed or not." Filterable: True |
| `recommendation.impact` with `base_metrics` and `potential_metrics`; not always filled | [Optimization score and recommendations](https://developers.google.com/google-ads/api/docs/recommendations) | "In general, check for availability of each impact metric before trying to use it." |
| Not every type is in the API | [Optimization score and recommendations](https://developers.google.com/google-ads/api/docs/recommendations) | "If an account has recommendation types in the Google Ads UI that are not supported in the API..." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The same three queries, read-only, on one real Google Ads account on 30 December 2026: account score 70.5% (weight 8,358), 6 enabled campaigns scored between 55.1% and 93.4%, and 25 open recommendations, all with `dismissed = false`; a query for `dismissed = TRUE` returned 0. Of the 25, 8 touch an enabled campaign and 17 only paused ones. The impact sub-fields cannot be selected one by one (the API rejected `recommendation.impact.base_metrics.clicks`), so the script selects `recommendation.impact` as a whole; it also carried `conversions_value`, which the guide does not list, so the script shows it when present. Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node, built from the real rows): a 1 point move with history 7 and 30 days back → no email, changes +2.5 and +10.5 shown, 8 recommendations listed with Google's estimates and empty cells where there are none; the account score falling from 78.0 to 70.5 → 1 email naming the 2 campaigns that fell, biggest drop first; an empty sheet with an unscored account and campaign → "not scored" instead of 0, the Brand campaign and its recommendation filtered out, a second run the same day did not double the rows, and a drop of exactly 5.0 points did not alert. Not yet run inside Google Ads Scripts itself.
