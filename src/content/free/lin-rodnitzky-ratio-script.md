# Lin-Rodnitzky Ratio: a free Google Ads script that emails you how much of your search term money goes to searches that never convert

The Lin-Rodnitzky Ratio is one number for how much of an account's search spend goes to search terms that never bring a conversion. It is the cost per conversion of all search terms divided by the cost per conversion of only the search terms that converted. 1.0 means every search term you paid for converted; 2.0 means half of the money went to search terms without a conversion. This script works it out for your account and for each campaign, and emails it to you with the search terms that cost the most and sold nothing.

- **What it shows:** the ratio for the last 30 days and its band, the cost on search terms without conversions, the ratio of every campaign, the 10 most expensive search terms with 0 conversions, and how much of your campaign cost the search terms report shows at all.
- **Which campaigns:** Search and Shopping by default. Performance Max can be added with `INCLUDE_PMAX`, with the limits below.
- **What it changes:** nothing. It reads reports, sends one email and, if you want, writes to a Google Sheet that keeps the ratio over time. It never adds negative keywords or changes bids.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Lin-Rodnitzky Ratio" and paste the code below.
3. Put your email in `EMAIL`. If you want the ratio kept over time, put `'new'` in `SPREADSHEET_URL`.
4. Click **Authorize now**, then **Preview**. The Logs show the ratio, its band and, if you asked for one, the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs add to the same file.
5. On the Scripts page, set Frequency to **Weekly** (or **Monthly**).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `lin-rodnitzky-ratio.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the report goes; several addresses separated by commas; empty = Logs only |
| SPREADSHEET_URL | empty (off) | empty = no sheet; `'new'` creates one (link in the Logs); a link adds a row to that sheet on every run |
| DAYS | 30 | search terms from the last N days, ending yesterday |
| INCLUDE_SHOPPING | true | Shopping search terms count too; false = Search campaigns only |
| INCLUDE_PMAX | false | Performance Max search terms count too, from `campaign_search_term_view` |
| AT_LEAST_ONE_CONVERSION | false | false = a search term counts as converting with any conversions above 0; true = only with 1 or more |
| EMAIL_ONLY_OUTSIDE_RANGE | false | false = email on every run; true = email only when the account ratio is outside `RANGE_LOW` to `RANGE_HIGH` |
| RANGE_LOW, RANGE_HIGH | 1.5, 2.0 | the "well-managed" range as published by the ratio's authors |
| TOP_WASTED | 10 | search terms with 0 conversions listed in the email, most expensive first |
| TOP_CAMPAIGNS | 10 | campaigns listed in the email, most expensive first |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

`DAYS`, `TOP_WASTED` and `TOP_CAMPAIGNS` are a **rule of thumb**, not a Google number. The 1.5 to 2.0 range is not a Google number either: it comes from the ratio's authors (see below).

**Why `AT_LEAST_ONE_CONVERSION` exists.** With data-driven attribution a search term can get 0.3 of a conversion. With the default, that term counts as converting. Set it to true to count only terms with 1 or more conversions. On the account we tested, the Search and Shopping ratio was 2.12 with the default and 2.33 with true.

## What the ratio means: the bands

The ratio was created by Will Lin and David Rodnitzky, the founders of PPC Associates, later 3Q Digital. Their original paper ("The Lin-Rodnitzky Ratio: 3Q Digital's Simple Way to Measure AdWords Account Performance") is no longer online at 3Q's address, so the bands below are taken from two pages that quote it with the same numbers and words (sources in the Verification log):

| Ratio | Band, as the authors put it |
|---|---|
| 1.0 to 1.5 | the account is conservative: very little money on searches that do not convert, but probably missing conversions that would still be profitable |
| 1.5 to 2.0 | the account is well-managed: steady winners plus new searches being tested |
| 2.0 to 2.5 | the account is too aggressive: too many searches get clicks and never convert |
| 2.5 and up | the account is being mismanaged: money is wasted every day |

The authors give one scale for every account. Their own warning, repeated by the pages that quote them: the scale is not split by industry, and accounts with a long tail of searches land higher. Treat the band as a starting question, not a verdict.

## What the email and the sheet show

- **Email:** the ratio and its band; cost, conversions and CPA of all search terms and of only the converting ones; the cost and share on search terms without conversions; how much of the campaigns' cost the search terms report shows; each campaign's ratio; the most expensive search terms with clicks and 0 conversions, with the campaigns they came from.
- **Sheet (optional), "History" tab:** one row per run with the date, period, campaign types, ratio, band, costs and the share of campaign cost in search terms. A second run on the same day replaces that day's row. Make a line chart of the ratio column to see the trend.
- **"Campaigns" tab:** each campaign's ratio, band, search term cost, conversions, cost of non-converting terms, campaign cost and how much of it the search terms show.
- **"Wasted terms" tab:** every search term with clicks and 0 conversions, most expensive first, up to 2000.

With `EMAIL_ONLY_OUTSIDE_RANGE = true` the email comes only when the account ratio is below 1.5 or above 2.0; the Logs show "OK" otherwise. No email when there are no search terms with clicks in the period.

## When the ratio is high or low

1. **Above 2.0:** open the wasted terms. Exclude the ones that are not about what you sell. Do not exclude a term just because it has 0 conversions in 30 days: a few clicks prove nothing. Look at clicks, cost and how close it is to what you sell.
2. **Above 2.5 in one campaign only:** the problem is there, not in the account. Shopping and Performance Max often sit higher than Search, because you choose products, not searches.
3. **Below 1.5:** you may be too strict. Look at negative keywords and exact-only keywords that block searches that could sell, and test broader match where the CPA allows.
4. **A campaign shows "n/a":** none of its search terms converted in the period. Check that conversion tracking works for it before you blame the searches.
5. **Watch the trend, not one number:** the History tab shows if your changes move the ratio. A ratio that rises week after week means new searches are coming in faster than you sort them.

## Limits

- **The ratio sees only search terms.** Display, Video, Demand Gen and Performance Max cost outside search are not in it. Neither are search terms that Google does not report: "Some search terms that don't have enough query activity are omitted from the search terms report" (Google Help). On the account we tested, the search terms showed 74% of the Search and Shopping campaign cost; the email shows this share for your account, so you know how much the ratio does not see.
- **Performance Max (`INCLUDE_PMAX`):** search terms come per campaign from `campaign_search_term_view`, which covers only the search part of Performance Max. Shopping, YouTube, Display and Gmail placements of the same campaign are not in it. On the account we tested, Performance Max search terms showed 74% of Performance Max cost.
- **Each search term is added up across campaigns and ad groups before it is judged.** A search that converted in one campaign counts as converting for the account, even if it wasted money in another. The campaign ratios judge each campaign alone, so they are usually higher than the account ratio. Scripts that judge every report row on its own (per ad group, like Nils Rooijmans' version) get a higher number: on the same Search and Shopping data, 2.96 instead of 2.12.
- **Conversions are the "Conversions" column** (actions included in conversions), by date of the click. Conversions of the last days still come in, so a run on Monday shows a slightly higher ratio than a run on Thursday for the same weeks.
- Only clicked search terms count (`metrics.clicks > 0`), the same rule as Nils Rooijmans' version.
- The bands come from one agency's experience, years before Smart Bidding, Performance Max and data-driven attribution. Google gives no number for this ratio.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| Who created the ratio and the bands | [PPC Strategist: The Lin Rodnitzky Ratio](https://www.ppc-strategist.co.uk/lin-rodnitzky-ratio/) | names Will Lin and David Rodnitzky; bands 1.0-1.5 "The account is conservative", 1.5-2.0 "The account is well-managed", 2.0-2.5 "The account is too aggressive", 2.5+ "The account is being mismanaged" |
| The same bands, and the industry warning | [Data Revolt: The Lin - Rodnitzky Ratio](https://datarevolt.agency/blog/the-lin-rodnitzky-ratio) | the same four bands; "the scale above is not divided by industries" |
| Leader version and the healthy range | [Nils Rooijmans: Google Ads Script, Lin Rodnitzky Ratio](https://nilsrooijmans.com/google-ads-script-lin-rodnitzky-ratio/) | "healthy accounts typically have a Lin-Rodnitzky Ratio between 1.5-2.0" |
| PPC Associates as the company | search results naming "the two founders of PPC Associates (now 3Q Digital)"; the original 3Q PDF (3qdept.com, archived June 2024) now redirects to deptagency.com and could not be opened | year of first publication not confirmed |
| `search_term_view` has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data. If you are looking for Performance Max search term data, use the CampaignSearchTermView instead." |
| `search_term_view.search_term` | same page | "Output only. The search term." |
| `campaign_search_term_view.search_term` | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." (the script uses none) |
| `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `metrics.clicks`, `metrics.cost_micros`, `metrics.conversions`, `segments.date` | search_term_view page | conversions: "This only includes conversion actions which include_in_conversions_metric attribute is set to true."; cost_micros: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| Hidden search terms | [About the search terms report](https://support.google.com/google-ads/answer/2472708?hl=en) | "Some search terms that don't have enough query activity are omitted from the search terms report" |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The script's three queries ran read-only on one real Google Ads account through the API, with the script's own filters (30 November to 29 December 2026, clicks above 0). `search_term_view`, Search and Shopping: 1648 rows, 1350 different search terms, USD 8676.65 cost, 143.59 conversions, of it USD 4588.52 on terms with 0 conversions; ratio 2.12, "too aggressive". The campaign report for the same campaign types: USD 11722.71, so the search terms show 74% of it. Campaign ratios: Shopping DE 2.48, Shopping AT 2.78, Brand / DE 2.76, three small Shopping campaigns without a single converting search term. `campaign_search_term_view`, Performance Max: 7065 rows, 4993 terms, USD 38014.52 of USD 51361.76 Performance Max campaign cost (74%), ratio 1.51.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: Performance Max campaigns only with `INCLUDE_PMAX` and `EMAIL_ONLY_OUTSIDE_RANGE` → ratio 1.51, well-managed, "OK", no email; Search and Shopping with the defaults and a new sheet → ratio 2.12, too aggressive, USD 4588.52 without conversions, 74% of campaign cost shown, "kletterbogen" (USD 137.33, 39 clicks) at the top of the wasted terms, Display campaigns left out, 1 email, History row written; a small set with fractional conversions and `AT_LEAST_ONE_CONVERSION`, one term in two campaigns (0.6 + 0.6 conversions: converting for the account, not for either campaign alone), a campaign without converting terms, Shopping off, an existing sheet with a row of the same day and no `EMAIL` → ratio 1.25, the same-day row replaced and the older row kept, "n/a" for the two campaigns, no email, no crash; and a period with no search terms → "nothing to work out", no email. Not yet run inside Google Ads Scripts itself.
