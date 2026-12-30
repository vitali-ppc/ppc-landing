# High-CPA Search Terms: a free Google Ads script that lists searches that convert, but far too expensively

A search term with no conversions is easy to spot and easy to exclude. The harder ones are the searches that do convert, so they look fine in the report, but each conversion costs two, three or five times what the rest of the campaign pays. This script puts those searches in one Google Sheet, with what they cost above your target and a suggestion in words, so you can decide what to do.

- **What it finds:** search terms of the last 60 days with at least 1 conversion whose CPA is more than 2 times the target. The target is your `TARGET_CPA` if you set one, else the campaign's own CPA over the same days, else the CPA of the whole account. With `METRIC = 'ROAS'` it does the same for ROAS: search terms whose ROAS is below the target divided by 2.
- **Where it looks:** Search and Shopping search terms in one tab, Performance Max search terms in their own tab.
- **What it changes:** nothing. It reads search term and campaign reports, writes to a spreadsheet and, if you want, sends one email. It never changes bids and never adds negative keywords.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "High-CPA Search Terms" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary. If you have one target CPA for the whole account, put it in `TARGET_CPA`; if you bid for value, set `METRIC = 'ROAS'` and, if you have one, your `TARGET_ROAS` in %.
4. Click **Authorize now**, then **Preview**. The Logs show how many search terms were found and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `high-cpa-search-terms.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 60 | search terms from the last N days, ending yesterday |
| METRIC | 'CPA' | 'CPA' judges by cost per conversion; 'ROAS' judges by conversion value / cost |
| TARGET_CPA | 0 (off) | your target CPA in account currency; 0 = each campaign's own CPA over the same days, else the account's |
| TARGET_ROAS | 0 (off) | your target ROAS in %, e.g. 400; 0 = each campaign's own ROAS over the same days, else the account's |
| CPA_MULTIPLIER | 2 | list a search term when its CPA is more than target x this (ROAS mode: ROAS below target / this) |
| MIN_CONVERSIONS | 1 | only search terms with at least this many conversions in those days |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab, the most money above target first |

Defaults are a **rule of thumb**, not a Google number. 2 times the target leaves room for normal ups and downs: one search term with one conversion can easily cost double by chance. If the sheet is long with 1-conversion terms, raise `MIN_CONVERSIONS` to 2 or 3. Without `TARGET_CPA`, a search term is compared with its own campaign, so a brand campaign with a CPA of 15 and a generic campaign with a CPA of 45 are each judged on their own level. Conversions with data-driven attribution often come in parts (0.5, 0.86): a search term needs the full `MIN_CONVERSIONS` to be judged.

## What the sheet shows

- **Summary:** the period, whether CPA or ROAS is judged, the target and the rule, the account's CPA and ROAS in the period, how many converting search term rows were read, how many were left out (too few conversions, or no target), how many are listed, what they cost and how much of that is above the target.
- **Search and Shopping:** each listed search term with campaign type, campaign, ad group, the keyword that matched it and its match type (Search only), cost, conversions, CPA, the target used and where it came from (setting, campaign or account), how many times worse than the target it is, conversion value, ROAS, the cost above the target, and a suggestion. Sorted by cost above the target.
- **Performance Max:** the same per campaign, without ad group and keyword.

"Above target" is the money that would not have been spent at the target: cost minus conversions x target CPA (ROAS mode: cost minus conversion value / target ROAS). The suggestion is one of:

- **"This is your keyword: lower its bid"** when the search is exactly your keyword. A negative would block the keyword itself. With automatic bidding there is no keyword bid, so it says to lower the campaign target or move the keyword to its own campaign.
- **"Negative keyword (exact)"** when the search is 4 times the target or worse (twice `CPA_MULTIPLIER`, a rule of thumb), unless these conversions are worth more than average.
- **"Add as exact keyword with a lower bid"** for other Search terms in campaigns with manual bids (Manual CPC, Enhanced CPC). With automatic bidding: add as exact keyword and watch it.
- **Shopping:** lower the bid of its product group (manual bids), or watch it. **Performance Max** has no bids, so: watch it, negative if it stays this high.

The email, if `EMAIL` is set, gives the counts, the total and the 10 search terms with the most money above target. No email when nothing is found; the Logs still show "OK".

## When you find high-CPA search terms

1. **Check the value first.** A search that costs 3 times the CPA but brings orders 3 times larger is a good search. Run the script once with `METRIC = 'ROAS'` if you track order values: it judges the same search terms by value.
2. **The search is your keyword:** lower its bid, or with automatic bidding move it to its own campaign with a stricter target. Do not exclude your own keyword.
3. **The search is close to what you sell, but expensive:** add it as an exact keyword in its own ad group, so it gets its own bid and you see its cost clearly.
4. **The search is far above the target and not really your product** (for example "used", "outdoor" when you sell indoor): add it as a negative keyword. In Performance Max use an account-level negative keyword list or the negatives your account offers for the campaign.

Start at the top of the "Search and Shopping" tab: it is sorted by money above the target, so the first lines are where a decision is worth the most.

## Limits

- One or two conversions are a small sample. A search term listed this week may be fine over a longer period; for small accounts raise `DAYS` or `MIN_CONVERSIONS` before you act.
- Conversions are counted on the click date, and the most recent days are still filling in, so the last week makes some search terms look more expensive than they will be.
- Search terms without conversions are not listed here. For those, use the N-gram Negatives script.
- Performance Max search terms come per campaign, without asset group, from `campaign_search_term_view`. Adding keyword segments to that report removes the Performance Max rows, so the script does not.
- The campaign and account fallback targets are averages over the same days, not the target in your bid strategy. If you have a target CPA or ROAS, set it in the script.
- Search terms that Google does not report, for example for privacy, are not in the reports and not in the sheet.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view` is per ad group and has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data. If you are looking for Performance Max search term data, use the CampaignSearchTermView instead." |
| `search_term_view.search_term`, `segments.keyword.info.text`, `segments.keyword.info.match_type` (BROAD, EXACT, PHRASE) | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Output only. The search term."; "The match type of the keyword." |
| `campaign_search_term_view.search_term` for Performance Max, no keyword segments | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." |
| `metrics.conversions`, `metrics.conversions_value` on both views, on `campaign` and `customer` | same two pages, [customer fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer) | "The number of conversions."; "The value of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| `metrics.cost_micros`, `segments.date` | same pages | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `campaign.bidding_strategy_type` (MANUAL_CPC, ENHANCED_CPC, TARGET_ROAS, ...) and `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Output only. The type of bidding strategy."; "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The queries ran read-only on one real Google Ads account through the API (31 October to 29 December 2026). Account and campaign totals came back with cost, conversions, conversion value and bid strategy. Search: 24 converting search term rows, all in two brand campaigns, each with keyword and match type. Shopping and Performance Max: converting rows with conversions and conversion value, Performance Max per campaign. Many rows have part conversions (0.5, 0.86) and some 0.999999, which is why a value that close to 1 counts as 1. With the defaults, one Search term was over 2 times its campaign CPA: "goodevas erfahrungen", CPA 32.57 against the brand campaign's 14.94.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's numbers: real brand, Shopping and Performance Max search terms all under 2 times their campaign CPA → empty tabs, one term with 0.86 conversions left out, no email; the same plus the real terms over 2 times ("goodevas erfahrungen", three Shopping terms at 2.06 to 2.4 times the Shopping CPA of 43.27), a Manual CPC campaign with an exact keyword and a broad term, and a Performance Max term at 8.4 times → 6 Search and Shopping rows and 1 Performance Max row sorted by cost above target, the right suggestion on each ("lower its bid" for the keyword itself, "exact keyword with a lower bid", "watch it" for automatic bidding, "negative" for 8.4 times), 1 email; ROAS mode with a campaign that has conversions but no value, a term with value 0, a term with 0.999999 conversions, campaign filter, no `EMAIL` → the campaign falls back to the account ROAS of 441.78%, the zero-value term listed as "no value", the 0.999999 term judged and not listed (ROAS 500%), the brand campaign skipped, no email, no crash. Not yet run inside Google Ads Scripts itself.
