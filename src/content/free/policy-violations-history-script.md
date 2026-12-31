# Policy Violations History: a free Google Ads script that keeps a log of every disapproval, when it started and when it was fixed

Once a disapproval is fixed, Google Ads stops showing it. The ad is approved again, the Policy manager list is empty, and three months later nobody can say which policy hit you, how often the same landing page broke, or how long the fix took. The Google Ads API has no policy history either. This script keeps that history for you: once a day it saves every policy finding on your ads and assets to a Google Sheet, notes the day it first appeared and the day it disappeared, and once a month emails you a summary.

- **What it logs:** every policy finding that limits serving on ads, Performance Max assets and assets linked to the account, campaigns and ad groups (sitelinks, callouts, structured snippets, prices, promotions and so on): the policy, its effect, the evidence, the approval status, the review status, the campaign and the landing page.
- **What it records over time:** the day each finding was first seen, the last day it was seen, the day it disappeared and how it ended: fixed, the item was removed, or the item left the tracked scope (for example paused while `INCLUDE_PAUSED` is off).
- **What it adds up:** findings per policy and month, repeat offenders (the same policy coming back on the same ad or asset, or on the same landing page) and how long fixes took per policy.
- **When it emails:** once a month, about the previous month: new findings, fixed, removed, still open, the most frequent policies, what came back, and what has been open the longest.
- **What it changes:** nothing. It reads ads, assets and their policy status, writes to a spreadsheet and sends one email a month.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

**How it differs from [Disapproved Ads Alert](/free/disapproved-ads-alert-script).** That script emails you every day the ads and assets that are disapproved or limited right now, in enabled campaigns, so you can fix them today. This one does not alert. It keeps the record that the alert cannot: what happened in the past, including in paused campaigns. It reads the same policy fields (`policy_summary.approval_status`, `review_status`, `policy_topic_entries`) from the same five places, so the two never disagree about a finding. Use both: the alert to act fast, the history to see patterns.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Policy Violations History" and paste the code below.
3. Put your email in `EMAIL` at the top. Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many policy findings were saved and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script: otherwise every run starts a new, empty spreadsheet and there is no history.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `policy-violations-history.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet that keeps the history; empty creates a new one and logs its link |
| EMAIL | empty | where the monthly summary goes; several addresses separated by commas; empty = no email, the history is only in the sheet |
| MONTHLY_EMAIL_DAY | 1 | day of the month the summary of the previous month is sent (1 to 28) |
| INCLUDE_LIMITED | true | `true` also logs "Eligible (limited)" findings; `false` = only "Disapproved" |
| INCLUDE_ASSETS | true | `true` also logs Performance Max assets and assets linked to the account, campaigns and ad groups; `false` = ads only |
| INCLUDE_PAUSED | true | `true` also logs paused ads, ad groups, asset groups, asset links and campaigns |
| MONTHS_IN_SUMMARY | 12 | how many months the Summary tab shows |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

`MONTHS_IN_SUMMARY` and `MONTHLY_EMAIL_DAY` are a **rule of thumb**, not a Google number. `INCLUDE_PAUSED` is on by default for a reason: with it off, pausing a campaign makes its findings disappear from the daily read, and the log would close them as "No longer tracked (paused)". With it on, a finding only ends when Google approves the item or the item is removed. When `CAMPAIGN_NAME_CONTAINS` is set, account-level assets are skipped, because they belong to no single campaign.

## What the sheet shows

- **Log:** one line per finding, from the day it appeared until the day it disappeared. Columns: first seen, last seen, closed on, how it ended, days open, occurrence (1 the first time, 2 when the same policy comes back on the same item, and so on), whether it was already open on the first run, item type, item, campaign, where (ad group, asset group, campaign or account), policy, effect (prohibited, limited, fully limited, area of interest only), approval status, review status, evidence, landing page. Open lines are updated every day; nothing is deleted.
- **Today:** the full list of findings found today, replaced on every run.
- **Daily:** one line per day: open findings, disapproved, limited, new and closed that day. A second run on the same day replaces the line instead of adding one.
- **Summary:** four tables. Findings per policy and month (a finding counts in every month it was open). How long fixes took per policy: how many were fixed, the median and longest number of days, how many are still open and since when. Repeat offenders: the same policy back on the same item, with how many times. Repeat landing pages: the same policy on the same page on 2 or more items or 2 or more times, which is how a site problem shows up across many ads and sitelinks.
- **State:** two cells the script uses to send the monthly email only once.

**How a finding ends.** When a finding disappears, the script looks the item up once more. If the item or its ad group, asset group or campaign is removed, or the item no longer exists: "Item removed". If it is paused while `INCLUDE_PAUSED` is off, or its campaign no longer matches your name filter: "No longer tracked". Otherwise Google approved it or dropped that policy: "Fixed". If the lookup fails: "Gone (could not check)".

## When the monthly summary arrives

1. **Look at "Came back this month" first.** A policy that returns on the same item means the fix did not hold: the landing page broke again, or the edited text still has the flagged word. Fix the cause, not the ad.
2. **Check the repeat landing pages in the Summary tab.** "Destination not working" on several sitelinks with pages from the same section usually means a site change (a renamed collection, a removed language version), not a Google mistake. Fix or redirect the pages, then the ads.
3. **Look at the open-the-longest list.** Items in paused campaigns stay disapproved for months and come back to life with the campaign. Fix them before you enable the campaign again, or remove what you will never use.
4. **Compare fix times per policy.** A long median on one policy shows where the team gets stuck: an appeal that waits, a page nobody owns.
5. **For anything open right now in an enabled campaign,** use [Disapproved Ads Alert](/free/disapproved-ads-alert-script) and Google's guide on fixing and appeals: **Tools > Troubleshooting > Policy manager**.

## Limits

- The history starts on the first run. Findings open on that day are marked "Already open on first run": their real start is unknown, so they are left out of "new" counts and fix times, and the email says "since ... or earlier".
- One run a day means dates are accurate to a day. A disapproval that appears and is fixed between two runs is never seen.
- A finding is one item plus one policy. A sitelink linked to 3 campaigns is 3 items, as in Disapproved Ads Alert; for Performance Max the status is per asset in each asset group.
- Findings Google marks as descriptive or broadening do not limit serving and are not logged. Constraints (which countries or devices a limited item is restricted to) are not logged; Policy manager shows them.
- The evidence is only what the API returns, and it is often empty (on the real account below, the "Destination not working" sitelinks came back with an empty evidence entry). The landing page column then shows the item's final URL; Performance Max assets have none.
- Removed items are not read. If you remove an item and a finding was open on it, it ends as "Item removed".
- The Log grows by one line per finding, not per day, so it stays small; a Google Sheet still has a cell limit for very large accounts.
- Products disapproved in Merchant Center are not covered: use the [Merchant Center Health](/free/merchant-center-health-script) script for that.

## Verification log (December 2026)

**Is there a policy history in Google Ads already? No, and this was checked, not assumed.**

- `change_event` keeps "Changes made through the UI or API in the past 30 days" ([change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event)): changes people and tools made, with old and new values of the fields they changed. Its resource types (AD, AD_GROUP_AD, ASSET, CAMPAIGN_ASSET, AD_GROUP_ASSET, CUSTOMER_ASSET and others, [ChangeEventResourceType](https://developers.google.com/google-ads/api/reference/rpc/v26/ChangeEventResourceTypeEnum.ChangeEventResourceType)) do not include asset group assets, and a policy review is not a change anybody made. On the real account below, `change_event` for those six types from 2 to 31 December 2026 returned 28 events; the changed fields were status, ad text, final URLs, promotion details and new links, and not one of them was `policy_summary`.
- `change_status` only says that a resource was ADDED, CHANGED or REMOVED ([change_status fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_status)), with no policy fields.
- `policy_summary` on `ad_group_ad`, `asset_group_asset` and `asset` is the current state only: "The list of policy findings for this ad." No resource keeps past findings.

| What | Google source | What it says |
|---|---|---|
| `ad_group_ad.resource_name` (the item ID in the log) | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "Ad group ad resource names have the form: customers/{customer_id}/adGroupAds/{ad_group_id}~{ad_id}" |
| `ad_group_ad.policy_summary.approval_status` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The overall approval status of this ad, calculated based on the status of its individual policy topic entries." |
| `ad_group_ad.policy_summary.policy_topic_entries`, `.review_status` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The list of policy findings for this ad." |
| `asset_group_asset.resource_name`, `asset_group_asset.policy_summary.*` | [asset_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group_asset) | "customers/{customer_id}/assetGroupAssets/{asset_group_id}~{asset_id}~{field_type}"; "The list of policy findings." |
| `asset.policy_summary.*`, `asset.final_urls` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "The list of policy findings for this asset."; "A list of possible final URLs after all cross domain redirects." |
| `campaign_asset.resource_name`, `ad_group_asset.resource_name`, `customer_asset.resource_name` and their status and field type | [campaign_asset](https://developers.google.com/google-ads/api/fields/v26/campaign_asset), [ad_group_asset](https://developers.google.com/google-ads/api/fields/v26/ad_group_asset), [customer_asset](https://developers.google.com/google-ads/api/fields/v26/customer_asset) | "CampaignAsset resource names have the form: customers/{customer_id}/campaignAssets/{campaign_id}~{asset_id}~{field_type}" |
| Approval statuses | [PolicyApprovalStatus](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyApprovalStatusEnum.PolicyApprovalStatus) | "APPROVED_LIMITED Serves with restrictions." / "DISAPPROVED Will not serve." |
| A finding has a topic, a type and evidences | [PolicyTopicEntry](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEntry) | "Each PolicyTopicEntry has a topic that indicates the specific ads policy the entry is about and a type to indicate the effect" |
| Which findings limit serving | [PolicyTopicEntryType](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEntryTypeEnum.PolicyTopicEntryType) | "DESCRIPTIVE May be of interest, but does not limit how the resource is served." |
| Enum numbers, used only when a value comes back as a number (the API tool returned the finding type as `2` for a disapproved video) | [policy_topic_entry_type.proto](https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v26/enums/policy_topic_entry_type.proto), [policy_approval_status.proto](https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v26/enums/policy_approval_status.proto), [policy_review_status.proto](https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v26/enums/policy_review_status.proto) | "PROHIBITED = 2;", "APPROVED_LIMITED = 3;", "REVIEWED = 3;" |
| Evidence kinds | [PolicyTopicEvidence](https://developers.google.com/google-ads/api/reference/rpc/v26/PolicyTopicEvidence) | "destination_not_working DestinationNotWorking Details when the destination is returning an HTTP error code" |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case in the query" |
| Fixing and appeals, Policy manager path | [Fix a disapproved ad or appeal a policy decision](https://support.google.com/google-ads/answer/9338593?hl=en) | "Each ad is limited to 3 appeals." |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |
| Leader's version | [Google Ads Script to Receive Disapproved Ads Alerts, nilsrooijmans.com](https://nilsrooijmans.com/google-ads-script-disapproved-ads-alerts/) | version 2.0 (GAQL since June 2022): disapproved ads only, in enabled campaigns, ad groups and ads; each run clears the sheet and writes campaign, ad group, ad ID, ad type, approval status and policy names, and emails the count. No assets, no limited ads, no paused items, and no history: the sheet is overwritten, so first-seen and fixed dates are not kept. He also has a separate "Past violations" script about Google's re-review, which this page did not read |

All five queries of the script ran read-only on one real Google Ads account through the API on 31 December 2026, with the script's own filters and defaults (enabled and paused items, disapproved and limited): ads 0 rows, Performance Max assets 4 rows, ad group assets 0, campaign assets 6, account assets 0. So the script would log **10 policy findings** on its first run, all disapproved: 4 YouTube video assets with "Unavailable video" in the asset groups of 4 Performance Max campaigns, 5 sitelinks with "Destination not working" in one Dynamic Search Ads campaign, and 1 sitelink with "Animal cruelty" on a play sofa product page. All 10 sit in paused campaigns, which is why Disapproved Ads Alert, which reads enabled campaigns only, reports 0 for the same account. The lookup queries the script uses when a finding disappears (`... WHERE <resource>.resource_name IN (...)`) ran on the same account for `asset_group_asset`, `campaign_asset`, `ad_group_ad` and `customer_asset` without errors.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): an account with no findings in the middle of the month → 5 queries, a Daily line with zeros, no email; the 10 real findings over a month → first run logs all 10 as "already open on first run" with no email, a week later 2 sitelinks are fixed, 1 video link is removed and a new ad is disapproved for a 404 on the Climbing Ladders page (its descriptive finding left out), ten days later that sitelink comes back as occurrence 2 and the new ad is fixed after 10 days; the Summary shows the sitelink as a repeat offender and the Climbing Ladders page with 2 items and 3 findings, and on 1 January 1 email: 2 new, 3 fixed (median 10 days over the 1 that started after install), 1 removed, 8 still open, "Destination not working" 7; a second run that day sends no second email and does not double the Daily line; edge cases → paused items off and a Brand filter leave 2 of 13 findings, a finding type and approval status returned as numbers are read correctly, a disapproved ad with only a descriptive finding is logged as "No reason given", a failing lookup closes findings as "Gone (could not check)" without a crash, no `EMAIL` sends nothing. Not yet run inside Google Ads Scripts itself.
