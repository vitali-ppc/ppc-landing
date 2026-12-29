# RSA Overview: a free Google Ads script that lists weak responsive search ads and ad groups without enough of them

Responsive search ads are the only text ads you can create on Search, and Google rates each one with Ad Strength. In a big account nobody opens every ad group to check: one ad group runs on a single old ad, another ad has 7 headlines, a third has every headline pinned and works like a fixed text ad. This script puts all of it in one Google Sheet once a week: the ad groups that need another ad, and every responsive search ad with its rating, its text counts, its pins and what it cost.

- **What it lists:** ad groups in enabled Search campaigns with no enabled responsive search ad or only one, and every enabled responsive search ad with Ad Strength, number of headlines and descriptions, number pinned, final URL, approval status, and impressions, clicks, CTR, conversions and cost of the last 30 days, sorted by cost.
- **What it highlights:** ads rated Poor or Average, ads with fewer than 10 headlines or fewer than 3 descriptions, ads where every headline is pinned, and disapproved ads.
- **What it adds up:** a Summary tab with ads and cost per Ad Strength rating, and the number of ads per problem.
- **What it changes:** nothing. It reads ads and ad groups, writes to a spreadsheet and, if you want, sends one short email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "RSA Overview" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a summary by email. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many ad groups and ads were checked and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `rsa-overview.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the short summary goes; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| MIN_RSAS_PER_AD_GROUP | 2 | list ad groups with fewer enabled responsive search ads than this |
| MIN_HEADLINES | 10 | flag ads with fewer headlines than this; 15 is the maximum |
| MIN_DESCRIPTIONS | 3 | flag ads with fewer descriptions than this; 4 is the maximum |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text, for example "Brand"; empty = skip none |

`MIN_RSAS_PER_AD_GROUP` follows Google's suggestion of at least two responsive search ads rated Good or Excellent per ad group. `MIN_HEADLINES` and `MIN_DESCRIPTIONS` are a **rule of thumb**, not a Google number: Google asks for as many different headlines and descriptions as you can write, and 10 of 15 and 3 of 4 is where most ads stop looking thin.

## What the sheet shows

- **Summary:** how many enabled responsive search ads have each Ad Strength rating and what they cost in the last 30 days; then how many ads have each problem, how many ad groups have too few ads, and how many ad groups were checked.
- **Ad groups:** the ad groups with fewer than `MIN_RSAS_PER_AD_GROUP` enabled responsive search ads, most expensive first: "No RSA" or "Only 1 RSA", how many of their ads are rated Good or Excellent, impressions and cost of the last 30 days. Only standard Search ad groups; dynamic search ad groups do not use responsive search ads and are left out.
- **Ads:** one line per enabled responsive search ad, most expensive first: campaign, ad group, ad ID, Ad Strength, headlines, descriptions, pinned headlines, pinned descriptions, final URL, approval status, impressions, clicks, CTR, conversions, cost and a "Problems" column. Lines with a problem are red.

The email, when `EMAIL` is set and something needs fixing, lists the first 10 ad groups and the first 10 ads with problems, most expensive first, and links the sheet. No email when everything is fine; the Logs still show "OK".

## When an ad or ad group is flagged

1. **No RSA or only 1 RSA:** write a second responsive search ad with a different angle (price, delivery, a benefit). Then Google has something to choose from and you have something to compare with. An ad group can have up to 3 enabled responsive search ads.
2. **Ad Strength Poor or Average:** open the ad and follow the action items Google shows. Most often: put the popular keywords of the ad group into headlines, and make the headlines more different from each other. Do not pause an Average ad that brings orders at a good price because of the label: add a stronger ad next to it and compare.
3. **Few headlines or descriptions:** add new ones until you are near 15 and 4. Each one must make sense next to any other, because Google mixes them.
4. **Every headline pinned:** the ad shows the same text every time, like an old expanded text ad. Keep pins only where something must always be visible, for example a legal phrase, and pin two or three texts to that position so they take turns.
5. **Disapproved:** open the ad in Google Ads, read the policy reason and fix the text or the page. A disapproved ad does not show.

Start at the top of the Ads tab: it is sorted by cost, so the first red lines are where a fix is worth the most.

## Limits

- Only enabled responsive search ads in enabled ad groups of enabled Search campaigns. Performance Max, Demand Gen and Display ads are not checked.
- Ad Strength is Google's rating of the texts, not of results. An ad rated Excellent can sell worse than one rated Average. Judge by conversions and cost, use the rating to find ads to work on.
- Headline and description counts are your own texts. If text customization is on, Google can add generated texts that the script does not see.
- An ad with no impressions in the last 30 days is still listed, with zeros, so new ads show up too.
- The "Ad groups" tab counts enabled responsive search ads, including disapproved ones. A disapproved ad is also named in the Ads tab.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `ad_group_ad.ad_strength`, values POOR, AVERAGE, GOOD, EXCELLENT, PENDING, NO_ADS | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "Output only. Overall ad strength for this ad group ad." |
| `ad_group_ad.ad.responsive_search_ad.headlines`, `.descriptions` (repeated AdTextAsset) | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "List of text assets for headlines. When the ad serves the headlines will be selected from this list." |
| `pinned_field` of a text asset | [AdTextAsset, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/AdTextAsset) | "The pinned field of the asset. This restricts the asset to only serve within this field." |
| Pinned positions HEADLINE_1, HEADLINE_2, HEADLINE_3, DESCRIPTION_1, DESCRIPTION_2 | [ServedAssetFieldType, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ServedAssetFieldTypeEnum.ServedAssetFieldType) | "HEADLINE_1 The asset is used in headline 1." |
| `ad_group_ad.policy_summary.approval_status`, values APPROVED, APPROVED_LIMITED, AREA_OF_INTEREST_ONLY, DISAPPROVED | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The overall approval status of this ad, calculated based on the status of its individual policy topic entries." |
| `ad_group_ad.ad.type = RESPONSIVE_SEARCH_AD`, `ad_group_ad.status`, `ad_group_ad.ad.final_urls`, `ad_group_ad.ad.id` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The list of possible final URLs after all cross-domain redirects for the ad." |
| `metrics.impressions`, `.clicks`, `.conversions`, `.cost_micros`, `segments.date` on `ad_group_ad` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The number of clicks."; "Date to which metrics apply." |
| `ad_group.type = SEARCH_STANDARD` (SEARCH_DYNAMIC_ADS left out), `ad_group.status`, `ad_group.id` | [ad_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group) | "Immutable. The type of the ad group." |
| `campaign.advertising_channel_type`, `campaign.status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| 3 to 15 headlines, 2 to 4 descriptions; pinning not recommended for most advertisers | [About responsive search ads](https://support.google.com/google-ads/answer/7684791?hl=en) | checked on 2026-12-25 for the kampaio glossary (responsive-search-ads); a fresh fetch on 2026-12-29 was refused by Google's rate limit |
| Google suggests at least 2 responsive search ads rated Good or Excellent per ad group; ratings Incomplete, Poor, Average, Good, Excellent | [About Ad Strength for responsive search ads](https://support.google.com/google-ads/answer/9921843?hl=en) | read in full on 2026-12-26 for the kampaio glossary (ad-strength); a fresh fetch on 2026-12-29 was refused by Google's rate limit |
| Up to 3 enabled responsive search ads per ad group | [Google Ads account limits](https://support.google.com/google-ads/answer/6372658?hl=en) | checked on 2026-12-25 for the kampaio glossary (responsive-search-ads) |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The queries ran read-only on one real Google Ads account through the API (Search campaigns, 29 November to 28 December 2026): 2 enabled standard ad groups, each with 3 enabled responsive search ads, so no ad group with too few; of the 6 ads, 2 rated Excellent and 4 Average, 2 with 7 headlines and 3 descriptions, 2 with 6 of 15 headlines and all 4 descriptions pinned, all approved, and 30-day metrics for all 6. The API returns `pinned_field` as a number there and an unpinned text as 0; the script accepts both the name and the number.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): every ad Good or Excellent with enough texts and 2 ads per ad group → three tabs written, nothing red, no email; the real account's two Average ads plus a Poor, disapproved ad with 3 headlines all pinned and an ad group without ads → 3 red lines, Ad groups tab with "Only 1 RSA" and "No RSA", 1 email, ads sorted by cost; numeric pins, a Pending ad, no traffic at all, campaign filters and no `EMAIL` → Pending not flagged, Brand campaign left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
