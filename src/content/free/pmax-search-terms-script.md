# PMax Search Terms: a free Google Ads script that exports what Performance Max really searched for

Performance Max spends on searches you never chose as keywords. This script puts the search terms of every Performance Max campaign for the last 30 days in one Google Sheet, with cost, conversions, CPA and ROAS, and a separate list of the terms that spent money with zero conversions.

- **What it exports:** each Performance Max campaign and each of its search terms, last 30 days ending yesterday: impressions, clicks, cost, conversions, conversion value, CPA and ROAS.
- **What it changes:** nothing. It reads reports and writes to a spreadsheet.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "PMax Search Terms" and paste the code below.
3. Leave `SPREADSHEET_URL` empty to get a new spreadsheet, or paste the link of a Google Sheet you can edit. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns and search terms were found, and the spreadsheet link.
5. On the Scripts page, set Frequency to **Weekly** or **Monthly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-search-terms.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet each run; a link writes into that sheet |
| DAYS | 30 | the last N days, ending yesterday |
| MIN_COST | 20 | the "No conversions" sheet lists terms that spent at least this much (account currency) |
| MAX_ROWS | 2000 | rows on the "Search terms" sheet, the most expensive first |

Defaults are a **rule of thumb**, not a Google number.

## What the spreadsheet shows

- **Summary:** for each Performance Max campaign, its total cost, the cost of its search terms, and the share of the campaign cost the search terms explain. The rest is spend that has no search term behind it, such as other placements, or terms Google does not report.
- **Search terms:** every campaign and search term, sorted by cost.
- **No conversions:** terms that spent at least MIN_COST with zero conversions.

## Before you exclude a search term

1. **Look at the term, not only the zero.** A term about your product with zero conversions in 30 days can be early in the path. A term for something you do not sell is waste.
2. **Check the whole account.** The same term may convert in another campaign: filter the "Search terms" sheet by it.
3. Conversions are counted on the click date, so the last days can still fill in.

## Limits

- Only Performance Max campaigns. For Search and Shopping use the [N-gram Negatives script](/free/ngram-negatives-script).
- Search terms that Google does not report, for example for privacy, are not in the sheet; the Summary shows how much cost is not explained by search terms.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `campaign_search_term_view` gives search terms with cost, including Performance Max | [campaign_search_term_view](https://developers.google.com/google-ads/api/fields/latest/campaign_search_term_view) | "granular performance data, including cost metrics, for each individual search term that triggered your ads" |
| Search terms are the Performance Max report for this | [Performance Max reporting](https://developers.google.com/google-ads/api/docs/performance-max/reporting) | lists "Search terms performance: campaign_search_term_view" |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaignSearchTermView.searchTerm`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create(name)` and `SpreadsheetApp.openByUrl(url)` | [SpreadsheetApp reference](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | create makes a new spreadsheet; openByUrl opens one by its link |

The search terms query of this script returned data through the Google Ads API on a real account with Performance Max on 29 December 2026. Local test on 3 data sets (mock of AdsApp and SpreadsheetApp, node): two PMax campaigns with real search terms and two zero-conversion terms → both on "No conversions", a term from two rows added up, share explained 65.1% and 42.7%; all terms converting → "No conversions" sheet with a note; no PMax campaign → a log line and no spreadsheet. Not yet run inside Google Ads Scripts itself.
