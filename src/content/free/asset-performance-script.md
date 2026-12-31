# Asset Performance: a free Google Ads script that shows what your sitelinks, callouts, snippets and images do, and which campaigns miss them

Sitelinks, callouts, structured snippets, images, prices and promotions sit at three levels (account, campaign, ad group), and some are added by you, some by Google. In the Assets page you look at them one type at a time, and nothing tells you that a campaign has one structured snippet where Google asks for two, or that half of your images have not shown once in a month. This script puts every enabled asset of your Search campaigns in one Google Sheet once a week, with its results, its status and the gaps per campaign.

- **What it lists:** every enabled asset linked to the account, to enabled Search campaigns and to their enabled ad groups: level, campaign, ad group, type, the asset's text (link text, callout, snippet header and values, promotion, phone, image name), added by you or by Google, serving status, policy approval, and impressions, clicks, CTR, cost, conversions and cost per conversion of the last 30 days.
- **What it flags:** assets that are disapproved or not eligible (red), limited assets, assets you added that got no impressions in 30 days (yellow), and campaigns with fewer sitelinks, callouts, structured snippets or images than Google recommends, with the Google Help page behind each number.
- **What it leaves out on purpose:** expired promotions, assets still under review and campaigns that had no impressions at all are noted, not flagged. Assets Google created for you are listed but not flagged for zero impressions (a setting changes that).
- **What it changes:** nothing. It reads assets and stats, writes to a spreadsheet and, if you want, sends one short email. It never adds, edits, pauses or removes an asset.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from our other scripts: [Disapproved Ads Alert](/free/disapproved-ads-alert-script) is a daily email about policy status only (ads and assets); this script is a weekly report on what assets bring in and which are missing, and lists policy problems as one tab of it. [RSA Overview](/free/rsa-overview-script) and [Ad Performance](/free/ad-performance-script) look at the ads themselves (headlines, Ad Strength, which ad wins); this one looks at what is shown next to the ads. [Link Checker](/free/link-checker-script) opens the pages behind sitelinks; this one does not open any page. Performance Max assets are covered by [PMax Asset Groups](/free/pmax-asset-groups-script).

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Asset Performance" and paste the code below.
3. Put your email in `EMAIL` at the top if you want an email when an asset is disapproved (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many assets were read, how many are flagged and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL` and save, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `asset-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the email goes; several addresses separated by commas; empty = sheet and Logs only |
| EMAIL_WHEN | 'DISAPPROVED' | 'DISAPPROVED' = email only when an asset is disapproved or not eligible; 'ANY' = also for limited assets, assets without impressions and missing types |
| DAYS | 30 | how many days to look at, ending yesterday |
| MIN_SITELINKS | 6 | Google's tip: "provide at least 6 sitelinks" for high-volume campaigns; 2 are the minimum to show at all |
| MIN_CALLOUTS | 2 | Google: at least 2 unique, eligible callouts are needed for callouts to serve |
| MIN_SNIPPETS | 2 | Google: "Add more than one header-value set" |
| MIN_IMAGES | 4 | Google recommends 4 unique images at the ad group or campaign level |
| COUNT_AUTOMATIC | false | true = assets Google created for you (dynamic sitelinks, images, callouts) count towards the minimums |
| FLAG_AUTOMATIC | false | true = also flag Google-created assets that got no impressions |
| CHANNELS | 'SEARCH' | campaign types to check; 'SEARCH,DISPLAY' adds Display |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

The four minimums are Google's own numbers from its Help pages, linked in the Missing tab and in the Verification log below. Change them if your account needs other numbers. Why `COUNT_AUTOMATIC` is off by default: Google's recommendations are about the assets you give it; dynamic assets come and go, and a campaign that only has Google's sitelinks still has no sitelinks you chose.

**How the Missing check counts.** For each campaign: assets linked to the account, to the campaign and to any of its enabled ad groups, each asset once, without disapproved, not eligible, paused or removed ones. Google's sitelink page says sitelinks from higher levels can serve together with lower-level ones, so account-level sitelinks count for every campaign.

## What the sheet shows

- **Summary:** account, period and currency; the number of campaigns, asset links, disapproved, limited, yours with no impressions and missing-type gaps; then one line per asset type: links, added by you, with impressions, impressions, clicks, yours with no impressions, disapproved.
- **Assets:** one line per asset link (an asset linked to 2 campaigns has 2 lines): level, campaign, ad group, type, asset ID, text, added by, serving status, approval, impressions, clicks, CTR, cost, conversions, cost per conversion, flag and note. Disapproved lines are red, other flagged lines yellow. The note says why a line with zero impressions is not flagged: "Promotion ended 2026-06-14", "Pending review", "Campaign had no impressions" or "added by Google, not flagged".
- **Missing:** one line per campaign and asset type below the minimum: how many you have, how many Google recommends, at which level they are, how many Google-made ones were not counted, and the Help page.
- **Disapproved:** disapproved, not eligible and limited assets with the policy name and its effect, as the API gives them.

Every run rewrites all four tabs.

**Read the numbers right.** An asset's impressions, clicks and cost are those of the ads it showed with. A callout cannot be clicked, yet it has clicks: those are clicks on the ad while the callout was shown. One ad impression counts for every asset shown with it, so do not add up the rows; Google's own Assets page says its total row "excludes duplicates" for the same reason. Compare assets of the same type with each other, not with the ad.

## What the email shows

With the default `EMAIL_WHEN = 'DISAPPROVED'`, sent only when at least one asset is disapproved or not eligible. The body lists up to 20 of them, each with where it is linked, its text, its ID and the policy, and then one line each for limited assets, assets without impressions and missing types. With `'ANY'`, the email also comes when only those are found. No email when nothing is flagged; the Logs show "OK".

## When an asset is flagged

1. **Disapproved or not eligible:** open the asset in Google Ads (Assets, filter by Status), read the policy, fix the text or the landing page and save, which sends it to review again. If you think the decision is wrong, appeal in Policy manager. The script will not do it for you.
2. **Limited:** the asset serves only in some places or to some people. Read the policy in the Disapproved tab; often it is a landing page that did not load or a trademark. Fix it if the asset matters to you.
3. **No impressions in 30 days, added by you:** first check whether the asset is meant to show now (a seasonal promotion without an end date keeps waiting; Google picks the assets it predicts to do best from the eligible ones). An image that never shows next to others of the same campaign that do is a candidate to replace with a better one. A structured snippet that never shows in one campaign but does in another can be the language or the header. Remove assets by hand only when you agree.
4. **Fewer assets than Google recommends:** add the missing type, for example a second structured snippet with another header, or more sitelinks to the pages people look for. Account-level sitelinks and callouts that fit every campaign fill gaps fastest; Google's sitelink page suggests starting at the account level.
5. **Many Google-created assets with no impressions:** that is normal. Dynamic assets are tried and dropped by Google; they are listed so you can see them, not to act on.

## Limits

- Search campaigns only by default; Performance Max assets live in asset groups and are covered by our PMax Asset Groups script. `CHANNELS` can add Display.
- Account-level assets get account-wide numbers from the API: their impressions include every campaign type, Performance Max too, not only the Search campaigns in the sheet.
- Assets in paused campaigns or paused ad groups are left out. An asset you just added shows zero impressions until it has served; the script cannot see when it was added.
- The Missing check counts across the whole campaign. One ad group with its own sitelinks can still have fewer than the campaign.
- Images have account rules (account open 60+ days, good policy history, Search spend in the last 30 days and more, per Google's image page). If your account does not qualify, every image shows zero impressions; the script cannot tell that from the API.
- "Serving status" is Google's primary status of the link; "Approval" is the asset's own policy status, which is "Unspecified" for business name, logo and images in the real account we tested.
- Conversions are counted on the click date, so the last days of the period can still grow. The sheet keeps no history; copy the file to compare months.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `campaign_asset.field_type`, `.status`, `.source` (ADVERTISER, AUTOMATICALLY_CREATED), `.primary_status` (ELIGIBLE, LIMITED, NOT_ELIGIBLE, PAUSED, PENDING, REMOVED) | [campaign_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_asset) | "Role that the asset takes under the linked campaign."; "Source of the campaign asset link."; primary status "takes into account other signals (for assets its mainly policy and quality approvals)" |
| `metrics.impressions`, `metrics.clicks`, `metrics.cost_micros`, `metrics.conversions`, `segments.date` on `campaign_asset` | [campaign_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_asset) | impressions: "The number of times your ad has appeared on a search results page or website on the Google Network." |
| `ad_group_asset` with the same fields and metrics | [ad_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_asset) | "Role that the asset takes under the linked ad group."; "Source of the adgroup asset link." |
| `customer_asset` with the same fields and metrics | [customer_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer_asset) | "Role that the asset takes for the customer link." |
| `asset.id`, `asset.type`, `asset.name` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "Output only. The ID of the asset."; "Output only. Type of the asset."; "Optional name of the asset." |
| `asset.sitelink_asset.link_text`, `asset.callout_asset.callout_text` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "URL display text for the sitelink."; "The callout text." |
| `asset.structured_snippet_asset.header`, `.values` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "The header of the snippet."; "The values in the snippet. The size of this collection should be between 3 and 10" |
| `asset.promotion_asset.promotion_target`, `.end_date` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "Last date of when this asset is effective and still serving, in yyyy-MM-dd format." |
| `asset.price_asset.type`, `asset.call_asset.phone_number`, `asset.text_asset.text`, `asset.final_urls` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "The advertiser's raw phone number."; "Text content of the text asset." |
| `asset.policy_summary.approval_status`, `.review_status`, `.policy_topic_entries` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "The overall approval status of this asset, calculated based on the status of its individual policy topic entries."; "The list of policy findings for this asset." |
| Sitelinks: 2 needed to show, tip of 6, higher levels serve with lower ones | [About sitelink assets](https://support.google.com/google-ads/answer/2375416?hl=en) | "provide at least 6 sitelinks with descriptions for all your high-volume ad groups, asset groups, and campaigns" |
| Callouts: 2 needed | [About callout assets](https://support.google.com/google-ads/answer/6079510?hl=en) | "You need at least 2 unique, eligible callouts at the ad group, campaign, or account level" |
| Structured snippets: more than one set | [About structured snippet assets](https://support.google.com/google-ads/answer/6280012?hl=en) | "Add more than one header-value set." |
| Images: 4 recommended; account requirements | [About image assets](https://support.google.com/google-ads/answer/9566341?hl=en) | "You're recommended to have 4 unique images at the ad group or campaign level" |
| Asset rows overlap | [Measure ad asset performance](https://support.google.com/google-ads/answer/2454049?hl=en) | the total row "excludes duplicates" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |

All 8 queries of the script ran read-only on one real Google Ads account through the API, with the script's default filters (enabled Search campaigns, enabled ad groups, enabled asset links, 1 to 30 December 2026). Google asked for `campaign.status` and `ad_group.status` in SELECT when they are in WHERE on `ad_group_asset`; the script has them. Result: 2 campaigns (Brand / DE 10,035 impressions, Brand / AT 1,092); 175 asset links (1 account-level business logo, 87 campaign-level, 87 ad group-level, every ad group link added by Google: 53 sitelinks, 29 images, 4 callouts, 1 structured snippet); 139 stats rows. Nothing disapproved or limited. 15 assets added by you had no impressions: 5 images in Brand / DE, 8 images, the structured snippet "Ausstattung" and the promotion "Familientag" (no end date) in Brand / AT. 6 promotions that ended between May and June were noted, not flagged. 1 gap: Brand / AT has 1 structured snippet of yours where Google asks for 2 (the one Google added in its ad group is not counted). The account-level logo showed 288,802 impressions, which include the account's Performance Max campaigns.

Leader comparison: no Nils Rooijmans, adsscripts.com, ads-scripts.com or Dekker page for this answered (one guessed Nils Rooijmans URL returned 404). The one script found and read is ppc.io's "Extension Performance Audit". It reads only campaign-level sitelinks, callouts, snippets, calls and images, and only through queries with a date range, so an asset with no impressions never appears and a campaign that has it looks as if it misses it. It uses 4 sitelinks, 4 callouts and 2 snippets as minimums, scores campaigns with a "health score" and can post to Slack. Ours adds account and ad group levels, lists assets without impressions, separates yours from Google's, reads serving and policy status, and takes its minimums from Google's Help pages; it has no health score and no Slack.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real Brand / AT rows: every asset of yours with impressions and two snippets → "OK", no email even with `EMAIL_WHEN = 'ANY'`, ended promotions noted; the real rows as they are → 10 of yours without impressions (the snippet, "Familientag" and 8 images), Missing "Brand / AT, Structured snippets, 1 of 2, 1 Google-made not counted", no email with the default setting and 1 email ("11 things to look at") with `'ANY'`, Google-made callouts with zero impressions not flagged; edge cases with `COUNT_AUTOMATIC` on and a name filter → a disapproved sitelink with "Trademarks in ad text (prohibited)" in the email and red in the sheet, a limited callout in the Disapproved tab, a pending image and a campaign without impressions noted not flagged, 2 account-level sitelinks counted for every campaign, the Brand campaign left out. Not yet run inside Google Ads Scripts itself.
