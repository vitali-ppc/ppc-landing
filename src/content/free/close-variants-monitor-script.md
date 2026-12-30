# Close Variants Monitor: a free Google Ads script that shows what your exact and phrase keywords really pay for

Exact match is not exact any more, and phrase match is not phrase. Google lets both match "close variants": misspellings, plurals, reordered words, synonyms and searches it thinks have the same intent, and there is no way to opt out. This script shows, per keyword, how much of the money went to those close variants and whether they convert as well as the searches that matched the keyword as written.

- **What it finds:** search terms of the last 30 days on your exact and phrase match keywords that Google labels as close variants. Per keyword: the share of cost and impressions on close variants, and CPA of close variants next to CPA of searches that matched as written.
- **What it flags:** close variants that cost 10 or more with 0 conversions, and keywords that spent 40% or more of their cost on close variants.
- **How different is it:** each close variant gets a "Letters different" number: how many letters must change to turn the keyword into the search. 1 or 2 is usually a typo or a plural; a big number is a different search.
- **What it changes:** nothing. It reads search term reports, writes to a spreadsheet and, if you want, sends one email. It never adds negative keywords.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Close Variants Monitor" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary.
4. Click **Authorize now**, then **Preview**. The Logs show how much went to close variants and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `close-variants-monitor.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| MIN_COST | 10 | a close variant that cost at least this much (account currency) with 0 conversions is flagged |
| SHARE_ALERT | 0.4 | flag a keyword when at least this share of its cost (here 40%) went to close variants, and that cost is at least `MIN_COST` |
| KEYWORD_MATCH_TYPES | ['EXACT', 'PHRASE'] | which keywords to check; `['EXACT']` for exact match only |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows on the close variants tab, most expensive first |

Defaults are a **rule of thumb**, not a Google number. The 40% comes from the highlighting threshold in Nils Rooijmans' close variants script. Set `MIN_COST` near your target CPA: a close variant that spent a whole CPA without a conversion is worth a look.

## What the sheet shows

- **Summary:** the period, how many search term rows and keywords were read, the total cost and the part on close variants, how many keywords and close variants are flagged, and your settings.
- **Keywords:** each keyword that had close variants, with its campaign and ad group, the number of close variant searches, cost, conversions and CPA as written and as close variants, the share of cost and impressions on close variants, and a flag. Sorted by close variant cost.
- **Close variants:** each close variant search with its keyword, the keyword's match type, how it matched (Google's own label: "Exact (close variant)", "Phrase (close variant)", or "AI Max" and "Broad" when the campaign uses those), letters different, campaign, ad group, impressions, clicks, cost, conversions, CPA, the keyword's CPA as written, the difference in %, and "Spend, 0 conversions" when it cost `MIN_COST` or more without a conversion. Sorted by cost.

The email, if `EMAIL` is set, gives the total share on close variants, up to 10 flagged close variants and up to 10 flagged keywords. No email when nothing is flagged; the Logs still show "OK".

## When you get an alert

1. **A close variant with spend and no conversion:** read it. If it is a different product or intent, add it as an exact negative keyword in that ad group, so the keyword keeps its own traffic.
2. **A close variant that converts better than the keyword:** add it as its own keyword. You get its own bid, ad and data instead of hiding it inside another keyword.
3. **A keyword with 40%+ of cost on close variants:** Google is using the keyword much wider than you wrote it. Look at the CPA columns side by side: if close variants cost more per conversion, add the worst ones as negatives; if they cost less, leave them.
4. **A brand keyword with close variants:** check that each one still names your brand. A typo of the brand is fine; a search for a competitor or a generic product is not.

Do not exclude by "Letters different" alone. A short number can still be a different product, and a long one can be the same search in other words.

## Limits

- Close variant is Google's label, not ours: the script trusts `segments.search_term_match_type`. Google may label a search on a phrase keyword as "Exact (close variant)"; we show the label as Google gives it.
- Only Search campaigns, only exact and phrase keywords. Broad match keywords have no "as written", so they are left out. Performance Max and Shopping have no keywords.
- Searches labelled "AI Max" or "Broad" on an exact or phrase keyword are counted with the close variants, because they also did not match the keyword as written.
- Search terms that Google does not report, for example for privacy, are not in the reports and not in the sheet.
- CPA needs conversions: with 0 conversions the CPA cell stays empty, not 0.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| What close variants are, all match types, no opt out | [Keyword close variants: Definition](https://support.google.com/google-ads/answer/9342105?hl=en) | "By default, all keyword match types are eligible to match to close variants. There's no way to opt out." |
| `segments.search_term_match_type`: EXACT, PHRASE, NEAR_EXACT, NEAR_PHRASE, BROAD, AI_MAX, PERFORMANCE_MAX | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "search_term_match_type includes variants like Near Exact and Near Phrase." |
| `segments.keyword.info.text`, `segments.keyword.info.match_type` (BROAD, EXACT, PHRASE) | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "The text of the keyword (at most 80 characters and 10 words)."; "The match type of the keyword." |
| `search_term_view.search_term`; `campaign` and `ad_group` fields can be selected with it; no Performance Max | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data." Attributed resources: ad_group, campaign, customer |
| `metrics.impressions`, `.clicks`, `.cost_micros`, `.conversions`, `segments.date` | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | `metrics.conversions`: "The number of conversions." |
| `campaign.advertising_channel_type` (SEARCH) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The query ran read-only on one real Google Ads account through the API (30 November to 29 December 2026): 213 search term rows, all from two brand campaigns with two phrase keywords. Google labelled 159 rows Phrase, 4 Exact, 40 "Exact (close variant)" and 10 "Phrase (close variant)", so a phrase keyword does get rows labelled exact and exact close variant. Close variants took USD 100.46 of 550.75 (18%); the most expensive one, "goodevas klettergerüst" on "good evas" in one country, cost USD 51.13 with 0 conversions, while the same search in another country had 2 conversions.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: the rows of one brand campaign where every close variant cost under 10 → three tabs, close variants at 5% of cost, nothing flagged, no email; all 213 rows → 50 close variants on 4 keywords, 18% of cost, "goodevas klettergerüst" flagged with USD 51.13 and 0 conversions, 1 email; one search in two rows that only together pass `MIN_COST`, an "AI Max" row, exact keywords only, campaign filters, a keyword with 0 conversions as written, no `EMAIL` → the search added up to 11.00 and flagged, AI Max row listed with its CPA and an empty keyword CPA, phrase rows and the Brand campaign left out, keyword flagged at 41%, no email, no crash. Not yet run inside Google Ads Scripts itself.
