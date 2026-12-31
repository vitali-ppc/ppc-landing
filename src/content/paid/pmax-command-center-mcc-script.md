# PMax Command Center MCC: a Google Ads script that puts every client's Performance Max reports in one Google Sheet

Performance Max shows you one total and hides the rest across a dozen reports: channels in one place, search categories in another, products, placements and asset groups somewhere else, and no week-over-week view at all. This script reads all of them and writes one Google Sheet with seven tabs, for every client in your manager account (MCC): one tab per client and an Overview with one line per client. Lines that need a look are red, and a short email lists them.

- **What it shows:** per Performance Max campaign (enabled or paused): cost, conversions, value, ROAS and CPA for the last 30 days, the last 7 days against the 7 before, and the PMax share of the whole account. Then channels (Shopping, Search, Search partners, Display, YouTube, Discover, Gmail, Maps), search categories against the period before, every product in a bucket (Hero, Sidekick, Zombie, No impressions), placements, asset groups against the period before, and brand against non-brand search terms.
- **What it highlights:** an enabled campaign whose conversions or ROAS fell 30% or more week over week; a channel or asset group that spent 50 or more with 0 conversions; an asset group with Poor ad strength; a Zombie product (shown, 0 conversions) that spent 20 or more; a placement with a word from your list; a campaign where brand search terms take 20% or more of the search term cost.
- **Where it runs:** in your manager account (MCC), all clients or only those with an account label or in a list of IDs. In a single account it stops with a message. For one account there is [PMax Command Center](/pro/pmax-command-center), USD 149.
- **Lead generation:** one setting swaps ROAS for CPA everywhere and drops the Products tab.
- **What it changes:** nothing. It reads reports, writes to a spreadsheet and, if you want, sends one short email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, open your **manager account (MCC)**, click **Tools > Bulk actions > Scripts**, then the **+** button. In a single account this version stops with a message in the Logs.
2. Name it "PMax Command Center" and paste the code below.
3. At the top, put your email in `EMAIL` and your brand name with its misspellings in `BRAND_TERMS`. If you have a ROAS target, put it in `TARGET_ROAS` (4 = 400%). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the PMax share of the account, the product buckets and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly** (Daily also works).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-command-center-mcc.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the summary of red lines goes; several addresses separated by commas; empty = no email |
| DAYS | 30 | length of the main period, ending yesterday; Search categories and Asset groups compare it with the same number of days before |
| TARGET_ROAS | 0 | your ROAS target as a ratio (4 = 400%); 0 = the account's own Performance Max ROAS of the period |
| LEAD_GEN | false | true = CPA instead of ROAS everywhere, no Products tab, no product queries |
| TARGET_CPA | 0 | lead gen only: your target cost per conversion; 0 = the account's own Performance Max CPA |
| HERO_MIN_CONVERSIONS | 3 | a product needs at least this many conversions, and ROAS at target, to be a Hero |
| ZOMBIE_MIN_COST | 20 | a Zombie product that spent at least this much is red |
| INCLUDE_NO_IMPRESSION_PRODUCTS | true | also list products that are eligible in an enabled PMax campaign but got 0 impressions |
| MIN_COST_NO_CONVERSIONS | 50 | a channel of a campaign, or an asset group, that spent at least this much with 0 conversions is red |
| WOW_ALERT | 0.3 | an enabled campaign is red when conversions or ROAS fell by this share (0.3 = 30%) or more, last 7 days against the 7 before |
| WOW_MIN_CONVERSIONS | 5 | ...only when the 7 days before had at least this many conversions |
| BRAND_TERMS | empty | your brand name and misspellings, e.g. `['goodevas', 'good evas', 'godevas']`; empty = the Brand tab only says how to fill it |
| BRAND_SHARE_ALERT | 0.2 | a campaign is red on the Brand tab when brand search terms take this share of its search term cost or more |
| SUSPICIOUS_WORDS | a short list | a placement whose name or URL contains one of these words is red (kids, games, casino and similar); edit freely |
| MAX_ROWS | 2000 | most rows on the Products, Placements and Search categories tabs, biggest first |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Test"; empty = skip none |
| ACCOUNT_LABEL | empty | manager account only: only client accounts with this account label; empty = all |
| ACCOUNT_IDS | empty | manager account only: only these client accounts, e.g. `['123-456-7890']`; empty = all (or the label) |
| MAX_ACCOUNTS | 50 | manager account only: stop after this many client accounts |

Every number in the table above except the dates is a **rule of thumb, not a Google number**. The defaults are set so that a line turns red only when it is worth five minutes of your time: 50 is roughly what one conversion is allowed to cost in many shops, 20 is enough for a product to have had a fair chance, and a 30% fall in one week is more than normal day-to-day noise when the week before had at least 5 conversions. Change them to fit your account.

## What the sheet shows

- **Layout:** one tab per client with the same reports stacked (Summary, Channels by account, Asset groups, Products summary with the top 25 red Zombies, Brand, top 10 search categories per campaign, top 25 placements) and an **Overview** tab first: per client the number of PMax campaigns, PMax cost and share of account cost, conversions, value, ROAS, the three week-over-week changes, Zombie product cost, brand share and the number of red lines. A client with red lines, or one that could not be read, is red.

The reports on each client tab are the ones below.

- **Summary:** account name and period, Performance Max cost and its share of the whole account's cost, and the target the products are judged against. Then one line per campaign, most expensive first: status, cost, share of PMax cost, conversions, value, ROAS, CPA, and the last 7 days against the 7 days before for cost, conversions and ROAS (CPA in lead gen), each with its change. A total line closes the table. A campaign that fell is red with the reason in the Problem column. Paused campaigns are listed but never red for falling: they fall by design.
- **Channels:** the whole account by channel, then every campaign by channel: cost, share of cost, impressions, clicks, conversions, share of conversions, value, CPA, ROAS. Shopping is Google's "ads using product data" on Google Search; Shopping on Search partners has its own line.
- **Search categories:** for each campaign, every search category Google made from your search terms: impressions this period and the period before, change, clicks, conversions both periods, share of the campaign's conversions, value, and "New" or "Gone" for categories that appeared or disappeared.
- **Products:** first a bucket summary (how many products, cost, share of cost, conversions, value, ROAS, CPA per bucket), then every product with its bucket, item ID, title, brand, product type, the numbers, and the PMax campaigns it ran in. Hero: ROAS at target and enough conversions. Sidekick: converts, but not a Hero. Zombie: shown, 0 conversions. No impressions: eligible in an enabled campaign, never shown. Rows Google returns without an item ID are kept apart as "No product id".
- **Placements:** every website, app and YouTube video, most impressions first, with its share and the campaigns. "Google products" (Google's own sites) is one total at the top because Google does not split it.
- **Asset groups:** every asset group with impressions, grouped by campaign: status, primary status, ad strength, the numbers, share of the campaign's cost, and cost and ROAS of the period before with the change.
- **Brand:** brand against non-brand search term cost and conversions for all PMax campaigns, then per campaign, then the brand search terms by cost. Matching works like the free Shopping Brand Split script: "good evas" is found by "goodevas" and the other way round.

On a real retail account (goodevas.de, 1 to 30 December 2026, 6 Performance Max campaigns: 3 enabled, 3 paused), the script's own queries gave: Performance Max cost 49,929.90 of 61,005.11 USD for the whole account (81.8%), 1,139.12 conversions, ROAS 3.41. Channels: Shopping 70.0% of PMax cost and 77.3% of conversions, Search (text) 26.4%, Discover 1.5%, Shopping on Search partners 1.0%, Display 0.8%, YouTube 0.3%. Products against the account ROAS of 3.41: 9 Hero products took 65.7% of product-level cost at ROAS 4.05, 16 Sidekicks, 16 Zombies with 226.52 USD together, 0 eligible products without impressions; rows without an item ID (7.21 USD) were kept apart. The 10 asset groups had higher cost and about half the ROAS of November (pMax / DE, first group: 16,478.91 USD at ROAS 3.01 against 8,969.03 at 6.45).

The email, when `EMAIL` is set and something is red, lists every red line with its tab, most expensive first (up to 25, the rest "in the sheet"), and links the sheet. On the test account it had 5 lines: pMax / DE conversions -59.3% week over week (58.95 against 144.83), pMax_Swedish-Wall_DE conversions -58.1% and ROAS -46.2%, 4 Zombie products that spent 20 or more each (143.87 USD together, the biggest 63.16 USD), and two Display channels with spend and no conversions: Pmax_SoftPlay_DE (103.17 USD) and pMax / DE / Max Conv (61.38 USD). The week compared was Christmas (24 to 30 December against 17 to 23 December), so the fall is mostly the season; that is exactly the kind of line you look at for a minute and then leave. No email when nothing is red; the Logs say "OK".

## When you get an alert

1. **Week-over-week fall.** Check the calendar first: a holiday, a sale that ended, a stock-out. Then check conversion tracking (the free Conversion Tracking Check or Conversion Action Health scripts). Recent conversions can still come in, so a fall in the last 7 days can shrink by next week. Act only if it repeats.
2. **Channel or asset group with spend and no conversions.** Look at the size: a channel with 1% of a campaign's cost is information. Performance Max has no switch for most channels; what you control is the input: your own video instead of an automatic one, better images for Display and Discover, the asset group's audience signal and final URL.
3. **Zombie products.** Open the product in Merchant Center: price against competitors, title, image, availability. A Zombie that keeps spending can go into its own asset group or campaign with a lower target, or be excluded through a listing group. Before you exclude, check the conversion delay: a product with a long buying cycle can look empty for a while.
4. **No impressions.** An eligible product that never shows usually has a weak title, a high price, or loses to a sibling product in the same asset group. Check the listing groups of the asset group too.
5. **Placements with a suspicious word.** Open the placement. If it is a kids' game or an app you do not want, add it to an account-level placement exclusion list (Tools > Content suitability), which Performance Max respects.
6. **Brand share.** A high brand share means part of the PMax result is people who already searched for you. Add brand exclusions to the campaign or run a separate brand Search campaign, then watch the non-brand numbers.

## Limits

- **Placements have impressions only.** Google reports no cost, clicks or conversions per placement for Performance Max. "Google products" is one total.
- **Search categories have no cost.** Google reports impressions, clicks, conversions and value per category, not cost. Google allows one campaign per query here, so the script runs two queries per campaign.
- **Brand uses search terms,** and search terms carry only the search part of Performance Max spend (not Display, YouTube or Discover). The brand share is of search term cost, not of the campaign's cost.
- **"No impressions" uses today's product list.** Google returns the products a campaign includes as of now; a product that was not eligible earlier in the period can still show as "No impressions" if it became eligible recently. Only enabled campaigns are checked.
- **Products cover product ads only.** Product-level cost is the part of PMax spend Google ties to a product (on the test account about 73% of PMax cost); text, video and other ads without a product are not in it.
- **Channel data starts on 6 June 2025.** With a very large `DAYS` the earliest part is missing.
- **Manager accounts:** a script can run 30 minutes in a manager account. The script stops reading new clients when less than 2 minutes are left, names the clients it skipped in the Logs, the Overview and the email; split them with `ACCOUNT_LABEL` or `ACCOUNT_IDS` over two scripts. One spreadsheet for all clients; the clients' currencies are not converted.
- Only enabled and paused campaigns; removed campaigns and removed asset groups are left out.
- Conversions and value are the "Conversions" columns, the ones Smart Bidding uses.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to keep a week.

## What this adds over the free scripts

It builds on our free Performance Max scripts and reuses their proven queries: [PMax Channel Split](/free/pmax-channel-split), [PMax Search Categories Trends](/free/pmax-search-categories), [PMax Asset Groups](/free/pmax-asset-groups), [PMax Placements](/free/pmax-placements), [PMax Search Terms](/free/pmax-search-terms), [Shopping Brand Split](/free/shopping-brand-split) and [Zero-Sale Products](/free/zero-sale-products). Each of those does one report, in one account, in its own sheet. This one:

- puts all of them in **one sheet** and adds a **Summary** with the PMax share of account cost and **week-over-week** change per campaign, which no free script has;
- judges **every product** against your target (Hero, Sidekick, Zombie, No impressions), where Zero-Sale Products lists only products without sales, and finds **eligible products that never showed**;
- compares **asset groups** with the period before;
- runs in a **manager account** with one tab per client, an Overview, label and ID filters and a time guard, where the free scripts run in one account only (the free [MCC Overview](/free/mcc-overview-script) shows spend and pace per client, not Performance Max);
- has a **lead generation** mode.

How it differs from [Asset Performance](/free/asset-performance): that script is about sitelinks, callouts, snippets and images in all campaigns; this one does not look at single assets.

The paid leader is Mike Rhodes' PMax script, USD 199 for one account and USD 399 for the MCC version, paid once ([PMax script](https://mikerhodes.com.au/scripts/pmax), [all scripts](https://mikerhodes.com.au/scripts/)). His page lists channels, search categories, products ("which make money, which cost you, and which never get shown"), brand traffic, placements, the assets that get the spend, asset groups, a lead gen setting, a separate Demand Gen sheet, an AI report that uses your own OpenAI or Anthropic key, and a product list for Merchant Center. PMax Command Center matches the reports and adds the week-over-week view, red lines with an email, the Zombie threshold, brand matching that finds misspellings written apart, and search categories compared with the period before. It does not have a Demand Gen sheet, the AI report or the Merchant Center product list, and it shows asset groups but not single videos, images and headlines.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Channel split: `segments.ad_network_type` (SEARCH, SEARCH_PARTNERS, CONTENT, YOUTUBE, DISCOVER, GMAIL, MAPS, GOOGLE_TV, MIXED, GOOGLE_OWNED_CHANNELS) and `segments.ad_using_product_data` on `campaign` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Indicates whether an ad is using product data from a Google Merchant Center feed. This segment is only available for PMax campaigns" |
| Shopping is a format, not a channel | [About the channel performance report](https://support.google.com/google-ads/answer/16260130?hl=en) | "Ads that use product data, including Shopping ads across Google Search" |
| Channel data start date | [About the channel performance report](https://support.google.com/google-ads/answer/16260130?hl=en) | "Data is available from June 6, 2025 onwards." |
| `campaign_search_term_insight.category_label`, `.campaign_id`; metrics impressions, clicks, conversions, conversions_value | [campaign_search_term_insight, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_insight) | "An empty string denotes the catch-all category for search terms that didn't fit into another category." |
| `shopping_performance_view` covers Performance Max; `segments.product_item_id`, `.product_title`, `.product_brand`, `.product_type_l1` | [shopping_performance_view, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view) | "Provides Shopping campaign and Performance Max campaign statistics aggregated at several product dimension levels." |
| `shopping_product` with an equality filter on `shopping_product.campaign`; `.item_id`, `.title`, `.brand`, `.product_type_level1`, `.status` | [shopping_product, v26](https://developers.google.com/google-ads/api/fields/v26/shopping_product) | "Only products that are included by the specified campaign are returned." |
| `performance_max_placement_view.placement`, `.placement_type`, `.display_name`, `.target_url`; impressions is the only metric | [performance_max_placement_view, v26](https://developers.google.com/google-ads/api/fields/v26/performance_max_placement_view) | "Possible values for Performance Max placements are WEBSITE, MOBILE_APPLICATION, or YOUTUBE_VIDEO." |
| `asset_group.ad_strength`, `.primary_status`, `.status` | [asset_group, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group) | ad strength values "AVERAGE EXCELLENT GOOD NO_ADS PENDING POOR"; status "ENABLED PAUSED REMOVED" |
| `campaign_search_term_view.search_term` | [campaign_search_term_view, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "performance data, including cost metrics, for each individual search term" |
| Account total: `metrics.cost_micros` from `customer` | [customer, v26](https://developers.google.com/google-ads/api/fields/v26/customer) | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs" |
| `campaign.advertising_channel_type`, `campaign.status`, `campaign.resource_name` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| Manager account: `AdsManagerApp.accounts()`, `select(account)`, `withIds`, `withLimit`, `accountLabels()`, `AccountLabel.accounts()` | [AdsManagerApp](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp), [ManagedAccountSelector](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_managedaccountselector), [AccountLabel](https://developers.google.com/google-ads/scripts/docs/reference/adsmanagerapp/adsmanagerapp_accountlabel) | "Selects a ManagedAccount as the next account on which to operate."; "Returns the selector of all accounts to which the account label is applied." |
| Time guard: `AdsApp.getExecutionInfo().getRemainingTime()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns the remaining time in seconds the script is allowed to execute." |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader: Mike Rhodes' PMax script | [PMax script](https://mikerhodes.com.au/scripts/pmax) | read on 31 December 2026: channels, search categories, products, brand, placements, assets, asset groups, lead gen setting, Demand Gen sheet, AI report, Merchant Center product list |

All queries ran read-only on one real Google Ads account through the API (goodevas.de, 1 to 30 December 2026, the period the script uses with `DAYS = 30` on 31 December). The main query (campaign by day, Performance Max, enabled and paused, impressions above 0) returned **155 rows**: 6 campaigns, 3 enabled and 3 paused; no campaign has a row for 4 December. Its totals match the campaign report: 49,929.90 USD Performance Max, 81.8% of the account's 61,005.11. The channel, product, asset group, eligible product (pMax / DE 12, pMax / AT 27, pMax_Swedish-Wall_DE 3), search category and placement queries also ran and were accepted; `shopping_product` refuses `IN` on the campaign and needs one equality filter per campaign, as the script does. The placement read was narrowed to rows with 1,000 or more impressions per campaign to stay under the tool's row limit: kleinanzeigen.de had 421,663 impressions across 5 campaigns in those rows. The search category read for pMax / DE was the top 5 by impressions ("klettergerüst indoor": 96,392 impressions, 49.59 conversions). The full brand split was not added up, because the complete PMax search term list is larger than the tool returns in one read; the biggest brand term was "goodevas klettergerüst" in pMax / DE, 362.53 USD and 19.78 conversions.

Local test (mock of AdsApp, AdsManagerApp, SpreadsheetApp and MailApp, node), 8 runs, all checks pass. Single-account version: cases 1, 2, 4, 5 below, and run in a manager account → stops, nothing read, no sheet, no email. MCC version: cases 3 and 3b, and run in one account → stops, nothing read. Cases: (1) a healthy account → 7 tabs, nothing red, no email, buckets judged against the account ROAS of 5.03 (a product at 5.00 is a Sidekick, a 5.00 USD Zombie is not red); (2) the real goodevas.de rows above → the numbers quoted on this page and 1 email with 5 lines, paused campaigns not flagged for falling, rows without an item ID kept apart, the Brand tab explains an empty `BRAND_TERMS`; (3) a manager account with a label filter, a client without Performance Max, a client that throws an error, and a client reached with 60 seconds left → one tab for the good client, the empty and broken clients listed in the Overview (the broken one red), the late client skipped and named, an account with another label not read, brand split 500 of 1,010 (49.5%) with "good evas" counted as brand and "good gevas" not, 1 email; (3b) a label that does not exist → nothing read, said so in the Logs; (4) `LEAD_GEN = true` → CPA columns, no Products tab, no product queries; (5) no Performance Max data → "Nothing to report", no sheet. Not yet run inside Google Ads Scripts itself.
