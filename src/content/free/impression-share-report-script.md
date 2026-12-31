# Impression Share Report: a free Google Ads script that shows week by week whether your campaigns lose impressions to budget or to rank

Impression share tells you how many of the impressions you could have had you actually got. The two "lost" columns tell you why you missed the rest: the budget ran out, or your Ad Rank was too low. They point to opposite fixes, more money in one case, better bids, targets or ads in the other, and a single date range in the campaigns view does not show whether the loss is new or getting worse. This script writes the last 8 full weeks of every enabled Search, Shopping and Performance Max campaign to a Google Sheet, side by side with cost, conversions, CPA and ROAS, and flags the campaigns where the loss costs you.

- **What it shows:** per campaign and week (Monday to Sunday): Search impression share, Search lost IS (budget), Search lost IS (rank), Search top IS and Search absolute top IS, with cost, conversions, conversion value, CPA and ROAS. A Trend tab puts the budget loss and the rank loss of every campaign across the weeks, ready for a chart.
- **What it flags (last full week):** lost to budget 20% or more while the campaign's CPA or ROAS is good (money left on the table), and lost to rank 30% or more (bids, targets or ad quality). A loss 10 points above the campaign's earlier weeks is marked "getting worse".
- **What "good" means:** your own CPA or ROAS in `TARGET`, or by default the average of all listed campaigns over the 8 weeks.
- **What it changes:** nothing. It reads campaign stats, writes to a spreadsheet and, if you want, sends one email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from the other scripts that mention impression share: [Account Summary Report](/free/account-summary-report-script) shows one number, the account's search impression share for yesterday and the last weeks, and tells you to look at the lost columns yourself when it drops. [Device Performance](/free/device-performance-script) and [Location Performance](/free/location-performance-script) split cost and conversions by device and place and do not use impression share at all. This is the only one that splits the loss into budget and rank, per campaign, over time. [Smart Bidding Without Target](/free/smart-bidding-without-target-script) measures budget use of Maximize conversions campaigns by spend, because the budget column does not fit them (see Limits).

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Impression Share Report" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flags by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now. Choose `METRIC` ('CPA' or 'ROAS') and, if you have one, your `TARGET`.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns were saved, what counts as a good CPA or ROAS, and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly**, on a Monday or later: the last full week ends on Sunday.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `impression-share-report.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flags go; several addresses separated by commas; empty = sheet and Logs only |
| WEEKS | 8 | how many full weeks (Monday to Sunday) to show, the last one ending last Sunday |
| METRIC | 'CPA' | what "good" means for the budget flag: 'CPA' (cost / conversions) or 'ROAS' (conversion value / cost) |
| TARGET | 0 | your CPA (account currency) or ROAS in % (for example 400) that counts as good; 0 = the average of all listed campaigns over the weeks |
| BUDGET_LOST_PCT | 20 | flag "lost to budget" when last week's Search lost IS (budget) is at least this % and the CPA or ROAS is good |
| RANK_LOST_PCT | 30 | flag "lost to rank" when last week's Search lost IS (rank) is at least this % |
| RISE_POINTS | 10 | mark "getting worse" when last week is this many points above the average of the earlier weeks |
| INCLUDE_PMAX | true | `false` = Search and Shopping only |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Google does not say how much lost impression share is too much. 20% to budget means one auction in five was lost only because the money ran out; 30% to rank is set higher because some rank loss is normal on broad traffic you would not want at any price. The CPA or ROAS used for "good" covers all weeks, not only the last one, so one weak week does not decide it. "Little loss" in the sheet means budget and rank together under 10%, also a rule of thumb.

## What the sheet shows

- **Summary:** one line per campaign, most expensive first: type, bid strategy, cost, conversions, conversion value, CPA and ROAS over all weeks, "Good CPA?" (or ROAS), last week's Search IS, lost to budget and lost to rank, each loss next to the average of the earlier weeks, what the campaign loses more to (budget, rank or little loss), the flag, and a note ("budget loss getting worse", or that Google does not recommend the budget column with this bid strategy). The last line says the period and what counted as good.
- **Weekly:** one line per campaign and week: cost, conversions, conversion value, CPA, ROAS, Search IS, lost IS (budget), lost IS (rank), top IS and absolute top IS.
- **Trend:** campaigns down, weeks across, two blocks: lost to budget, then lost to rank. Select a block and insert a line chart to see the weeks.

Shares are written in %. Google caps them: Search IS and top IS below 10% come back as 0.0999 and are written as "<10"; lost IS above 90% comes back as 0.9001 and is written as ">90", a range rather than a false exact number. An empty cell means Google gave no value. Every run rewrites all three tabs with the latest weeks; Google Ads keeps the history, so nothing is lost.

## What the email shows

Sent only when at least one campaign is flagged and `EMAIL` is set. The subject says how many campaigns lost to budget and how many to rank. For each flagged campaign: the flag, type and bid strategy, last week's Search IS, lost to budget and lost to rank with the average of the earlier weeks, "getting worse" where it applies, and cost, conversions, CPA and ROAS over all weeks. At the bottom, Google's definitions of the two lost columns and the sheet link. No email when nothing is flagged; the Logs still show "OK".

## When you get an alert

1. **Lost to budget with a good CPA or ROAS:** the campaign turns away auctions it would win, at a price you are happy with. Raise the budget in steps (for example 20% at a time) and watch CPA or ROAS for a week or two: the extra impressions are often a little more expensive than the ones you already get. If the account budget is fixed, move money from a campaign that is not limited and has a worse CPA or ROAS.
2. **Lost to budget with a bad CPA or ROAS:** not flagged on purpose. More budget would buy more of the same. Fix the campaign first (search terms, targets, feed), or lower bids or the target so the same budget buys cheaper clicks.
3. **Lost to rank:** your Ad Rank was too low in those auctions. On Manual CPC or Maximize clicks, look at bids and the Quality Score of the keywords that matter. On Target CPA or Target ROAS, a strict target is a common cause: the system skips auctions it cannot win at that price. On Performance Max, check the target and the asset groups and feed. Some rank loss is fine: not every auction is worth winning.
4. **Getting worse:** compare with what changed in that week (a lower bid or target, a new competitor in auction insights, a budget change). On real data a budget raise showed up like this: budget loss fell from 64% to 10% in one week and rank loss rose from 18% to 53%, so the campaign moved from one limit to the other.

## Limits

- Lost IS (budget) is not flagged for Maximize conversions and Maximize conversion value. Google: "We don't recommend using the impression share 'Lost IS (budget)' column in Google Ads with Maximize conversions because the column is incompatible with the bid strategy." These strategies are built to spend the full budget, so the column says little about them. The sheet still shows the number with a note; use the budget simulator, or the Smart Bidding Without Target script, which measures spend against the budget. Rank loss is flagged for every strategy.
- Performance Max impression share counts Search and Shopping impressions together, per Google's Help, not Display, YouTube or Gmail. The API returns 0 for top and absolute top impression share on Performance Max; the sheet leaves those cells empty instead of showing 0%.
- Impression share is an estimate. Google says small changes over time do not necessarily need action; one week is a short window for a small campaign.
- "Earlier weeks average" is a simple mean of the weekly shares, not weighted by eligible impressions (Google does not report those). Capped weeks count as 9.99% and 90.01%.
- Search partners are not in impression share, so a campaign that gets much of its traffic there looks less covered than it is.
- Conversions are counted on the click date, so CPA and ROAS of the last days still change a little.
- Only enabled campaigns with data in the period, and only Search, Shopping and Performance Max. Display, Video and Demand Gen use other impression share columns.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| What impression share is | [About impression share](https://support.google.com/google-ads/answer/2497703?hl=en) | "Impression share = impressions / total eligible impressions" |
| Small changes need not mean action | [About impression share](https://support.google.com/google-ads/answer/2497703?hl=en) | "Small fluctuations over time don't necessarily indicate that action is needed." |
| Performance Max impression share | [About impression share](https://support.google.com/google-ads/answer/2497703?hl=en) | "calculated using both Search and Shopping impressions" |
| Search partners not included | [About impression share](https://support.google.com/google-ads/answer/2497703?hl=en) | "won't be included in impression share data" |
| Search lost IS (budget) | [Get impression share data](https://support.google.com/google-ads/answer/7103314?hl=en) | "The percentage of time that your ads weren't shown on the Search Network due to insufficient budget." |
| Search lost IS (rank) | [Get impression share data](https://support.google.com/google-ads/answer/7103314?hl=en) | "due to poor Ad Rank in the auction" |
| Top and absolute top IS | [About top and absolute top metrics](https://support.google.com/google-ads/answer/7501826?hl=en) | "help you understand the opportunity for your ads to improve triggering among top ads or in the very first position" |
| Lost IS (budget) and Maximize conversions | [About Maximize conversions bidding](https://support.google.com/google-ads/answer/7381968?hl=en) | "the column is incompatible with the bid strategy" |
| `metrics.search_impression_share` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Any value below 0.1 is reported as 0.0999." |
| `metrics.search_budget_lost_impression_share` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "reported in the range of 0 to 0.9. Any value above 0.9 is reported as 0.9001." |
| `metrics.search_rank_lost_impression_share` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "impressions on the Search Network that your ads didn't receive due to poor Ad Rank" (same 0.9001 cap) |
| `metrics.search_top_impression_share` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "reported in the range of 0.1 to 1. Any value below 0.1 is reported as 0.0999." |
| `metrics.search_absolute_top_impression_share` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "shown in the absolute top position (Position 1)" |
| `segments.week` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "Week as defined as Monday through Sunday, and represented by the date of Monday." |
| `campaign.advertising_channel_type`, `campaign.bidding_strategy_type`, `campaign.status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| Channel numbers SEARCH 2, SHOPPING 4, PERFORMANCE_MAX 10 (fallback only) | AdvertisingChannelType, v26 proto on github.com/googleapis | `PERFORMANCE_MAX = 10;` |
| `metrics.cost_micros`, `metrics.conversions`, `metrics.conversions_value`, `segments.date BETWEEN` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign), [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The query ran read-only on a real Google Ads account through the API (December 2026), exactly as the script sends it, for the 8 weeks 2 November to 27 December. It returned 40 rows (one per campaign and week) for 5 enabled campaigns: 3 Performance Max and 2 Search, no Shopping; cost 61,580.92 USD and 2,070.13 conversions, an average CPA of 29.75 USD. All three Performance Max campaigns returned Search IS, lost IS (budget) and lost IS (rank), and 0 for top and absolute top IS in all 24 of their rows. The two Search brand campaigns on Target impression share had 97.4% and 99.2% Search IS in the last week. pMax / AT lost 10.4% to budget and 53.1% to rank in the week of 21 December, against an average of 64.3% and 18.4% in the 7 weeks before; pMax / DE lost 30.4% to rank. No value on that account was capped at 0.0999 or 0.9001.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real data with only the two brand campaigns → 16 weekly rows saved, no email, "OK" in the Logs; the real data as it is → 1 email with 2 campaigns lost to rank, pMax / AT (53.1% against 18.4%, "getting worse") and pMax / DE (30.4%), pMax_Swedish-Wall_DE at 29.4% not flagged, its 23.4% budget loss not judged because it runs Maximize conversion value, Performance Max top IS left empty; an edge set with numeric enums: a Shopping campaign on Manual CPC with a ROAS of 800% against a target of 400%, capped at 0.0999 and 0.9001 last week → flagged "lost to budget", shown as <10% and >90%, "getting worse", a Search campaign with 40% rank loss flagged, and one without data last week listed as "no data last week" and not flagged; plus an empty account with `INCLUDE_PMAX = false` → nothing saved. Not yet run inside Google Ads Scripts itself.
