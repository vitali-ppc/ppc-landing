# PMax Asset Groups: a free Google Ads script that shows what each Performance Max asset group and asset earns

Performance Max shows you one campaign, but inside it each asset group has its own headlines, images and videos, and its own results. In the Google Ads interface you open them one by one, and the asset table does not tell you which group is wasting money. This script puts every asset group and every asset in one Google Sheet once a week, with cost, conversions, value, CPA and ROAS, and the change against the period before. It marks the groups that need attention.

- **What it lists:** every enabled asset group of enabled Performance Max campaigns with status, ad strength, cost, clicks, conversions, conversion value, CPA and ROAS of the last 30 days, and the change in cost, conversions and value against the 30 days before; then every asset inside each group: where it is used (headline, long headline, description, image, video), its text, file name or video title, whether you or Google added it, and its own impressions, clicks, cost, conversions, value, CPA and ROAS.
- **What it highlights:** groups that spent 50 or more with 0 conversions, groups with ad strength Poor, groups that are not eligible, and groups that miss a required asset type (fewer than 3 headlines, 1 long headline, 2 descriptions, 1 landscape image, 1 square image, or no business name or logo in the group or the campaign).
- **What it adds up:** a Summary tab with total cost, clicks, conversions, value, CPA and ROAS against the period before, groups per ad strength, and groups per problem.
- **What it changes:** nothing. It reads campaigns, asset groups and assets, writes to a spreadsheet and, if you want, sends one short email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "PMax Asset Groups" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a summary by email. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many asset groups and assets were checked and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-asset-groups.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the short summary goes; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| DAYS | 30 | length of the period, ending yesterday; it is compared with the same number of days just before it |
| MIN_COST_NO_CONVERSIONS | 50 | flag a group that spent at least this much (account currency) in the period with 0 conversions |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Test"; empty = skip none |

`MIN_COST_NO_CONVERSIONS` is a **rule of thumb**, not a Google number: set it near what one conversion is allowed to cost you, so a group is flagged once it has spent a full conversion's budget without one. The required asset counts are not settings: they are Google's minimums for an asset group (see the Verification log).

## What the sheet shows

- **Summary:** cost, clicks, conversions, conversion value, CPA and ROAS of all checked asset groups, this period against the one before; how many groups have each ad strength and what they cost; how many groups have each problem; how many groups and assets were checked.
- **Asset groups:** one line per enabled asset group, most expensive first: campaign, asset group, status, ad strength, cost, clicks, conversions, conversion value, CPA, ROAS, the change in cost, conversions and value ("new" when the group had no data in the period before), the number of assets with how many of them Google made, a "Problems" column and a "Notes" column. Lines with a problem are red. Notes are for your information only: "No video" (Google may then make one from your images) and "No text or image assets (feed only)" for retail groups that run on the product feed alone.
- **Assets:** one line per enabled asset, grouped by asset group in the same order as the Asset groups tab, most expensive asset first inside each group: campaign, asset group, used as, asset type, text or name, asset ID, added by (you or Google), status, impressions, clicks, cost, conversions, conversion value, CPA and ROAS of the period.

The email, when `EMAIL` is set and a group is flagged, lists the first 10 flagged groups, most expensive first, with what is wrong, and links the sheet. No email when everything is fine; the Logs still show "OK".

## When an asset group is flagged

1. **Spend, no conversions:** open the group's assets in the sheet and look at what took the money. Check the group's final URL and its audience signal: a group that brings clicks but no sales often sends people to a page that does not match the assets. Give it the time your normal conversion delay needs before you pause it, and compare with the change column: a group that converted last period and stopped now is a different problem (a broken page or tracking) from one that never converted.
2. **Ad strength Poor:** add assets until Google shows a better rating: more different headlines, a long headline, descriptions, images in all three shapes and a video of your own. Ad strength is a rating of the assets, not of results, so use it to find groups to work on, not to judge them.
3. **Missing a required asset type:** add what the Problems column names. Below the minimum, Google cannot build all ad formats for the group. If the missing item is the business name or the logo, it can sit in the asset group or, with brand guidelines on, at the campaign level; the script checks both.
4. **Not eligible:** open the group in Google Ads and read the status reason. Most often an asset or the final URL was disapproved.

To find weak assets, sort the Assets tab of one group by cost and compare CPA and ROAS of assets in the same role (headline with headline, image with image). Before you remove an asset, add a new one in its place: Google itself advises replacing, not just deleting.

## Limits

- Only enabled asset groups of enabled Performance Max campaigns, and only enabled assets in them.
- Google's old asset performance labels (Low, Good, Best) are not in the Google Ads API v26 field list for asset group assets, so the sheet shows the asset's own numbers instead.
- Asset metrics come from Google and overlap: one ad shows a headline, an image and a description at the same time, so the cost of the assets in a group adds up to more than the group's cost. Compare assets with each other, do not add them up.
- An asset with no impressions in the period is still listed, with zeros. Business name and logo usually show no numbers.
- Retail Performance Max shows products from your feed; product results are not in this sheet. Groups with no text or image assets are noted, not flagged.
- Recent conversions can still come in, so the last days of the period can look weaker than they will be.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `asset_group.ad_strength`, values POOR, AVERAGE, GOOD, EXCELLENT, PENDING, NO_ADS | [asset_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group) | "Output only. Overall ad strength of this asset group." |
| `asset_group.status`, `asset_group.primary_status` (ELIGIBLE, LIMITED, NOT_ELIGIBLE...), `asset_group.id`, `asset_group.name` | [asset_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group) | "Provides insights into why an asset group is not serving or not serving optimally." |
| `metrics.impressions`, `.clicks`, `.cost_micros`, `.conversions`, `.conversions_value` and `segments.date` on `asset_group`; `campaign` fields selectable with it | [asset_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group) | "The value of conversions." Attributed resources: campaign, customer |
| `asset_group_asset.field_type`, `.status`, `.primary_status`, `.source` (ADVERTISER, AUTOMATICALLY_CREATED) | [asset_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group_asset) | "The description of the placement of the asset within the asset group. For example: HEADLINE, YOUTUBE_VIDEO etc" |
| Metrics on `asset_group_asset` (impressions, clicks, cost_micros, conversions, conversions_value); `asset`, `asset_group`, `campaign` selectable with it; no `performance_label` field in v26 | [asset_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group_asset) | Attributed resources: "asset asset_group campaign customer" |
| `asset.id`, `asset.type`, `asset.name`, `asset.text_asset.text`, `asset.youtube_video_asset.youtube_video_title` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "Text content of the text asset."; "YouTube video title." |
| `campaign_asset.field_type` BUSINESS_NAME and LOGO, `campaign_asset.status` | [campaign_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_asset) | "Role that the asset takes under the linked campaign." |
| Minimums per asset group: 3 headlines, 1 long headline, 2 descriptions, 1 landscape image, 1 square image, business name and logo; with brand guidelines, business name and logo at campaign level | [Performance Max asset requirements](https://developers.google.com/google-ads/api/performance-max/asset-requirements) | "BUSINESS_NAME, LANDSCAPE_LOGO and LOGO must be linked using CampaignAsset instead of AssetGroupAsset" |
| `campaign.advertising_channel_type = PERFORMANCE_MAX`, `campaign.status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The queries ran read-only on one real Google Ads account through the API (Performance Max, 30 November to 29 December 2026): 5 enabled asset groups in 3 campaigns, 4 rated Excellent and 1 Good, all eligible, all with 30-day metrics; every group has enabled asset links; in the group checked asset by asset (pMax_Swedish-Wall_DE) 66 enabled links, 59 of them with their own 30-day metrics (headlines, descriptions, images, videos), the 7 without are images made by Google and one video. No asset group had a business name or logo of its own: all 3 campaigns hold them at campaign level (brand guidelines), so a check of the asset group alone would have flagged every group by mistake. The API refused `campaign_asset` until `campaign.advertising_channel_type` and `campaign.status` were added to SELECT, so they are there.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real account's 5 groups with their cost, conversions and value and brand assets at campaign level → three tabs written, nothing red, no email, groups sorted by cost, "new" for a group without data before; a group with cost 180.5 and 0 conversions, ad strength Poor and only 1 headline, 1 description and 1 image, plus a campaign whose logo was removed → 3 red lines, 1 email with all three groups; a feed-only retail group, a group with business name and logo inside it, campaign filters and no `EMAIL` → feed-only group noted and not flagged for missing assets, group-level brand assets accepted, filtered campaign left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
