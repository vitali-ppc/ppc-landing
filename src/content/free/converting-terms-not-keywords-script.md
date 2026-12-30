# Converting Terms Not Keywords: a free Google Ads script that lists searches that sell but are not your keywords yet

Broad match, phrase match, Shopping and Performance Max bring you searches you never wrote as keywords. Some of them convert. As long as they stay outside your keyword list, you cannot bid on them separately, write an ad for them or see their Quality Score. This script puts every converting search term that is not a keyword yet in one Google Sheet, with a suggestion where to add it.

- **What it finds:** search terms of the last 30 days with at least 1 conversion whose text is not the text of any enabled keyword in the account, in any match type. Lower case, extra spaces, the "+" of old broad match modifier keywords and (by default) punctuation do not count as a difference, so "5-in-1 klettergerüst" and "5 in 1 klettergerüst" are the same.
- **Where:** Search and Shopping in one tab, with the keyword that matched (Search) and Google's own search term status. Performance Max in its own tab.
- **What it changes:** nothing. It reads search term and keyword reports, writes to a spreadsheet and, if you want, sends one email. It never adds keywords.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Converting Terms Not Keywords" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary.
4. Click **Authorize now**, then **Preview**. The Logs show how many converting search terms are not keywords yet and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `converting-terms-not-keywords.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| MIN_CONVERSIONS | 1 | list only search terms with at least this many conversions in those days |
| MAX_CPA | 0 (off) | list only search terms with a CPA at or below this (account currency) |
| STRIP_PUNCTUATION | true | true: "5-in-1" and "5 in 1" are the same text; false: punctuation counts |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only search terms from campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip search terms from campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab, most conversions first |

Defaults are a **rule of thumb**, not a Google number. With little data, 1 conversion can be luck: raise `DAYS` to 60 or 90 or `MIN_CONVERSIONS` to 2 before you act on a short list. The campaign filters choose which search terms are read; the keyword list is always the whole account, so a search term that is a keyword in another campaign is not listed.

## What the sheet shows

- **Summary:** the period, how many keywords and converting search term rows were read, how many were left out because they are already keywords, have too few conversions or a CPA above `MAX_CPA`, how many are listed, their conversions and cost.
- **Search and Shopping:** search term, campaign type, campaign, ad group, the keyword(s) that matched it with match type (Search only), Google's search term status (Added, Excluded, Added and excluded, None), clicks, cost, conversions, CPA, conversion value, ROAS % and a suggestion. Sorted by conversions.
- **Performance Max:** search term, campaign, clicks, cost, conversions, CPA, conversion value, ROAS % and a suggestion.

The suggestion is in words only:

- Search: "Add as exact in Campaign > Ad group, where it already converts." From 5 words on, a phrase keyword of its main words is suggested next to exact (rule of thumb, not a Google number).
- Shopping and Performance Max: add as exact in a Search ad group about this product, because these campaigns have no keywords.
- A paused keyword with the same text exists: enable it, and where it is.
- The search term status is Excluded: a negative keyword in this ad group blocks it now, yet it converted in the period. Check that negative first.

The email, if `EMAIL` is set, gives the counts and the 10 search terms with the most conversions in each tab. No email when nothing is found; the Logs still show "OK".

## When you find converting search terms that are not keywords

1. **Search term in a Search campaign:** add it as an exact keyword in the ad group where it converted. You get its own bid, its own Quality Score and a clean row in reports. Check the ad still answers it.
2. **Search term from Shopping or Performance Max:** decide if you want it in Search too. Text ads next to Shopping ads can take more of the page; if you have no Search campaign for that product, the term is a starting point for one.
3. **Brand search terms ("brand + product"):** adding them as exact in the brand campaign lets you send each to the right landing page. They are cheap and convert well anyway, so the gain is control, not more sales.
4. **Excluded status:** a negative blocks a search that sold. Either the negative is too wide, or the conversion was a one-off. Look before you remove it.
5. **Paused keyword with the same text:** someone paused it once. Find out why (Change history) before you enable it.

Start at the top of the "Search and Shopping" tab: it is sorted by conversions, so the first lines are worth the most.

## Limits

- The comparison is on text only: "kletterdreieck" and "kletter dreieck" or singular and plural are different texts, so a search term can be listed although a very close keyword exists. Read before you add.
- Only enabled keywords in enabled ad groups and campaigns count as "already a keyword". A keyword in a paused campaign or ad group, or a paused keyword, is shown in the suggestion instead.
- Only search term rows with conversions are read. If the same search term also came through another keyword without conversions, that cost is not in the row, so CPA can look a little better than it is.
- Search terms that Google does not report, for example for privacy, are not in the reports and not in the sheet.
- Performance Max search terms come per campaign, without asset group, from `campaign_search_term_view`. Adding keyword segments to that report removes the Performance Max rows, so the script does not.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view.status` (ADDED, ADDED_EXCLUDED, EXCLUDED, NONE) | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Indicates whether the search term is currently one of your targeted or excluded keywords." |
| `search_term_view` has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data." |
| `segments.keyword.info.text`, `segments.keyword.info.match_type` (BROAD, EXACT, PHRASE) | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "The match type of the keyword." |
| `ad_group_criterion.keyword.text` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The text of the keyword (at most 80 characters and 10 words)." |
| `ad_group_criterion.negative` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Whether to target ( false ) or exclude ( true ) the criterion." |
| `ad_group_criterion.status` (ENABLED, PAUSED, REMOVED), `ad_group_criterion.type` = KEYWORD; `campaign` and `ad_group` fields selectable with it | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The status of the criterion."; attributed resources: ad_group, campaign, customer |
| `campaign_search_term_view.search_term` for Performance Max, no keyword segments | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." |
| `metrics.conversions_value` | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "The value of conversions." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The four queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026). Keywords: 4, all phrase, "goodevas" and "good evas" in two brand campaigns. Search: 13 converting search term rows, each with keyword, match type and status; the 3 rows whose text is a keyword ("goodevas" in two campaigns, "good evas") have status ADDED, the other 10 have NONE; 5 of them reach 1 conversion and would be listed with the defaults, for example "goodevas klettergerüst" (2 conversions, CPA USD 7.29). Shopping: about 100 converting rows with ad group. Performance Max: 558 converting rows per campaign; "goodevas" there is left out because it is a keyword.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: only search terms that are keywords → both tabs empty, no email; the same plus 4 real brand search terms, 3 Shopping and 4 Performance Max terms (one search term given Excluded status for the test) → 5 Search and Shopping terms and 3 Performance Max terms listed, "goodevas" left out in every tab, "goodevas sprossenwand" (0.86 conversions) left out, the Excluded one with the negative warning, the 19-word PMax term with the phrase suggestion, 1 email; "+Kletter +Dreieck" and "5-in-1 Klettergerüst" as keywords, one term in two rows that only together reach 1 conversion, a paused keyword, a CPA above `MAX_CPA`, a campaign filter, no `EMAIL` → modifier and punctuation matched (and punctuation not matched with `STRIP_PUNCTUATION = false`), the summed term listed with both keywords and the paused keyword named, the others left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
