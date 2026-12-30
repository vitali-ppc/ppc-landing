# Shopping Brand Split: a free Google Ads script that shows how much of your Shopping and Performance Max money goes to your own brand name

People who type your brand name into Google already know you. Many of them would have bought anyway, from your organic listing or by typing your address. When a Shopping or Performance Max campaign catches those searches, their sales count toward the campaign, and its ROAS looks better than what it earns on new customers. This script sorts every Shopping and Performance Max search term into brand, competitor or non-brand, and puts the three side by side in one Google Sheet: cost, share of cost, conversions, CPA and ROAS, for the whole account and for every campaign.

- **What it shows:** for the last 30 days, every search term of your standard Shopping and Performance Max campaigns in one of three buckets: brand (contains one of your brand words), competitor (contains one of the competitor names you list) and non-brand. Per bucket: cost, share of cost, impressions, clicks, conversions, share of conversions, conversion value, CPA and ROAS. Plus a tab with each search term, its bucket and the word that put it there.
- **Spelling:** brand words are matched as whole words, and a word written apart also finds it joined, and the other way round: "good evas" finds "goodevas" and "GoodEvas-Kletterbogen". Misspellings you add yourself.
- **What it highlights:** a campaign where brand search terms take 20% or more of its search term cost.
- **What it changes:** nothing. It reads search term reports, writes to a spreadsheet and, if you want, sends one short email. It never adds negative keywords or brand exclusions.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Shopping Brand Split" and paste the code below.
3. Fill `BRAND_TERMS` at the top: your brand name, the spelling with and without a space, and the misspellings you see in your search terms report. Add competitor names to `COMPETITOR_TERMS` if you want that bucket. Put your email in `EMAIL` if you want a summary by email. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the brand and non-brand share of cost with their ROAS, and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `shopping-brand-split.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| BRAND_TERMS | empty | required: your brand name and its misspellings, for example `['goodevas', 'good evas', 'godevas', 'goodevans']`; with this list empty the script stops and tells you in the Logs |
| COMPETITOR_TERMS | empty | competitor brand names; empty = no competitor bucket. A search term with your brand and a competitor counts as brand |
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the short summary goes; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| BRAND_SHARE_ALERT | 0.2 | highlight a campaign where brand search terms take this share of its search term cost or more (0.2 = 20%) |
| MIN_CAMPAIGN_COST | 50 | only highlight campaigns whose search terms cost at least this much in the period (account currency) |
| INCLUDE_SHOPPING | true | read standard Shopping campaigns |
| INCLUDE_PMAX | true | read Performance Max campaigns |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Brand"; empty = skip none |
| MAX_ROWS | 5000 | rows on the Search terms tab, most expensive first; the totals always use every search term |

`BRAND_SHARE_ALERT` and `MIN_CAMPAIGN_COST` are **rules of thumb**, not Google numbers. If you run a separate brand campaign, a Shopping or Performance Max campaign meant for new customers should have a small brand share; set the alert near the share you accept. A brand word of 6 or more letters also counts at the start of a longer word ("goodevaskids"); that is a rule of thumb too.

## What the sheet shows

- **Summary:** your settings, then brand, competitor (if set) and non-brand lines for all Shopping campaigns, all Performance Max campaigns and the whole account, each with cost, share of cost, impressions, clicks, conversions, share of conversions, conversion value, CPA and ROAS, and an "All" line. At the bottom, how many campaigns are highlighted.
- **Campaigns:** the same lines for every campaign, most expensive first. Highlighted campaigns have their brand line in red, with "Brand takes 64.4% of the cost" (for example) in the Problem column. Compare the ROAS of the non-brand line with the "All" line: the gap is what brand searches add.
- **Search terms:** every search term (up to `MAX_ROWS`), its bucket, the brand or competitor word that matched, campaign type and campaign, impressions, clicks, cost, conversions, value, CPA and ROAS, most expensive first. Filter the Bucket column to "Non-brand" and read the top: that is where you find a misspelling of your brand you forgot to add.

On a real retail account (10 Shopping and 6 Performance Max campaigns, 30 days) the Summary read: Shopping brand 7.5% of cost at ROAS 2.76, non-brand ROAS 2.03; Performance Max brand 6.6% of cost and 14.5% of conversions at ROAS 8.22, non-brand ROAS 3.22. One Shopping campaign spent 64.4% of its search term cost on brand searches.

The email, when `EMAIL` is set and a campaign is highlighted, lists those campaigns (up to 15) with their brand cost, its share, and the ROAS of brand and non-brand, then the account totals per bucket, and links the sheet. No email when nothing is highlighted; the Logs still show "OK".

## When a campaign is highlighted

1. **Judge the campaign by its non-brand line.** That is what it earns from people who did not already know you. If the non-brand ROAS is below your target while the "All" ROAS is above it, the campaign lives on brand searches.
2. **Decide where brand searches should go.** If you run a separate brand campaign, brand searches in Shopping and Performance Max are usually double coverage. If you do not, they may be the cheapest sales you have; a high brand share is then not a problem by itself.
3. **Keep brand out of Performance Max with brand exclusions.** Google calls brand exclusions "the most effective way" to control your ads on brand searches: they also block misspellings, which negative keywords do not. You can still allow Shopping ads on those searches with a checkbox. Brand exclusions are for Performance Max and Search campaigns.
4. **Standard Shopping has no brand exclusions** in that Help article. There, negative keywords are the tool: add your brand words as negatives (with the misspellings from the Search terms tab) to the campaigns that should not serve on them.
5. **Check the next weekly run.** After a change, the brand share of the campaign should drop and its non-brand line should carry the campaign.

## Limits

- **Only the search terms Google shows.** The search terms report leaves out terms searched by few people, so the totals here are lower than the campaign totals. Shares are of the cost that has a search term, not of the whole campaign.
- **Performance Max search terms cover search.** Display, YouTube, Discover and Gmail have no search terms, so their cost is not in this sheet.
- **Matching is by your words.** The script does not know your brand: a misspelling you did not list counts as non-brand, and a brand word that is also an ordinary word (for example "apple" for a fruit shop) counts every search with it as brand. Read the Search terms tab after the first run and adjust the list.
- **Recent conversions can still come in,** so the last days of the period look weaker than they will be.
- Conversions and value are the "Conversions" columns, the ones Smart Bidding uses.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view.search_term`: standard Shopping search terms, no Performance Max | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data." |
| `campaign_search_term_view.search_term`: Performance Max search terms | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded" |
| `campaign.advertising_channel_type`, `campaign.name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `metrics.impressions`, `.clicks`, `.cost_micros`, `.conversions`, `.conversions_value` | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | conversions_value: "The value of conversions." |
| Brand exclusions in Performance Max, misspellings | [About brand exclusions](https://support.google.com/google-ads/answer/16669487?hl=en) | "automatically blocking your ads from showing on searches for your brand name, common misspellings" |
| Brand exclusions are for Performance Max and Search, Shopping ads can be allowed | [Apply brand exclusions to Performance Max or Search campaigns](https://support.google.com/google-ads/answer/14505308?hl=en) | "you also have the option to allow your Shopping ads to appear in searches for excluded brands" |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader: Adsscripts Shopping search terms excluder | [Automatic Search Terms Excluder for Shopping](https://adsscripts.com/scripts/google-ads-scripts/automatic-search-terms-excluder-for-shopping) | "excludes search terms in shopping campaigns that don't contain selected keywords" |

Both queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026). Shopping: 32,197 rows, 10 campaigns, cost 8,125.90 USD. Performance Max: the full result was too large for the API tool, so the same query with "cost above 0" was read: 7,064 rows, 6 campaigns, cost 38,014.09 USD (rows without cost add impressions only). Brand list used: goodevas, good evas, godevas, goodevans, good eves, good gevas, goodeva. Before fixing the matching rule the real terms were read: "good gifts 2 year old" and "good toys for 1 year old" must not count as brand and do not; "good evas", "good eves" and "goodevaskids" do.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real rows with the alert at 70% → three tabs, Shopping brand 611.69 USD (7.5%), Performance Max brand 2,492.61 USD (ROAS 8.22 against 3.22 non-brand), with the brand words goodevas, good evas, godevas and good eves; the same numbers were reproduced independently by the kampaio dashboard check, no red line, no email; the same rows with the default 20% → 1 red line and 1 email: Shopping_Pegboard_DE, brand 237.06 of 368.12 USD (64.4%); made-up rows with a competitor list, hyphen, joined and compound spellings, a search term with brand and competitor, numbers as text, a name filter, Performance Max off and no `EMAIL` → spellings counted as brand, competitor bucket filled, brand wins over competitor, filtered campaign left out, empty CPA shown as "n/a", flag in the Logs, no email. A fourth run with `BRAND_TERMS` empty reads nothing and writes no sheet. Not yet run inside Google Ads Scripts itself.
