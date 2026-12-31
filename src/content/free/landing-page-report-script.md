# Landing Page Report: a free Google Ads script that shows which landing pages spend without converting

The Landing pages page in Google Ads lists every final URL separately, so a product with five variants and a tracking parameter shows up as six rows, and nothing tells you which page converts far worse than the rest of the account. This script adds up the last 30 days of every enabled campaign by landing page, puts the variants of one page together, writes clicks, cost, conversions, conversion rate, CPA and ROAS per page into a Google Sheet once a week, and flags the pages that spend without results.

- **What it shows:** per landing page: the number of URLs grouped into it, the campaigns that sent traffic there, impressions, clicks, cost and its share of all cost, conversions, conversion rate, conversion rate against the account average, CPA, conversion value, ROAS, and Google's mobile speed score, mobile-friendly click rate and valid AMP click rate where Google reports them.
- **What it flags:** pages that spent 50 or more with no conversions; pages with 100 or more clicks whose conversion rate is half the account average or lower; pages with a mobile speed score of 4 or lower (out of 10); pages where less than 90% of mobile clicks reach a mobile-friendly page.
- **Which campaigns:** all enabled campaigns, Performance Max and Shopping included. On the account we tested, Performance Max pages came through with their cost and conversions.
- **What it changes:** nothing. It reads stats, writes to a spreadsheet and, if you want, sends one email. It never touches ads, URLs, bids or budgets.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

**How it differs from the other free scripts.** [Link Checker](/free/link-checker-script) opens each final URL and emails you when a page answers 404 or a redirect drops the gclid; it does not look at conversions. This script never opens a page: it reads what the pages brought in, so it finds the page that loads fine but does not sell. [Ad Performance](/free/ad-performance-script) compares the ads inside each ad group; this script ignores ads and adds up everything that landed on the same page, across ads, ad groups and campaigns.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Landing Page Report" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flags by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the number of pages, the account conversion rate, how many pages are flagged and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `landing-page-report.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flags go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| GROUP_BY_PATH | true | true = one row per page without the "?..." and "#..." parts, so variants and tracking parameters count as one page; false = one row per exact URL |
| MIN_COST | 50 | a page with no conversions is flagged once it spent at least this much (account currency) |
| MIN_CLICKS | 100 | a page is judged on conversion rate only with at least this many clicks |
| CONV_RATE_RATIO | 0.5 | flag a page whose conversion rate is this share of the account average or lower (0.5 = half) |
| MAX_SLOW_SPEED | 4 | flag a page whose mobile speed score is this or lower (Google's scale is 1 to 10) |
| MIN_MOBILE_FRIENDLY | 90 | flag a page where less than this percentage of mobile clicks reach a mobile-friendly page; only when Google reports a value |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

The defaults are a **rule of thumb**, not a Google number. Google publishes no "bad" conversion rate for a landing page. Set `MIN_COST` near your usual CPA, so a page is flagged after it spent about one conversion's worth of money. In an account with a strong brand campaign the brand pages pull the account average up; filter the brand campaign out with `CAMPAIGN_NAME_DOES_NOT_CONTAIN` if the other pages all look weak next to it.

## How it counts

- **One query.** The landing page view of the Google Ads API, enabled campaigns only, with impressions in the period. It reports metrics "at the unexpanded final URL level": the final URL, before tracking templates and custom parameters are added. Pages that Performance Max picked itself (final URL expansion) are in it too: in a separate query of the same days, split by `segments.landing_page_source`, 180.89 USD of the cost had the source AUTOMATIC and 39,181.98 USD the source ADVERTISER (732.40 USD UNKNOWN).
- **Why not the expanded view.** The expanded landing page view reports the URL people really reached, with all parameters. On the account we tested those URLs carried a click ID (`gbraid=...`) and campaign parameters, so almost every click was its own row and the query was too big to return. The unexpanded view does not have that problem.
- **Grouping.** With `GROUP_BY_PATH` on, the part after "?" or "#" is cut off, the domain is written in lower case and a trailing "/" is removed. "https://shop.example/a?variant=1" and "https://shop.example/a/" become one row; the "URLs in this row" column says how many final URLs were added up. The path keeps its upper and lower case letters, because many servers treat them as different pages.
- **Conversion rate** = conversions / clicks. The **account average** is all conversions / all clicks of the campaigns read. **CPA** = cost / conversions, **ROAS** = conversion value / cost.
- **Speed, mobile-friendly and AMP.** When rows are grouped, each is the click-weighted average of the rows that have a value. A 0 is read as "no value": the speed score runs from 1 to 10, so 0 cannot be a score. Percentages are accepted as a share (0 to 1) or as a percent (0 to 100).
- **Conversions are the "Conversions" column**, counted on the click date, so the last days of the period can still grow.

## What the sheet shows

- **Pages:** the account, period, currency and grouping; the account conversion rate; the number of pages, URLs, rows and campaigns; then one row per page, most expensive first, with all the columns above and the flags, if any. An empty speed, mobile-friendly or AMP cell means Google reported no value for that page.
- **Flags:** only the flagged pages, most expensive first, with every reason in the last column: "cost 100.49, no conversions", "conv. rate 1.27%, 0.45x the account 2.8%", "mobile speed score 3 of 10" or "mobile-friendly clicks 55%". If nothing passes the limits, one line says so.

Every run rewrites both tabs with the latest period.

## What the email shows

Sent only when `EMAIL` is set and at least one page is flagged. The subject says how many pages to look at. The body gives the account conversion rate and the top 20 flagged pages with cost, clicks, conversions and the reasons. No email when nothing is flagged; the Logs say "OK".

## When a page is flagged

1. **Open the page on a phone.** Is the product in stock, does the price match the ad, does the "add to cart" button work, is the page in the right language? Most "spends but does not convert" pages fail one of these.
2. **No conversions, real spend:** check the size first. A page with 30 clicks and no sale may be bad luck; a page with 100 clicks and no sale where the account converts 2.8% of clicks is worth a look. Our Link Checker script can confirm that the page answers and keeps the gclid.
3. **Conversion rate half the account or lower:** compare it with a similar page that converts. Category and sale pages often convert worse than product pages because people browse; that is not always a fault. If the ad promises a product, send it to the product page.
4. **Low mobile speed score:** Google's Help suggests asking your web developer about mobile load times and considering AMP. Google says the score needs a minimum amount of data; a page without a score is not "fast", it is not measured.
5. **Change the final URL by hand**, in the ad, the asset group or the keyword, then run the script again after a full period.

## Limits

- **Mobile-friendly click rate:** on the account we tested, every one of the 163 rows came back 0, Search rows included. Google's Help says the metric uses Google's Mobile-Friendly test, and Google retired that test on 1 December 2023. The script reads a 0 as "no value" and never flags it, so on most accounts this column will stay empty. If Google reports a real value, the flag works.
- **Mobile speed score:** Google's Help says it is "currently available for Search" and needs a minimum amount of data. On the account we tested, 1 row of 163 had a score (10, on a collection page in a Performance Max campaign); the rest had none.
- **Valid AMP click rate:** shown when Google reports it; all 0 on the account we tested. It never raises a flag on its own.
- **The account average includes every page.** In an account where one page is half the cost, the average is close to that page, and the others look further off than they are.
- **Pages, not causes.** A low conversion rate can come from the page, the ad, the audience or the price. The script cannot tell which.
- **Enabled campaigns only, with impressions in the period.** A paused campaign is not read, even if it spent.
- **No device split.** Conversion rate is for all devices together.
- One account at a time. It does not run at manager account (MCC) level.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| `landing_page_view` | [landing_page_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/landing_page_view) | "A landing page view with metrics aggregated at the unexpanded final URL level."; segmenting resources: ad_group, campaign, expanded_landing_page_view |
| `landing_page_view.unexpanded_final_url` | same page | "The advertiser-specified final URL." |
| `expanded_landing_page_view` (not used) | [expanded_landing_page_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/expanded_landing_page_view) | "A landing page view with metrics aggregated at the expanded final URL level."; `expanded_final_url`: "The final URL that clicks are directed to." |
| `segments.landing_page_source` | same page | "The source of a landing page in the landing page report."; values ADVERTISER, AUTOMATIC, UNKNOWN |
| `metrics.speed_score` | [landing_page_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/landing_page_view) | "A measure of how quickly your page loads after clicks on your mobile ads. The score is a range from 1 to 10, 10 being the fastest." Selectable with ad_group, campaign, expanded_landing_page_view, landing_page_view |
| `metrics.mobile_friendly_clicks_percentage` | same page | "The percentage of mobile clicks that go to a mobile-friendly page." DOUBLE |
| `metrics.valid_accelerated_mobile_pages_clicks_percentage` | same page | "The percentage of ad clicks to Accelerated Mobile Pages (AMP) landing pages that reach a valid AMP page." |
| `metrics.impressions`, `clicks`, `cost_micros`, `conversions`, `conversions_value` | same page | listed as metrics of the view; "The number of clicks."; "The number of conversions." |
| `campaign.status`, `campaign.name`, `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The status of the campaign."; "The primary serving target for ads within the campaign." |
| Landing pages page, expansions | [About the "Landing pages" page](https://support.google.com/google-ads/answer/7450207?hl=en) | shows "both the Final URL and the Mobile Final URL"; an expansion is the URL "after custom parameters have been added" |
| Speed score: Search, minimum data | same page | "currently available for Search, and is scored in the range of 1-10"; "some lesser visited pages may not have a score" |
| Mobile-friendly click rate | same page | the share of mobile clicks to a page "deemed mobile friendly by Google's Mobile-Friendly test" |
| Mobile-Friendly test retired | [The Search Console mobile friendly testing tool (retired)](https://developers.google.com/search/blog/2016/05/a-new-mobile-friendly-testing-tool?hl=en) | "As of December 1, 2023, both the test and the usability report have been retired." |
| Speed score scale | [Updates to mobile page speed score on the Landing Pages tab](https://support.google.com/google-ads/answer/9238823?hl=en) | "Evaluated on a 10-point scale, 1 being very slow and 10 being extremely fast" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader version | one web search for a landing page report script | no free script with a separate landing page report was found; the closest result was an account structure script that counts landing pages per ad group, without conversions |

The script's query ran read-only on one real Google Ads account through the API, with the script's own filters (enabled campaigns, 1 to 30 December 2026, impressions above 0): 163 rows in 5 campaigns (3 Performance Max with 151 rows, 2 Search with 12 rows), 143 final URLs, 102 pages after grouping by path, cost 39,972.06 USD, 952.9 conversions, account conversion rate 2.8%. The campaign report for the same days, run a few minutes earlier, gave 39,931.27 USD; we did not find out what the 0.1% gap is. With the defaults 5 pages are flagged, 701.46 USD (1.8% of cost):

- /collections/sale: 588 clicks, 298.27 USD, conversion rate 1.4%, 0.5x the account.
- one product page (ivory 4in1 climbing set): 118 clicks, 150.10 USD, conversion rate 1.27%, 0.45x.
- three Austrian product pages with no conversions: 100.49, 79.59 and 73.01 USD.

The most expensive page, one product page with 3 final URLs from two campaigns, took 10,710.28 USD (26.8% of cost) at a conversion rate of 4.51%. The home page came as "https://goodevas.de" in three campaigns and as "https://goodevas.de/" in one; grouping made them one row. Every row had mobile-friendly click rate 0 and valid AMP click rate 0; 1 row had a speed score.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): four made-up rows where every page converts near the account rate, speed 8 and 9, mobile-friendly given as 1 (share form) → two variant URLs grouped into one page, mobile-friendly shown as 100%, nothing flagged, no email; the real account's 163 rows with the defaults → 102 pages, 5 flagged as above, 1 email; exact URLs (`GROUP_BY_PATH` false), no email set and a Brand filter → a page with speed 3 and mobile-friendly 55 (percent form) flagged for both, a page at 0.25% conversion rate flagged at 0.12x, a page with 150 clicks and no conversions but 40 USD cost not flagged, a row without URL shown as "(no URL reported)", Brand campaign left out, no email; the same slow page grouped by path with its variant → one row, speed 3.7 (click-weighted). A fourth run with no data logs "nothing saved". Not yet run inside Google Ads Scripts itself.
