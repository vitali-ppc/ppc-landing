# Product Labelizer: a Google Ads script that labels every product by performance for your Merchant Center feed

In Shopping and Performance Max one budget feeds the whole catalogue. A handful of best sellers earn the money, some products sell but below target, some burn clicks without a single sale, and most of the feed barely shows at all. Google bids on all of them inside the same campaign until you split them, and the usual way to split them is a custom label in Merchant Center. This script gives every product such a label, every day, from its real Google Ads numbers, and writes it into a Google Sheet that Merchant Center reads as a supplemental data source. You connect the sheet once; from then on the labels follow performance on their own.

- **Buckets:** `hero` (ROAS at or above your target with at least 3 conversions), `sidekick` (converts, but below target or with fewer conversions), `villain` (no conversions and cost at least one target CPA), `zombie` (fewer than 50 impressions), `new` (first seen less than 14 days ago, protected from the other rules) and `unproven` (some traffic, no sale yet, not much money). Every threshold is a setting.
- **Feed output:** one tab per Merchant Center account, feed label and language, with exactly two columns: `id` and `custom_label_4` (or the custom label you pick, 0 to 4). The IDs are written exactly as Merchant Center has them.
- **Summary tab:** products, cost, conversions, conversion value and ROAS per bucket, the targets used, and checks: products with stats that are no longer in Merchant Center, how many labels are already live in Merchant Center, and a warning if your feed already uses that custom label for something else.
- **Products tab:** every labelled product with status, availability, the label Merchant Center shows now, previous bucket, first seen date, the reason for its bucket and its numbers.
- **Changes tab and email:** which products moved bucket since the last run (for example hero to villain), newest first, and an email with the list when something moved.
- **What it changes:** nothing in Google Ads. It reads reports and writes its own spreadsheet. Merchant Center applies the labels after you connect the sheet; your campaigns use them only where you build listing groups or campaigns on them.
- **Time to set up:** 10 minutes, plus one supplemental data source in Merchant Center.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Product Labelizer" and paste the code below.
3. Set `TARGET_ROAS` to your own target (for example 4 for 400%) and check `CUSTOM_LABEL_INDEX`: pick a custom label your feed does not use yet. Put your email in `EMAIL` if you want the daily changes (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the products per bucket, the targets and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`. Preview does not save the bucket history, so run the script once with **Run** after that.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

Then connect the sheet in Merchant Center, once per feed tab:

1. The supplemental sources tab appears only with the "Advanced data source management" add-on: in Merchant Center go to **Settings > Add-ons** and turn it on.
2. Go to **Settings > Data sources > Supplemental sources > Add supplemental product data** and choose Google Sheets with an existing sheet: the spreadsheet of this script, the tab named for example `Feed DE de`.
3. Merchant Center asks for the product ID, the data source label and the language. The feed label must be exactly the one of your primary data source (`DE` in `Feed DE de`), the language the one of your feed (`de`).
4. Pick the primary data source the labels belong to and create the data source. Allow Merchant Center access to the sheet if it asks.
5. After the next fetch, the Products tab column "Label now in feed" shows the labels, and the Summary counts them as live. Then build your listing groups or campaigns on custom label 4: for example a campaign for `hero` with a higher budget, and `villain` and `zombie` in a low-budget campaign or excluded.

Source: [Create a product data source, Merchant Center Help](https://support.google.com/merchants/answer/14990942?hl=en)

## The code

See `product-labelizer.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the daily changes go; several addresses separated by commas; empty = sheet and Logs only |
| LOOKBACK_DAYS | 30 | how many days of stats decide the bucket, ending yesterday |
| CUSTOM_LABEL_INDEX | 4 | 0 to 4: the feed tabs fill column `custom_label_4` (or 0 to 3). Merchant Center allows five custom labels; use one that is empty in your feed |
| TARGET_ROAS | 0 (run average) | your target ROAS as conversion value divided by cost (4 = 400%). 0 = the average ROAS of all products in the run |
| TARGET_CPA | 0 (run average) | the cost per conversion the villain rule compares with. 0 = the average CPA of all products in the run |
| MIN_CONV | 3 | a hero needs at least this many conversions in the period |
| VILLAIN_CPA_MULTIPLE | 1 | villain = no conversions and cost at least this many times the target CPA |
| ZOMBIE_MAX_IMPRESSIONS | 50 | zombie = fewer impressions than this in the period |
| NEW_DAYS | 14 | a product first seen by the script less than this many days ago is `new`; 0 = no new bucket |
| INCLUDE_NOT_ELIGIBLE_WITH_TRAFFIC | true | also label products Google Ads now calls "Not eligible", if they had impressions in the period |
| FEED_LABELS | '' (all) | only these feed labels, comma-separated, for example 'DE,AT' |
| LABELS | hero, sidekick, villain, zombie, unproven, new | the text written into the custom label for each bucket |
| CAMPAIGN_NAME_CONTAINS | '' (all) | stats only from campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip stats from campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Set `TARGET_ROAS` yourself: with the run average, half of your catalogue sits below "target" by definition, and the line moves a little every day, so products near it switch between hero and sidekick more often. A good `ZOMBIE_MAX_IMPRESSIONS` is what a product of yours usually needs before its first click.

## How a product gets its bucket

The rules are checked in this order, and the first one that fits decides:

1. **new:** the script first saw the product less than `NEW_DAYS` days ago. Google Ads has no "date added" for a product, so the script keeps its own history in a hidden `_state` tab. Products present on the first run are marked "before" that date and are never new; the bucket works from the second run on, for products added after that. A new product is protected from the villain and zombie rules while it collects its first data.
2. **hero:** at least `MIN_CONV` conversions and ROAS (conversion value / cost) at or above the target.
3. **sidekick:** at least some conversions, but under the target or under `MIN_CONV`.
4. **villain:** no conversions and cost at least `VILLAIN_CPA_MULTIPLE` times the target CPA: it spent what a sale usually costs and did not sell.
5. **zombie:** fewer than `ZOMBIE_MAX_IMPRESSIONS` impressions.
6. **unproven:** everything else: the product shows and gets clicks, but has not sold and has not yet spent a full sale's cost.

**Which products.** All products of the Merchant Center accounts linked to Google Ads that Google Ads calls "Eligible" or "Eligible limited", plus, with `INCLUDE_NOT_ELIGIBLE_WITH_TRAFFIC`, products it calls "Not eligible" that still had impressions in the period. Google gives that status per query scope; in an account-wide query a product no enabled campaign advertises counts as "Not eligible", even if it ran last week. Not eligible products without impressions are left out: they cannot show, and labelling thousands of them would only fill the feed.

**Which stats.** The shopping performance view: product-level stats of Shopping and Performance Max campaigns, from the campaigns that pass the name filters, including paused ones, because their money was spent. A product is matched by Merchant Center account, feed label and item ID. Performance Max rows without an item ID are counted apart in the Summary.

**Upper and lower case.** Merchant Center needs the ID in a supplemental source to match the primary source exactly, but Google Ads reports can return `segments.product_item_id` in lower case when your feed ID has capitals (reported many times in the Google Ads API forum; Google does not document it). So the script takes the ID for the feed tab from `shopping_product.item_id`, which Google describes as "as provided by the merchant", and matches the stats to it without regard to case. The feed cells are plain text, so an ID like `00123` keeps its zeros. Two IDs that differ only in case in one feed label cannot be told apart in the stats; the Summary warns when that happens, and Google itself advises "Don't use casing to make IDs unique".

## What the sheet shows

- **Summary:** account, period, currency and run date; the targets used and where they came from; product count, stats rows, campaigns, product cost, conversion value, ROAS and CPA; products with stats that are not in Merchant Center now (they get no feed row) and rows without an item ID; the feed tabs with their row counts; how many labels are already live in Merchant Center; a warning when custom label N already holds other values; how many products moved since the last run. Then one line per bucket: label text, products and their share, impressions, clicks, cost and its share, conversions, conversion value, ROAS and the rule. A Total line at the end.
- **Feed tabs** (`Feed DE de`, `Feed AT de`, and `Feed <Merchant Center ID> <feed label> <language>` when more than one Merchant Center account is linked): column `id` and column `custom_label_N`, nothing else. Do not add rows above the header; Merchant Center reads row 1 as column names.
- **Products:** one line per product, buckets in the order above and most expensive first, with the columns listed at the top of this page.
- **Changes:** date, item ID, feed label, title, from, to, the reason, cost, conversions and ROAS, newest first, up to 5,000 lines. Products seen for the first time are not listed as a change.

## What the email shows

Sent only when `EMAIL` is set, at least one product moved bucket since the last run, and the run is not a Preview. The subject says how many products moved. The body lists up to 30 moves (item ID, feed label, title, from, to and why), the number of products per bucket and the custom label warning, if any. No email when nothing moved; the Logs show "OK".

## When products move

1. **Hero to villain or sidekick:** a best seller stopped selling. Before you cut it, check stock, price and the product page, and whether conversion tracking still works: one broken checkout step turns every hero into a villain overnight.
2. **Villain:** the product spent a full sale's cost without a sale. Look at price, images and reviews first. If it stays a villain for weeks, give it a low budget campaign or exclude it from the listing groups built on the label.
3. **Zombie:** Google barely shows it. Often the title does not match what people search, the price is far above others, or the product sits in a campaign whose budget goes to the heroes. A separate campaign for zombies is the usual way to give them a chance.
4. **Sidekick to hero:** consider moving the product's label group to a campaign with more budget or a lower ROAS target.
5. **Many moves at once:** check the targets first. With `TARGET_ROAS` 0 the target is the run average, and a shift in the whole account moves products near the line.

Merchant Center applies the labels on its next fetch of the sheet, and Google Ads then uses them in listing groups and reports. Change your campaign structure by hand, step by step; the script changes nothing in the account.

## What this adds over the free scripts

It builds on three free scripts on this site. [Zero-Sale Products](/free/zero-sale-products-script) lists products that spend without selling, once a week, in a report. [Out of Stock Ads](/free/out-of-stock-ads-script) finds out-of-stock products that still get spend. [Merchant Center Health](/free/merchant-center-health-script) lists products that cannot show because of a Merchant Center problem. All three tell you what is wrong; none of them labels products or feeds anything back to Merchant Center. Product Labelizer puts every product into a bucket every day and hands the result to Merchant Center as a ready supplemental source, so your campaigns can be split by performance without anyone updating labels by hand.

Paid versions of the same idea (from our market check, December 2026):

| Leader | Price | What it does | What ours does differently |
|---|---|---|---|
| [Flowboost Product Labelizer](https://app.flowboost.com/google-ads-scripts/flowboost-product-labelizer) | 350 EUR one-time, lifetime updates (price shown on its page on 31 December 2026; free version 1.1) | buckets Over-index, Index, Near-index, Under-index, No-index by a ROAS or CPA target; click thresholds from the account's own conversion rate; history and graphs in some versions; settings in the sheet; MCC version; version 5 works through the Merchant API | change log and email, feed tabs split by feed label and language, case-safe IDs, custom label conflict warning, a "new" bucket and a money-based villain rule |
| Adsoptiq GMC Product Labeler | 9.99 USD one-time, 365-day access | top performer, clicks no sales, impressions no clicks, zombie, unlabeled, into a Google Sheet supplemental feed, always custom_label_4; dashboard; several Merchant Center accounts | any custom label 0 to 4, ROAS target and CPA-based villain rule, Summary with cost per bucket, change log, no outside dashboard |
| Producthero Labelizer | Pro 49 EUR per month (99 EUR for the first shop), from an aggregator listing | product segmentation labels inside the Producthero platform | runs inside your own Google Ads account, no subscription, no third party reading your data |
| DataFeedWatch Performance Labels | from 64 USD per month | feed rules plus performance labels in a feed management tool | no feed tool needed; works with the feed you already have |

What the leaders have that this script does not: Flowboost sets its click thresholds from your conversion rate and adds a "near target" band; this script uses fixed thresholds you set. Flowboost and Adsoptiq support several accounts from one place (MCC version, dashboard); this script runs in one Google Ads account. Flowboost version 5 writes through the Merchant API after a developer registration; this script uses a sheet you connect once, which needs no registration. Producthero and DataFeedWatch are full platforms with their own feed handling.

## Limits

- Stats are counted on the click date: the last days of the period can still gain conversions, so a product can look like a villain for a few days after a late sale.
- Only conversions in the "Conversions" column. Sales from other channels or shops are not seen.
- The "new" bucket works only from the second run on, and only for products that appear after the first run. A product that existed before but was not eligible and had no traffic is "new" when it first shows up.
- One label per product per feed label. The same item ID in two feed labels gets two labels, one per tab; a product in two languages under one feed label gets the stats of both.
- A supplemental source can't add or remove products; IDs that are not in the primary source it is linked to are ignored by Merchant Center.
- Merchant Center allows up to 1,000 unique values per custom label; the six bucket names use six.
- Connecting a tab replaces whatever your primary feed has in that custom label for the products in the tab. The Summary warns when it is in use.
- Merchant Center reads the sheet on its own fetch schedule, so labels in Google Ads can be a day behind the sheet.
- One Google Ads account per copy of the script. For several accounts, install it in each.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| `shopping_product`: products of linked Merchant Center accounts | [shopping_product fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_product) | "Filters on campaigns or ad groups are not specified. All products from the linked Google Merchant Center accounts are returned." |
| Metrics on `shopping_product` aggregated across campaigns | same page | "Metrics and some fields ... are aggregated across all Shopping and Performance Max campaigns that include a product." |
| Date filter allowed, date segments not | same page | "segmentation by date segments is not permitted ... filtering on date segments is allowed" |
| `shopping_product.item_id` as in the feed | same page | "The item id of the product as provided by the merchant." |
| `feed_label`, `merchant_center_id`, `language_code`, `title`, `brand`, `product_type_level1`, `custom_attribute0` to `4` | same page | "The product feed label as provided by the merchant.", "The id of the merchant that owns the product.", "The language code as provided by the merchant, in BCP 47 format.", "The custom attribute 0 of the product as provided by the merchant." |
| `shopping_product.status` per scope | same page | "The status that indicates whether the product can show in ads. The value of this field is restricted to the scope specified in the query" |
| `shopping_product.availability` | same page | values IN_STOCK, OUT_OF_STOCK, PREORDER, UNKNOWN |
| `shopping_performance_view`: Shopping and Performance Max | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "Provides Shopping campaign and Performance Max campaign statistics aggregated at several product dimension levels." |
| `segments.product_item_id`, `product_merchant_id`, `product_feed_label`, `product_title` | same page | "Item ID of the product.", "Merchant ID of the product.", "Feed label of the product.", "Title of the product." |
| `campaign` fields with the view, `metrics.impressions`, `clicks`, `cost_micros`, `conversions`, `conversions_value` | same page | Segmenting resources "ad_group campaign"; cost_micros "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| Item ID case in Google Ads reports | [Google Ads API forum: product_item_id in lowercase](https://groups.google.com/g/adwords-api/c/yA69w1PVWaA/m/Rb8IcQE2DAAJ) | users report the item ID returned in lower case when the feed ID has capitals; no Google documentation found |
| Merchant Center IDs and case | [ID [id], Merchant Center Help](https://support.google.com/merchants/answer/6324405?hl=en) | "Don't use casing to make IDs unique. While product IDs are case-sensitive in the Merchant Center, there may be cases in which two products ... are interpreted as the same product." |
| Supplemental source: steps, add-on, ID, feed label, language | [Create a product data source, Merchant Center Help](https://support.google.com/merchants/answer/14990942?hl=en) | "ID [id] helps match the product details from your supplemental data source to your primary data sources. Match your Product ID from your product data source exactly to prevent errors." "Ensure the "Feed Label" exactly matches that of your primary data source to link successfully." |
| Supplemental source can't add products | same page | "A supplemental data source can't be used to add or remove products or be used as a standalone data source." |
| Custom labels 0 to 4, limits | [Custom label 0 to 4, Merchant Center Help](https://support.google.com/merchants/answer/6324473?hl=en) | "up to 1,000 unique values account-wide for each custom label attribute"; type "not case sensitive" |
| `AdsApp.getExecutionInfo().isPreview()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "isPreview() indicates if the script is being previewed or is a live execution." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `Range.setNumberFormat('@')`, `Sheet.hideSheet()`, `MailApp.sendEmail` | [Range](https://developers.google.com/apps-script/reference/spreadsheet/range), [Sheet](https://developers.google.com/apps-script/reference/spreadsheet/sheet), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | "Sets the number or date format to the given formatting string."; "Hides this sheet."; sends an email |
| Leader features and prices | [Flowboost script page](https://app.flowboost.com/google-ads-scripts/flowboost-product-labelizer), [How Labelizer decides each bucket](https://library.flowboost.com/docs/labelizer/how-labelizer-decides-each-bucket), [Adsoptiq GMC Product Labeler](https://www.adsoptiq.com/products/gmc-product-labeler) | read 31 December 2026, one page at a time |

All three queries ran read-only on one real Google Ads account (one linked Merchant Center account, feed labels DE and AT used in ads) through the API, with the script's fields and filters, period 1 to 30 December 2026. The two product queries were also checked with LIMIT 1 in their exact form; their row counts come from one unfiltered pull of all 2,282 products of the account, filtered the same way. Eligible products: 42 (none "Eligible limited"). Not eligible with impressions in the period: 98 (2,240 products were not eligible in all, 1,044 of them under feed label UA, which no campaign advertises). Stats query: 225 rows from 16 campaigns; 6 rows without an item ID (7.21 USD) and 6 products that are no longer in Merchant Center (94.39 USD) get no feed row. With the default settings the 140 products split as follows: target ROAS 3.24 and target CPA 44.92 USD (run averages), hero 10 products with 26,092.72 USD cost (56.62% of product cost) at ROAS 3.88; sidekick 32 with 18,869.98 USD at ROAS 2.54; villain 8 with 816.09 USD and no conversion, the most expensive a wooden pegboard in the German feed at 243.71 USD and 87 clicks; zombie 53 (all of them "not eligible" products with a few impressions, 20.15 USD); unproven 37 with 288.12 USD; new 0 (first run). Two feed tabs: `Feed DE de` with 105 products and `Feed AT de` with 35. Custom label 4 is empty for every product in this feed, so no labels are live yet and nothing would be overwritten.

Local test on 3 data sets plus a no-data run (mock of AdsApp, SpreadsheetApp and MailApp, node, sheet kept between runs): two selling products run on two days with the same numbers → both hero, feed tab with header `id,custom_label_4` and the IDs `SKU-1` and `SKU-2` in their feed case although the stats came in lower case, products of the first run not marked new on day two, no move, no email; the real data above with the defaults → the buckets above, two feed tabs with 140 rows, no email on the first run, and on a second day with the top hero's conversions removed → that product logged hero to villain in the Changes tab, 1 email (9 moves in all, because the run-average target moved with it, which is why the page tells you to set `TARGET_ROAS`); edge case in Preview with a Brand campaign skipped, a mixed-case ID with a foreign custom label, two Merchant Center accounts, a feed label filter, an ID with leading zeros, a not eligible product with and one without traffic, a product deleted from Merchant Center and a row without an item ID → stats of the Brand campaign left out (the product turns villain at 80 cost against a 50 CPA), new products marked new, the CA feed and the not eligible product without traffic left out, tabs named with the Merchant Center ID, `00123` and `ABC-12` written as in the feed, the custom label warning, the deleted product (7) and the row without ID (1) counted apart, the move reported in the Logs only, no email, history not saved; no linked Merchant Center → nothing saved. Not yet run inside Google Ads Scripts itself.
