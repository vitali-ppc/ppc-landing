# Ad Grants Policy Checker: a free Google Ads script that emails you when your Ad Grants account breaks a program rule

Google Ad Grants gives nonprofits free Search ads, but only while the account follows the program's own rules on top of the normal Google Ads policies: a 5% click-through rate every month, at least one conversion a month, no single-word keywords, no keywords with Quality Score 1 or 2, location targeting, sitelinks, conversion-based bidding. Break one and the account can be deactivated, often without a personal warning. This script checks those rules every day and emails you what breaks them, with the campaign, ad group or keyword and what to do.

- **Rules it checks:** account CTR under 5% last month and this month so far, fewer than 1 conversion last month, single-word keywords (Google's exceptions and your brand words skipped), keywords with Quality Score 1 or 2, Search campaigns with fewer than 2 ad groups, ad groups with fewer than 2 ads, fewer than 2 unique sitelinks, campaigns without location targeting, campaigns not on Maximize conversions, Maximize conversion value, Target CPA or Target ROAS.
- **Hints it adds:** keywords with a "below average" landing page experience (Google's sign of an overly generic keyword), a conversion rate so high that clicks nearly equal conversions, Search campaigns that serve with fewer than 2 sitelinks, and, when CTR is a problem, the keywords with the most impressions under 5% CTR, which Google tells you to pause first.
- **What it changes:** nothing. It reads campaigns, keywords, ads, sitelinks and stats and sends one email. It never pauses or edits anything.
- **Time to set up:** 5 minutes.

How it differs from the other free scripts: [Quality Score Tracker](/free/quality-score-tracker-script) keeps a daily history of Quality Score and alerts when an expensive keyword drops; here Quality Score 1 or 2 is one Ad Grants rule among ten, checked as a yes or no. [RSA Overview](/free/rsa-overview-script) rates every responsive search ad and lists ad groups with fewer than 2 of them in a sheet; here "2 ads per ad group" is only one line of the Ad Grants check. [Disapproved Ads Alert](/free/disapproved-ads-alert-script) covers the standard Google Ads policies that Ad Grants accounts also have to follow. Use this script only on an Ad Grants account: on a paid account most of these rules do not apply.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Ad Grants Policy Checker" and paste the code below.
3. Put your email in `EMAIL` and your organization's name words in `BRAND_WORDS` (for example `['unicef']`), so your brand keyword is not flagged as a single word.
4. Click **Authorize now**, then **Preview**. The Logs show how many campaigns, ad groups and keywords were checked and the CTR of last month.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `ad-grants-policy-checker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where to send the alert; several addresses separated by commas |
| BRAND_WORDS | empty | your own brand words; Google allows them as single-word keywords |
| ALLOWED_SINGLE_WORDS | empty | other single words Google accepts for you, such as a recognized medical condition |
| CHECK_CONVERSIONS | true | Google's conversion rule applies to accounts created on or after 1 January 2018, or on conversion-based Smart bidding; set false only if neither is true for you |
| CHECK_BIDDING | true | Google's bidding rule applies to accounts created on or after 22 April 2019; set false for older accounts |
| HIGH_CONV_RATE | 0.5 | hint when conversions are 50% of clicks or more |
| MAX_ITEMS_PER_SECTION | 50 | lines per section in the email; the rest is counted |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

The 5% CTR, 1 conversion a month, Quality Score 1 or 2, 2 ad groups, 2 ads, 2 sitelinks and the list of allowed bid strategies are **Google's numbers** (sources below). `HIGH_CONV_RATE` and `MAX_ITEMS_PER_SECTION` are a **rule of thumb**, not a Google number: Google only says clicks "should not nearly equate" to conversions.

The name filters apply to the campaign, ad group, keyword and sitelink checks. They do not apply to CTR and conversions, because Google measures those for the whole account.

## What the email shows

Three groups, each with a "What to do" line:

- **Breaks an Ad Grants rule:** last month's account CTR with clicks and impressions, plus the month before, and the sentence "two months in a row" when both are under 5%; last month's conversions; the campaigns, ad groups and keywords that break a rule, each with its campaign and ad group; the bid strategy of each campaign that is not allowed.
- **Warning:** this month's CTR so far, when it is under 5% and there is still time to fix it.
- **Hints:** not rule breaks by themselves, but worth a look (see the list above).

The subject says how many rules are broken, for example "Ad Grants: 3 rules broken, 1 warning in ...". No email when no rule is broken and there is no warning; the Logs then say "OK" and name any hints.

## When you get an alert

1. **CTR under 5%:** sort your keywords by impressions for the last week and pause the ones with many impressions and low CTR until the total of the enabled keywords is 5% or more. That is Google's own method, and the hints list gives you the first candidates. Check that the CTR rule is not dragged down by keywords that are too broad.
2. **Fewer than 1 conversion:** set up a meaningful conversion (donation, volunteer sign-up, contact form) and count it in "Conversions". Page views or time on site belong in the category "Other", excluded from "Conversions".
3. **Single-word keyword:** pause it or add words that show intent ("dog adoption" instead of "dog"). If it is your brand, add it to `BRAND_WORDS`; if Google accepted it as a medical condition, add it to `ALLOWED_SINGLE_WORDS`.
4. **Quality Score 1 or 2:** pause or remove the keyword. Google also suggests an automated rule that pauses such keywords daily.
5. **Fewer than 2 ad groups or 2 ads:** split the campaign into tightly themed ad groups and give each one 2 ads.
6. **No location targeting, fewer than 2 sitelinks, wrong bid strategy:** set locations where people can use your services, add 2 sitelinks to useful pages, and switch to Maximize conversions or Maximize conversion value (Google allows Maximize clicks only at the start, to gather data).

If the account was already deactivated, fix everything first, then request reinstatement in the Ad Grants help center.

## Limits

- **Only rules a script can see.** The website policy, the annual program survey and "overly generic" keywords cannot be checked by a script. For generic keywords the script uses Google's own hint (a below-average landing page experience) and lists them as a hint, not as a break.
- **Medical conditions and other exceptions are not known to the script.** Google allows single words for "owned brand terms, medical conditions" and a few charity words. The charity words (charity, charities, donate, donation, ngo, ngos, nonprofit, nonprofits, volunteer, volunteering) are built in; your brand and medical terms you add yourself.
- **"Special characters":** Google does not treat terms with dashes, periods or special characters as single words, so `covid-19` is not flagged. Languages written without spaces (Chinese, Japanese, Thai) are not checked for single words.
- **Account age:** Google reviews CTR only once the account is 90 days old, and the conversion and bidding rules depend on when the account was created. The API does not give the creation date: use `CHECK_CONVERSIONS` and `CHECK_BIDDING`.
- **CTR with Smart campaigns:** Smart campaigns are exempt from the 5% rule. If an account has only Smart campaigns, CTR is not checked; if it has both, the email shows the CTR with and without them, because Google does not say which one it uses.
- **Sitelinks:** only sitelinks you added count; automatically created ones are ignored, and the same link text twice counts once. The account check counts all levels; the per-campaign hint counts campaign sitelinks, or account sitelinks when the campaign has none. Ad-group sitelinks are left out of that hint.
- **Months are calendar months in the account's time zone,** up to yesterday.
- **Only enabled Search campaigns** are checked for structure, keywords and bidding. Ad Grants runs on Search and Smart campaigns.
- **One account per run.** It does not loop through a manager account.

## Verification log (December 2026)

Google moved the Ad Grants help pages from support.google.com/grants to the Google for Nonprofits help center (support.google.com/nonprofits); the old /grants/answer/117827 address returns 404 to a plain request. Two current pages carry the rules, and they differ: the **Account management policy** lists location targeting, 2 sitelinks, 5% CTR, conversion tracking, bidding and the survey, but no longer the keyword and ad group rules; the **Ad Grants Policy Compliance Guide**, listed as page 1 of the same "Program policies" section, still names single-word keywords, overly generic keywords, Quality Score 1 or 2 and 2 ad groups per campaign. The script follows both, because both are current Google text.

| What | Source | What it says |
|---|---|---|
| Location targeting, 2 sitelinks | [Account management policy](https://support.google.com/nonprofits/answer/117827?hl=en) | "Ad Grants accounts must have: Proper location settings" ... "At least 2 unique sitelink ad assets." |
| 5% CTR, account level, 2 months | same page | "must maintain a 5% click-through rate (CTR) each month (at the account level, not necessarily each keyword). If the CTR requirement isn't met for 2 consecutive months, your account will be temporarily deactivated." |
| 1 conversion a month | same page | "For accounts created on or after January 1, 2018 or any account using a conversion-based Smart bidding strategy, valid conversion tracking must be set up ... and accrue at least 1 conversion per month." |
| Bid strategies | same page | "Each campaign must use either Maximize conversions, Maximize conversion values, Target CPA, or Target ROAS bidding." (accounts created on or after April 22, 2019; "You can begin with Maximize clicks to gather initial traffic and data") |
| Single-word keywords | [Ad Grants Policy Compliance Guide](https://support.google.com/nonprofits/answer/9314402?hl=en) | "single keywords aren't permitted. Your own brand keywords, approved medical conditions and some other cases are deemed an exception" |
| Overly generic keywords | same page | "overly generic keywords that don't indicate the intent of the person searching to be paused or removed" ... "If a keyword has a landing page experience below average, this indicates that users weren't finding the content" |
| Quality Score 1 or 2 | same page | "requires keywords with a quality score of 1 or 2 to be paused or removed" ; keywords whose Quality Score shows only a dash "are exempt from this policy and not monitored" |
| 2 ad groups, 2 ads | same page | "Create at least 2 ad groups per campaign with a set of highly relevant and tightly knit keywords that align with the 2 associated ads" |
| Clicks vs conversions | same page | "Your total number of clicks should not nearly equate to your total number of conversions." |
| Exceptions list, special characters | [Ad Grants single keyword policy exceptions](https://support.google.com/nonprofits/answer/7587473?hl=en) | charity, charities, donate, donation, ngo, ngos, nonprofit, nonprofits, volunteer, volunteering; "Terms with dashes, periods, or special characters are not treated as single-word keywords." |
| Smart campaigns, 90 days, geo | [Ad Grants' CTR requirements](https://support.google.com/nonprofits/answer/7651240?hl=en) | "Smart campaigns are exempt from the 5% CTR requirement"; "Accounts will not be reviewed for this requirement until 90 days old."; "If you don't set a location, you may serve ads worldwide" |
| `ad_group_criterion.quality_info.quality_score`, `post_click_quality_score`, `keyword.text`, `negative`, `type` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The quality score. This field may not be populated if Google does not have enough information"; "The quality score of the landing page." (ABOVE_AVERAGE, AVERAGE, BELOW_AVERAGE) |
| `campaign_criterion.type`, `negative`, `status` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | type includes LOCATION, LOCATION_GROUP, PROXIMITY; "Whether to target ( false ) or exclude ( true ) the criterion." |
| `customer_asset`, `campaign_asset`, `ad_group_asset`: `field_type`, `status`, `source` | [campaign_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_asset) (and the customer_asset, ad_group_asset pages) | "Source of the campaign asset link." ADVERTISER, AUTOMATICALLY_CREATED |
| `asset.sitelink_asset.link_text` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "URL display text for the sitelink." |
| `campaign.bidding_strategy_type`, `campaign.advertising_channel_type`, `metrics.impressions`, `metrics.clicks`, `metrics.conversions` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The type of bidding strategy."; "The primary serving target for ads within the campaign."; conversions "only includes conversion actions which include_in_conversions_metric attribute is set to true" |
| `segments.month` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Month as represented by the date of the first day of a month." |
| `ad_group_ad.status`; `keyword_view` metrics | [ad_group_ad](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad), [keyword_view](https://developers.google.com/google-ads/api/fields/v26/keyword_view) | "The status of the ad." ENABLED, PAUSED, REMOVED |
| Numeric enum values | googleapis v26 protos: bidding_strategy_type, asset_source, quality_score_bucket | TARGET_SPEND = 9 (Maximize clicks), TARGET_IMPRESSION_SHARE = 15; AUTOMATICALLY_CREATED = 3; BELOW_AVERAGE = 2 |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| Other script: adsscripts.com | [Ad Grants Policy Checker](https://adsscripts.com/scripts/google-ads-scripts/ad-grants-policy-checker) | runs from a manager account over labelled accounts; checks single-word keywords, Quality Score 1 or 2, fewer than 2 ad groups and ads, CTR under 5% last week, and enabled disapproved ads. Built on the old AdWords reports (KEYWORDS_PERFORMANCE_REPORT, AD_PERFORMANCE_REPORT), checks CTR for "last week" while Google measures per month, and a typo (`lenght`) means single-word keywords alone never trigger the email. Not covered there: conversions, sitelinks, location targeting, bidding, Google's exception list. |

Queries checked read-only on one real Google Ads account through the API. **This is a commercial account, not an Ad Grants account: it was used only to check that the queries run, and the numbers say nothing about Ad Grants.** With the script's own filters on 31 December 2026: the monthly query (1 October to 30 December) returned 51 rows, CTR 1.9% in October (43939 clicks / 2355663 impressions), 1.9% in November (52010 / 2727823) and 1.6% in December so far (47316 / 2920924), most of it from Performance Max and Shopping; 5 enabled campaigns, 2 of them Search, both on Target impression share; 2 ad groups (1 per Search campaign), 6 enabled ads (3 per ad group); all 5 campaigns have location targeting; 0 account sitelinks, 28 campaign sitelink rows (6 for each Search campaign, 10 different link texts in the account); every enabled ad-group sitelink was automatically created (0 added by the advertiser), which is why the script ignores automatic ones; 4 keywords, all Quality Score 10, none below average; the last 30 days' keyword stats returned 4 rows, all above 5% CTR. Without `BRAND_WORDS` the brand keyword "goodevas" would be flagged as a single word: that is the false positive `BRAND_WORDS` is for. The query on ad_group_asset first failed because Google requires `campaign.status` and `ad_group.status` in SELECT when they are in WHERE; both are now selected.

Local test on 4 data sets (mock of AdsApp and MailApp, node): a compliant account (CTR 7.5%, 2 ad groups with 2 ads each, 2 sitelinks, Maximize conversions and Target CPA, "donate" as allowed single word, a keyword without Quality Score) → no email, "OK" in the Logs, months 1 October to 30 December in the query; an account that breaks most rules → 1 email, "9 rules broken, 1 warning": CTR 4% and 4.5% with "two months in a row", 0 conversions, "dog" and an unlisted brand word as single words, "dog" with Quality Score 2, 1 ad group, 1 ad, no locations, Maximize clicks, 1 sitelink, and the hints with "dog" (15000 impressions, 2% CTR) above "free videos"; the real account's rows with `BRAND_WORDS = ['goodevas']` → 3 rules broken (CTR, 1 ad group per Search campaign, Target impression share) and 1 warning, brand keyword not flagged; and a run on 1 January with numeric enums, a Smart-only account, "covid-19", "Volunteering", an allowed "Diabetes", "Müttergenesung" with Quality Score 1 and an automatic account sitelink → months October to December 2026, CTR not checked, only "Müttergenesung" flagged, automatic sitelink ignored and the same link text counted once. Not yet run inside Google Ads Scripts itself.
