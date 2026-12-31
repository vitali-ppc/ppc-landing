# Keyword Health: a free Google Ads script that lists keywords Google limits, keywords in the wrong match type group, and keywords that spend without converting

A keyword can look enabled and still not work. Google marks it "Low search volume" and keeps it out of the auction, it slips below the first page bid, it gets disapproved, a campaign negative blocks it, or someone adds a phrase keyword to an ad group called "Exact". None of this sends a notice. This script reads the status Google gives every enabled keyword, checks match types against your naming, lists keywords that cost money without a single conversion, writes it all to a Google Sheet and emails you when something new turns up.

- **Check 1, status:** every enabled keyword in enabled ad groups of enabled Search campaigns that Google marks as not showing or limited, with Google's reason in words: low search volume (rarely served), disapproved, restricted, blocked by a campaign negative keyword, pending or under review, below first page bid estimate, rarely shown due to low Quality Score. Each row has what to do and a link to the Google Help page that explains the status.
- **Check 2, match type vs. name:** ad groups or campaigns whose name says "exact", "phrase" or "broad" but hold keywords of another match type. The ad group name counts first; if it says nothing, the campaign name.
- **Check 3, spend without conversions:** enabled keywords that cost 50 or more over the last 30 days with 0 conversions.
- **When it emails:** only when a problem is new since the last run (it remembers what it found in a tab of the sheet). Problems you already know about do not send the same email every day.
- **What it changes:** nothing. It reads keywords and their stats, writes to a spreadsheet and sends one email. It never pauses a keyword or changes a match type.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

How it differs from our other keyword scripts: [Zero Impressions Alert](/free/zero-impressions-alert-script) finds keywords at 0 impressions; this one reads Google's status for every keyword, also the ones that still get some impressions (for example "below first page bid"). [Quality Score Tracker](/free/quality-score-tracker-script) keeps the Quality Score history and alerts on drops; here Quality Score only appears when Google itself limits the keyword because of it. [Duplicate Keywords](/free/duplicate-keywords-script) finds the same keyword added twice; this script does not look for copies. Run them side by side and nothing is checked twice.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Keyword Health" and paste the code below.
3. Put your email in `EMAIL` at the top. If your names use other words for match types (for example "EM" or "[E]"), put them in `EXACT_WORDS`, `PHRASE_WORDS` and `BROAD_WORDS`.
4. Click **Authorize now**, then **Preview**. The Logs show the link of the new spreadsheet and either "OK: no keyword problem found." or the list of problems. Paste the link into `SPREADSHEET_URL`, so the next runs write to the same sheet and can tell new problems from known ones.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `keyword-health.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' | empty on the first run: a new spreadsheet is created and its link is in the Logs; then paste it here |
| EMAIL | you@example.com | where alerts go; several addresses separated by commas; empty = sheet only |
| EMAIL_ONLY_NEW | true | email only when a problem is new since the last run; `false` = email every run that finds problems |
| DAYS | 30 | impressions, cost and conversions of the last N days, ending yesterday |
| CHECK_STATUS | true | check 1: keywords Google marks as not showing or limited |
| CHECK_MATCH_NAMES | true | check 2: match type does not fit the ad group or campaign name |
| EXACT_WORDS | ['exact'] | words in names that mean exact match only; whole words, not case-sensitive |
| PHRASE_WORDS | ['phrase'] | words in names that mean phrase match only |
| BROAD_WORDS | ['broad'] | words in names that mean broad match only |
| CHECK_SPEND_NO_CONV | true | check 3: keywords with cost and 0 conversions |
| MIN_COST_NO_CONV | 50 | list a keyword with 0 conversions when it cost at least this in `DAYS` (account currency) |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |
| MAX_ROWS | 2000 | rows per tab |

Defaults are a **rule of thumb**, not a Google number. Set `MIN_COST_NO_CONV` to about what one conversion may cost you: a keyword that spent that much without converting deserves a look. Words are matched as whole words, so "broad" does not match "Broadway". A name with words for two match types ("exact + phrase") is not judged and is named in the Summary tab.

## What the sheet and the email show

- **Summary:** run time, period, how many keywords were read, how many problems of each kind, which campaigns were skipped because they ended or have not started, names with two match type words, how many problems are new and how many from the last run are gone.
- **Status:** one row per keyword and reason: whether it is new, the group (not showing, under review, limited, other), campaign, ad group, keyword, match type, Google's status, the reason in words, what to do, the Google Help link, Quality Score, impressions and cost. "Not showing" comes first.
- **Match type:** keyword, its match type, what the name says and whether the word was found in the ad group or campaign name, with impressions, cost and conversions.
- **No conversions:** keywords that cost `MIN_COST_NO_CONV` or more with 0 conversions, the most expensive first, with clicks and Quality Score.
- **Last run:** the list of problems found, used to spot new ones next time. Do not edit it.

The email lists only the new problems in the same three groups (up to 25 per group), with impressions, clicks, cost, conversions and Quality Score, and the link to the sheet. No email when nothing is new; the Logs still say how many known problems there are.

## When you get an alert

1. **Low search volume (rarely served):** Google says the status is "unrelated to quality score, bid, or creatives", so raising the bid does nothing. Broaden the match type or replace the keyword with a more common phrase. If you leave it, Google says there is no negative impact; it comes back by itself when searches grow.
2. **Disapproved or restricted:** hover the status in the Keywords page for the policy. Fix the keyword or its final URL, or appeal if you think Google is wrong.
3. **Blocked by a campaign negative keyword:** you told Google to show and not to show for the same search. Remove the keyword or the negative. Our [Negative Keyword Conflicts](/free/negative-keyword-conflicts-script) script lists every such pair.
4. **Below first page bid estimate:** the keyword shows, but not on the first page, likely due to Ad Rank. Raise the bid if the keyword is worth it, or work on ad relevance, landing page and expected CTR.
5. **Rarely shown due to low Quality Score:** improve the three Quality Score parts, or replace the keyword with a more relevant one.
6. **Match type does not fit the name:** move the keyword to the ad group of its match type, or change its match type. If your structure no longer separates match types, clear the words from the settings.
7. **Cost without conversions:** check the search terms behind the keyword before you pause it. If they are relevant, the landing page or the offer may be the problem, not the keyword. With Smart Bidding, look at a longer period first: conversions of the last days still come in.

## Limits

- Only enabled keywords in enabled ad groups of enabled Search campaigns. Paused keywords, and keywords Google paused for low activity, are not read: their status is "paused", not a problem to fix.
- Keywords in campaigns that ended or have not started yet are skipped and named in the Summary tab.
- Google's documentation lists "limited" and "ended" for some reasons, but the primary status list itself has only eligible, not eligible, paused, pending and removed. The script groups keywords by reason, not by that status, so a "below first page bid" keyword with status "eligible" is still listed as limited.
- Statuses are read as they are today; the numbers are for the last `DAYS` days. A keyword that was limited last week and is fine now does not show.
- The match type check reads names only. It knows nothing about your structure beyond the words you set, and it ignores the old broad match modifier ("+"), which Google retired.
- Cost without conversions uses the "Conversions" column. Conversions that are not counted in that column (secondary goals) do not count here.
- Display Network keywords ("few page matches") are not read: Search campaigns only.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Keyword statuses and what to do | [About keyword status](https://support.google.com/google-ads/answer/2453978?hl=en) | "Keyword is active and can show ads. However, your keyword isn't currently showing ads on the first page" |
| Low search volume | [Low search volume: Definition](https://support.google.com/google-ads/answer/2616014?hl=en) | "unrelated to quality score, bid, or creatives, so editing these won't change the status" |
| No harm in keeping low volume keywords | [Low search volume: Definition](https://support.google.com/google-ads/answer/2616014?hl=en) | "There's no negative impact of having keywords with low search volume status" |
| Exact, phrase and broad match | [About keyword matching options](https://support.google.com/google-ads/answer/7478529?hl=en) | exact match "reaches fewer searches than both phrase and broad match" |
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `ad_group_criterion.system_serving_status` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Output only. Serving status of the criterion." (ELIGIBLE, RARELY_SERVED) |
| RARELY_SERVED means low search volume | [CriterionSystemServingStatus, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/CriterionSystemServingStatusEnum.CriterionSystemServingStatus) | "RARELY_SERVED Low search volume." |
| `ad_group_criterion.primary_status` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Output only. The primary status for the ad group criterion." (ELIGIBLE, NOT_ELIGIBLE, PAUSED, PENDING, REMOVED) |
| `ad_group_criterion.primary_status_reasons` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Output only. The primary status reasons for the ad group criterion." |
| The reasons and what they mean | [AdGroupCriterionPrimaryStatusReason, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/AdGroupCriterionPrimaryStatusReasonEnum.AdGroupCriterionPrimaryStatusReason) | "AD_GROUP_CRITERION_BELOW_FIRST_PAGE_BID The ad group criterion's bid is below the value necessary to serve on the first page." Also LOW_QUALITY, RARELY_SERVED, DISAPPROVED, RESTRICTED, PENDING_REVIEW, UNDER_REVIEW, CAMPAIGN_CRITERION_NEGATIVE ("overridden by negative campaign criterion"), CAMPAIGN_ENDED, CAMPAIGN_PENDING |
| `ad_group_criterion.approval_status` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Output only. Approval status of the criterion." (APPROVED, DISAPPROVED, PENDING_REVIEW, UNDER_REVIEW) |
| `ad_group_criterion.keyword.match_type`, `.keyword.text` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The match type of the keyword." (BROAD, EXACT, PHRASE) |
| `ad_group_criterion.quality_info.quality_score` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "This field may not be populated if Google does not have enough information to determine a value." |
| `keyword_view` with `metrics.impressions`, `metrics.clicks`, `metrics.cost_micros`, `metrics.conversions` | [keyword_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | metrics.conversions: "The number of conversions." |
| `segments.date BETWEEN` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `getRange().setValues()` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app) | creates or opens a spreadsheet |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Both GAQL queries ran read-only on a real Google Ads account through the API (December 2026), exactly as the script sends them. The keyword query returned 4 rows: 2 phrase keywords ("goodevas" and "good evas") in each of 2 brand campaigns, all 4 with status ELIGIBLE, serving status ELIGIBLE, approved, no status reasons, Quality Score 10. The stats query for 1 to 30 December returned the same 4 keywords, every one with conversions (5 to 23.15), so none passes check 3. No campaign or ad group name contains "exact", "phrase" or "broad". So the account is healthy by all three checks. To see real non-eligible values, one more read-only query looked at enabled keywords in any campaign with a status other than ELIGIBLE: all 25 rows it returned (under the limit of 40, so that is all of them) were in a paused campaign with a removed ad group, status NOT_ELIGIBLE with reasons CAMPAIGN_PAUSED and AD_GROUP_REMOVED. The script does not read those, because it takes enabled campaigns and ad groups only. No keyword in the account has serving status RARELY_SERVED.

Compared with the leader: the [Keyword Match Type Validator](https://adsscripts.com/scripts/google-ads-scripts/keyword-match-type-validator) by Nils Rooijmans on adsscripts.com checks names against match types with name markers for exact, broad and modified broad (BMM), writes the issues to a sheet and emails a count. It has no phrase marker and still checks the BMM "+" format, which Google retired. It filters campaigns by label, which ours does not (ours filters by name). Ours adds phrase match, ignores BMM, reads the status Google gives each keyword with the reason and a Help link, lists keywords that spend without converting, and emails only new problems.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node), built from the real account's rows: the real 4 keywords → every tab says nothing found, "OK" in the Logs, no email; the real rows plus 4 problem keywords → 1 email with 5 new problems (low search volume and disapproved under "not showing", below first page bid under "limited", a phrase keyword in an ad group named "exact", and a keyword with USD 75.50 and 0 conversions), the real brand keywords not listed; an edge set on the same sheet: the same data again → no email ("5 known"), then the disapproved keyword fixed and a new keyword blocked by a campaign negative in a campaign named "BROAD" with the reason as a single value, a name with two match words, "Broadway", an ended campaign and no `EMAIL` → 2 new problems logged, no email sent, ambiguous name and ended campaign named in the Summary, "Broadway" not matched, 1 problem counted as gone. Not yet run inside Google Ads Scripts itself.
