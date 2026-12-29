# High CPC Alert: a free Google Ads script that emails you when a keyword suddenly gets expensive

A keyword that usually costs 1.20 a click can cost 4.00 a click tomorrow: a competitor raised bids, a Smart Bidding target changed, or Google decided the auction was worth it. In the account averages this disappears for days. This script checks every morning: each keyword and each search term against its own usual CPC, and emails you only the ones that got much more expensive and cost real money.

- **What it checks:** yesterday's average CPC of every keyword and search term in your enabled Search campaigns, compared with the same keyword's average CPC over the 30 days before.
- **When it alerts:** CPC at least 2 times the usual, with at least 5 clicks and 10 in cost yesterday. Optionally also any keyword above a fixed CPC you set.
- **What the email adds:** how much more you paid than usual, and the bid strategy of the campaign, so you see at once whether Smart Bidding pushed the price.
- **What it changes:** nothing. It reads keyword and search term stats and sends one email.
- **Time to set up:** 5 minutes.

Most free CPC alerts use one fixed limit for the whole account: a 5.00 limit misses a 0.80 keyword that jumped to 3.00, and fires every day on a keyword that always costs 6.00. Here each keyword is compared with itself. The fixed limit is still there if you want it (`MAX_CPC`).

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "High CPC Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the limits if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no keyword or search term got more expensive than your limits." or the list.
5. On the Scripts page, set Frequency to **Daily**, in the morning.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## Daily, in the morning

Yesterday is a full day only after midnight in the account's time zone. Run it in the morning and the script compares a finished day with the 30 days before it.

## The code

See `high-cpc-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| CPC_MULTIPLIER | 2 | alert when yesterday's CPC is at least this many times the keyword's usual CPC |
| MIN_CLICKS | 5 | ignore keywords with fewer clicks than this yesterday |
| MIN_COST | 10 | ignore keywords that cost less than this yesterday (account currency) |
| MAX_CPC | 0 (off) | optional fixed limit: alert on any keyword whose CPC yesterday was above this, with or without history. The same minimums apply |
| MIN_HISTORY_CLICKS | 10 | fewer clicks than this in the 30 days before counts as "no history": then only MAX_CPC applies |
| CHECK_SEARCH_TERMS | true | also check search terms, not only keywords |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text; empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text; empty = skip none |
| MAX_LINES | 30 | how many keywords and how many search terms to list in the email |

Defaults are a **rule of thumb**, not a Google number. One expensive click on a quiet keyword doubles its CPC on its own, which is why the minimums exist.

## What the email shows

At the top: the total extra cost on flagged keywords. Then the keywords, sorted by extra cost, and then the search terms. For each one:

- the keyword with its match type, or the search term;
- CPC yesterday, the usual CPC and how many times higher;
- clicks and cost yesterday;
- **extra:** yesterday's cost minus yesterday's clicks times the usual CPC, that is what the same clicks would have cost at the usual price. For a keyword with no history, the usual CPC is replaced by your `MAX_CPC`;
- campaign, ad group and the **bid strategy** of the campaign (for example `MANUAL_CPC`, `TARGET_CPA`, `MAXIMIZE_CONVERSIONS`).

All amounts are in the account currency. Search terms overlap with keywords, so their extra cost is shown but not added to the total.

## When you get an alert

1. **Look at the bid strategy first.** With `MANUAL_CPC` the price can only move through your bid or the auction. With `TARGET_CPA`, `TARGET_ROAS`, `MAXIMIZE_CONVERSIONS` or `MAXIMIZE_CONVERSION_VALUE` Google sets the bid in each auction, and a higher CPC can be its choice: check whether conversions came with it before you react.
2. **Change history for yesterday and the day before:** a raised target CPA, a lowered target ROAS, a new bid strategy, a budget increase, new keywords or a wider match type.
3. **Auction insights** for the keyword or the campaign: a new competitor or a higher overlap rate and outranking share means the auction itself got more expensive.
4. **Competitors:** search the keyword yourself. A sale, a new advertiser or a seasonal day (Black Friday, a holiday) explains many one-day jumps.
5. **The search terms list:** if a single search term carries the jump, it may be a new, broader query your keyword started to match. Add it as a negative if it does not fit.

## Limits

- Compares one day with the 30 days before. After a real change in the market the new price becomes the usual one within a few weeks, and the alerts stop.
- Only enabled Search campaigns. Performance Max, Shopping, Display and Video are not checked: their search terms and CPCs live in other reports.
- Search terms are compared within the same ad group. A search term that moved to another ad group starts with no history there.
- Average CPC for a day, not the price of single clicks. One very expensive click among many cheap ones may not move the average enough.
- Yesterday's numbers can still be corrected by Google for invalid clicks over the next days.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.metrics.costMicros`, `row.adGroupCriterion.keyword.matchType`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `keyword_view` can be queried with `campaign`, `ad_group` and `ad_group_criterion` fields | [keyword_view fields (v26)](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | attributed resources: ad_group, ad_group_criterion, bidding_strategy, campaign, customer |
| `search_term_view.search_term`, with `campaign` and `ad_group` fields | [search_term_view fields (v26)](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Output only. The search term." Attributed resources: ad_group, campaign, customer |
| `ad_group_criterion.keyword.text`, `.keyword.match_type`, `.criterion_id`, `.negative` | [ad_group_criterion fields (v26)](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The text of the keyword"; match type BROAD, EXACT, PHRASE; negative: "Whether to target ( false ) or exclude ( true )" |
| `campaign.bidding_strategy_type` | [campaign fields (v26)](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Output only. The type of bidding strategy." Values include MANUAL_CPC, TARGET_CPA, TARGET_ROAS, MAXIMIZE_CONVERSIONS |
| `campaign.advertising_channel_type = 'SEARCH'`, `campaign.status = 'ENABLED'` | [campaign fields (v26)](https://developers.google.com/google-ads/api/fields/v26/campaign) | channel type values include SEARCH; status values ENABLED, PAUSED, REMOVED |
| `ad_group.name` | [ad_group fields (v26)](https://developers.google.com/google-ads/api/fields/v26/ad_group) | "The name of the ad group." |
| `metrics.cost_micros`, `metrics.clicks`, `segments.date` | [keyword_view fields (v26)](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | cost: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs"; date: "yyyy-MM-dd format" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `getTimeZone()`, `getCurrencyCode()`, `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Both queries (keywords and search terms, with every field the script selects and the same filters) ran read-only through the Google Ads API on one real account on 29 December 2026 and returned rows. Local test on 4 data sets (mock of AdsApp, node): a normal day → no email; one keyword at 3 times its usual CPC with 20 clicks → 1 email, extra cost 40.00, bid strategy shown; a small keyword at 5 times its usual CPC on 2 clicks → no email; the same with `MAX_CPC` = 4 and a new keyword at 6.00 with no history → 1 email with only the new keyword. Not yet run inside Google Ads Scripts itself.
