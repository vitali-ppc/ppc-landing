# Device Performance: a free Google Ads script that shows how each campaign does on mobile, computers and tablets

The Devices report in Google Ads shows the numbers, but it does not compare each device with its own campaign, and it does not tell you whether your bid strategy even uses a device bid adjustment. This script splits the last 30 days of every enabled campaign by device, writes cost, conversions, CPA, ROAS and share of cost to a Google Sheet, and lists the devices whose CPA or ROAS is far from their campaign's average, with a device bid adjustment you could set by hand.

- **What it shows:** per campaign and device (mobile, computers, tablets, TV screens, other): cost, share of the campaign's cost, clicks, conversions, conversion value, CPA, ROAS, conversion rate and the gap to the campaign average. A Summary tab adds the whole account up by device.
- **What it suggests:** mobile, computers and tablets with at least 100 clicks whose CPA (or ROAS) is 20% or more worse or better than their campaign's average, each with the current device adjustment and a suggested one, moved by at most 30% in one step.
- **What it warns about:** whether your bid strategy uses the suggestion. On Manual CPC and Maximize clicks it does. On Target CPA it changes the CPA target for that device. Target ROAS, Maximize conversions, Maximize conversion value and Target impression share use only -100%. Performance Max has no device bid adjustments at all.
- **What it changes:** nothing. It reads stats and current device adjustments, writes to a spreadsheet and, if you want, sends one email. It never touches bids.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Device Performance" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the suggestions by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show the totals, the number of suggestions and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Monthly** (or **Weekly**). Device patterns change slowly; a daily run mostly shows the same picture.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `device-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the suggestions go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| METRIC | 'CPA' | what suggestions are based on: 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost) |
| MIN_CLICKS | 100 | a device needs at least this many clicks in a campaign to get a suggestion |
| GAP | 0.2 | suggest only when the device is at least 20% worse or better than its campaign average |
| MAX_ADJUSTMENT | 0.3 | never move the adjustment by more than 30% up or down in one step |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. The suggested step is the square root of how far the device is from the campaign average (a device with half the campaign CPA gets x1.41, capped at x1.30), applied on top of the adjustment the device already has: a computer at +20% that deserves a full step up goes to +56%. A device with 100+ clicks and no conversions gets the full step down. Google allows device adjustments from -100% to +900%; the script never suggests -100%, that call is yours.

## What the sheet shows

- **Summary:** the account, period and currency; how much of the cost is in campaigns that do not use device adjustments (except -100%) or cannot have them; the account average CPA or ROAS. Then one line per device: cost, share of cost, clicks, conversions, conversion value, CPA, ROAS, conversion rate and the gap to the account average, plus a Total line.
- **Campaigns:** one line per campaign and device, most expensive campaign first: campaign type, bid strategy, what that bid strategy does with a device adjustment, device, current adjustment ("none" if it is not set), cost, share of the campaign's cost, clicks, conversions, conversion value, CPA, ROAS, conversion rate and the gap to the campaign average. A positive gap is better than the campaign, a negative one worse, for CPA and ROAS alike.
- **Suggestions:** the suggestions you can apply first, then the ones that are information only. Each line: campaign, device, bid strategy, "Can you apply it?", current and suggested adjustment, the device's and the campaign's CPA or ROAS, the gap, clicks, cost, conversions. If nothing passes the limits, one line says so.

Every run rewrites all three tabs with the latest period.

## What the email shows

Sent only when there is at least one suggestion and `EMAIL` is set. The subject says how many you can apply and how many are information only. The body has the share of cost in campaigns that ignore device adjustments, then the top 20 suggestions: campaign, device, CPA or ROAS against the campaign, clicks, cost, current and suggested adjustment, and "[information only: ...]" where your bid strategy or campaign type will not use it. No email when nothing is far enough from the average; the Logs still show "OK".

## When you see a suggestion

1. **Read "Can you apply it?" first.** "Yes" (Manual CPC, Maximize clicks): set the adjustment in the Devices table of the campaign, column Bid adj. "Yes, as a change to the CPA target" (Target CPA): +40% on mobile with a 10 target means a mobile target of 14, so a better device gets more room. "Only -100% is used": the numbers are information; the only lever is stopping the device altogether. "Not available in this campaign type": Performance Max decides devices itself.
2. **A device much worse on a Smart Bidding campaign:** do not reach for -100% because of one month. Check what the device does after the click first: the landing page on a phone, the checkout, page speed. A device that converts badly often has a site problem, not a bid problem.
3. **Apply in small steps and wait.** Change one campaign, give it the next period, run the script again. If the gap closes, go on; if conversions drop, step back.
4. **Mobile with low CPA but few conversions in the report:** people often look on the phone and buy later on a computer. Cutting mobile can cost conversions that show up under computers.
5. **TV screens and other devices** are listed in the sheet but never get a suggestion; Google's Help names device adjustments only for computers, tablets and mobile devices.

## Limits

- The campaign average includes every device, also TV screens. For campaigns where one device is almost all the cost, the average is nearly that device, so the other devices look further off than they are.
- Device adjustments are read at campaign level. An ad group can have its own adjustment for the same device, and then Google uses that one; the script does not read ad group adjustments.
- The API returns a device adjustment that is not set as 0, the same number it uses for -100%. A device with impressions in the period cannot be at -100%, so the script shows such a 0 as "none". A device you excluded with -100% has no impressions and is not in the sheet at all.
- Conversions are counted on the click date, so the last days of the period can still grow. That lowers totals slightly, the same way for every device.
- Bid strategy is read per campaign as it is today. A campaign that switched strategy during the period is labelled with the current one.
- Only enabled campaigns with impressions in the period. A campaign whose name filter does not match is not counted in the Summary either.
- With `METRIC = 'CPA'`, a campaign without conversions has no average and gets no suggestions. With `METRIC = 'ROAS'`, the same goes for a campaign without conversion value.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `segments.device` on `campaign` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Device to which metrics apply." Values CONNECTED_TV, DESKTOP, MOBILE, OTHER, TABLET, UNKNOWN, UNSPECIFIED |
| `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." Values include PERFORMANCE_MAX, SEARCH, SHOPPING, SMART, MULTI_CHANNEL |
| `campaign.bidding_strategy_type`, `campaign.status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The status of the campaign." Values ENABLED, PAUSED, REMOVED |
| `metrics.impressions`, `metrics.clicks`, `metrics.cost_micros` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | cost is "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| `metrics.conversions`, `metrics.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "If you use conversion-based bidding, your bid strategies will optimize for these conversions." |
| `campaign_criterion.bid_modifier` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "The modifier must be in the range: 0.1 - 10.0." and "Use 0 to opt out of a Device type." |
| `campaign_criterion.device.type`, `campaign_criterion.type` = DEVICE | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "Type of the device." Same device values as `segments.device` |
| Device adjustments: which devices, range | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | "computers, tablets, or mobile devices"; Range "-100% to +900%" |
| Bid strategies and device adjustments | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | table for automated strategies, row Device: Maximize clicks supported; Target Impression Share, Target ROAS, Maximize Conversions, Maximize Conversion Value "-100% only"; Target CPA supported, "Treated as a target adjustment" |
| No device adjustments in Performance Max, Smart and App campaigns | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | eligibility table: Performance Max campaign, Smart Campaign and App Campaign have "-" under Device |
| Ad group adjustment wins over campaign | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | "the ad group bid adjustment will be used to determine your bid" |
| Target CPA: device adjustment changes the target | [About Target CPA bidding](https://support.google.com/google-ads/answer/6268632?hl=en) | "your bid adjustments for Target CPA modify the value of your CPA target, rather than the bids themselves" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

Both queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026): the stats query returned 21 rows in 6 enabled campaigns (4 devices in Performance Max including TV screens, 3 in Search and Shopping), cost 40,887.02 and 1,000.17 conversions; the adjustments query returned 21 device rows, every `bid_modifier` 0 although all those devices had impressions, which is why the script reads 0 as "not set". Every campaign was on Performance Max, Maximize conversion value or Target impression share, so on that account every suggestion is information only.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): a Manual CPC campaign with mobile and computers within 20% of the average and a thin tablet under 100 clicks → 3 tabs written, current adjustment +10% read, no suggestion, no email; the real account's 21 rows → totals matching the API, 5 suggestions all marked information only (Brand / DE computers CPA 7.64 against 26.05, "Only -100% is used"; pMax / AT computers CPA 118.81 against 67.03, "Not available in this campaign type"), TV screens and the Shopping campaign without conversions left out, 1 email; ROAS mode with filters and no email → mobile with 300 clicks and no value goes from none to -30%, computers at +20% with a ROAS 2.3x the campaign go to +56%, a Target CPA tablet gets "Yes, as a change to the CPA target", a TV screen with 500 clicks gets no suggestion, a Brand campaign and an unknown device row left out, no email. Not yet run inside Google Ads Scripts itself.
