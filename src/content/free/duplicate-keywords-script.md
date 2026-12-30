# Duplicate Keywords: a free Google Ads script that finds keywords you added more than once

When the same keyword sits in two ad groups or two campaigns, the copies do not bid against each other: Google lets only one of them show an ad for a search. The other copy collects a few stray impressions, your clicks and conversions get split between two rows, and you can no longer tell which ad group, ad and landing page really work. This script finds those copies, puts their numbers side by side and tells you which one performs best, so you know which to keep.

- **What it finds:** enabled keywords in enabled ad groups of enabled Search campaigns that have the same text and the same match type somewhere else in the account. Case, extra spaces and old "+" signs are ignored; for broad match the word order is ignored too.
- **What it shows per copy:** campaign, ad group, status, Quality Score, impressions, clicks, cost, conversions and CPA over the last 30 days, and which copy performs best.
- **Where they really overlap:** a second tab lists search terms that came in on two or more different keywords, so you also see near-duplicates like "goodevas" and "good evas".
- **No false alarms for country campaigns:** the same keyword in a campaign for Germany and a campaign for Austria does not compete. Those copies are listed apart and do not count as a problem.
- **What it changes:** nothing. It reads keywords, search terms and location targets, writes to a spreadsheet and, if you want, sends one email. It never pauses or removes a keyword.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Duplicate Keywords" and paste the code below.
3. Leave `SPREADSHEET_URL` empty on the first run. Put your email in `EMAIL` if you want a summary.
4. Click **Authorize now**, then **Preview**. The Logs show how many duplicate groups were found and the spreadsheet link. Paste that link into `SPREADSHEET_URL`, so the next runs write into the same file.
5. On the Scripts page, set Frequency to **Monthly**, or run it by hand after you build, copy or merge campaigns.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `duplicate-keywords.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | empty creates a new spreadsheet, its link is in the Logs; a link writes into that sheet |
| EMAIL | empty (off) | where the summary goes; several addresses separated by commas |
| DAYS | 30 | cost, clicks and conversions of the last N days, ending yesterday |
| ACROSS_MATCH_TYPES | false | `false` = a duplicate is the same text with the same match type; `true` = the same text with any match type, so [red car] and "red car" are one group |
| SKIP_DIFFERENT_LOCATIONS | true | copies in campaigns that have no location target in common are listed apart and not counted; `false` counts them like any other duplicate |
| CHECK_SEARCH_TERMS | true | also list search terms that came in on 2 or more different keywords |
| MIN_TERM_IMPRESSIONS | 10 | a search term needs at least this many impressions in total to be listed |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab, biggest groups first |

Defaults are a **rule of thumb**, not a Google number. `MIN_TERM_IMPRESSIONS` only hides search terms too small to act on; set it to 0 to see all of them.

## What the sheet shows

- **Summary:** the period, how many enabled keywords were read, the duplicate rule, how many duplicate groups and copies were found and what they cost, how many keywords are the same only in campaigns with different locations, and how many search terms came in on 2 or more keywords.
- **Duplicates:** one row per copy, with a group number, the keyword as written, match type, where the copies are ("Same ad group", "Across ad groups" or "Across campaigns"), campaign, ad group, status, Quality Score, impressions, clicks, cost, conversions, CPA and "Best copy". Groups are sorted by cost. Copies in campaigns with no location in common come last, marked "Different locations: these copies do not compete".
- **Search terms on 2+ keywords:** each search term that came in on two or more different keywords in the period, one row per keyword, with its campaign, ad group, impressions, clicks, cost, conversions and CPA. Sorted by impressions.

**Best copy** is the copy with the most conversions (a tie goes to the lower CPA). When no copy has a conversion, it is the copy with the most clicks. When no copy has a click, the cell stays empty: there is nothing to judge by.

The email, if `EMAIL` is set, lists up to 10 duplicate groups with every copy's clicks, cost, conversions, CPA and Quality Score and marks the best one. No email when there are no duplicates; the Logs still show "OK".

## When you get an alert

1. **Copies in the same campaign:** keep the copy marked best, in the ad group whose ads and landing page fit the keyword, and pause the others. Google uses only one keyword per search anyway, so you lose no reach.
2. **Copies across campaigns with the same targeting:** decide which campaign should own the keyword (budget, bid strategy, ads), keep it there and pause it in the other. If you want the other campaign to stop getting those searches, add the keyword as a negative there.
3. **Copies with different match types** (with `ACROSS_MATCH_TYPES` on): this is often on purpose. Google says a phrase keyword already covers the searches of the same exact keyword, and an identical exact keyword is preferred for its own search. Keep both only if you bid or write ads differently for the exact search.
4. **A search term on 2 or more keywords:** look at which keyword got most of it. If the wrong ad group wins, add the search as an exact negative there, or make the keywords in each ad group clearly different.
5. **Copies in different countries:** nothing to do. They do not compete; they are only listed so you know they exist.

Pause before you remove: a paused keyword keeps its history, a removed one cannot be turned back on.

## What Google says about duplicate keywords

- When several of your keywords can match the same search, "they don't compete with each other in the auction". Only one of them can trigger an ad.
- Which one serves goes by priority: first an exact keyword identical to the search, then a phrase or broad keyword (or Performance Max search theme) identical to the search, then the most relevant ad group by AI, and last the highest Ad Rank.
- For broad match, Google treats "red car" and "car red" as duplicates and uses the one with the higher Ad Rank. Adding such copies "won't affect your costs or performance", but only one keyword is used.
- A keyword may still lose to another one when it is not eligible: low search volume, a budget-limited campaign, or all ads in its ad group disapproved.

## Limits

- "Duplicate" here means the same text after lower case, single spaces and removing old "+" signs. "goodevas" and "good evas" are different texts, so they are not a duplicate group; the search terms tab shows when they catch the same searches.
- With `ACROSS_MATCH_TYPES` on, the word order counts for every keyword, so broad "car red" and exact "red car" are not grouped.
- The location check compares the exact location targets. A campaign for Germany and a campaign for Berlin count as "no location in common", although Berlin is inside Germany. If you use nested locations, set `SKIP_DIFFERENT_LOCATIONS` to `false`. Language targets and ad schedules are not compared.
- Only Search campaigns, only enabled keywords in enabled ad groups and campaigns. Performance Max search themes, Shopping, negative keywords and paused copies are left out.
- The script does not check keywords across accounts; run it in each account.
- Search terms that Google does not report, for example for privacy, are not in the search terms tab.
- CPA needs conversions: with 0 conversions the CPA cell stays empty, not 0. Quality Score stays empty when Google has not given one.
- The sheet is rewritten on every run. It does not keep history.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Keywords matching one search do not compete, only one triggers an ad; priority order | [About ad group and asset group prioritization within a Google Ads account](https://support.google.com/google-ads/answer/2756257?hl=en) | "If multiple keywords, targeting the same domain, are eligible to match the same search term, they don't compete with each other in the auction." |
| Broad "red car" and "car red" are duplicates; phrase covers exact searches; identical exact preferred | [About keyword matching options](https://support.google.com/google-ads/answer/7478529?hl=en) | "will be recognized as duplicates and the one with the higher Ad Rank will be used." |
| `ad_group_criterion.keyword.text`, `.keyword.match_type` (BROAD, EXACT, PHRASE), `.status`, `.type` (KEYWORD), `.negative`, `.quality_info.quality_score`, `.resource_name` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | `quality_score`: "This field may not be populated if Google does not have enough information to determine a value." |
| `keyword_view` with `metrics.impressions`, `.clicks`, `.cost_micros`, `.conversions`, `segments.date`; `ad_group_criterion` and `campaign` fields can be selected with it | [keyword_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | Attributed resources: "accessible_bidding_strategy ad_group ad_group_criterion bidding_strategy campaign customer" |
| `campaign_criterion.location.geo_target_constant`, `.type` (LOCATION), `.negative` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "The geo target constant resource name." |
| `search_term_view.search_term`, `segments.keyword.ad_group_criterion`, `segments.keyword.info.text`, `.match_type` | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | `segments.keyword.ad_group_criterion`: "The AdGroupCriterion resource name." |
| `campaign.status`, `campaign.advertising_channel_type` (SEARCH) | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The four queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026): 4 enabled keywords ("goodevas" and "good evas", phrase, each in a brand campaign for Germany and one for Austria), 4 keyword_view rows, 2 location targets (Germany, Austria) and 195 search term rows. By text the account has 2 duplicate groups across campaigns, USD 993.72 together, but each campaign targets one country, so they do not compete. 12 search terms of 10+ impressions came in on both "goodevas" and "good evas" inside one country campaign, for example "goodevas klettergerüst".

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): the real account's rows as they are → 0 duplicate groups, 2 listed as "Different locations", 12 search terms on 2+ keywords, no email; the same rows with `SKIP_DIFFERENT_LOCATIONS` off → 2 groups, 1 email, "good evas" best in Austria (8 conversions against 7.63, CPA USD 12.50 against 97.85) and "goodevas" best in Germany (26.15 conversions); made-up edge rows (broad "red car", "car  Red" and "+red +car", exact [red car], a campaign with no location targets, copies with no clicks, a filtered "Brand" campaign, empty Quality Score, no `EMAIL`) → broad copies grouped in any word order, with `ACROSS_MATCH_TYPES` on [red car] joins the broad group and is best with 3 conversions, an all-zero group has no best copy, the Brand campaign left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
