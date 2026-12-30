# Negative Keyword Conflicts: a free Google Ads script that finds negatives blocking your own keywords

A negative keyword added months ago to a shared list, a campaign or an ad group can quietly stop one of your own keywords from showing. Google Ads does not stop you from adding it. This script checks every enabled keyword in your Search campaigns against every negative that applies to it and lists the conflicts in one Google Sheet, the most expensive keyword first.

- **What it finds:** negative keywords at ad group level, campaign level, in negative keyword lists attached to the campaign and in the account-level negative keyword list that block an enabled keyword. Each keyword is tested as if its text were the search, with Google's rules for negatives.
- **How hard it blocks:** "Blocks the keyword" when the negative is no stricter than the keyword, for example a broad negative "sale" on any keyword with the word "sale". "Blocks only the search worded like the keyword" when, for example, an exact negative [red shoes] sits next to a broad keyword red shoes: the keyword still shows for other searches, but not for its own wording.
- **What it changes:** nothing. It reads keywords and negatives, writes to a spreadsheet and, if you want, sends one email. It never removes a negative or a keyword.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Negative Keyword Conflicts" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary when a conflict is found.
4. Click **Authorize now**, then **Preview**. The Logs show how many keywords were checked, how many conflicts were found and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `negative-keyword-conflicts.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 30 | keyword cost, clicks and conversions from the last N days, ending yesterday |
| SHOW_PARTIAL | true | also list negatives that block only the search worded like a broad or phrase keyword; false lists only negatives that block the keyword |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 5000 | rows in the Conflicts tab, most expensive keyword first |

Defaults are a **rule of thumb**, not a Google number. If your account has many partial conflicts you have already looked at, set `SHOW_PARTIAL` to false.

## What the sheet shows

- **Summary:** the cost period, how many enabled keywords were checked, how many negatives apply to them, how many conflicts were found, how many block the keyword, how many keywords are affected and what they cost.
- **Conflicts:** one row per negative and keyword pair: the negative keyword, its match type, where it lives ("Ad group", "Campaign", "List: name of the list" or "Account list: name"), the blocked keyword, its match type, the effect, campaign, ad group, and the keyword's cost, clicks and conversions in the period. Sorted by cost.

The email, if `EMAIL` is set, gives the counts and the first 10 conflicts. No email when nothing is found; the Logs still show "OK". A keyword blocked for a long time often shows 0 cost: that is the point, it could not spend. Look at those rows too.

## When you find a conflict

1. **The negative is wrong for this campaign:** remove it from the campaign or ad group, or detach the list from this campaign. A list built for one campaign (for example brand words kept out of a generic campaign) is often attached to a brand campaign by mistake.
2. **The negative is right, the keyword is not:** pause or remove the keyword. It cannot get the traffic you meant it for.
3. **Both are right:** make the negative narrower. Change a broad negative into phrase or exact, or add the longer phrase you really want to exclude.
4. **Only the search worded like the keyword is blocked:** decide if that one search matters. Often it is the most valuable one, for example an exact brand negative next to a brand phrase keyword.

Start at the top of the "Conflicts" tab: the most expensive keywords come first.

## Limits

- Only enabled keywords in enabled ad groups of enabled Search campaigns. Shopping and Performance Max have no keywords to block.
- The test treats the keyword text as the search. A broad or phrase keyword can still show for close variants and related searches the negative does not cover, so "Blocks the keyword" means its own wording and everything with the negative's words is blocked, not every possible search.
- The text check is exact, as Google's rules for negatives are: "bag" does not block "bags". Google also says negatives account for casing and misspellings; the script handles casing, not misspellings.
- A negative keyword list owned by a manager account can be attached to a campaign (Google allows it). The script reads list words from the account it runs in, so the words of such a list may not be checked; check such lists by hand.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Negative match rules | [About negative keywords, Help 2453972](https://support.google.com/google-ads/answer/2453972?hl=en) | broad: "won't show if the search contains all your negative keyword terms, even if the terms are in a different order"; "Negative keywords don't match to close variants" |
| Account-level negatives apply to Search | [About negative keywords, Help 2453972](https://support.google.com/google-ads/answer/2453972?hl=en) | "it will automatically apply to all eligible search and shopping inventory in relevant campaign types" |
| `ad_group_criterion.keyword.text`, `.keyword.match_type`, `.negative`, `.status`, `.type`, `.criterion_id` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | `negative`: "Whether to target ( false ) or exclude ( true ) the criterion." |
| `campaign_criterion.keyword.text`, `.keyword.match_type`, `.negative`, `.type` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | `keyword.text`: "The text of the keyword (at most 80 characters and 10 words)." |
| `campaign_shared_set.status`, with `campaign` and `shared_set` fields | [campaign_shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_shared_set) | attributed resources: campaign, customer, shared_set; status ENABLED or REMOVED |
| `shared_set.id`, `.name`, `.status`, `.type` (NEGATIVE_KEYWORDS, ACCOUNT_LEVEL_NEGATIVE_KEYWORDS) | [shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_set) | "each shared set holds only a single kind of resource" |
| `shared_criterion.keyword.text`, `.keyword.match_type`, `.type`, selectable with `shared_set` | [shared_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_criterion) | attributed resources: customer, mobile_app_category_constant, shared_set |
| Account-level list is attached through `customer_negative_criterion.negative_keyword_list.shared_set` | [customer_negative_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer_negative_criterion) | "The NegativeKeywordListInfo shared set resource name." |
| `ACCOUNT_LEVEL_NEGATIVE_KEYWORDS` | [SharedSetType enum, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/SharedSetTypeEnum.SharedSetType) | "An account-level set of keywords that can be excluded from targeting." |
| `keyword_view` with `metrics.cost_micros`, `.clicks`, `.conversions`, `segments.date` | [keyword_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | attributed resources include ad_group, ad_group_criterion, campaign |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

Google's own "Negative keyword conflicts" script used to be on the Google Ads Scripts pages; its address now redirects to another script. Its matching rule (a negative counts only when it is no stricter than the keyword) is the "Blocks the keyword" effect here. It read keywords from yesterday's keyword report, so a keyword that had no impressions yesterday, which is exactly what a fully blocked keyword looks like, was never checked. This script reads the keywords themselves.

The queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026). Keywords: 4 rows, two brand keywords ("goodevas" and "good evas", phrase) in two Search campaigns, with no ad group or campaign negatives. Negative keyword lists: attached only to Performance Max, Shopping and a paused Dynamic Search Ads campaign; one of them holds the brand words as phrase and exact negatives, so the real account has no conflict, and would have four if that list were attached to the brand campaign. No account-level list. Keyword cost: 4 rows, USD 993.72 in total.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: the account as it is → no conflict, no email, the lists of other campaigns not even read; the real brand list attached to the DE brand campaign plus an ad group negative, campaign negatives, an account-level list and an old "+" keyword → 8 conflicts, the "good evas" keyword (USD 746.79) first, phrase negatives "Blocks the keyword", exact negatives next to phrase keywords "only the search worded like it", the AT campaign untouched, "godevas" not taken for "goodevas", 1 email; "bag" next to "bags", word order, an ad group negative in another ad group, `SHOW_PARTIAL` false, campaign filters, keywords with no cost, no `EMAIL` → only the two broad negatives with all words in any order listed, no plural or wrong-order matches, the brand campaign skipped, no email, no crash. Not yet run inside Google Ads Scripts itself.
