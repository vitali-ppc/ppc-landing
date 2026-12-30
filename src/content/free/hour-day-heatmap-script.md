# Hour and Day Heatmap: a free Google Ads script that shows when your ads convert, by day of the week and hour

Google Ads can show you performance by day or by hour, but not both in one grid, and not over a long enough period to tell a pattern from noise. This script adds up the last 90 days by day of the week and hour of the day, writes a colored 7 x 24 grid for cost, clicks, conversions, conversion rate, CPA and ROAS to a Google Sheet, and lists the days and hours whose CPA or ROAS is far from the account average, with a bid adjustment you could set by hand.

- **What it shows:** one heatmap tab per metric (Cost, Clicks, Conversions, Conv. rate %, CPA, ROAS), Monday to Sunday down the side, hours 0 to 23 across, with totals per day and per hour. Green is better, red is worse; for Cost and Clicks, darker red means more.
- **What it suggests:** whole days, whole hours and single day-hour cells with at least 100 clicks whose CPA (or ROAS) is 30% or more worse or better than the account average, each with a suggested ad schedule bid adjustment between -30% and +30%.
- **What it warns about:** how much of your cost runs on Smart Bidding or Target impression share. Google does not use ad schedule bid adjustments there, so the suggestions only make sense for campaigns on Manual CPC.
- **What it changes:** nothing. It reads stats, writes to a spreadsheet and, if you want, sends one email. It never touches your ad schedules or bids.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Hour and Day Heatmap" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the suggestions by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the totals, the number of suggestions and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Monthly**. Patterns by hour change slowly; a weekly run mostly shows the same picture.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `hour-day-heatmap.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the suggestions go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 90 | how many days to add up, ending yesterday |
| METRIC | 'CPA' | what suggestions are based on: 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost) |
| MIN_CLICKS | 100 | a day, hour or cell needs at least this many clicks in the period to get a suggestion |
| GAP | 0.3 | suggest only when CPA or ROAS is at least 30% worse or better than the account average |
| MAX_ADJUSTMENT | 0.3 | never suggest more than +30% or less than -30% |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. 90 days gives each day-hour cell about 13 occurrences; fewer days make the grid noisy. The suggested adjustment is the square root of how far the cell is from the average, minus 1 (a cell with half the average CPA gets +41%, capped at +30%), the same softening the Brainlabs heatmap uses. Google allows ad schedule bid adjustments from -90% to +900%; the cap keeps the script's suggestions far inside that.

## What the sheet shows

- **Suggestions:** the account, period, time zone and currency; how much of the cost is in campaigns that ignore ad schedule adjustments; the account average CPA or ROAS. Then one line per suggestion, biggest adjustment first: day ("every day" for a whole hour), hour ("all hours" for a whole day), suggested adjustment, CPA or ROAS, clicks, cost, conversions, conversion value. If nothing passes the limits, one line says so.
- **CPA, ROAS, Conv. rate %, Conversions, Cost, Clicks:** a 7 x 24 grid each, with an "All hours" column and an "Every day" row. Cells without data stay empty and are not colored. CPA is green when low, ROAS, conversion rate and conversions are green when high.

Every run rewrites all tabs with the latest period.

## What the email shows

Sent only when there is at least one suggestion and `EMAIL` is set: the account average, the Smart Bidding share, the top 20 suggestions (day, hour, CPA or ROAS, better or worse, clicks, cost, suggested adjustment) and the sheet link. No email when nothing is far enough from the average; the Logs still show "OK".

## When you see a suggestion

1. **Check the bid strategy of the campaign first.** On Target CPA, Target ROAS, Maximize conversions, Maximize conversion value, Maximize clicks or Target impression share, Google does not use ad schedule bid adjustments. There the heatmap is information only. If an hour truly never converts, the only lever left is the ad schedule itself: not showing ads at that time.
2. **Prefer whole days and whole hours over single cells.** A "Tuesday 17:00" cell has far less data than "every day 17:00". Act on a cell only if its day or hour points the same way.
3. **Set the adjustment by hand on campaigns with Manual CPC:** Campaigns > Ad schedule, add the time block, then edit the bid adjustment. Google Ads allows a limited number of time blocks per day, so group neighbouring hours with the same sign.
4. **Night hours with high CPA:** check whether they bring conversions later (people who click at night and buy the next morning count on the click date). Lowering bids at night can cost daytime conversions.
5. **Run it again a month later** and compare: a real pattern stays; noise moves to other cells.

## Limits

- Hours and days are those Google Ads reports. Ad schedules run in the account's time zone, and the sheet shows the account time zone in its header; we did not find a Google API page that states the time zone of `segments.hour`, so compare one day with the Hour of day report in the interface if it matters.
- The heatmap adds up all campaigns that passed the filters. Campaigns with very different CPAs (Brand and generic, for example) mix; use the name filters to look at one group at a time.
- Conversions are counted on the click date, so the last days of the period can still grow. That makes no hour look better or worse, but it lowers totals slightly.
- With `METRIC = 'CPA'`, a cell with 100+ clicks and no conversions gets the full -30%. With `METRIC = 'ROAS'`, a cell with no conversion value gets it too.
- No smoothing between neighbouring hours: the grid shows the real numbers. `MIN_CLICKS` is what keeps thin cells out of the suggestions.
- Bid strategy is read per campaign as it is today. A campaign that switched strategy during the period is counted under the current one.
- Performance Max, Shopping and Display are included in the totals. Their bid strategies (Maximize conversion value, Target ROAS) ignore ad schedule bid adjustments, and the warning line counts them.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `segments.hour` on `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Hour of day as a number between 0 and 23, inclusive." |
| `segments.day_of_week` on `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Day of the week, for example, MONDAY." Values MONDAY to SUNDAY, UNKNOWN, UNSPECIFIED |
| `campaign.bidding_strategy_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Output only. The type of bidding strategy." Values include MANUAL_CPC, TARGET_CPA, TARGET_ROAS, TARGET_SPEND |
| `metrics.clicks`, `metrics.cost_micros`, `metrics.impressions` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `metrics.conversions`, `metrics.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "This only includes conversion actions which include_in_conversions_metric attribute is set to true." |
| Smart Bidding and Target impression share do not use ad schedule bid adjustments | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | "Smart Bidding strategies don't use your manual bid adjustments (for example, +20% on Saturdays)"; the table shows no ad scheduling adjustment for Maximize clicks, Target Impression Share, Target CPA, Target ROAS, Maximize Conversions, Maximize Conversion Value |
| Ad schedule bid adjustment range | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | Ad scheduling: "Range -90% to +900%" |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `newConditionalFormatRule`, `setGradientMinpoint`, `setGradientMidpointWithValue`, `setGradientMaxpoint`, `setRanges` | [ConditionalFormatRuleBuilder](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder) | "Clears the conditional format rule's gradient minpoint value, and instead uses the minimum value in the rule's ranges." |
| `Sheet.setConditionalFormatRules(rules)` | [Sheet](https://developers.google.com/apps-script/reference/spreadsheet/sheet) | "Replaces all currently existing conditional format rules in the sheet with the input rules." |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Time zone of `segments.hour` | not found | the API field pages fetched on 2026-12-30 do not state it; the "About ad scheduling" Help page did not load its text for an automated fetch |

The same query ran read-only on one real Google Ads account through the API (1 October to 29 December 2026): 3,206 rows in 24 campaigns, 142,295 clicks, cost 144,293.70, 4,230.25 conversions, all 168 day-hour cells filled. Every campaign was on Maximize conversion value, Maximize conversions, Target ROAS or Target impression share, so on that account the suggestions are information only.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the same performance in every hour → all 7 tabs written, no suggestion, no email; the real account's 3,206 rows → account CPA 34.11 matching the API totals, 29 suggestions all with 100+ clicks, a 30%+ gap and within ±30% (Tuesday 17:00 CPA 18.55 → +30%, every day 21:00 CPA 109.07 → -30%), 1 email, and "100% of cost" flagged as Smart Bidding or Target impression share; ROAS mode on a Manual CPC campaign with filters and no email → a Saturday 02:00 cell with almost no value gets -30%, a Sunday 10:00 cell with 4x the value gets +30%, a Brand campaign and a row with an unknown day left out, 0% Smart Bidding share, no email. Not yet run inside Google Ads Scripts itself.
