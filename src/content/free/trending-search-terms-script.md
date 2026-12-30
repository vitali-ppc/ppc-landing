# Trending Search Terms: a free Google Ads script that shows which searches are new or growing fast

Your search terms report shows what people typed, but not what changed. A new search that Google started matching this week sits between hundreds of old ones, and you notice it only when it has already cost money. This script compares this week with last week and puts only the new and fast-growing search terms in one Google Sheet.

- **What it compares:** every search term of the last 7 days (ending yesterday) against the 7 days before, per campaign, in Search, Shopping and Performance Max.
- **What it marks:** "New" when the term had no impressions anywhere in the account before, "Rising" when its impressions in that campaign more than doubled (`CHANGE_ALERT` = 100%). A term that only moved from one campaign to another is marked "New in this campaign", so a paused or split campaign does not look like a wave of new searches.
- **What it changes:** nothing. It reads search term reports, writes to a spreadsheet and, if you fill in `EMAIL`, sends one email. It never adds keywords or negative keywords.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Trending Search Terms" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want the list of new and rising terms by email.
4. Click **Authorize now**, then **Preview**. The Logs show how many terms are new and rising and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `trending-search-terms.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the list goes; several addresses separated by commas |
| DAYS | 7 | compare the last N days, ending yesterday, with the N days before |
| MIN_IMPRESSIONS | 50 | list a term only if it had at least this many impressions in the last N days in that campaign |
| CHANGE_ALERT | 100 | "Rising" means impressions up by more than this % (100 = more than doubled) |
| TOP_IN_EMAIL | 10 | how many new terms and how many rising terms the email lists, the most impressions first |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab |

Defaults are a **rule of thumb**, not a Google number. In a small account lower `MIN_IMPRESSIONS` to 20; in a big one raise it, or the sheet fills with terms that moved from 60 to 130 impressions. If you change `DAYS` to 30, schedule the script monthly.

## What the sheet shows

- **Summary:** both periods, how many search terms (term and campaign) had impressions in each, and how many are new, rising and new in this campaign, for Search and Shopping and for Performance Max separately.
- **Search and Shopping:** the marked terms of Search and Shopping campaigns. Columns: search term, campaign, campaign type, impressions now, impressions before, change in %, clicks, cost, conversions of the last 7 days, and the flag. New terms first, then rising, then the ones that only changed campaign; inside each group the most impressions first.
- **Performance Max:** the same columns for Performance Max campaigns, on their own tab because their search terms come from a different report.

The email, if `EMAIL` is set, gives the counts and the new and rising terms with the most impressions. No email when nothing is new or rising; the Logs still show "OK". Terms that only changed campaign are in the sheet but never trigger the email.

## When you find new or rising search terms

1. **The search is not about what you sell:** add it, or the word that makes it wrong, as a negative keyword. Catching it in the first week is the point of this script: one week of impressions, not three months.
2. **The search fits and converts:** give it its own keyword or ad group in Search, so you control the bid and the ad text, instead of leaving it to broad match or Performance Max.
3. **A competitor or retailer name is growing** (in our test account "kletterdreieck lidl" is such a term): decide on purpose whether you want to be there, with a fitting ad, or exclude it.
4. **Many terms rise at once:** look at the season and at your own changes first (budget, bids, a new campaign). A Christmas week or a budget increase lifts everything; that is not a new search trend.

Start with the "New" rows: they are terms Google did not show your ads for at all a week ago.

## Limits

- "New" means no impressions in the report of the week before. A term may have had a few impressions that Google did not report, for example for privacy, and still be marked new.
- Impressions only decide the flag. Clicks, cost and conversions are shown for the last 7 days, not compared.
- Terms are compared per campaign. The same term in two campaigns gives two rows.
- Search and Shopping terms are added up per campaign over all ad groups. Performance Max terms come per campaign, without asset group, from `campaign_search_term_view`.
- No falling terms and no comparison with the same week a year ago (see the Verification log for why).
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view` is per ad group and has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data. If you are looking for Performance Max search term data, use the CampaignSearchTermView instead." |
| `search_term_view.search_term` | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Output only. The search term." |
| `campaign_search_term_view.search_term` for Performance Max, no keyword segments | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." |
| `metrics.impressions` | same two pages | "The number of times your ad has appeared on a search results page or website on the Google Network." |
| `metrics.clicks`, `metrics.cost_micros`, `metrics.conversions` | same two pages | `metrics.cost_micros`: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `segments.date` in the date filter | same two pages | "Date to which metrics apply. yyyy-MM-dd format" |
| `campaign.name`, `campaign.advertising_channel_type` (SEARCH, SHOPPING, PERFORMANCE_MAX) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

Compared with the trending search terms script of Nils Rooijmans: his compares impressions of last week with the week before, and also with the same week last year and in 2019, and lists rises and drops. Ours adds Performance Max on its own tab, clicks, cost and conversions per row, separates new terms from rising ones and from terms that only changed campaign, and lists the biggest new terms in the email. It leaves out falling terms and the year-ago comparison: a falling term needs no quick action, and a year ago many accounts had other campaigns, so most terms would look new.

The queries ran read-only on one real Google Ads account through the API (23 to 29 December 2026 against 16 to 22 December). Search and Shopping: 62 search term rows with 50+ impressions in the last 7 days. Performance Max: more than 400 such rows (the check stopped at 400). It was Christmas week, so most terms fell (for example "kletterdreieck" in one Performance Max campaign from 11 240 to 8 744 impressions). One real riser: "pickler" from 185 to 484 impressions (+162%). The same check showed terms that had moved between campaigns ("spielsofa kinder" had 1 677 impressions in a campaign that had no rows in the last week); without the "New in this campaign" flag they would all be reported as new.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: real stable and falling terms, one at +77% → three tabs, nothing marked, no email, "OK" in the Logs; the same plus "pickler" at +162%, two new terms (one of them in two ad groups, added up to 130 impressions) and "spielsofa kinder" that moved campaign → "pickler" Rising, the two New first, "spielsofa kinder" marked "New in this campaign (1677 impressions elsewhere before)" and left out of the email, 1 email; a term at exactly +100% written in two cases, a new term with 49 impressions, a filtered Brand campaign, a new Performance Max term and no `EMAIL` → +100% not marked, the 49-impression term and the Brand campaign left out, the Performance Max term New, no email, no crash. Not yet run inside Google Ads Scripts itself.
