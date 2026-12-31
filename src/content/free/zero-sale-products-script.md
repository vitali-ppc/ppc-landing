# Zero-Sale Products: a free Google Ads script that lists the Shopping and Performance Max products that spend money without selling

In a Shopping or Performance Max campaign the budget is shared by every product in the feed. A few products bring the sales, and a long tail of others keeps collecting clicks that never turn into an order. The campaign ROAS hides them, because the best sellers carry the average. This script adds up the last 30 days per product, lists every product that spent real money with no conversions in a Google Sheet, most expensive first, and shows what share of your Shopping and Performance Max cost went to them.

- **What it finds:** products in your standard Shopping and Performance Max campaigns with at least 20 in cost and 10 clicks in the last 30 days and no conversions. With `MAX_CONVERSIONS` you can also count products with a fraction of a conversion or one sale as "zero-sale".
- **What it shows per product:** item ID, title, brand, product type (level 1), custom attribute 0, feed label, the campaigns it ran in, impressions, clicks, CTR, cost, average CPC, conversions, conversion value, ROAS and its share of the product cost.
- **Low ROAS products:** a second tab with products that do sell, but whose conversion value is below their cost (ROAS under 1, setting `MIN_ROAS`).
- **Summary:** campaign cost, the part of it tied to products, the zero-sale cost and its share, for the whole account and per campaign.
- **What it changes:** nothing. It reads reports, writes to a spreadsheet and, if you want, sends one email. It never excludes products, never changes listing groups, bids or the feed.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from the other free scripts on this site: [Out of Stock Ads](/free/out-of-stock-ads-script) only looks at products whose feed says "out of stock". [Merchant Center Health](/free/merchant-center-health-script) lists products that cannot show, or show with limits, because of a Merchant Center problem. [Shopping Brand Split](/free/shopping-brand-split-script) works on search terms, not products. This script looks at products that are approved, in stock and showing, and still do not sell.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Zero-Sale Products" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the list by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now. Set `MIN_COST` near your usual cost per sale.
4. Click **Authorize now**, then **Preview**. The Logs show the campaign cost, the product cost, the number of zero-sale products and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly** (or **Monthly**). A product needs a few weeks of clicks before "no sales" means anything.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `zero-sale-products.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the list goes; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| MIN_COST | 20 | a product must have cost at least this much (account currency) to be listed |
| MIN_CLICKS | 10 | and at least this many clicks |
| MAX_CONVERSIONS | 0 | a product with this many conversions or fewer is "zero-sale". 0 = none at all; 1 also lists products with one sale or a fraction of one |
| MIN_ROAS | 1 | the Low ROAS tab lists selling products whose conversion value divided by cost is under this; 1 = value below cost; 0 = no Low ROAS tab |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. A good `MIN_COST` is about what one sale usually costs you: a product that spent that much without a sale has had a fair chance. A ROAS of 1 means the ad cost ate the whole conversion value before product cost and shipping, so your break-even ROAS is higher; set `MIN_ROAS` to it if you know it.

## Which products and which money

The numbers come from the shopping performance view of the Google Ads API, which "provides Shopping campaign and Performance Max campaign statistics aggregated at several product dimension levels". The script reads every campaign of type Shopping or Performance Max that had cost in the period, including campaigns that are paused now, because their money was spent.

A product here is one item ID in one feed label. The same item ID in a German and an Austrian feed gives two lines, because they are sold, priced and shipped separately. A product that ran in several campaigns is added up over all of them, and the "Campaigns" column names them. Title, brand, product type and custom attribute are taken from the product's most expensive row: Google records them "as of the date and time when the corresponding event was recorded", so a title changed during the period could otherwise show twice.

Two numbers will not match your campaign report, on purpose:

- **Campaign cost and product cost.** Performance Max also spends on traffic that is not tied to one product. The Summary shows both numbers and the share tied to products. Rows that Google returns without an item ID are counted on their own and kept out of the product list.
- **Clicks and impressions.** Google says the view "shows impressions and clicks on products appearing in ads, while campaign reports show impressions and clicks on the ads themselves". An ad can show several products.

## What the sheet shows

- **Summary:** the account, period and currency; the rule used; campaign cost, the part tied to products, the zero-sale cost and its share of product cost; all products without sales at any cost; the Low ROAS count and cost. Then one line per campaign, most expensive first: type, status, campaign cost, product cost, number of products, zero-sale products and their cost in that campaign, zero-sale share of the campaign's product cost, Low ROAS products and their cost. A Total line at the end.
- **Zero-sale products:** one line per product that passed the limits, most expensive first, with the columns listed at the top of this page. If nothing passes, one line says so.
- **Low ROAS products:** same columns, for selling products under `MIN_ROAS`. Not written when `MIN_ROAS` is 0.

Every run rewrites the tabs with the latest period.

## What the email shows

Sent only when `EMAIL` is set and at least one product passes the zero-sale limits. The subject says how many products and how much money. The body lists the top 20 (item ID, feed label, title, cost, clicks, conversions, campaigns) and the number and cost of Low ROAS products. No email when nothing passes; the Logs still show "OK".

## When products are listed

1. **Look at the clicks first.** 15 clicks without a sale on a product that converts at 1% is normal. Compare the clicks with your usual conversion rate before you act.
2. **Open the product page.** Price against competitors, shipping cost, delivery time, the main image and the variant that the ad links to are the usual reasons people click and leave.
3. **Check the conversion.** A product with sales in your shop and none in Google Ads can point at tracking, for example a bundle or variant whose purchase is not reported with the right item.
4. **Then decide:** fix the page or the price, give the product less budget (in Shopping, its own product group with a lower bid; in Performance Max, its own asset group or campaign with a listing group filter), or exclude it from the listing groups. All of that is done by hand; the script changes nothing.
5. **Change one thing, then wait** a full period and run the script again.

## Limits

- Conversions are counted on the click date, so the last days of the period can still grow. A product that sold last week can still show 0 for a few days.
- Only conversions counted in the "Conversions" column. Sales from other channels or shops are not seen.
- Performance Max cost that is not tied to a product is not split over products. In an account with a lot of such traffic, the product view covers only part of the money; the Summary shows how much.
- Only campaigns of type Shopping and Performance Max are read. Other campaign types are left out.
- The product type is level 1 only, and only custom attribute 0 is read ("Custom attribute 0 of the product" in Google's field list). The script does not check which feed column fills it in your Merchant Center.
- A product's stock and status are not read here. For that, use Out of Stock Ads and Merchant Center Health.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `shopping_performance_view`: Shopping and Performance Max | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "Provides Shopping campaign and Performance Max campaign statistics aggregated at several product dimension levels." |
| Product dimensions as of the event | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "will reflect the state of each dimension as of the date and time when the corresponding event was recorded" |
| Clicks differ from campaign reports | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "shows impressions and clicks on products appearing in ads, while campaign reports show impressions and clicks on the ads themselves" |
| `segments.product_item_id`, `product_title`, `product_brand`, `product_feed_label` | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "Item ID of the product.", "Title of the product.", "Brand of the product.", "Feed label of the product." |
| `segments.product_type_l1`, `segments.product_custom_attribute0` | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "Type (level 1) of the product.", "Custom attribute 0 of the product." |
| `campaign` as a segmenting resource | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | Segmenting resources "ad_group campaign": fields from them "segment metrics" |
| `metrics.impressions`, `clicks`, `cost_micros`, `conversions`, `conversions_value` | [shopping_performance_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | cost_micros: "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period."; conversions: "The number of conversions." |
| `campaign.advertising_channel_type`, `campaign.status`, `campaign.id` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | channel values include PERFORMANCE_MAX and SHOPPING; "The status of the campaign." Values ENABLED, PAUSED, REMOVED |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

Both queries ran read-only on one real Google Ads account through the API, exactly as the script sends them (Shopping and Performance Max, 1 to 30 December 2026, cost above 0; no LIMIT was needed). Campaign query: 16 campaigns (3 enabled, 13 paused at the time of the query), cost 59,872.56 USD. Product query: 165 rows; 6 Performance Max rows without an item ID (7.21 USD) are kept out, the rest are 98 products with 46,180.81 USD cost, 77.13% of the campaign cost. With the default settings 12 products are zero-sale with 910.79 USD (1.97% of product cost); the most expensive is a wooden pegboard in the German feed, 243.71 USD and 87 clicks without a sale over two campaigns. 54 products had no conversion at any cost (1,141.61 USD). 7 selling products had a ROAS under 1 (1,244.29 USD), for example a play sofa at 0.88. In two small Shopping campaigns most of the product cost went to zero-sale products (87.54% and 78.49%).

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): every product with real spend selling above ROAS 1 and one product without sales under `MIN_COST` → three tabs written, nothing listed, no email; the 165 real rows above with the default settings → 12 zero-sale products sorted by cost, none without an item ID, 7 Low ROAS products, 1 email; edge case with `MAX_CONVERSIONS` 1, `MIN_ROAS` 0, a Brand filter and no email → a product in two campaigns added up (0.9 conversions, listed) and named after its costlier row's new title, the same item ID in a second feed label listed separately, a product with 2 conversions not listed, a row without an item ID counted apart (2 USD), the Brand campaign left out, a channel type given as a number still handled, no Low ROAS tab, no email. Not yet run inside Google Ads Scripts itself.
