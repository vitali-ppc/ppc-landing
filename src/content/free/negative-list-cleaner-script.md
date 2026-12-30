# Negative List Cleaner: a free Google Ads script that finds negative keywords you can delete

Negative keyword lists grow for years: one person adds free, another adds "free download", someone pastes the same list twice. Nothing breaks, but the lists fill up, Google's limit gets closer and nobody can read them any more. This script finds the negatives you can delete without changing which searches are blocked, and lists them in one Google Sheet with the negative that already does the job.

- **What it finds:** exact duplicates (same words and match type in the same place, capital letters ignored) and negatives that a broader negative already covers. Example: a broad negative free makes the phrase negative "free shipping" in the same campaign unnecessary.
- **Where it looks:** ad group negatives, campaign negatives, negative keyword lists and which campaigns they are attached to, and the account-level list. A negative in an ad group is also checked against its campaign, the lists attached to that campaign and the account-level list.
- **How full your lists are:** each list with its number of negatives next to Google's limit (5,000 per list, 1,000 in the account-level list), and how many of them are redundant.
- **What it changes:** nothing. It reads negative keywords, writes to a spreadsheet and, if you want, sends one email. It never removes a negative.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Negative List Cleaner" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary when something is found.
4. Click **Authorize now**, then **Preview**. The Logs show how many negatives were checked, how many are redundant, how full each list is and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Monthly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `negative-list-cleaner.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| LIST_ALERT_SHARE | 0.8 | flag a list filled to this share of Google's limit (here 80%) |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 5000 | rows in the Redundant tab |

`LIST_ALERT_SHARE` is a **rule of thumb**, not a Google number. The limits themselves (5,000 per list, 1,000 in the account-level list, 20 lists per account) are Google's, see the verification log.

With a campaign filter, the script checks negatives of the campaigns that pass it and the lists attached to at least one of them. The account-level list is always checked. Which campaigns a list is attached to is always read in full, so a list is never called redundant because of a campaign the filter hid.

## What the sheet shows

- **Summary:** how many negatives were checked, how many are redundant, how many of them are exact duplicates and how many are covered by a broader negative, how many lists you have out of 20, and how many lists are near the limit.
- **Redundant:** one row per negative you can delete: the redundant negative, its match type, where it lives ("Ad group: campaign > ad group", "Campaign: name", "List: name" or "Account list: name"), the negative that covers it, its match type, where that one lives, and the reason. The reason says both why the words are covered ("Broad negative free already blocks every search with all its words, in any order") and why that place applies ("the list is attached to this campaign").
- **Lists:** every negative keyword list and the account-level list: the number of negatives, Google's limit, the share of the limit used, how many of its negatives are redundant, and the campaigns it is attached to.

The negative named in "Covered by" is always one the script keeps. You can delete every row of the Redundant tab and the same searches stay blocked, in the account as it is today.

The email, if `EMAIL` is set, gives the counts, the lists near the limit and the first 10 redundant negatives. No email when nothing is found; the Logs still show "OK".

## When you find a redundant negative

1. **Exact duplicate in the same list or campaign:** delete one of them. Nothing changes.
2. **Covered by a broader negative in the same place:** delete the longer one. If you added it on purpose because the broad one may go one day, keep it; the sheet only shows that it does nothing today.
3. **Covered from another place:** an ad group negative already in its campaign, a campaign negative already in an attached list or the account-level list. Delete the narrower one, or move all such negatives into one list so there is one place to look.
4. **A list near the limit:** delete its redundant negatives first. That is often enough room for years. Google allows 20 lists per account if you still need more.

Before you delete, read the "Covered by" column once. A broad negative like free blocks "free shipping", but also "gluten free"; if the broad one is a mistake, fix that instead of deleting the long one.

## Limits

- The text check is exact, as Google's rules for negatives are: free does not cover "frees". Capital letters are ignored. A one-word phrase negative is treated like a broad one, because it blocks the same searches.
- A negative covered from another list counts only while that other list is attached to every campaign the first list is attached to. If you later attach the first list to a new campaign alone, the negative is needed again. The reason column names this case.
- A list not attached to any campaign is checked only for repeats inside itself.
- The account-level list counts as covering only Search, Performance Max, App, Shopping, Smart and Local campaigns (Google's list). A Display or Video campaign negative is never called redundant because of it.
- A negative keyword list owned by a manager account can be attached to a campaign. The script reads list words from the account it runs in, so it does not see the words of such a list.
- It does not tell you whether a negative is a good idea, only whether it does anything. For negatives that block your own keywords, use the Negative Keyword Conflicts script.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare months.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Negative match rules, no close variants | [About negative keywords, Help 2453972](https://support.google.com/google-ads/answer/2453972?hl=en) | broad: "your ad won't show if the search contains all your negative keyword terms, even if the terms are in a different order"; "Negative keywords won't match to close variants or other expansions." |
| Words starting with "-" and "site:" are ignored in negatives | [About negative keywords, Help 2453972](https://support.google.com/google-ads/answer/2453972?hl=en) | a negative "dark -chocolate" is "considered the same as just "dark"" |
| 5,000 negatives per list, 20 lists per account | [About your Google Ads account limits, Help 6372658](https://support.google.com/google-ads/answer/6372658?hl=en) | "5,000 keywords per negative keyword list (Manager account or child account)" |
| 1,000 negatives in the account-level list; the campaign types it applies to | [About account-level negative keywords, Help 11396330](https://support.google.com/google-ads/answer/11396330?hl=en) | "A limit of 1,000 negative keywords can be excluded for each account."; it applies to "Search, Performance Max, App, Shopping, Smart, and Local campaigns" |
| `shared_set.id`, `.name`, `.status`, `.type` (NEGATIVE_KEYWORDS, ACCOUNT_LEVEL_NEGATIVE_KEYWORDS) | [shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_set) | "each shared set holds only a single kind of resource" |
| `shared_criterion.keyword.text`, `.keyword.match_type`, `.type`, selectable with `shared_set` | [shared_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_criterion) | "The text of the keyword (at most 80 characters and 10 words)."; attributed resources: customer, mobile_app_category_constant, shared_set |
| `campaign_shared_set.status`, with `campaign` and `shared_set` fields | [campaign_shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_shared_set) | attributed resources: campaign, customer, shared_set; status ENABLED or REMOVED |
| Account-level list attached through `customer_negative_criterion.negative_keyword_list.shared_set` | [customer_negative_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer_negative_criterion) | "The NegativeKeywordListInfo shared set resource name." |
| `campaign_criterion.keyword.text`, `.keyword.match_type`, `.negative`, `.status`, `.type` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | `negative`: "Whether to target ( false ) or exclude ( true ) the criterion."; status ENABLED, PAUSED, REMOVED |
| `ad_group_criterion.keyword.text`, `.keyword.match_type`, `.negative`, `.status`, `.type` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | `negative`: "Whether to target ( false ) or exclude ( true ) the criterion." |
| `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The Negative Keyword List cleaner on adsscripts.com (Martijn Kraan, 2020) does the same check inside each list and then changes the account: it lowercases negatives, turns one-word phrase negatives into broad and removes redundant ones. This script only reports, because deleting negatives in bulk is hard to undo. It also checks across places (ad group, campaign, attached lists, account-level list) and counts how full each list is, which the adsscripts.com version does not.

The queries ran read-only on one real Google Ads account through the API on 30 December 2026: 7 negative keyword lists with 802 negatives (796 broad, 4 exact, 2 phrase), 22 list-to-campaign attachments, 0 campaign negatives, 0 ad group negatives, no account-level list. Run on those rows, the script finds 134 of 802 negatives redundant: 20 exact duplicates and 114 covered by a broader negative, for example "pdf kostenlos" under kostenlos in the same list, and the exact negative [goodevas] under the one-word phrase negative "goodevas". 43 of them are covered from another list attached to the same campaign. The biggest list is 332 of 5,000 (6.6%).

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: 3 real lists with no overlap and their real attachments → nothing redundant, no email; all 7 real lists plus campaign, ad group and account-level negatives → 144 redundant, ad group negatives covered by their campaign and by an attached list, a campaign negative covered by the account-level list, a Display campaign negative not covered by it, "Free" next to "free" reported as capital letters only, every "Covered by" negative kept, 1 email; two lists on the same campaigns holding the same word, a one-word phrase next to a broad one, word order, a plural, a list at 82% of the limit, campaign filters, no `EMAIL` → only one of the two list copies reported, the broad one kept, "shoes running buy" not covered by "running shoes", "bags sale" not covered by bag, the list flagged at 82%, the brand campaign and its list left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
