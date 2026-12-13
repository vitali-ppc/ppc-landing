# Merchant Center and Shopping checklist

A free audit for ecommerce accounts that run Shopping or Performance Max with a Merchant Center feed. 25 checks in 4 sections, ordered by impact inside each section. Every check has a click path, a reason, a pass condition and a Google Help source.

UI paths follow the current Merchant Center (the version Google calls Merchant Center Next) and the current Google Ads interface, as written on the linked help pages in December 2026. Menu names change often. If a label differs in your account, the source page has the latest wording.

---

## Account

### 1. No open setup and policy issues
- **Check:** The account has no active warning, suspension or setup and policy issue.
- **Where:** Merchant Center > Products (under "Products & store") > Needs attention tab > View setup and policy issues.
- **Why it matters:** Setup and policy issues affect all products in the account. If a warning is not fixed, the account can be suspended, and egregious issues can cause a suspension with no warning.
- **Pass if:** "View setup and policy issues" shows no open issues and there is no banner at the top of the account.
- **Source:** https://support.google.com/merchants/answer/12153802

### 2. Review requests are planned, not repeated
- **Check:** If an account issue exists, the store was fixed first and only then a review was requested.
- **Where:** Merchant Center > Products > Needs attention > View setup and policy issues > I fixed the issue > Request review.
- **Why it matters:** Failed reviews can start a cool down period, and during it you cannot request another review. Merchant verification requests must also be done before the review button works.
- **Pass if:** No cool down end date shows on the issue, and no merchant verification request is waiting in the Needs attention tab.
- **Source:** https://support.google.com/merchants/answer/13585221

### 3. Business details match the website
- **Check:** Business name, address, phone and email in Merchant Center match what the website shows.
- **Where:** Merchant Center > Settings > Business info > Edit business details.
- **Why it matters:** Insufficient contact information and misrepresentation are common reasons for warnings and suspensions. Google asks that these details are clearly listed and match your Merchant Center settings.
- **Pass if:** Business name, address, phone number and email are visible on the site and are identical to the Business info fields.
- **Source:** https://support.google.com/merchants/answer/13693195 and https://support.google.com/merchants/answer/14286818

### 4. Return and refund policy is on the site and in Merchant Center
- **Check:** The site has a clear return and refund policy, and a return policy is set up in Merchant Center.
- **Where:** Merchant Center > Shipping and returns (under "Products & store") > Return policies > Add return policy.
- **Why it matters:** A missing return and refund policy on the website can lead to account disapproval. Google says return policy is a key factor for people making a purchasing decision.
- **Pass if:** The policy is linked from every page (for example in the footer), states requirements and timelines, and at least one return policy exists in Merchant Center for each target country.
- **Source:** https://support.google.com/merchants/answer/12471690 and https://support.google.com/merchants/answer/14011730

### 5. Shipping settings match the checkout
- **Check:** Shipping costs and delivery times in Merchant Center match what the checkout charges.
- **Where:** Merchant Center > Shipping and returns (under "Products & store") > Shipping policies tab.
- **Why it matters:** Google says submitted shipping costs should be as close as possible to the costs on your store. Products may be disapproved if no shipping service matches the product's currency.
- **Pass if:** Every target country has a shipping policy in the product currency, and the cost for 3 test products equals (or slightly exceeds) the cost shown at checkout.
- **Source:** https://support.google.com/merchants/answer/6069284

### 6. Online store is verified and claimed
- **Check:** The website domain is verified and claimed by this Merchant Center account.
- **Where:** Merchant Center > Settings > Business info > Edit online store.
- **Why it matters:** The store URL must belong to the account that submits its products. A single URL can only be claimed by one account.
- **Pass if:** Business info shows the store URL as verified and claimed, and no "Online store URL not verified" issue is open.
- **Source:** https://support.google.com/merchants/answer/11586344

### 7. Merchant Center is linked to the right Google Ads account
- **Check:** The Google Ads account that runs Shopping or PMax is linked and the link is active.
- **Where:** Merchant Center > Settings > Access and services > Apps and services. In Google Ads, a pending link shows "Needs your approval" in the Status column.
- **Why it matters:** Shopping and PMax campaigns need this link to use product data. A link request is not active until it is approved.
- **Pass if:** The Ads account appears as linked in Merchant Center, and there is no pending request on either side.
- **Source:** https://support.google.com/merchants/answer/12499498

---

## Feed

### 8. Disapproved and limited products are worked through by impact
- **Check:** Product issues are reviewed every week, starting with the issues that affect the most clicks.
- **Where:** Merchant Center > Products > Needs attention tab. Use the summary cards, the "Prioritized fixes" toggle and the "Click potential" column. The download icon exports the full list as CSV.
- **Why it matters:** Disapproved products stop showing across Google. Products with warnings still show, but performance may be limited, and unresolved warnings can turn into disapprovals.
- **Pass if:** No high click potential product is disapproved, and the top 3 summary cards have a fix in progress or done.
- **Source:** https://support.google.com/merchants/answer/12476548 and https://support.google.com/merchants/answer/12153802

### 9. Price matches the landing page and checkout
- **Check:** The feed price and currency equal the price on the product page and at checkout.
- **Where:** Merchant Center > Products > Needs attention (filter by price mismatch issues). Then open 3 products on the live site and compare.
- **Why it matters:** Google requires an amount and currency that match the landing page and checkout. A price or availability mismatch can trigger a preemptive item disapproval.
- **Pass if:** 3 random products show the same price and currency in the feed, on the page and in the cart, and the page does not change price by user location.
- **Source:** https://support.google.com/merchants/answer/6324371

### 10. Availability matches the website
- **Check:** The availability value in the feed matches the stock status on the product page.
- **Where:** Merchant Center > Products > All products (check the availability of 3 products), then the same products on the site.
- **Why it matters:** Availability is required for all products, and Google says feed values should always match the website. Out of stock items sold as in stock waste clicks.
- **Pass if:** 3 random products show the same availability in the feed and on the page. Preorder and backorder items have an availability date.
- **Source:** https://support.google.com/merchants/answer/6324448

### 11. Landing pages show stable data to every visitor
- **Check:** The product page shows the same product, price and availability to every user and to Google's crawler, from the first load.
- **Where:** Open 3 product URLs from the feed in a private window and on mobile.
- **Why it matters:** Google asks you not to change displayed product information after initial loading, because crawlers capture the page after first load. The page must match the product regardless of device, user agent or location.
- **Pass if:** Price, availability and selected variant do not change after load, and the page is the specific product page, not a redirect to a generic page.
- **Source:** https://support.google.com/merchants/answer/4752265

### 12. Product structured data is in the server HTML
- **Check:** Product pages have structured data for price and availability in the HTML the server returns.
- **Where:** View page source of 3 product pages (not the rendered DOM) and look for the Product and Offer markup.
- **Why it matters:** Google uses this markup to match page data to your feed. The markup can't be generated with JavaScript after the page has loaded.
- **Pass if:** Markup is present in the raw HTML. If a page has several offers, each one has a SKU or GTIN that matches the feed ID or GTIN.
- **Source:** https://support.google.com/merchants/answer/7331077

### 13. Automatic item updates are on
- **Check:** Automatic updates for price, availability and condition are turned on.
- **Where:** Merchant Center > Products > Automations tab > choose the automation > View details > toggle on.
- **Why it matters:** Automations use landing page data to fix some price, availability and condition mismatches. They are not a replacement for regular feed updates and may not work if prices change more than once per day.
- **Pass if:** Price and availability automations show as on, and the feed itself still updates at least as often as prices change.
- **Source:** https://support.google.com/merchants/answer/3246284

### 14. Product IDs stay stable
- **Check:** Each product keeps the same ID over time and each variant has its own ID.
- **Where:** Merchant Center > Products > All products. Compare IDs with last month's export or your platform's SKU list.
- **Why it matters:** The ID is used to track performance history in Merchant Center and Google Ads. Google says changing the ID overwrites the product and its history.
- **Pass if:** No product changed ID after a platform or app migration, no two IDs differ only by letter case, and no ID is reused across variants.
- **Source:** https://support.google.com/merchants/answer/6324405

### 15. Fixes are made with supplemental sources or attribute rules, not by hand
- **Check:** Missing or weak attributes are fixed with a supplemental data source or attribute rules on the primary source.
- **Where:** Merchant Center > Settings > Add-ons > Advanced data source management (Add). Then Settings > Data sources > Supplemental sources tab > Add supplemental product data. Rules: Data sources > select a primary source > Attribute rules tab.
- **Why it matters:** A supplemental source adds or updates attributes without touching the main feed. "Feed rules" are now called attribute rules, and they transform data to meet the specification.
- **Pass if:** Recurring fixes (labels, titles, identifiers) live in a supplemental source or attribute rule, and the supplemental source matches products by the exact same ID as the primary source.
- **Source:** https://support.google.com/merchants/answer/14990942 and https://support.google.com/merchants/answer/14994083

---

## Products

### 16. Product identifiers are complete and honest
- **Check:** Every product with a manufacturer GTIN has it in the feed, branded products have brand, and products without GTIN have MPN or identifier_exists set correctly.
- **Where:** Merchant Center > Products > Needs attention (filter by identifier issues). Spot check with Products > All products.
- **Why it matters:** If a product has a GTIN and you don't submit it, the product could be disapproved, and including it can improve performance. Brand is required for products with a clear brand.
- **Pass if:** No identifier issues in Needs attention, and identifier_exists is set to "no" only for products that truly have no GTIN or MPN (for example custom or handmade items).
- **Source:** https://support.google.com/merchants/answer/6324461, https://support.google.com/merchants/answer/6324351, https://support.google.com/merchants/answer/6324482 and https://support.google.com/merchants/answer/6324478

### 17. Titles put the key details first
- **Check:** Titles describe the exact product with the most important details at the start and no promotional text.
- **Where:** Merchant Center > Products > All products (title column), or export the list.
- **Why it matters:** Titles are used to match products to searches. Users usually notice only the first 70 or fewer characters, and the limit is 150 characters.
- **Pass if:** Every title is 150 characters or less, the first 70 characters name the product type and key attributes, and titles have no price, sale text, shipping info, all caps or store name.
- **Source:** https://support.google.com/merchants/answer/6324415

### 18. Descriptions are specific and clean
- **Check:** Each product has its own description with the key details near the start.
- **Where:** Merchant Center > Products > All products > open a product.
- **Why it matters:** Google allows up to 5,000 characters and asks that the most important details are in the first 160 to 500 characters. Promotional text is not allowed.
- **Pass if:** 3 random descriptions are product specific, put key details in the first 500 characters, and have no price, sale dates, shipping or company name.
- **Source:** https://support.google.com/merchants/answer/6324468

### 19. Main images show the real product with no overlays
- **Check:** The main image shows the exact item, with no promotional text, watermark, logo or placeholder.
- **Where:** Merchant Center > Products > Needs attention (image issues), then a visual spot check of top products.
- **Why it matters:** Placeholders and generic images lead to image disapprovals. Google has announced a minimum of 500 x 500 pixels for all products from January 31, 2027.
- **Pass if:** Top 20 products have a real product photo of at least 500 x 500 pixels with no overlay, and no "Coming soon" or "No image available" graphics are in the feed.
- **Source:** https://support.google.com/merchants/answer/6324350

### 20. product_type mirrors your store structure
- **Check:** Every product has a product_type that follows your own category path.
- **Where:** Merchant Center > Products > All products (add the product type column or export).
- **Why it matters:** product_type is used to organize bidding and reporting in Shopping campaigns. Only the first value is used for that, even if you submit up to 5.
- **Pass if:** All products have a product_type, the first value is the most useful path (for example "Home > Women > Dresses > Maxi Dresses"), and it is 750 characters or less.
- **Source:** https://support.google.com/merchants/answer/6324406

### 21. Google product category is only overridden where it helps
- **Check:** Google's automatic category is correct, and google_product_category is set where Google picked the wrong category.
- **Where:** Merchant Center > Products > All products > open a product and check its category.
- **Why it matters:** Google assigns a category to every product automatically. Some categories (such as Apparel & Accessories) need extra attributes, so a wrong category can create false requirements.
- **Pass if:** 3 products from each main category show the right Google category, and any wrong ones have a google_product_category override.
- **Source:** https://support.google.com/merchants/answer/6324436

### 22. Custom labels hold business data like margin and sales rate
- **Check:** custom_label_0 to 4 carry values the business uses to decide spend, such as margin, best seller, season or clearance.
- **Where:** Merchant Center > Products > All products (custom label columns). In Google Ads, the labels appear as subdivision options in product groups and listing groups.
- **Why it matters:** Labels let you split products by margin or sales rate and give them different budgets or targets. Google's own example uses "LowMargin" and "HighMargin" values.
- **Pass if:** At least one label holds margin or profit tier, labels stay under 1,000 unique values each, and changes show in Google Ads within 24 to 48 hours.
- **Source:** https://support.google.com/merchants/answer/6324473 and https://support.google.com/google-ads/answer/6275295

---

## Campaigns

### 23. Conversion values are real and bidding has enough data
- **Check:** Purchases send the real transaction value, and Target ROAS is used only when the conversion minimum is met.
- **Where:** Google Ads > Goals > Conversions (check the purchase action uses transaction-specific values). Then the campaign's bid strategy settings.
- **Why it matters:** Google strongly recommends transaction-specific values for retailers whose products have different prices. Target ROAS for Search and Shopping needs at least 15 conversions in the past 30 days.
- **Pass if:** The purchase conversion value changes per order, and each Target ROAS Shopping campaign had 15 or more conversions in the last 30 days.
- **Source:** https://support.google.com/google-ads/answer/11546049 and https://support.google.com/google-ads/answer/6268637

### 24. Products with issues are found inside Google Ads
- **Check:** The Products view in Google Ads is checked for products with missing attributes, low bids or a target ROAS that is too high.
- **Where:** Google Ads > Campaigns > Overview > Workspace filter: Shopping campaigns or Performance Max campaigns > Products > Products > "Issues" column.
- **Why it matters:** This view shows products with missing attributes and products outbid by competitors. It also flags when a high target ROAS led to lower bids than top competitors.
- **Pass if:** Top selling products show no "Issues" entry, or each listed issue has a fix or a written reason to keep it.
- **Source:** https://support.google.com/google-ads/answer/12409964

### 25. Listing groups use labels, and search terms are reviewed
- **Check:** PMax listing groups are built on custom labels or attributes, and Shopping and PMax search terms are reviewed for waste and brand share.
- **Where:** Google Ads > Campaigns > select the PMax campaign > Asset groups > Listing groups. Search terms: Campaigns > Insights and reports > Search terms, dropdown "Search terms and landing pages for Performance Max".
- **Why it matters:** Google says more than 1,000 listing groups is not a best practice and recommends targeting custom labels instead. The PMax search terms report shows which terms served Shopping ads versus text ads and which terms are irrelevant.
- **Pass if:** Each asset group has well under 1,000 listing groups built on labels or product attributes, irrelevant terms from the last 30 days are added as negative keywords at campaign or account level, and brand terms are reviewed by ad format.
- **Source:** https://support.google.com/google-ads/answer/11596074, https://support.google.com/google-ads/answer/16327396 and https://support.google.com/google-ads/answer/2472708

---

## Also check (quick, lower impact)
- **Free listings are on:** Merchant Center > Marketing > Marketing methods > "Free listings" card. Google says the feature is on by default in most cases, so confirm nobody turned it off. Source: https://support.google.com/merchants/answer/13889434
- **Promotions are set up for real offers:** Merchant Center > Marketing > Promotions > Create promotion. Every promotion is reviewed against program policies before it shows. Source: https://support.google.com/merchants/answer/13422393 and https://support.google.com/merchants/answer/2906014

---

## Verification log

Every Source URL above was fetched on 2026-12-13. The quote is copied from the fetched page.

| URL | Verbatim quote |
| --- | --- |
| https://support.google.com/merchants/answer/12153802 | "Disapproved products stop showing across Google." |
| https://support.google.com/merchants/answer/13585221 | "a one-week cool down period may begin" |
| https://support.google.com/merchants/answer/13693195 | "legal business name, physical address, phone number, and email address are clearly listed" |
| https://support.google.com/merchants/answer/14286818 | "select Business info under "Settings", and select Edit business details" |
| https://support.google.com/merchants/answer/12471690 | "If you don't accept returns or refunds, clearly state that on your website." |
| https://support.google.com/merchants/answer/14011730 | "Return policy is a key factor for people who are making a purchasing decision" |
| https://support.google.com/merchants/answer/6069284 | "The shipping costs submitted to Merchant Center should be as close as possible" |
| https://support.google.com/merchants/answer/11586344 | "A single URL can only be claimed by one account." |
| https://support.google.com/merchants/answer/12499498 | "The "Status" column will say "Needs your approval"." |
| https://support.google.com/merchants/answer/12476548 | "issues having the biggest impact on your account" |
| https://support.google.com/merchants/answer/6324371 | "Submit an amount and currency that match the price on your landing page" |
| https://support.google.com/merchants/answer/6324448 | "The values in your data source should always match the information on your website." |
| https://support.google.com/merchants/answer/4752265 | "Do not change displayed product information after initial loading." |
| https://support.google.com/merchants/answer/7331077 | "can't be generated with JavaScript after the page has loaded" |
| https://support.google.com/merchants/answer/3246284 | "Automations are enabled by default." |
| https://support.google.com/merchants/answer/6324405 | "If you change the ID, you'll overwrite your product and its history." |
| https://support.google.com/merchants/answer/14990942 | "A supplemental data source can't be used to add or remove products" |
| https://support.google.com/merchants/answer/14994083 | ""Feed rules" is now known as "attribute rules"" |
| https://support.google.com/merchants/answer/6324461 | "you don't submit it, then the product could be disapproved" |
| https://support.google.com/merchants/answer/6324351 | "Required for each product with a clearly associated brand or manufacturer." |
| https://support.google.com/merchants/answer/6324482 | "Required for all products without a manufacturer-assigned" |
| https://support.google.com/merchants/answer/6324478 | "if you're certain that your product doesn't have any assigned unique product identifiers" |
| https://support.google.com/merchants/answer/6324415 | "Users will usually notice only the first 70 or fewer characters of your title" |
| https://support.google.com/merchants/answer/6324468 | "List the most important details in the first 160 - 500 characters" |
| https://support.google.com/merchants/answer/6324350 | "Don't use an image that contains promotional elements or overlays" |
| https://support.google.com/merchants/answer/6324406 | "only the first value will be used to organize bidding and reporting" |
| https://support.google.com/merchants/answer/6324436 | "All products are automatically assigned a product category" |
| https://support.google.com/merchants/answer/6324473 | "up to 1,000 unique values account-wide for each custom label attribute" |
| https://support.google.com/google-ads/answer/6275295 | "up to 24-48 hours for newly created or edited custom labels to appear" |
| https://support.google.com/google-ads/answer/11546049 | "we strongly recommend providing transaction-specific values for each conversion" |
| https://support.google.com/google-ads/answer/6268637 | "At least 15 conversions in the past 30 days at the conversion tracking level." |
| https://support.google.com/google-ads/answer/12409964 | "Identify products with missing attributes." |
| https://support.google.com/google-ads/answer/11596074 | "A large number (>1K) of listing groups is not a best practice" |
| https://support.google.com/google-ads/answer/16327396 | "differentiating between "Shopping ads" and "Text ads"" |
| https://support.google.com/google-ads/answer/2472708 | "any terms matched to Dynamic Search Ads or Shopping targets won't return a keyword" |
| https://support.google.com/merchants/answer/13889434 | "the Free listings feature is turned on by default for you" |
| https://support.google.com/merchants/answer/13422393 | "select the Promotions tab under "Marketing"" |
| https://support.google.com/merchants/answer/2906014 | "Google reviews all promotions against program policies" |

Notes on redirects: answer/7331077 was fetched through its URL and served the page "Set up structured data for Merchant Center". answer/13889434 ("Free listings for products") was fetched directly.
