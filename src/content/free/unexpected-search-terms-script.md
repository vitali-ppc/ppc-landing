# Unexpected Search Terms: a free Google Ads script that lists searches with no word of your keyword

Broad match, phrase match and even exact match now show your ads for searches Google thinks mean the same thing. Some of them do, some of them share not a single word with the keyword you bought. This script puts those searches in one Google Sheet, the most expensive first, so you can decide what to exclude.

- **What it finds:** search terms of the last 30 days in Search campaigns that contain no word of the keyword that matched them. Case does not matter, simple plurals count as the same word ("bag" and "bags"), and a keyword written apart still counts when the search joins it ("good evas" in "goodevas shoes").
- **Shopping and Performance Max:** they have no keywords, so their search terms go to a separate tab. With `REQUIRED_WORDS` set (for example your brand), every search term in Search, Shopping and Performance Max that has none of those words is flagged.
- **What it changes:** nothing. It reads search term reports, writes to a spreadsheet and, if you want, sends one email. It never adds negative keywords.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Unexpected Search Terms" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary, and your brand or product words in `REQUIRED_WORDS` if every search must contain one of them.
4. Click **Authorize now**, then **Preview**. The Logs show how many unexpected search terms were found and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `unexpected-search-terms.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| MIN_COST | 5 | list only search terms that cost at least this much in those days (account currency) |
| REQUIRED_WORDS | [] (off) | e.g. `['goodevas', 'good evas']`; flag every search term that contains none of them, in Search, Shopping and Performance Max |
| IGNORE_WORDS | for, the, and, with, buy, near, best, cheap, online | words that alone do not make a search "expected"; words of 1 or 2 letters are ignored too |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab, most expensive first |

Defaults are a **rule of thumb**, not a Google number. If your account is small and the sheet stays empty, lower `MIN_COST` or raise `DAYS`. Write `IGNORE_WORDS` in the language of your ads: for German ads add words like "für", "mit", "kaufen".

## What the sheet shows

- **Summary:** the period, how many search term rows were read, how many are unexpected and what they cost, the same for Shopping and Performance Max, and your settings.
- **Search terms:** each unexpected search term with the keyword that matched it, its match type, why it is listed ("No word of the keyword", "No required word" or both), campaign, ad group, impressions, clicks, cost and conversions. Sorted by cost.
- **Shopping and PMax:** search terms of Shopping (by ad group) and Performance Max (by campaign) that cost at least `MIN_COST`. Without `REQUIRED_WORDS` it is a list to read through; with it, only the terms that have none of the required words.

The email, if `EMAIL` is set, gives the counts and the 10 most expensive terms of each kind. No email when nothing is found; the Logs still show "OK". Shopping and Performance Max terms alone never trigger an email unless `REQUIRED_WORDS` is set, because without it there is nothing to compare them with.

## When you find unexpected search terms

1. **The search is not about what you sell:** add it, or the word that makes it wrong, as a negative keyword. Use a negative keyword list if the word is wrong for every campaign.
2. **The search fits, but landed in the wrong ad group:** add it as a keyword where it belongs, or write an ad that answers it. The search was not wrong, the place was.
3. **The search fits and converts:** keep it. Zero shared words does not mean a bad search: "pikler dreieck" and "kletterdreieck" are the same product. Look at conversions before you exclude.
4. **Brand campaign with searches that do not name the brand:** this is where `REQUIRED_WORDS` helps. Such searches often cost brand-level bids for generic traffic; exclude them in the brand campaign so your generic campaigns get them.

Start at the top of the "Search terms" tab: it is sorted by cost, so the first lines are where a decision is worth the most.

## Limits

- The word check is simple: lower case, simple English plurals, a keyword word of 4+ letters found inside a longer word ("kletter" in "klettergerüst"), and joined spelling. Misspellings, synonyms and other languages' plurals are listed as unexpected; read them before you exclude.
- Search terms that Google does not report, for example for privacy, are not in the reports and not in the sheet.
- Performance Max search terms come per campaign, without asset group, from `campaign_search_term_view`. Adding keyword segments to that report removes the Performance Max rows, so the script does not.
- Only Search, Shopping and Performance Max campaigns. A Search row that comes without a keyword (for example from Dynamic Search Ads or AI Max) has nothing to compare with, so it is listed only when `REQUIRED_WORDS` flags it.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view` is per ad group and has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data. If you are looking for Performance Max search term data, use the CampaignSearchTermView instead." |
| `search_term_view.search_term`; `campaign` and `ad_group` fields can be selected with it | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Output only. The search term."; attributed resources: ad_group, campaign, customer |
| `segments.keyword.info.text`, `segments.keyword.info.match_type` (EXACT, PHRASE, BROAD) | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "The text of the keyword (at most 80 characters and 10 words)."; "The match type of the keyword." |
| `campaign_search_term_view.search_term` for Performance Max, no keyword segments | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." |
| `metrics.impressions`, `.clicks`, `.cost_micros`, `.conversions`, `segments.date` on both views | same two pages | `metrics.cost_micros`: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `campaign.advertising_channel_type` (SEARCH, SHOPPING, PERFORMANCE_MAX) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The three queries ran read-only on one real Google Ads account through the API (29 November to 28 December 2026). Search: about 190 search term rows, all from two brand campaigns, each with its keyword and match type (two phrase keywords, "goodevas" and "good evas"); most searches join the brand into one word ("goodevas klettergerüst" on "good evas"), which is why the joined spelling check is in the script, and one search, "daansamol ou", shares nothing with the keyword. Shopping: rows with ad group and no keyword. Performance Max: rows per campaign from `campaign_search_term_view`.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: brand searches that all contain the brand, Shopping and Performance Max terms, no required words → three tabs, "Search terms" empty, 6 Shopping and PMax terms sorted by cost, no email; the same plus "daansamol ou", "pikler dreieck" on "kletterdreieck", "bags red leather" on "red bag" and `REQUIRED_WORDS = ['goodevas']` → "daansamol ou" and "pikler dreieck" flagged for both reasons, "bags red leather" not flagged as unexpected for the keyword (plural), Shopping "goodevas" not flagged, 5 Shopping and PMax terms without the brand, 1 email; one term in two rows that only together pass `MIN_COST`, a term just under it, a keyword made only of ignored words, campaign filters, no Shopping or PMax, no `EMAIL` → the term added up to 6.00 and listed, the others left out, the Brand campaign skipped, no email, no crash. Not yet run inside Google Ads Scripts itself.
