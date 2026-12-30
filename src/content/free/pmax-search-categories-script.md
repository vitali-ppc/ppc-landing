# PMax Search Categories Trends: a free Google Ads script that shows which Performance Max search categories rise and fall

Performance Max groups the searches it shows your ads on into search categories. Whether "toys for 2 year olds" doubled this month while your best category slipped is hard to see when a campaign has hundreds of them. This script compares every search category of every Performance Max campaign with the period before and writes it to a Google Sheet, with the strong movers marked and the search terms inside them.

- **What it compares:** each search category of each Performance Max campaign, the last 30 days (ending yesterday) against the 30 days before: impressions, clicks, conversions and conversion value, the change in numbers and in %.
- **What it marks:** categories that rise or fall by 50% or more, new categories, categories that have gone, and categories whose conversions halved. By default a category is measured against its own campaign's trend, so a seasonal rise of the whole campaign does not mark everything.
- **What it changes:** nothing. It reads reports, writes to a spreadsheet and, if you fill in `EMAIL`, sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "PMax Search Categories Trends" and paste the code below.
3. Leave `SPREADSHEET_URL` empty to get a new spreadsheet, or paste the link of a Google Sheet you can edit. Put your email in `EMAIL` if you want the list by email. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns, categories and trending categories were found, and the spreadsheet link.
5. On the Scripts page, set Frequency to **Monthly** (with `DAYS = 30`) or **Weekly** (with `DAYS = 7`).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-search-categories.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet each run; a link writes into that sheet |
| EMAIL | empty (no email) | where the list of trending categories goes; several addresses separated by commas |
| DAYS | 30 | compare the last N days, ending yesterday, with the N days before |
| MIN_IMPRESSIONS | 100 | judge a category only if it had at least this many impressions in one of the two periods |
| MIN_ABS_CHANGE | 100 | and only if its impressions changed by at least this many |
| CHANGE_ALERT | 50 | mark a category when impressions rise or fall by at least this % |
| COMPARE_TO_CAMPAIGN_TREND | true | `true` measures each category against its campaign's trend; `false` uses the plain change |
| MIN_CONVERSIONS | 5 | "Conversions down" needs at least this many conversions in the earlier period |
| TOP_TERMS_CATEGORIES | 10 | list the search terms inside this many of the biggest movers; 0 = off |
| TOP_TERMS_PER_CATEGORY | 10 | search terms per category, the most impressions first |
| MAX_ROWS | 5000 | rows on the "Categories" sheet |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. With 30 days in December, a toy shop's whole Performance Max campaign got 51% more impressions in search categories than in November. Measured plainly, 231 of its 855 categories were marked; measured against the campaign trend, 103. The second list is the one that shows what changed inside the campaign, not the season.

## What the spreadsheet shows

- **Summary:** for each Performance Max campaign, impressions in search categories now and before, the change in %, the number of categories and how many of them are rising, falling, new, gone or with conversions down.
- **Trending:** only the marked categories, the biggest change in impressions first.
- **Categories:** every category of every campaign with both periods side by side.
- **Top terms:** for the biggest movers, the search terms inside the category in the current period, with impressions, clicks, conversions and value.

What the flags mean:

| Flag | When |
|---|---|
| Rising | impressions up by `CHANGE_ALERT`% or more (against the campaign trend, or plain) |
| Falling | impressions down by `CHANGE_ALERT`% or more |
| New | no impressions before, at least `MIN_IMPRESSIONS` now |
| Gone | at least `MIN_IMPRESSIONS` before, none now |
| Conversions down | at least `MIN_CONVERSIONS` before and conversions fell by `CHANGE_ALERT`% or more, while impressions did not move enough to be marked |

The category without a name is Google's catch-all for searches that did not fit any category; the sheet calls it "(searches Google did not put in a category)".

The email, if you set `EMAIL`, lists the campaign trends and the 25 biggest movers with the link to the sheet. No email when nothing is marked; the Logs still show "OK".

## When a category moves

1. **Rising with conversions:** demand for this theme is growing and it converts. Check the search terms on the "Top terms" sheet; if they are yours, make sure the asset group has products, images and text for them, and consider the same terms as keywords in a Search campaign, where you control bids and ads.
2. **Rising without conversions:** look at the search terms. Broad terms like "toys for kids" can grow fast in a season and rarely buy a specific product. If they are not what you sell, add them as negative keywords at account level or in the campaign.
3. **Falling or gone:** check whether you changed the campaign (paused products, asset groups, a new target or budget) in Change history. If not, compare with Google Trends for the term: it may be the season, not your campaign.
4. **Conversions down:** the searches are still there but buy less. Check the landing page, price and stock of the products these terms lead to.

## Limits

- Only Performance Max campaigns. For Search and Shopping, look at the search terms report or the [N-gram Negatives script](/free/ngram-negatives-script).
- Google gives no cost per search category, so there is no CPA or ROAS per category. For cost per search term use the [PMax Search Terms script](/free/pmax-search-terms-script).
- Google lets the script read only one campaign per query, so a big account with many Performance Max campaigns runs 2 queries per campaign, plus one per category on the "Top terms" sheet.
- Google decides the categories. A category can be renamed or split between the two periods; the script matches categories by name, so a renamed one shows as "Gone" and "New".
- Conversions are counted on the click date, so the last days of the current period can still fill in. Compare complete weeks or months.
- Search volume per category (a range, not a number) is not read.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `campaign_search_term_insight` groups searches of a campaign into categories | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | "grouping similar search terms into categories and showing their search volume" |
| `campaign_search_term_insight.category_label`, empty label = catch-all | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | "An empty string denotes the catch-all category for search terms that didn't fit into another category." |
| `campaign_search_term_insight.resource_name` holds the category id | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | "customers/{customer_id}/campaignSearchTermInsights/{campaign_id}~{category_id}" |
| Metrics available: `impressions`, `clicks`, `conversions`, `conversions_value` (no cost) | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | metrics listed for this resource: "clicks conversions conversions_from_interactions_rate conversions_value ctr impressions search_volume" |
| History starts March 2023 | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | "Historical data is available starting March 2023." |
| `segments.search_term` and `segments.search_subcategory` inside a category | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | segments listed: "date search_subcategory search_term" |
| One campaign per query | Google Ads API answer on the real account | "can only be selected when filtering by a single 'campaign_search_term_insight.campaign_id' in WHERE clause" |
| Search terms need one category id, the subcategory, and no LIMIT | Google Ads API answers on the real account | "can only be selected when filtering by a single 'campaign_search_term_insight.id'"; "can only be selected along with 'segments.search_subcategory'"; "Cannot have a LIMIT clause" |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.campaignSearchTermInsight.categoryLabel`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| Conversions are counted on the click date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | "calculated based on the time of the click" |
| `SpreadsheetApp.create(name)`, `SpreadsheetApp.openByUrl(url)` | [SpreadsheetApp reference](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | create makes a new spreadsheet; openByUrl opens one by its link |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

All three GAQL queries ran read-only on a real Google Ads account with Performance Max through the API on 30 December 2026: 11 Performance Max campaigns, 6 of them with impressions from 31 October to 29 December; for the biggest campaign 831 search categories for 30 November to 29 December and 820 for 31 October to 29 November, 796 of them in both periods under the same name and id; and 24 search terms inside one category.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the same real month in both periods → 820 categories written, nothing marked, no email; the real two months → campaign 937,524 → 1,417,328 impressions (+51%), 103 categories marked, among them "kinderspielzeug" 3,592 → 16,785 (+367%, +209% against the campaign trend, 0 conversions) with its real search terms on "Top terms", while the catch-all category (+91%, only +26% against the campaign) is not marked, and 1 email; a name filter that leaves no campaign → a log line, no sheet and no email (and with `COMPARE_TO_CAMPAIGN_TREND = false` on the real data, 231 categories marked instead of 103). Not yet run inside Google Ads Scripts itself.
