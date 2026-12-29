# N-gram Negatives: a free Google Ads script that finds the words wasting your budget

One search term rarely wastes much. The same word across 40 search terms often does: "free", "diy", "jobs", "used". This script splits every search term from the last 30 days into single words, word pairs and word triples (n-grams), adds up their cost and conversions, and writes to a Google Sheet the ones that spent money with zero conversions.

- **What it checks:** the search terms report for Search and Shopping campaigns, last 30 days ending yesterday. Each n-gram gets the summed impressions, clicks, cost and conversions of every search term that contains it.
- **What it changes:** nothing. It reads the report and writes to a spreadsheet. It does not add negative keywords: you decide which ones to add.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "N-gram Negatives" and paste the code below.
3. Leave `SPREADSHEET_URL` empty to get a new spreadsheet, or paste the link of a Google Sheet you can edit. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. The Logs show how many search terms were read, how many n-grams were found, and the spreadsheet link.
5. On the Scripts page, set Frequency to **Weekly** or **Monthly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `ngram-negatives.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet each run; a link writes into that sheet |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| MIN_COST | 20 | show n-grams that spent at least this much (account currency) |
| MAX_ROWS | 500 | rows per sheet |

Defaults are a **rule of thumb**, not a Google number. In a small account lower MIN_COST; in a large one raise it, or the list gets long.

## What the spreadsheet shows

Three sheets: **1-word**, **2-word** and **3-word**. Each row is an n-gram with zero conversions, sorted by cost: how many search terms contain it, impressions, clicks, cost, its share of all search term cost, and the most expensive search term that contains it, so you can see the context.

An n-gram is counted once per search term. A search term that ran in several ad groups is added up into one line.

## Before you add a negative

1. **Read the example search term.** "free" in "free shipping running shoes" is a buyer. Zero conversions over 30 days on a small spend is not proof.
2. **Check that the word is not part of what you sell.** A word that also appears in converting search terms is left out of the sheet automatically, but a brand or product name with a bad month can still show up.
3. **Pick the match type and level.** Negative keywords do not match close variants: add singular and plural forms yourself ([About negative keywords](https://support.google.com/google-ads/answer/2453972?hl=en)). Use phrase match for a word pair, and a shared negative keyword list if the word is waste in every campaign.

## Limits

- Performance Max search terms are not in the search terms report this script reads, so PMax is not included.
- Search terms that Google hides for privacy (low volume) are not in the report, so their cost is not counted.
- Conversions are counted on the click date, so the last days can still fill in. Raise DAYS if your customers take long to convert.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view.search_term` holds the search term | [search_term_view fields](https://developers.google.com/google-ads/api/fields/latest/search_term_view) | "Output only. The search term." |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.searchTermView.searchTerm`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create(name)` and `SpreadsheetApp.openByUrl(url)` | [SpreadsheetApp reference](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [Google Ads scripts examples](https://developers.google.com/google-ads/scripts/docs/examples/spreadsheetapp) | create makes a new spreadsheet; openByUrl opens one by its link |
| Negative keywords do not match close variants | [About negative keywords](https://support.google.com/google-ads/answer/2453972?hl=en) | you need to add synonyms and singular or plural versions yourself |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |

Local test on 3 data sets (mock of AdsApp and SpreadsheetApp, node): a store with "free" and "diy" search terms → "diy" 45 and "free" 27 in cost with 0 conversions on the 1-word sheet, "kinder" left out because it converted, one search term from two ad groups added up; an account where everything converts → empty sheets with a note; an empty report with a given spreadsheet link → empty sheets with a note. Not yet run inside a real Google Ads account.
