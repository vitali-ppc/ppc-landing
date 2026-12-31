# New vs Returning Customers: a free Google Ads script that shows how many of each campaign's conversions come from new customers

A campaign with a great ROAS can be selling mostly to people who already buy from you. Google Ads has a "New vs. returning customers" segment that splits conversions by customer type, but you have to add it to each table by hand, it shows nothing per new customer, and a campaign with no data looks the same as a campaign with no new customers. This script splits the last 30 days of every campaign into new, returning and Unknown, writes the share of new customers and the cost per new-customer conversion to a Google Sheet, and says plainly where Google has no data.

- **What it shows:** per campaign: cost, conversions, conversion value, conversions and value from new customers, from returning customers and Unknown, the share of conversions Google could label, the share of new customers among the labelled ones, cost per conversion and cost per new-customer conversion. A Summary tab adds the account up.
- **What it flags:** campaigns where returning customers bring at least 30% of the labelled conversions (with at least 10 labelled conversions). That is where a high ROAS may come from existing customers.
- **What it never does:** show "0 new customers" when Google simply has no data. A campaign with all conversions Unknown gets "no data"; one with under 50% labelled gets no share of new customers. Cost is never split by customer type: Google does not do that in this segment, and a guessed split would be invented data.
- **What it changes:** nothing. It reads stats, writes to a spreadsheet and, if you want, sends one email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from our other scripts: [Account Summary Report](/free/account-summary-report-script) and the campaign reports count all conversions together. This is the only one that splits them by customer type.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "New vs Returning Customers" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flags by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns were read, the share of Unknown conversions (or "No new vs returning data" if Google has none), the number of flags and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly** or **Monthly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `new-vs-returning-customers.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flags go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| MIN_LABELLED | 0.5 | a campaign needs at least this share of its conversions labelled new or returning to get a share of new customers and a cost per new-customer conversion |
| RETURNING_ALERT | 0.3 | flag when returning customers bring at least this share of the labelled conversions |
| MIN_CONVERSIONS | 10 | a campaign needs at least this many labelled conversions to be flagged |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Enabled and paused campaigns are read if they spent money or got conversions in the period, because a campaign paused last week still has this month's customers.

## When Google has new vs returning data

The segment is not filled for every account. From Google's Help:

- It is reporting for the **customer acquisition goal** (customer lifecycle goals). "Lifecycle goal reporting is limited to purchase conversions"; other conversions are not split.
- Data starts when the goal is active: "Lifecycle goal reporting is only provided post lifecycle goal activation as reporting data isn't available retroactively."
- Google tells new from existing customers through your **customer lists** (Customer Match, conversion-based lists, GA4 audiences, remarketing lists), through the **new_customer value in your conversion tag**, or by itself: it "can automatically create an audience list based on up to the last 540 days of campaign activity and tracked purchases", if you already track Google Ads purchase conversions.
- The goal works in Search, Performance Max, Shopping and Demand Gen campaigns.
- **Unknown** is "conversions and conversion value from customers we can't report about": people Google cannot identify (for example measurement limits on iOS), policy reasons, and every conversion when no goal is set up.

So with no setup, most or all conversions are Unknown. The script then writes "No new vs returning data: all N conversions are Unknown. This does NOT mean 0 new customers." at the top of both tabs and sends no email.

## What the sheet shows

- **Summary:** account, period and currency; the share of Unknown (or the "no data" line); conversions and value from new customers (new with high lifetime value included), returning customers and Unknown, with their shares; then, for the campaigns with enough labelled conversions only, the share of new customers, cost per new-customer conversion and cost per conversion.
- **By campaign:** one line per campaign, most expensive first: type, status, bid strategy, cost, conversions, value, new, returning and Unknown conversions, labelled share, share of new among labelled, value from new and returning, cost per conversion, cost per new-customer conversion and a status: "OK", "Returning 47% of labelled", "Mostly Unknown (72%): share of new not shown", "All Unknown: no new vs returning data (not 0 new customers)" or "No conversions".

**Cost per new-customer conversion = all of the campaign's cost / its new-customer conversions.** It is higher than what one new customer "costs" if the campaign also sold to returning ones. It is not Google's CAC column: Google's CAC uses "the ad spend allocated to new customers", and that allocation cannot be read together with this segment through the API.

Every run rewrites both tabs with the latest period.

## What the email shows

Sent only when at least one campaign is flagged and `EMAIL` is set. The subject says how many campaigns are mostly returning customers. The body lists up to 20: returning, new and Unknown conversions, the share of returning, cost and cost per new-customer conversion. No email when nothing is flagged or when there is no data; the Logs say which.

## When a campaign is flagged

1. **Check what the campaign is for.** Brand and remarketing campaigns are supposed to reach people who know you. A high returning share there is normal; judge them by a separate target.
2. **Look at ROAS again with this in mind.** If half the conversions are returning customers, some of them would likely have bought anyway. A prospecting campaign with a lower ROAS but mostly new customers may be worth more for growth.
3. **Use the goal if you want new customers.** In a campaign that supports it, the customer acquisition goal can "Bid higher for new customers than existing ones" (Target ROAS, Maximize conversion value) or "Only bid for new customers" (also Maximize conversions and Target CPA).
4. **Make the data better before you decide.** Upload or verify your customer lists, or send the new_customer value in your tag. Google says to verify existing customer lists "so that Google's new customer detection is as accurate as possible."
5. **Change one thing, then compare.** Run the script again after a month and compare the share of new customers and the cost per new-customer conversion, not only ROAS.

## Limits

- Google fills the segment only for purchase conversions after a customer acquisition goal is active, and not for earlier dates. Lead and sign-up accounts will see Unknown.
- Cost cannot be selected with this segment (the API lists only conversion metrics as compatible), so cost comes from a second query per campaign. The script does not divide cost between new and returning customers.
- Unknown = the campaign's conversions minus those labelled new or returning, so the three always add up to the campaign total.
- NEW_AND_HIGH_LTV (new customer with high lifetime value) is counted as new.
- "Returning" can mean different things per conversion type; Google: "Definition of returning differs among conversion types, such as a second store visit versus a second online purchase."
- Conversions are counted on the click date, so the last days of the period can still grow.
- Campaigns are read at campaign level only; ad group, asset group and product splits are not in the sheet.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `segments.new_versus_returning_customers` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "This is for segmenting conversions by whether the user is a new customer or a returning customer. This segmentation is typically used to measure the impact of customer acquisition goal." Values NEW, NEW_AND_HIGH_LTV, RETURNING, UNKNOWN, UNSPECIFIED. Resources: ad_group, ad_group_ad, asset_group, campaign, customer, keyword_view, location_interest_view, location_view, targeting_expansion_view |
| No cost with the segment | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | metrics selectable with it are conversion metrics only (all_conversions, conversions, conversions_value, new_customer_lifetime_value, value_per_conversion and others); metrics.cost_micros is not in the list |
| Enum meaning | [ConvertingUserPriorEngagementTypeAndLtvBucket, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ConvertingUserPriorEngagementTypeAndLtvBucketEnum.ConvertingUserPriorEngagementTypeAndLtvBucket) | "NEW Converting user is new to the advertiser."; "RETURNING Converting user is returning to the advertiser. Definition of returning differs among conversion types"; "UNKNOWN The value is unknown in this version." |
| `metrics.conversions`, `metrics.conversions_value`, `metrics.cost_micros` | [metrics fields, v26](https://developers.google.com/google-ads/api/fields/v26/metrics) | "The number of conversions. This only includes conversion actions which include_in_conversions_metric attribute is set to true."; cost is "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `metrics.new_customer_lifetime_value` (not used) | [metrics fields, v26](https://developers.google.com/google-ads/api/fields/v26/metrics) | "New customers' lifetime conversion value." It came back 0 on every row of the test account, so the script leaves it out |
| `campaign.*` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | same fields as our other scripts |
| Segment in the Google Ads UI, purchase only, no back data, Unknown, CAC | [Measure your lifecycle goals campaigns](https://support.google.com/google-ads/answer/15597581?hl=en) | "add the "New vs. returning customers" segment to your table by clicking Segment"; "Lifecycle goal reporting is limited to purchase conversions"; "reporting data isn't available retroactively"; CAC is "The ad spend allocated to new customers divided by the total of unique new customers acquired through a campaign." |
| How Google detects new customers | [How customer lifecycle goals detect customer segments](https://support.google.com/google-ads/answer/14005876?hl=en) | "designate audience lists via Customer Match"; Google "can automatically create an audience list based on up to the last 540 days of campaign activity and tracked purchases" |
| Campaign types and bid strategies of the goal | [About customer lifecycle goals](https://support.google.com/google-ads/answer/12080169?hl=en) | Search, Performance Max, Shopping and Demand Gen; "Bid higher for new customers than existing ones"; "Only bid for new customers" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

Both queries ran read-only on one real Google Ads account through the API, with the same filters as the script (enabled and paused campaigns, 1 to 30 December 2026; the cost query with cost above 0): 20 campaigns in the cost query, 27 rows in the segment query, cost 61,003.93, 1,306.27 conversions. Not everything was Unknown: new customers 1,048.76 conversions (80%), returning 87.72 (7%), Unknown 169.80 (13%). The labels sat almost only in Performance Max, where the account has the customer acquisition goal attached: pMax / DE 669.36 new and 52.40 returning, 0 Unknown, 93% new, cost per new-customer conversion 43.52. Search (Brand / DE, Brand / AT) and Shopping were mostly or all Unknown: Shopping DE 72% Unknown, Brand / AT 12 conversions all Unknown. No NEW_AND_HIGH_LTV row came back. Per campaign, the segment rows added up to the campaign's conversions (pMax / DE 721.76, Shopping DE 75.61).

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real account's rows → totals above, 5 campaigns with enough labelled conversions (all Performance Max, 92% new, cost per new-customer conversion 46.93), Search and Shopping marked "Mostly Unknown" or "All Unknown" with "no data" instead of 0, 7 campaigns with cost and no conversions listed, no flag at 30%, no email; a remarketing campaign with 45 returning and 50 new conversions → flagged at 47% returning, cost per new-customer conversion 2000 / 50 = 40, NEW_AND_HIGH_LTV counted as new, a Brand campaign with 70% Unknown not flagged although 67% of its few labelled conversions were returning, 1 email; an account with every conversion UNKNOWN or UNSPECIFIED, a campaign with conversions but no cost and a name filter → "No new vs returning data: all 52 conversions are Unknown. This does NOT mean 0 new customers." on both tabs, "no data" in the new and returning columns, Brand filtered out, no email. Not yet run inside Google Ads Scripts itself.
