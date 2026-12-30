# Disapproved Ads Alert: a free Google Ads script that emails you when an ad or asset is disapproved or limited

An ad gets disapproved on a Saturday because the landing page returned an error for an hour. A sitelink stops showing because of a trademark. A video in Performance Max is set to private on YouTube. Google shows it in the account, but nobody looks there every day, and an ad that does not serve costs you clicks quietly. This script checks the policy status of your ads and assets every day and emails you only when something is "Disapproved" or "Eligible (limited)", with the policy and the reason Google gives.

- **What it checks:** every enabled ad in enabled ad groups and campaigns. With `INCLUDE_ASSETS` on (the default), also Performance Max assets (headlines, images, videos per asset group) and assets linked to the account, a campaign or an ad group: sitelinks, callouts, structured snippets, prices, promotions and so on.
- **What it reports:** "Disapproved" (will not serve) and, with `INCLUDE_LIMITED` on, "Eligible (limited)" (serves only in some places, on some devices or to some people). For each item: the policy name, its effect, and the evidence when Google gives it: the text, the website, the text on the landing page, or the URL that did not load with its HTTP error code.
- **How it is sorted:** grouped by campaign, disapproved items first.
- **What it changes:** nothing. It reads ads, assets and their policy status and sends one email. It never edits, pauses or appeals.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Disapproved Ads Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the other settings if you want.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no disapproved or limited ads and assets in enabled campaigns." or the list.
5. On the Scripts page, set Frequency to **Daily** (or **Hourly** if you want to know sooner).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `disapproved-ads-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| INCLUDE_LIMITED | true | `true` also lists items that are "Eligible (limited)"; `false` = only "Disapproved" |
| INCLUDE_ASSETS | true | `true` also checks Performance Max assets and assets linked to the account, campaigns and ad groups; `false` = ads only |
| MAX_ITEMS_IN_EMAIL | 100 | list at most this many items; the rest is counted in one line |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

`MAX_ITEMS_IN_EMAIL` is a **rule of thumb**, not a Google number: it only keeps a mass disapproval (for example a whole site down) from turning into an email nobody reads. When `CAMPAIGN_NAME_CONTAINS` is set, account-level assets are skipped, because they belong to no single campaign.

## What the email shows

First the count: how many disapproved and how many limited, how many of them are ads and how many are assets. Then a "Disapproved" block and an "Eligible (limited)" block, each grouped by campaign, the campaign with the most items first.

Each item has one line saying what it is and where (for example `Ad 7836... (Responsive search ad): "first headline", ad group "Shoes"` or `Sitelink "Free delivery" (id 4371...), campaign asset`), the review status (Reviewed, Review in progress, Under appeal), the final URL when there is one, and one line per policy finding: the policy name, its effect (prohibited, limited) and the evidence. Findings that do not limit serving (Google calls them descriptive) are left out.

At the bottom: what to do and a link to Google's help page on fixing and appealing. No email when nothing is found; the Logs still show "OK".

## When you get an alert

1. **Destination not working:** open the URL from the email yourself, on desktop and phone. If it works now, the page was down when Google checked: make a small edit to the ad's final URL and save, which makes Google check again. If it does not work, fix the page or point the ad to a page that works.
2. **A policy about the text (trademarks, editorial, unsubstantiated claims):** the evidence shows the words Google flagged. Change those words and save: an edited ad goes to review again by itself.
3. **Unavailable video in Performance Max:** the YouTube video was deleted or set to private. Make it public again or replace it in the asset group.
4. **You think Google is wrong:** appeal in **Tools > Troubleshooting > Policy manager**, on the "Policy issues" tab. Google allows 3 appeals per ad; after a failed appeal, edit the ad instead of appealing again and again.
5. **Eligible (limited):** the ad runs, but not everywhere. Often this is fine (alcohol, healthcare, a trademark you have no permission for). Check that the limit does not hit your main market or your best ads.

## Limits

- Only enabled ads in enabled ad groups and campaigns, and enabled asset links. Paused or removed items are not checked.
- For sitelinks, callouts and other linked assets the status is the asset's own, so a disapproved sitelink linked to 3 campaigns is listed 3 times, once per campaign. For Performance Max the status is per asset group.
- Image assets linked to campaigns and ad groups often have no policy status of their own in the API ("unspecified"); they are not listed. Problems with them show up on the ads that use them.
- Constraints (which countries or devices a limited item is restricted to) are not listed. Policy manager shows them.
- The evidence is only what the API returns. Sometimes it is empty; then you see only the policy name.
- Products disapproved in Merchant Center are not covered: use the [Merchant Center Health](/free/merchant-center-health-script) script for that.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.adGroupAd.policySummary.approvalStatus`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `ad_group_ad.policy_summary.approval_status` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The overall approval status of this ad, calculated based on the status of its individual policy topic entries." |
| `ad_group_ad.policy_summary.review_status` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "Where in the review process this ad is." |
| `ad_group_ad.policy_summary.policy_topic_entries` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The list of policy findings for this ad." |
| `ad_group_ad.ad.final_urls`, `ad_group_ad.ad.responsive_search_ad.headlines` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "List of text assets for headlines." |
| `asset_group_asset.policy_summary.*`, `asset_group_asset.field_type` | [asset_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group_asset) | "The overall approval status, which is calculated based on the status of its individual policy topic entries." |
| `asset.policy_summary.*` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "The overall approval status of this asset" |
| `asset.text_asset.text`, `asset.sitelink_asset.link_text`, `asset.callout_asset.callout_text`, `asset.structured_snippet_asset.header` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "URL display text for the sitelink." |
| `campaign_asset`, `ad_group_asset`, `customer_asset` status and field type | [campaign_asset](https://developers.google.com/google-ads/api/fields/v26/campaign_asset), [ad_group_asset](https://developers.google.com/google-ads/api/fields/v26/ad_group_asset), [customer_asset](https://developers.google.com/google-ads/api/fields/v26/customer_asset) | "Role that the asset takes under the linked campaign." |
| Approval statuses | [PolicyApprovalStatus](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyApprovalStatusEnum.PolicyApprovalStatus) | "APPROVED_LIMITED Serves with restrictions." / "DISAPPROVED Will not serve." |
| A finding has a topic, a type and evidences | [PolicyTopicEntry](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEntry) | "Additional information that explains policy finding" |
| Which findings limit serving | [PolicyTopicEntryType](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEntryTypeEnum.PolicyTopicEntryType) | "DESCRIPTIVE May be of interest, but does not limit how the resource is served." |
| Evidence kinds | [PolicyTopicEvidence](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEvidence) | text_list, website_list, destination_text_list, destination_not_working, destination_mismatch, language_code |
| Broken landing page evidence | [DestinationNotWorking](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEvidence.DestinationNotWorking) | "The full URL that didn't work." |
| "Eligible (limited)" in the interface, fixing and appeals, 3 appeals per ad, Policy manager path | [Fix a disapproved ad or appeal a policy decision](https://support.google.com/google-ads/answer/9338593?hl=en) | "Each ad is limited to 3 appeals." |
| `getName()`, `getCustomerId()` | [AdsApp.Account](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_account) | methods exist on the account object |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

All 5 GAQL queries of the script (ads, Performance Max assets, ad group, campaign and account assets) ran read-only on a real Google Ads account through the API (December 2026): 0 rows each, because every enabled ad and asset there is approved. Without the status filter the same account has 7 enabled ads, 162 campaign asset links and 1 account asset, all approved or without a status of their own. Disapproved items do exist in that account, in paused campaigns or unlinked: YouTube videos in Performance Max with "UNAVAILABLE_VIDEO" and sitelinks with "DESTINATION_NOT_WORKING". They are correctly left out, and the test below uses them.

Local test on 3 data sets (mock of AdsApp and MailApp, node): the real account data → no email, 5 queries; the real disapproved videos and sitelink treated as enabled, plus a disapproved ad with a 404 landing page, a limited ad with a trademark, a limited account callout and a limited ad with only a descriptive finding → 1 email, 4 disapproved before 3 limited, evidence shown, the descriptive finding left out; only disapproved ads, a campaign name filter and a cap of 2 → 1 query, the filtered campaign and the limited ad not listed, 1 item counted but not listed. Not yet run inside Google Ads Scripts itself.
