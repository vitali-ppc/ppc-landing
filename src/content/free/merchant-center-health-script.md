# Merchant Center Health: a free Google Ads script that shows which products cannot show, ranked by the money they made

When a product gets disapproved or runs out of stock in Merchant Center, Shopping and Performance Max stop showing it, often without anyone noticing. Merchant Center lists every problem, but a feed with thousands of products has thousands of lines there, and the one product that brought half of last month's sales looks the same as a product nobody ever clicked. This script reads the product status straight from Google Ads, puts the problem products in a Google Sheet sorted by conversion value and clicks of the last 30 days, and emails you only when a new problem product with real clicks appears.

- **What it checks:** every product of your linked Merchant Center accounts with status "Not eligible" (cannot show in ads) or "Eligible limited" (shows with limits), with the reason Google gives and its help link.
- **How it ranks:** by conversion value of the last 30 days, then by clicks. The money products come first.
- **When it emails:** only when a product that was fine on the last run now has a problem, and it got at least 10 clicks in the last 30 days.
- **What it needs:** nothing extra. No Merchant Center ID, no Merchant Center API, no Advanced APIs: the status comes from the Google Ads report `shopping_product`.
- **What it changes:** nothing. It reads reports, writes to a Google Sheet and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Merchant Center Health" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the number of problem products and the link to a new spreadsheet. Copy that link into `SPREADSHEET_URL` and save, so the next run can tell new problems from old ones.
5. On the Scripts page, set Frequency to **Daily**, in the morning.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `merchant-center-health.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one (copy its link from the Logs) |
| MIN_CLICKS | 10 | email a new problem product only if it got at least this many clicks in the last 30 days |
| CAMPAIGN_NAME_CONTAINS | empty | only products of enabled Shopping and Performance Max campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text |
| IGNORE_ISSUE_CODES | empty | issue codes to leave out, for example `['not_eligible_out_of_stock']` if out of stock is expected |
| MAX_ROWS | 5000 | rows on the "Problems" sheet |
| MAX_EMAIL_ROWS | 20 | products listed in the email |

Defaults are a **rule of thumb**, not a Google number. With both campaign filters empty the script reads the whole account in one query. With a filter it reads campaign by campaign, and the numbers and the status are those of the matching campaigns only.

## What the sheet and email show

- **Problems:** one row per product: item ID, title, feed label, Merchant Center ID, status, the issues (with the attribute and the affected countries when Google gives them), Google's help link for the first issue, and clicks, cost, conversions and conversion value of the last 30 days. Sorted by conversion value, then clicks. The last column says "new" for products that had no such problem on the last run.
- **Summary:** for each status, the number of products, how many of them got clicks, and their clicks, cost, conversions and conversion value. Below that the same numbers per issue, sorted by value, so you see which single issue blocks the most money.
- **_state (hidden):** the list of problems of the last run. The script needs it to know what is new. Do not edit it.
- **Email:** the new problem products with 10+ clicks, sorted the same way, with the reason and the 30-day numbers, plus the sheet link. No new problem, no email.

The 30-day numbers are mostly from before the problem started: they show what the product used to bring, which is the point. The first run on a new sheet treats every problem product with 10+ clicks as new.

## What to do

1. Start at the top of the Problems sheet: the first rows are the products that made the most money.
2. Open the help link in the row. Google writes it per issue, for example out of stock or a promotional overlay on the image.
3. In Merchant Center go to **Products > Needs attention**, open the product, fix the data in your feed or shop, and request a review if the issue offers one. Source: [Merchant Center Help, product issues](https://support.google.com/merchants/answer/12153802)
4. "No campaigns advertising this product" is not a Merchant Center problem: no campaign includes the product. Check the listing groups of your Performance Max asset groups or the product groups of your Shopping campaigns. If you excluded those products on purpose, add `not_eligible_in_any_campaign` to `IGNORE_ISSUE_CODES`.
5. The next morning the script reads the new status. Google says the status can take up to 24 hours to update.

## Limits

- Reads products of the Merchant Center accounts linked to this Google Ads account. A product nobody links to Google Ads is not seen.
- Status and issues can be up to 24 hours old, per Google's field description.
- Account-level problems (suspension, website verification) are not product issues and are not in this report: check Merchant Center itself for them.
- On a large catalogue most problem products have 0 clicks. They are in the sheet, but never in the email.
- The same item can appear once per feed label or country feed: these are separate products in Merchant Center and are listed separately.
- Only enabled campaigns are read when you use a campaign filter.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `shopping_product` report exists, current API v26 | [shopping_product fields](https://developers.google.com/google-ads/api/fields/latest/shopping_product) | "A shopping product from Google Merchant Center that can be advertised by campaigns." |
| Account scope vs campaign scope | same page | "Filters on campaigns or ad groups are not specified. All products from the linked Google Merchant Center accounts are returned." Campaign scope: "An equality filter on campaign is specified." |
| Date filter allowed, date segments not | same page | "segmentation by date segments is not permitted ... filtering on date segments is allowed." |
| `shopping_product.status`: ELIGIBLE, ELIGIBLE_LIMITED, NOT_ELIGIBLE | same page | "The status that indicates whether the product can show in ads." "can take up to 24 hours to update" |
| `shopping_product.issues` | same page | "The list of issues affecting whether the product can show in ads." |
| `item_id`, `title`, `merchant_center_id`, `feed_label`, `resource_name` | same page | item id and title "as provided by the merchant"; resource name `{merchant_center_id}~{channel}~{language_code}~{feed_label}~{item_id}` |
| `metrics.clicks`, `cost_micros`, `conversions`, `conversions_value` selectable with `shopping_product` | same page, metrics section | "Metrics ... are aggregated across all Shopping and Performance Max campaigns that include a product." |
| Issue fields `error_code`, `description`, `attribute_name`, `affected_regions`, `documentation`, `ads_severity` | [ShoppingProduct.ProductIssue](https://developers.google.com/google-ads/api/reference/rpc/v26/ShoppingProduct.ProductIssue) | "The short description of the issue in English." "The URL of the Help Center article for the issue." |
| Severity ERROR / WARNING | [ProductIssueSeverity](https://developers.google.com/google-ads/api/reference/rpc/v26/ProductIssueSeverityEnum.ProductIssueSeverity) | "ERROR The issue prevents the product from showing in ads." |
| `segments.date DURING LAST_30_DAYS` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | "The last 30 days not including today." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `Sheet.hideSheet()` for the `_state` tab | [Apps Script Sheet](https://developers.google.com/apps-script/reference/spreadsheet/sheet) | "Hides this sheet." |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

`shopping_performance_view` (per-product stats by `segments.product_item_id`) was checked too and is not needed: `shopping_product` gives status, issues and 30-day stats in one query.

Read-only queries on one real Google Ads account (Shopping and Performance Max, one linked Merchant Center), 29 December 2026: the account-scope query returned status, issues and 30-day metrics; more than 2,000 products were NOT_ELIGIBLE, 32 of them with clicks in the last 30 days, none ELIGIBLE_LIMITED. Top issues among clicked products: "No campaigns advertising this product", "Out of stock" and "Promotional overlay on image" (AT only). The campaign-scope query for one Performance Max campaign returned 6 problem products with clicks.

Local test on 3 data sets (mock of AdsApp and SpreadsheetApp, node, one sheet kept between runs): no problem products → no email; 3 disapproved products, 2 of them with 10+ clicks and one with 388.81 in sales → 1 email with the 2 products, the one with sales first; second run with the same problems → no email. Not yet run inside Google Ads Scripts itself.
