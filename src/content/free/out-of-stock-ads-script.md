# Out of Stock Ads: a free Google Ads script that emails you when sold-out products still get ad spend

A product sells out, the feed says so a day later, and in between Shopping and Performance Max keep paying for clicks on something nobody can buy. This script finds the products that are out of stock in your feed now and still got ad spend in the last 7 days, per campaign, and shows whether the money was still going out yesterday.

- **What it finds:** products with availability "out of stock" in your Merchant Center feed that cost money in your Shopping and Performance Max campaigns in the last 7 days, with cost, clicks and conversions for the whole period and for yesterday alone.
- **What it emails:** each product with its title, item ID, feed label, campaign, cost, clicks, conversions, availability and ad status, most expensive first, plus the total cost. No email when nothing is found.
- **What it needs:** nothing extra. No Merchant Center ID, no Merchant Center API, no Advanced APIs: availability comes from the Google Ads report `shopping_product`.
- **What it changes:** nothing. It reads reports and sends one email. It never pauses or excludes products.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Out of Stock Ads" and paste the code below.
3. Put your email in `EMAIL`.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns were checked and, if something is found, the email text.
5. On the Scripts page, set Frequency to **Daily**, in the morning.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `out-of-stock-ads.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the alert goes; several addresses separated by commas |
| DAYS | 7 | spend from the last N days, ending yesterday |
| MIN_COST | 5 | list a product in a campaign only if it cost at least this much (account currency) in the period |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_EMAIL_ROWS | 50 | products listed in the email, most expensive first; the rest is counted |

Defaults are a **rule of thumb**, not a Google number. Set `MIN_COST` to what a wasted day of clicks means to you: a few clicks in a big account, one click in a small one. Set `DAYS` to 1 if you only want what spent yesterday.

## What the email shows

- **Header:** the period, how many products are listed and how many of them still had spend yesterday, their cost in the period and yesterday, and the cost of all out-of-stock products together, including the ones below `MIN_COST`.
- **One block per product and campaign:** title, item ID, feed label, campaign, "out of stock", the ad status Google gives (usually "not eligible"), cost, clicks and conversions in the period, and cost and clicks yesterday. A product in two campaigns gets two blocks.
- **How to read it:** three lines on what the numbers can and cannot mean (see Limits).

No email when no out-of-stock product cost `MIN_COST` or more in one campaign; the Logs still show "OK".

## When you get an alert

1. **Spend yesterday, product still sold out:** the feed or the ads have not caught up. Check the product in Merchant Center (Products > All products): if it shows "in stock" there or on your site, fix the feed; if it is out of stock everywhere, it should stop within a day. If it keeps spending, exclude it in the campaign's listing groups until it is back.
2. **Spend in the period, nothing yesterday:** the product sold out during the week and Google stopped it. Nothing to fix in ads. If this happens to the same product often, update the feed more often (scheduled fetch several times a day, or automatic item updates in Merchant Center).
3. **Conversions on a sold-out product:** the orders came in before it sold out, or you take backorders. If you do, use availability "backorder" or "preorder" in the feed instead of "out of stock".
4. **Your best seller in the list:** restock it or move its budget. A Performance Max campaign that lost its top product often spends the money on weaker ones.

## Limits

- Availability is the value in your feed **now**. Spend in the period may come from days when the product was still in stock. Yesterday's numbers are the best sign that money is still going out; set `DAYS = 1` to see only that.
- Google normally stops showing a product marked out of stock (in our test account every one had status "not eligible"), so spend here usually means the feed was updated late, or availability changed during the day.
- Product pages are **not** checked: the script does not open any page. A product that is sold out on your site but "in stock" in the feed is not found here; the Link Checker script can search pages for "out of stock" text.
- Only "out of stock". "Preorder" and "backorder" are left out on purpose: you can sell them.
- Only Shopping and Performance Max campaigns that spent in the period. Demand Gen and Video campaigns with products are not checked.
- Availability and status can take up to 24 hours to update in Google Ads after the feed changes.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `shopping_product.availability`: IN_STOCK, OUT_OF_STOCK, PREORDER; selectable and filterable | [shopping_product fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_product) | "The availability of the product as provided by the merchant." |
| Enum values | [ProductAvailability, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ProductAvailabilityEnum.ProductAvailability) | "OUT_OF_STOCK The product is out of stock." |
| Campaign scope gives per-campaign metrics; equality filter on `shopping_product.campaign` | [shopping_product fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_product) | "Metrics and some fields ... are restricted to the specified campaign." `shopping_product.campaign`: "selectable only in the campaign scope, which requires an equality filter on campaign." |
| Date filter allowed, date segments not | same page | "segmentation by date segments is not permitted ... filtering on date segments is allowed." |
| `shopping_product.status`, `item_id`, `title`, `feed_label`, `resource_name` | same page | status: "can take up to 24 hours to update" |
| `metrics.cost_micros`, `clicks`, `conversions` with `shopping_product` | same page | cost_micros: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `campaign.advertising_channel_type` (SHOPPING, PERFORMANCE_MAX) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| What "out of stock" means in the feed | [Availability: Definition, Merchant Center Help](https://support.google.com/merchants/answer/6324448?hl=en) | "You're not accepting orders for this product, or the product isn't available for purchase." |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | send an email |

The first try with a filter on `campaign.resource_name` was refused by the API: "Selecting shopping_product with campaign or ad_group requires an equality filter on shopping_product.campaign field." The script filters on `shopping_product.campaign`.

Read-only queries on one real Google Ads account (Shopping and Performance Max, one linked Merchant Center), 23 to 29 December 2026: 10 Shopping and Performance Max campaigns spent. The account-scope query returned 20 out-of-stock product rows with spend, USD 530 together, all with status "not eligible". The campaign-scope query returned 5 rows for one Performance Max campaign (USD 332) and 7 for another (USD 42). For 29 December alone, 5 rows with USD 7.55: the product with USD 214 in one campaign over the week spent USD 4.57 yesterday, so it sold out during the week and the spend was mostly from before.

Local test on 3 data sets (mock of AdsApp and MailApp, node), built from the real account's rows: real campaigns with no out-of-stock spend → 21 queries, no email, "OK" in the Logs; the real rows of two Performance Max campaigns → 7 products listed with USD 372.23 (3 still spent yesterday, USD 7.17), a USD 0.70 product below `MIN_COST` left out, 1 email; two rows of one product added up to 5.50 and listed, one product in two campaigns listed twice, an unknown numeric status shown as is, campaigns with "at" in the name skipped, the email cut at 1 product with "...and 1 more" → no crash. Not yet run inside Google Ads Scripts itself.
