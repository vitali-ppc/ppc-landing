# Unknown Search Terms Share: a free Google Ads script that shows how much of each campaign the search terms report hides

Google does not show every search in the search terms report. Searches with too little query activity are left out, for privacy. Their clicks, cost and conversions still count in your campaign totals, they just come without a search term. This script works out, per campaign and for the account, how much of the traffic you paid for has no search term: hidden clicks, hidden cost, hidden conversions and hidden conversion value, in one Google Sheet.

- **What it shows:** for each campaign over the last 30 days: its clicks, cost, conversions and conversion value on Google Search and Search partners, how much of each the search terms report shows, and the difference, in numbers and in percent. Also the cost per click of the shown and of the hidden clicks, and an account total.
- **Which campaigns:** Search and Shopping by default. Performance Max can be added with `INCLUDE_PMAX`; it is then compared with its Search and Search partners part only, not with its Display, YouTube or Discover cost.
- **What it changes:** nothing. It reads reports, writes to a spreadsheet and, if you want, sends one email when the hidden share of cost is high. It never adds negative keywords or changes bids.
- **Time to set up:** 5 minutes.

**How it differs from the other free scripts.** [Lin-Rodnitzky Ratio](/free/lin-rodnitzky-ratio-script) judges the search terms you can see (how much money goes to ones that never convert) and mentions in one line how much of the campaign cost the report shows. This script is about the part you cannot see, split into clicks, cost, conversions and value, per campaign, with the history over time. [Unexpected Search Terms](/free/unexpected-search-terms-script) and [Converting Terms Not Keywords](/free/converting-terms-not-keywords-script) list individual search terms; this script lists none, because the hidden part has no search terms to list.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Unknown Search Terms Share" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want an alert when the hidden share of cost is high.
4. Click **Authorize now**, then **Preview**. The Logs show the hidden clicks, cost and conversions for the account and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file and the History tab grows.
5. On the Scripts page, set Frequency to **Weekly** (or **Monthly**).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `unknown-search-terms-share.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty = a new spreadsheet is created, its link is in the Logs; paste it here so later runs use the same file |
| EMAIL | empty | where the alert goes; several addresses separated by commas; empty = sheet only |
| DAYS | 30 | the last N days, ending yesterday |
| INCLUDE_SHOPPING | true | Shopping campaigns too; false = Search campaigns only |
| INCLUDE_PMAX | false | Performance Max too, from `campaign_search_term_view`, compared with its Search and Search partners part |
| ALERT_HIDDEN_COST_SHARE | 0.3 | email when more than this share of cost is hidden (0.3 = 30%), for the account or for a campaign |
| MIN_CAMPAIGN_COST | 50 | a campaign can trigger the email only with at least this cost in the period (account currency) |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

`DAYS`, `ALERT_HIDDEN_COST_SHARE` and `MIN_CAMPAIGN_COST` are a **rule of thumb**, not a Google number. Google publishes no "normal" hidden share. Set the alert near the share your account usually has, so the email means "more than usual"; the History tab shows that share after a few runs.

## How it counts

- **Campaign total:** the campaign report split by network (`segments.ad_network_type`). Only Google Search and Search partners count, because only there do searches exist. Cost on other networks (Display expansion of a Search campaign, or Display, YouTube and Discover in Performance Max) is shown in its own column and not compared.
- **What the report shows:** every row of the search terms report for the campaign, added up. The report has one row per search term and ad group (Search and Shopping, `search_term_view`) or per search term (Performance Max, `campaign_search_term_view`). The script adds all rows, so the same search in two ad groups is counted twice, once in each, exactly as its clicks were.
- **Only rows with clicks are read** (`metrics.clicks > 0`). Rows with impressions and no clicks have no cost and no conversions: on the account we tested, the search terms report had 0 rows with cost but 0 clicks and 0 rows with conversions but 0 clicks. Leaving them out keeps the script fast in big accounts and changes none of the four numbers. The same rule is used by Lin-Rodnitzky Ratio, so both scripts show the same share of cost for Search and Shopping campaigns that run only on search networks.
- **Hidden = total minus shown.** The two reports can disagree by a few cents, or by a day while data comes in. If the search terms show more than the campaign total, the hidden part is set to 0 and the Note column says so.

## Why search terms are hidden

Google's Help page on the search terms report: "Some search terms that don't have enough query activity are omitted from the search terms report", and it gives Google's standards on data privacy as the reason. The same page says that search terms insights count these low-volume searches, grouped into subthemes or into "other queries", without the searches themselves. The script measures how much of your traffic this leaves without a search term.

## What the sheet and the email show

- **Summary:** one line per campaign, most hidden cost first, then an "Account total" line. Columns: clicks, clicks in search terms, hidden clicks and %, the same for cost, conversions and conversion value, the cost per click of shown and of hidden clicks, the number of search term rows, the cost on other networks (not compared) and a note.
- **History:** one line per run with the period, campaign types, clicks, cost and the hidden shares of clicks, cost, conversions and value for the account. A second run on the same day replaces that day's line. A line chart of "Hidden cost %" shows whether the report shows you more or less over time.
- **Email (optional):** sent when the account's hidden share of cost, or that of a campaign with at least `MIN_CAMPAIGN_COST`, is above `ALERT_HIDDEN_COST_SHARE`. It gives the account's hidden clicks, cost, conversions and value, and up to 15 campaigns above the limit. No email otherwise; the Logs say "OK".

## When a large share is hidden

1. **Know what your decisions rest on.** If 45% of a campaign's cost is hidden, every negative keyword you add is based on a little more than half of the money. Say so when you report on search terms.
2. **Compare the cost per click.** The two CPC columns show whether the hidden clicks are cheap long-tail clicks or expensive ones. If hidden clicks cost much more than shown ones, the hidden searches are probably not your core searches.
3. **Look at search terms insights.** In Google Ads, Insights, search terms insights group the hidden searches into themes. That is the only place where Google gives a hint what they are about.
4. **Tighten where it hurts.** A campaign with a high hidden share and weak results is a candidate for stricter match types, more negative keywords on the themes you can see, or a narrower product set in Shopping. A brand campaign with a high hidden share usually means many small misspellings and variations of the brand.
5. **Watch the trend.** A share that rises from week to week after you broadened match types tells you how much of the new traffic you cannot check.

## Limits

- **The hidden part has no search terms.** The script tells you how much is hidden, never what. There is no setting or report that brings the searches back.
- **Performance Max (`INCLUDE_PMAX`):** compared with its Search and Search partners cost only. Lin-Rodnitzky Ratio, with `INCLUDE_PMAX`, compares Performance Max search terms with the whole campaign cost, so its share is lower: on the account we tested, for 1 to 30 December, the Performance Max search terms showed 74.1% of the whole Performance Max cost (USD 36991.19 of 49928.73) and 76.1% of its search part, which is what this script uses. Both are right; they answer different questions.
- **Display expansion and other networks** of Search and Shopping campaigns are not in the comparison; their cost is in the column "Cost on other networks".
- **Conversions are the "Conversions" column** (actions included in conversions), by date of the click. Conversions of the last days still come in, in both reports.
- **Rows with impressions but no clicks are not read**, so the script reports no hidden impressions (see "How it counts").
- Only campaign types Search, Shopping and (optional) Performance Max. Smart campaigns are not read.
- One account at a time. It does not run at manager account (MCC) level.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| Hidden search terms and why | [About the search terms report](https://support.google.com/google-ads/answer/2472708?hl=en) | "Some search terms that don't have enough query activity are omitted from the search terms report"; reason given: "our standards on data privacy" |
| Search terms insights cover them | same page | "Search terms insights account for these low volume queries by grouping them into their relevant subthemes" |
| `search_term_view` has no Performance Max data | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "This view does not include Performance Max data. If you are looking for Performance Max search term data, use the CampaignSearchTermView instead." |
| `search_term_view` rows are per ad group | same page | "metrics aggregated by search term at the ad group level" |
| `campaign_search_term_view` | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "If keyword-related segments are used, Performance Max data will be excluded from the results." (the script uses none) |
| `segments.ad_network_type` values | same page, and [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Ad network type." values include SEARCH, SEARCH_PARTNERS, CONTENT, YOUTUBE, DISCOVER |
| `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `metrics.conversions_value`, `metrics.conversions` | search_term_view page | "The value of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case in the query" |
| Leader version | [Impact of unknown search queries, adsscripts.com](https://adsscripts.com/scripts/google-ads-scripts/impact-unknown-search-queries) | "percentage of the impressions, clicks, costs, conversions and conversion value" |
| `SpreadsheetApp`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The script's three queries ran read-only on one real Google Ads account through the API, with the script's own filters (1 to 30 December 2026). Campaign report, Search and Shopping, `metrics.impressions > 0`: 14 rows (12 campaigns, all on Google Search, one also on Search partners), 6357 clicks, USD 10922.51 cost, 171.18 conversions. `search_term_view`, clicks above 0: 1586 rows, 4779 clicks, USD 8029.93, 134.30 conversions. Hidden: 1578 clicks (24.8%), USD 2892.58 (26.5%), 36.88 conversions (21.5%), USD 6521.28 conversion value (22.1%). So the search terms showed 73.5% of the cost, in line with the 74% Lin-Rodnitzky Ratio reported for the period 30 November to 29 December. Rows with cost and 0 clicks: 0; rows with conversions and 0 clicks: 0.

Checked by hand for one campaign, Brand / AT: campaign report 245 clicks, USD 105.60, 12.00 conversions (all Google Search); its 34 search term rows add up to 184 clicks, USD 56.07, 8 conversions. Hidden: 61 clicks (24.9%), USD 49.53 (46.9%), 4 conversions (33.3%); shown clicks cost USD 0.30 each, hidden ones USD 0.81. Other campaigns above 30% hidden cost: Brand / DE (USD 396.13 of 873.07, 45.4%), Shopping_Pegboard_DE (USD 181.89 of 429.82, 42.3%). Performance Max, `campaign_search_term_view`, clicks above 0: 6964 rows, USD 36991.19 of USD 48639.20 on Google Search and Search partners shown, so USD 11648.01 (23.9%) hidden; USD 1289.53 on Display, YouTube and Discover not compared. For pMax / AT alone: 563 rows, 1294 of 1742 clicks and USD 1717.64 of 2283.15 shown (24.8% of cost hidden); its search terms include Search partners searches, so Search partners belong in the total.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows above: Shopping AT alone → 305 of 1224 clicks and USD 649.02 of 2937.34 hidden (22.1%), below 30%, "OK", no email; all Search and Shopping campaigns with the defaults → account 26.5% hidden, 1 email listing Brand / DE, Shopping_Pegboard_DE and Brand / AT, Brand / AT numbers as checked by hand, History row written; Performance Max on, plus a made-up campaign whose search terms show more than its total, a campaign with clicks but no search term rows and Display cost, an existing sheet with a row of the same day, and no `EMAIL` → pMax / AT compared with USD 2283.15 (Search and partners) and USD 137.78 listed as not compared, the made-up campaign at 0 hidden with a note, the other at 100% with "no search term rows", same-day History row replaced and the older kept, no email, no crash. A fourth run with no data logs "nothing to compare" and writes no sheet. Not yet run inside Google Ads Scripts itself.
