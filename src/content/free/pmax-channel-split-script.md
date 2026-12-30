# PMax Channel Split: a free Google Ads script that shows where your Performance Max money goes, channel by channel

Performance Max spends one budget across Google Search, Shopping, Display, YouTube, Discover, Gmail and Maps, and for years the interface showed you one total. Google now reports Performance Max by channel, in the channel performance report and in the Google Ads API. This script puts that data in one Google Sheet: what each channel costs, what share of the budget it takes, and what it brings back in conversions, CPA and ROAS, for the whole account and for every campaign. It marks the channels that spend without converting.

- **What it shows:** for every Performance Max campaign (enabled or paused) over the last 30 days: cost, share of cost, impressions, clicks, conversions, share of conversions, conversion value, CPA and ROAS on each channel: Google Search, Search partners, Display, YouTube, Discover, Gmail, Maps (and Google TV when it has data).
- **Shopping:** Google does not report Shopping as a channel. It reports a format: "ads using product data" from Merchant Center. The script splits every channel by format (product data, video, both, or neither), so Shopping ads on Google Search are the line "Google Search > Product data".
- **What it highlights:** a channel of a campaign that spent 50 or more with 0 conversions.
- **What it changes:** nothing. It reads campaign stats, writes to a spreadsheet and, if you want, sends one short email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "PMax Channel Split" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a summary by email. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show each channel's share of cost and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-channel-split.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the short summary goes; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| DAYS | 30 | length of the period, ending yesterday |
| MIN_COST_NO_CONVERSIONS | 50 | flag a channel of a campaign that spent at least this much (account currency) in the period with 0 conversions |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Test"; empty = skip none |

`MIN_COST_NO_CONVERSIONS` is a **rule of thumb**, not a Google number: set it near what one conversion is allowed to cost you, so a channel is flagged once it has spent a full conversion's budget without one.

## What the sheet shows

- **Summary:** the whole account by channel: cost, share of cost, impressions, clicks, conversions, share of conversions, conversion value, CPA and ROAS, and a total line. Below it the same numbers by ad format across all channels: ads using product data (Shopping and other feed ads), product data with video, video, and other (text and image ads). At the bottom, how many channels are flagged.
- **Campaigns:** one line per campaign and channel, most expensive campaign first, with the same columns. The share of cost and share of conversions are of that campaign, so you see at a glance that a campaign puts, say, 3% of its money into Discover. Each campaign ends with an "All channels" line. Flagged lines are red, with "Spend, no conversions" in the Problem column.
- **Formats:** one line per campaign, channel and format, so you see how much of Google Search is Shopping (product data) and how much is text ads, and whether YouTube money goes to your own videos or to product ads.

On a real retail account (6 Performance Max campaigns, enabled and paused, 30 days) the Summary read: Google Search 96.3% of cost and 97.4% of conversions, Discover 1.5%, Search partners 1.1%, Display 0.8%, YouTube 0.3%, no Gmail spend; ads using product data took 72.4% of the cost and brought 78.8% of the conversions.

The email, when `EMAIL` is set and a channel is flagged, lists the flagged channels (up to 15, most expensive first) with their cost, share of the campaign, clicks and impressions, then each channel's share of cost, CPA and ROAS for the account, and links the sheet. No email when nothing is flagged; the Logs still show "OK".

## When a channel is flagged

1. **Check the size first.** A flagged channel with 1% of the campaign's cost is information, not an emergency. Performance Max tests channels and moves money to where it converts. Look at the share column before you act.
2. **Give it your conversion delay.** If your customers take two weeks to buy, a channel can look empty for the last two weeks of the period. Compare with the next weekly run before you decide.
3. **Find what runs there.** Open the Formats tab: product ads on YouTube are a different thing from your own video. Then open the campaign in Google Ads, Insights, channel performance report, and read the status column: Google lists there what limits a channel (for Maps, for example, a missing location asset).
4. **Act on the inputs, not the channel.** Performance Max has no switch for most channels. What you control is what it gets: a video of your own instead of one Google builds from images, better images for Display and Discover, brand exclusions, the product feed. If a channel keeps spending without results for weeks while the campaign misses its target, that is a reason to look at the campaign's assets and target, not just the channel.

## Limits

- **Channels are Google's.** The script reads Google's own channel data (`segments.ad_network_type`). It does not estimate. Values Google reports: Google Search, Search partners, Display, YouTube, Discover, Gmail, Maps, Google TV, plus "Cross-network" and an older "Google owned channels" value for history. On the test account Maps and Google TV had no data; they show up only when they do.
- **Shopping is a format, not a channel.** "Ads using product data" covers Shopping ads on Google Search, YouTube, Maps and Search partners, and other ads built from your Merchant Center feed. The Help page says feed formats on Gmail are not included yet.
- **Data starts on 6 June 2025.** Google's channel data does not go further back. With a very large `DAYS` the earliest part of the period is missing.
- **Recent conversions can still come in,** so the last days of the period look weaker than they will be.
- Only Performance Max campaigns that are enabled or paused; removed campaigns are left out. A campaign without data in the period is not listed.
- Conversions and value are the "Conversions" columns, the ones Smart Bidding uses.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Performance Max by channel: `segments.ad_network_type`, `segments.ad_using_product_data`, `segments.ad_using_video` on `campaign` | [Performance Max campaign level performance](https://developers.google.com/google-ads/api/performance-max/campaign-reporting) | "segment your campaign reports by segments.ad_network_type, segments.ad_using_product_data, and segments.ad_using_video" |
| `segments.ad_network_type` values SEARCH, SEARCH_PARTNERS, CONTENT, YOUTUBE, DISCOVER, GMAIL, MAPS, GOOGLE_TV, MIXED, GOOGLE_OWNED_CHANNELS | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments), [AdNetworkType enum, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/AdNetworkTypeEnum.AdNetworkType) | "CONTENT Display Network."; GOOGLE_OWNED_CHANNELS "will only be used for historical data" |
| `segments.ad_using_product_data` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Indicates whether an ad is using product data from a Google Merchant Center feed." |
| `segments.ad_using_video` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Indicates whether an ad is using a video asset." |
| Both format segments only on Performance Max, selectable with `campaign` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "This segment is only available for PMax campaigns" |
| `campaign.advertising_channel_type = PERFORMANCE_MAX`, `campaign.status`, `metrics.cost_micros`, `.impressions`, `.clicks`, `.conversions`, `.conversions_value` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| Channels in the Google Ads report, Shopping as a format | [About the channel performance report](https://support.google.com/google-ads/answer/16260130?hl=en) | "Ads that use product data, including Shopping ads across Google Search" |
| Earliest date | [About the channel performance report](https://support.google.com/google-ads/answer/16260130?hl=en) | "Data is available from June 6, 2025 onwards." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader: Mike Rhodes' PMax script | [Performance Max Script](https://mikerhodes.pages.dev/scripts/pmax), [free v28 on GitHub](https://github.com/agencysavvy/pmax) | free README: "where Google is showing your ads (shopping, display, video or search/other)" |

The script's query ran read-only on one real Google Ads account through the API (Performance Max, 30 November to 29 December 2026): 6 campaigns (3 enabled, 3 paused) with spend, on 5 channels: Google Search, Search partners, Display, YouTube, Discover; no Gmail, Maps or Google TV spend. The channel totals add up to the campaign totals (cost 51,361.76 USD). With the default limit of 50, three channels are flagged: pMax / DE on YouTube (82.04, 0 conversions), Pmax_SoftPlay_DE on Display (103.37) and pMax / DE / Max Conv on Display (65.52). The same numbers were reproduced independently by the kampaio dashboard check. Shopping shows as `ad_using_product_data = true` on SEARCH (for the biggest campaign 21,609.11 of 28,829.22 on Google Search). The status filter `IN ('ENABLED', 'PAUSED')` was run as well and accepted.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real rows of the 3 enabled campaigns (cost 39,652.42) with the limit set to 100 → three tabs, Google Search 96.7%, nothing red, no email; the same rows with the default limit of 50 → 1 red line and 1 email: pMax / DE on YouTube, cost 82.04 (0.3% of the campaign), 218 clicks, 0 conversions, while Discover of pMax / AT (1 conversion) is not flagged; Maps, Google TV and an unknown network value, booleans as text, a campaign with 0 cost, a name filter and no `EMAIL` → Maps flagged in the Logs, the unknown network kept under its own name, filtered campaign left out, empty share and ROAS for 0 cost, no email, no crash. A fourth run without any Performance Max data logs "Nothing to report" and writes no sheet. Not yet run inside Google Ads Scripts itself.
