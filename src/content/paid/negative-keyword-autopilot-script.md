# Negative Keyword Autopilot: a Google Ads script that adds negative keywords by your rules, but never ones that sold

Finding wasted search terms is the easy half. The dangerous half is the negative itself: a single word with no sales this month can sit inside search terms that sold well last month, or in a Performance Max search term you never look at. This script does both halves. Every week it finds the words, word pairs and search terms that spent money with zero conversions, then checks each one against 90 days of conversions in the whole account before it touches anything. Only the phrases that pass go into one shared negative keyword list, as phrase match, a few at a time, with every action written to a Log.

- **What it checks:** search terms of the last 30 days from Search and Shopping campaigns (and Performance Max, where Google shows them), split into 1, 2 and 3 word n-grams, plus whole search terms and your own block words (for example "free", "jobs").
- **The safety check:** for each candidate it adds up the conversions of every search term in the account that contains the phrase over the last 90 days, all campaigns and all campaign types. 0.5 conversions or more = DANGEROUS, never added. It also refuses phrases with your brand or product words, and phrases that would block one of your own keywords.
- **What it changes:** with `PREVIEW_MODE = true` (the default) nothing. It shows in the sheet and the email what it would add. With `PREVIEW_MODE = false` it creates the list if missing, attaches it to the campaigns in your filter and adds at most 20 phrase match negatives per run. It never removes anything and never touches bids, budgets or keywords.
- **Performance Max:** phrases found there are judged the same way but only reported. You add them by hand.
- **Time to set up:** 10 minutes.

How it differs from our free scripts: [N-gram Negatives](/free/ngram-negatives-script) and [Unexpected Search Terms](/free/unexpected-search-terms-script) find candidates and stop there, and N-gram Negatives only checks conversions in the same 30 days. This script runs the 90-day check across every campaign type and then makes the change itself, within limits.

## What this adds over the free scripts

It builds on five of our free scripts, which only show you:

- [N-gram Negatives](/free/ngram-negatives-script) finds n-grams that spent money with zero conversions in 30 days. Here the same n-grams are the candidates, then they get the 90-day safety check and are added.
- [High-CPA Search Terms](/free/high-cpa-search-terms-script) lists search terms that convert, but too expensively. This script works on the other end, search terms that never convert, and refuses to touch anything that did.
- [Unexpected Search Terms](/free/unexpected-search-terms-script) lists searches with no word of your keyword. Your keywords are used here the other way: a negative that would block one of them is refused.
- [Negative List Cleaner](/free/negative-list-cleaner-script) finds negatives you can delete. This script reads what is already in its list and does not add a phrase an existing negative already blocks.
- [Negative Keyword Conflicts](/free/negative-keyword-conflicts-script) finds negatives that block your own keywords after they were added. This script checks the same thing before adding.

The leaders in this job, and what they do (from their own pages and our market notes, December 2026):

| Leader | What it does | Price (market.md) |
|---|---|---|
| Mike Rhodes Negative Keyword Script | search terms with low CTR, high CPA or poor return, words that repeat in poor search terms, what existing negatives block, conflicts, search intent, optional AI suggestions with your own key; one account or MCC. Its page: "It changes nothing in your account." | $109 once |
| Shabba AI Auto Negative Keywords | rules per campaign with custom words, keyword protection and approximate match for typos, AI relevance scoring; version 17 adds Performance Max search terms as exact negatives to the campaign or to a list, with auto-apply | free |
| ads-scripts "Search Terms Must Match", Brainlabs and adsscripts automatic negatives | add negatives for search terms that do not contain a keyword or a word from a list | free |
| Karooya | negative keyword recommendations over 1, 3, 6 or 12 months, synced after you accept them | $300 for 6 months |
| "Budget Assassin" (Gumroad) | search terms with clicks and zero conversions go straight into negatives | $29 (from a search snippet) |

What you get here in one script: candidates from n-grams, whole search terms and your own block words; a 90-day conversion check across Search, Shopping and Performance Max before any negative is added; protected brand terms and your own keywords respected; a preview mode, a hard limit per run and a Log of every action. Rhodes' script finds and lists, and you add by hand. The free automatic scripts add, but none of the pages we read checks a candidate against older conversions in other campaign types before adding it.

What the leaders have that this script does not: Rhodes reads CTR and ROAS thresholds, labels search intent, uses AI suggestions and runs across an MCC; Shabba uses approximate matching to keep typos of your keywords, AI relevance scoring, and adds Performance Max negatives automatically. Ours only reports Performance Max phrases: Google Ads Scripts offers no `addNegativeKeywordList` for Performance Max campaigns, and a wrong negative there is harder to notice. Ours has no AI step and no typo matching: list brand misspellings in `PROTECTED_TERMS` yourself.

Why the safety check matters, on a real account: in an earlier check of goodevas.de on 3 November 2026 (not re-measured for this page), a first version without the check would have proposed 19 dangerous negatives out of 47, for example "spielbogen" in Germany with 15 purchases.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Negative Keyword Autopilot" and paste the code below.
3. Put your email in `EMAIL`, your brand and product words (and their common misspellings) in `PROTECTED_TERMS`, and words you never want in `BLOCK_WORDS`. Leave `PREVIEW_MODE = true`.
4. Click **Authorize now**, then **Preview**. The Logs show how many search terms were read, the verdicts and the spreadsheet link; paste that link into `SPREADSHEET_URL`. Read the **Candidates** tab. When you agree with what it would add, set `PREVIEW_MODE = false`.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `negative-keyword-autopilot.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| PREVIEW_MODE | true | true = change nothing, only show what would be added; false = make the changes |
| SPREADSHEET_URL | empty | empty creates a new spreadsheet; paste its link here after the first run so the Log keeps growing |
| EMAIL | you@example.com | where the summary goes; several addresses separated by commas; empty = no email |
| NEGATIVE_LIST_NAME | Negative Keyword Autopilot | the shared negative keyword list the script fills; created if missing |
| FIND_DAYS | 30 | look for wasted spend in the last N days, ending yesterday |
| CHECK_DAYS | 90 | safety check over the last N days (at least FIND_DAYS) |
| MIN_COST | 20 | a phrase is a candidate when it spent at least this much in FIND_DAYS with 0 conversions (account currency) |
| DANGER_CONV | 0.5 | DANGEROUS when the search terms containing the phrase have at least this many conversions in CHECK_DAYS |
| MAX_ADDS_PER_RUN | 20 | never add more negatives than this in one run; the rest wait for next week |
| MAX_WORDS | 3 | n-grams of 1 to 3 words; whole search terms are candidates too |
| MIN_TERMS | 2 | a word or word pair must appear in at least this many different search terms; a whole search term counts on its own |
| MIN_WORD_LENGTH | 3 | skip one-word candidates shorter than this ("in", "de", "1") |
| BLOCK_WORDS | empty | words you never want, e.g. `['free', 'jobs']`; checked at any cost, still go through the safety check. You can also list them in column A of the **Rules** tab |
| PROTECTED_TERMS | empty | brand and product words that must never be blocked; also column B of the **Rules** tab |
| INCLUDE_SHOPPING | true | Shopping campaigns are read and get the list too; false = Search only |
| ATTACH_LIST | true | attach the list to every enabled Search (and Shopping) campaign in the filter that does not have it yet |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. 0.5 conversions catches a phrase that sold once even when Google split the credit with another click (data-driven attribution counts parts of a conversion). 20 adds per run keeps a mistake small and lets you read every week's list. MIN_TERMS 2 stops one expensive long search term from turning into negatives for each of its words, such as "for" or "where"; that search term is judged as a whole instead. In a small account lower MIN_COST; with a long sales cycle raise CHECK_DAYS.

## What the sheet, the email and the Log show

**Candidates** (rewritten every run): each phrase with its source (n-gram, search term or block word), cost in Search and Shopping and in Performance Max over 30 days, clicks, how many search terms contain it, the most expensive one, conversions of all search terms containing it over 90 days with the top converting one, the verdict and the reason:

- **SAFE**: no conversions in the safety window (or fewer than `DANGER_CONV`).
- **DANGEROUS**: search terms containing it converted in the safety window. Never added.
- **SKIPPED**: contains a protected term, would block one of your keywords, or is already blocked by a negative in the list.

The last column says whether it was added (or would be in preview): "yes", "covered by" a shorter phrase picked in the same run, "over MAX_ADDS_PER_RUN", "Performance Max, report only", or "list is full".

**Log** (appended, never cleared): date, entity (the list or a campaign), old value, new value, reason, applied yes or no. In preview every line says "no" with the reason, so you see exactly what a live run would do.

**Rules**: column A block words, column B protected terms, one per row. The script reads them on every run on top of the settings.

**Email:** what was added (or would be), the DANGEROUS phrases with the search term that sold, the Performance Max phrases to add by hand, and how many safe phrases wait for next week. No email when there is nothing to add, nothing dangerous and nothing in Performance Max.

## When you get the email

1. **In preview, read the whole Candidates tab once.** A phrase can be SAFE by the numbers and still be part of what you sell (a product word that had a slow quarter). Put such words in `PROTECTED_TERMS`, then set `PREVIEW_MODE = false`.
2. **Read the DANGEROUS list.** These are the negatives that would have cost you sales. If a phrase is DANGEROUS only because of one search term that you know is junk, add the exact long search term by hand instead of the short phrase.
3. **Performance Max phrases:** add them by hand at campaign level, or to the account-level negative keyword list if the word is junk everywhere. Google applies Performance Max negatives to Search and Shopping inventory only.
4. **To undo:** open **Tools > Shared library > Negative keyword lists**, open the list and remove the keyword. The Log says when each one was added.

## Limits

- Phrase match negatives do not block close variants: "spielbogen" does not block "spielbögen". Add singular and plural forms yourself if you want both.
- Search terms that Google hides for privacy are not in the reports, so their cost is not counted and their conversions are not in the safety check.
- Conversions are counted on the click date and keep coming in for days. A phrase with zero conversions in the last week may still get some; the 90-day window is there for that.
- Performance Max search terms come from `campaign_search_term_view`. If Google does not return them for your account, the Logs say so and the safety check uses Search and Shopping only. In our test that version would have called "anleitung" SAFE on the real account below.
- A negative keyword list holds up to 5,000 keywords and an account up to 20 lists. The script stops adding when its list is full and warns at 90%.
- The list is attached to Search and Shopping campaigns only. Google Ads Scripts has no method to attach a negative keyword list to a Performance Max campaign.
- Whole search terms longer than 10 words or 80 characters are skipped: Google does not accept such a keyword.
- One account at a time; no MCC version.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `search_term_view.search_term` | [search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/search_term_view) | "Output only. The search term." |
| `campaign_search_term_view.search_term` (Performance Max search terms) | [campaign_search_term_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_search_term_view) | "Output only. The search term." |
| `campaign.advertising_channel_type`, `campaign.status` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The primary serving target for ads within the campaign."; status values ENABLED, PAUSED, REMOVED |
| `ad_group_criterion.keyword.text`, `.negative`, `.status`, `.type` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | keyword text "at most 80 characters and 10 words"; negative: "Whether to target ( false ) or exclude ( true ) the criterion" |
| `shared_set.member_count`, `.type`, `.name`, `.status` | [shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_set) | member_count: "The number of shared criteria within this shared set." |
| `shared_criterion.keyword.text`, `.type` | [shared_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/shared_criterion) | "The text of the keyword (at most 80 characters and 10 words)." |
| `campaign_shared_set.status` | [campaign_shared_set fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_shared_set) | "Output only. The status of this campaign shared set." |
| `AdsApp.newNegativeKeywordListBuilder()`, `AdsApp.negativeKeywordLists()`, `AdsApp.getExecutionInfo()` | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Returns a new negative keyword list builder for this account." |
| `withName()` and `build().getResult()` | [NegativeKeywordListBuilder](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_negativekeywordlistbuilder) | "Calling build() on the builder creates a NegativeKeywordListOperation which can be used to get the newly created list." |
| `addNegativeKeywords()` with `"shoes"` = phrase match | [NegativeKeywordList](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_negativekeywordlist) | `addNegativeKeyword("\"shoes\"")` "phrase match" |
| `campaign.addNegativeKeywordList()` for Search and Shopping | [Campaign](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_campaign), [ShoppingCampaign](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_shoppingcampaign) | "Adds a negative keyword list to this campaign." |
| No such method for Performance Max in Scripts | [PerformanceMaxCampaign](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_performancemaxcampaign) | the method list has no addNegativeKeywordList (checked December 2026) |
| `isPreview()` | [ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns true if the script is currently being previewed, or false if it is a live execution." |
| Performance Max negatives: Search and Shopping only; campaign or account level | [Negative keywords in Performance Max campaigns](https://support.google.com/google-ads/answer/15726455?hl=en) | "Performance Max negative keywords are applicable to Search and Shopping inventory only." |
| Negative keyword lists can be applied to Performance Max (in Google Ads) | [More visibility and control in Performance Max](https://support.google.com/google-ads/answer/16451273?hl=en) | "we're adding the ability to apply campaign-level negative keyword lists to your Performance Max campaigns" |
| Account-level negatives: 1,000, include Performance Max | [About account-level negative keywords](https://support.google.com/google-ads/answer/11396330?hl=en) | "A limit of 1,000 negative keywords can be excluded for each account." |
| 20 lists, 5,000 per list, 10,000 per campaign | [Account limits](https://support.google.com/google-ads/answer/6372658?hl=en) | "5,000 keywords per negative keyword list"; "10,000 negative keywords per campaign" |
| Phrase match negatives and close variants | [About negative keywords](https://support.google.com/google-ads/answer/2453972?hl=en) | "Negative keywords won't match to close variants or other expansions." |
| Fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail`, `SpreadsheetApp.create` / `openByUrl` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app), [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | sends an email; creates or opens a spreadsheet |
| Leader: Mike Rhodes Negative Keyword Script | [mikerhodes.pages.dev/scripts/neg](https://mikerhodes.pages.dev/scripts/neg) | "It changes nothing in your account." |
| Leader: Shabba AI Auto Negative Keywords | [README on GitHub](https://github.com/charlesbannister/free-google-ads-scripts/tree/HEAD/ai_auto_negative_keywords) | version 17: Performance Max terms added "as exact negatives" when auto-apply is on |

All GAQL queries of the script ran read-only on a real Google Ads account (goodevas.de) through the API on 31 December 2026, exactly as the script sends them. The main search terms query for 1 to 30 December (enabled Search and Shopping campaigns, cost above 0) returned 105 rows: 71 in Brand / DE and 34 in Brand / AT, together 82 different search terms and USD 533.01. There were no enabled Shopping campaigns. On this account Search is a small part of the spend (Performance Max carries the rest), so few candidates were expected, and that is what came out. The campaign query returned 2 campaigns, the keyword query 4 keywords ("goodevas" and "good evas" in each), the list query 7 negative keyword lists (none named "Negative Keyword Autopilot", so a live run would create it). The Performance Max queries also ran; for this page they were narrowed (cost per search term of at least 20, or `LIKE '%anleitung%'`) because the API tool we used fails on very large results.

With `PROTECTED_TERMS = ['goodevas', 'good evas']` and the other defaults the result on the Search data is: **nothing to add**. 4 candidates: "anleitung" (instructions; USD 70.95 in 3 search terms, 0 conversions in December) is DANGEROUS, because the Performance Max search term "goodevas 5 in 1 montessori klettergerüst set anleitung" brought 1 conversion within 90 days; "set" (USD 21.79, 0 conversions in December) is DANGEROUS, one search term with it alone, "goodevas 5 in 1 montessori klettergerüst set", has 6.41 conversions in one row of the 90-day Search report; "goodevas klettergerüst anleitung" and "goodevas anleitung" are SKIPPED as protected. A check that only looked at Search would have called "anleitung" SAFE and added it. Without the brand protection the script would add "goodevas klettergerüst anleitung" and "goodevas anleitung", which is why `PROTECTED_TERMS` comes first in the install steps. Performance Max candidates on this account were not reproduced in the test, because of the size of that report.

Local test (mock of AdsApp, SpreadsheetApp, MailApp, node), 42 checks passed: the real December Search rows above (105 rows) with the safety rows that contain a candidate → nothing added, 0 mutate calls, no Log lines, and with the Performance Max half removed "anleitung" turns SAFE; with `MIN_COST = 100` → no candidate, no email; a made-up lead generation account with `PREVIEW_MODE = true` → 0 mutate calls; the same with `PREVIEW_MODE = false` and `MAX_ADDS_PER_RUN = 3` → exactly 3 phrase match negatives added ("cost" at 0.3 conversions under the 0.5 limit, "jobs", "tap"), the list attached to the 3 campaigns that lacked it, "near me" and "plumbing" DANGEROUS, "boiler manual" refused because it would block the keyword "boiler manual service", "plumber course" already blocked by "course" in the list, a Performance Max phrase only reported, an old Log row kept and 6 new ones; the same with a Preview click → 0 mutate calls, Log says "no (Preview run in Google Ads)"; an edge set with no list yet, numeric enums, rules from the Rules tab, a campaign filtered out by name and a 12-word search term → list created once, attached to the Search and the Shopping campaign only, block word "free" added below MIN_COST, longer phrases "covered by" the shorter one, the 12-word term not a candidate; and an empty account → "OK", no email. Not yet run inside Google Ads Scripts itself.
