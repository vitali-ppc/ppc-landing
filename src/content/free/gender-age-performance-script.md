# Gender and Age: a free Google Ads script that shows what each campaign spends on every gender, age range, parental status and income group

The Demographics report in Google Ads shows one dimension at a time, and it compares nothing for you. This script adds up the last 30 days of every enabled campaign by gender, age range, parental status and household income, writes cost, conversions, CPA, ROAS, share of cost, the current bid adjustment and exclusions to a Google Sheet, and lists the segments that spend money without converting or at a CPA far above the rest of their campaign.

- **What it shows:** per campaign and segment: impressions, clicks, cost, share of the campaign's cost, conversions, share of conversions, CPA, ROAS, the bid adjustment set on it and whether it is excluded (at campaign level or in some ad groups). A Summary tab adds the whole account up by segment.
- **What it flags:** segments that spent at least 50 and have no conversions, or whose CPA is at least 1.5x the campaign's CPA counted without the Unknown segment. "Unknown" and excluded segments are never flagged.
- **What it tells you you can do:** a bid adjustment works only with manual bidding and Maximize clicks; Smart Bidding (Target CPA, Target ROAS, Maximize conversions, Maximize conversion value) and Target impression share ignore it, so there the lever is an exclusion. Performance Max has no demographic stats in these reports; its campaign-level age and gender exclusions are listed.
- **What it changes:** nothing. It reads stats, bid adjustments and exclusions, writes to a spreadsheet and, if you want, sends one email. It never adds an exclusion or touches bids.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Gender and Age" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flags by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many rows were read, the share of cost in Unknown age, the number of flags and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Monthly**. Demographic splits move slowly; a smaller account may want `DAYS = 90` to have enough conversions per segment.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `gender-age-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flags go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| MIN_COST | 50 | a segment must have spent at least this much in one campaign, in your account currency, before it can be flagged |
| CPA_ALERT | 1.5 | flag when the segment's CPA is at least this many times the campaign's CPA without Unknown |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Why the comparison leaves Unknown out: Unknown is often the biggest and best converting segment, so the plain campaign CPA sits far below every identified group. On the account we tested, Brand / DE had a campaign CPA of 26.05, but 51.37 without Unknown age. Female at 70.32 would be 2.7x the plain average and only 1.37x the 51.35 the campaign has without Unknown gender; the plain comparison would flag almost every identified segment. A campaign with no conversions at all gets no flags; the Flags tab names it, because the problem there is the campaign, not one segment.

## What the sheet shows

- **Summary:** the account, period and currency; the share of cost and conversions in Unknown age. Then one line per segment, grouped by gender, age, parental status and household income: impressions, clicks, cost, share of cost, conversions, share of conversions, CPA and ROAS.
- **Segments:** one line per campaign and segment, most expensive campaign first: campaign type, bid strategy, "What you can do", dimension, segment, the same numbers, "Known CPA" (the campaign's CPA without Unknown, per dimension), bid adjustment ("none" if not set; "varies" when ad groups differ), excluded ("Yes, campaign level", "In 2 ad groups" or "No") and the flag reason. An excluded segment with no traffic still gets a line.
- **Flags:** the flagged segments, most expensive first: campaign, dimension, segment, why ("No conversions" or "CPA 1.8x the campaign"), what you can do, cost, clicks, conversions, CPA, Known CPA, bid adjustment, share of cost. If nothing passes the limits, one line says so.

Every run rewrites all three tabs with the latest period.

## What the email shows

Sent only when there is at least one flag and `EMAIL` is set. The subject says how many segments to check. The body lists the top 20: campaign, dimension and segment, why, cost, clicks, conversions, and in brackets what your campaign type and bid strategy let you do. No email when nothing is flagged; the Logs still show "OK".

## When a segment is flagged

1. **Read "What you can do" first.** "Bid adjustment or exclusion" (Manual CPC, Maximize clicks): try a lower bid adjustment before an exclusion; Google allows -90% to +900% on demographics. "Exclusion only": your Smart Bidding strategy already bids per auction and does not use your demographic adjustments, so your only choice is to stop showing to that group or leave it.
2. **Check the period and the volume.** One month and a handful of clicks is noise. Set `DAYS = 90` and look again before you exclude anything. A segment without conversions at 94 clicks can be bad luck.
3. **Do not exclude Unknown to "clean up".** Unknown is everyone Google could not identify, often the largest group. Google's own Help says to exclude it only if you are sure you want a narrow audience. The one case where Google says to exclude Unknown too: a strict or legal age or gender rule (Performance Max settings Help).
4. **Think about who buys and who searches.** A parent searching for a toy for a child, or a man buying a gift, may be counted in a group you think is wrong. On brand campaigns especially, a "bad" segment is often still your customer.
5. **Change one thing, then wait.** Lower one adjustment or add one exclusion, run the script next month and compare the campaign's conversions, not only the segment.

## Limits

- The stats come from ad groups (gender_view, age_range_view, parental_status_view and income_range_view are "aggregated at the ad group level"). Performance Max has asset groups, not ad groups, so its demographic results are not in the sheet; only its campaign-level exclusions are.
- The API cannot split by age and gender at the same time, so the script cannot show "women 25-34". Each dimension is added up on its own.
- Household income is reported only in the countries Google lists (US, Canada, Australia, Japan and others). Everywhere else every row is Unknown; on the German and Austrian account we tested, all income rows were Unknown.
- Google's Help lists parental status for Display, Video and Demand Gen but not for Search, yet the API returned parental status rows for our Search campaigns. The script shows whatever the API returns.
- Bid adjustments come from each segment row in each ad group. The API returns 0 for "not set", which the script shows as "none". If ad groups use different adjustments, it shows "varies".
- Exclusions are read from active campaign and ad group criteria. A demographic that is simply not targeted in an ad group is not the same as excluded, and is not listed as excluded.
- Conversions are counted on the click date, so the last days of the period can still grow.
- Bid strategy is read as it is today. A campaign that switched strategy during the period is labelled with the current one.
- Only enabled campaigns with impressions in the period. Removed and paused campaigns are not read.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `gender_view`, `age_range_view` | [gender_view, v26](https://developers.google.com/google-ads/api/fields/v26/gender_view), [age_range_view, v26](https://developers.google.com/google-ads/api/fields/v26/age_range_view) | "All statistics are aggregated at the ad group level."; "does not support segmenting metrics by both age range and gender simultaneously" |
| `parental_status_view`, `income_range_view` | [parental_status_view, v26](https://developers.google.com/google-ads/api/fields/v26/parental_status_view), [income_range_view, v26](https://developers.google.com/google-ads/api/fields/v26/income_range_view) | "A parental status view."; "An income range view." Attributed resources ad_group, ad_group_criterion, campaign, customer |
| `ad_group_criterion.gender.type`, `.age_range.type`, `.parental_status.type`, `.income_range.type` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | values FEMALE, MALE, UNDETERMINED; AGE_RANGE_18_24 ... AGE_RANGE_65_UP, AGE_RANGE_UNDETERMINED; NOT_A_PARENT, PARENT, UNDETERMINED; INCOME_RANGE_0_50 ... INCOME_RANGE_90_UP, INCOME_RANGE_UNDETERMINED |
| `ad_group_criterion.negative`, `campaign_criterion.negative` | [ad_group_criterion](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion), [campaign_criterion](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "Whether to target ( false ) or exclude ( true ) the criterion." |
| `ad_group_criterion.bid_modifier` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0." |
| `ad_group_criterion.status`: default ages show "removed" | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "campaigns by default show to users of all age ranges unless excluded ... AdGroupCriterion.status will show 'removed'" (why the stats query does not filter on status) |
| `campaign_criterion.type` AGE_RANGE, GENDER, PARENTAL_STATUS, INCOME_RANGE and their `.type` fields | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "The type of the criterion." Same enum values as on the ad group |
| Income labels | [IncomeRangeType enum, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/IncomeRangeTypeEnum.IncomeRangeType) | "INCOME_RANGE_90_UP Greater than 90%." ... "INCOME_RANGE_0_50 0%-50%." (shown as Top 10% ... Lower 50%, the Help labels) |
| `campaign.*`, `metrics.*`, `segments.date` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | same fields as our other scripts; cost is "The sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period." |
| Unknown segment, household income countries, segments per campaign type | [About demographic targeting](https://support.google.com/google-ads/answer/2580383?hl=en) | "Exclude the 'Unknown' demographic category only if you're sure you want to restrict your campaign to a narrow audience." Household income "available in Australia, Brazil, Canada ... United States, and Vietnam" |
| Exclusions at campaign or ad group level | [How to exclude demographic segments](https://support.google.com/google-ads/answer/2601123?hl=en) | "exclude selected demographic segments at the ad group level or at the campaign level"; "Excluding any demographic segment can significantly decrease the amount of traffic" |
| Demographic bid adjustments: range and bid strategies | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | Demographics "Range -90% to +900%"; Smart Bidding table, row Demographics: supported for Maximize clicks, "-" for Target Impression Share, Target CPA, Target ROAS, Maximize Conversions, Maximize Conversion Value; eligibility table: "-" for App, Smart and Performance Max campaigns |
| Performance Max: age and gender exclusions only | [Performance Max campaign settings](https://support.google.com/google-ads/answer/15864837?hl=en) | "Currently, demographic exclusions in Performance Max are limited to age and gender-based exclusions." |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

All six queries ran read-only on one real Google Ads account through the API, with the same filters as the script (enabled campaigns, impressions above 0, 30 November to 29 December 2026): 42 stats rows (gender 9, age 21, parental status 9, income 3) in 3 campaigns (2 Search on Target impression share, 1 Shopping on Maximize conversion value; Performance Max is not in these views), cost 1,234.60 and 46.78 conversions; Unknown age held 42% of cost and 60% of conversions; every income row was Unknown; every `bid_modifier` came back 0 (not set); the two exclusion queries returned 0 rows. The parental status rows came back as UNKNOWN rather than UNDETERMINED, which is why the script treats both as Unknown.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): a Manual CPC campaign with every identified segment near its average, an expensive Unknown and a thin 18-24 under MIN_COST → 3 tabs written, +10% adjustment read, no flag, no email; the real account's 42 rows → totals matching the API, 1 flag (Brand / DE, age 55-64, no conversions, cost 61.76, 94 clicks, "Exclusion only"), Female (70.32 against 51.35 without Unknown) and Parent (74.87 against 50.86, 1.47x) not flagged, Shopping_Bundles_DE named as a campaign without conversions, 1 email; filters with no email, mixed ad group adjustments, exclusions and Performance Max → a Brand campaign left out, "varies (2 of 2 ad groups set)", 55-64 excluded "In 1 ad group" and flagged at 3.67x, 18-24 "Yes, campaign level" and not flagged, a Performance Max campaign listed with its 65+ exclusion and "Exclusion only (age and gender, campaign settings)", a Target CPA Male segment with no conversions flagged as "Exclusion only", no Unknown flagged, no email. Not yet run inside Google Ads Scripts itself.
