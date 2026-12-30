# Audience Performance: a free Google Ads script that shows which audience segments do better or worse than their ad group

You add remarketing lists, in-market and affinity segments to a campaign "to see how they do", and then nobody looks. The Audiences report shows each segment on its own, but not whether it beats its own ad group, and not whether your bid strategy would even use a bid adjustment on it. This script writes every audience segment of the last 30 days to a Google Sheet with its CPA, ROAS and the gap to its ad group or campaign average, and lists the ones with enough clicks that are far off.

- **What it shows:** every audience segment added to an ad group or a campaign (your data and remarketing lists, interest and in-market segments, custom segments, combined segments, detailed demographics): its name, "Targeting" or "Observation", its bid adjustment, impressions, clicks, cost, conversions, conversion value, CPA, ROAS and the gap to the average of its whole ad group or campaign.
- **What it flags:** audiences with at least 100 clicks whose CPA (or ROAS) is 30% or more better or worse than that average, or that have no conversions while their ad group or campaign does. Each flag says in words what you could do: a higher or lower bid adjustment, an exclusion, removing it from targeting, or its own ad group.
- **What it warns about:** whether your bid strategy uses audience bid adjustments at all. Manual CPC and Maximize clicks do. Target CPA, Target ROAS, Maximize conversions, Maximize conversion value and Target impression share do not.
- **What it leaves out:** Performance Max audience signals. Google reports no performance per signal, and Performance Max can show ads outside them.
- **What it changes:** nothing. It reads stats and settings, writes to a spreadsheet and, if you want, sends one email. It never touches bids or audiences.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Audience Performance" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flagged audiences by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now.
4. Click **Authorize now**, then **Preview**. The Logs show how many audiences were read and flagged and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Monthly** (or **Weekly**). Audiences need a few hundred clicks before the numbers mean much; a daily run mostly shows the same picture.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `audience-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flagged audiences go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| METRIC | 'CPA' | what "better" and "worse" are based on: 'CPA' (cost per conversion) or 'ROAS' (conversion value / cost) |
| MIN_CLICKS | 100 | an audience needs at least this many clicks to be flagged |
| DIFF_ALERT | 0.3 | flag when the audience is at least 30% better or worse than its ad group or campaign |
| INCLUDE_PAUSED | false | `true` also reads campaigns and ad groups that are paused today; they may have run during the period |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Below about 100 clicks one or two conversions more or less move the CPA a lot, so a 30% gap is often just chance. If your ad groups are small, lower `MIN_CLICKS` and treat the flags as a hint, not a verdict.

## What the sheet shows

- **Audiences:** the account, period and currency, then one line per audience, most expensive first: level (ad group or campaign), campaign, ad group, campaign type, bid strategy, audience name, audience type, mode ("Targeting", "Observation" or "Not stated"), bid adjustment ("none" if it is not set), whether the bid strategy uses audience adjustments, impressions, clicks, cost, conversions, conversion value, CPA, ROAS, the ad group or campaign average, the gap to it and the flag. A positive gap is better than the average, a negative one worse, for CPA and ROAS alike.
- **Flagged:** only the flagged audiences, most expensive first: campaign, ad group, audience, mode, bid adjustment, clicks, cost, the audience's and the average CPA or ROAS, the gap, and "What you could do". If nothing passes the limits, one line says so.

Both tabs are rewritten on every run with the latest period.

## What the email shows

Sent only when at least one audience is flagged and `EMAIL` is set. The subject says how many are better and how many worse than average. The body lists up to 20: campaign and ad group, audience, mode and bid adjustment, CPA or ROAS against the average, clicks, cost, and what you could do. No email when nothing is flagged; the Logs still show "OK".

## When an audience is flagged

1. **Look at the mode first.** "Observation" does not narrow who sees your ads; the audience is only watched (and with Smart Bidding, your own lists are used as signals). "Targeting" means the ad group shows ads only to that audience. "Not stated" means the ad group or campaign has no audience line in its targeting setting, as in Demand Gen ad groups: check it in Google Ads before acting.
2. **Read "Bid strategy uses audience adjustments?".** "Yes" (Manual CPC, Maximize clicks): set the adjustment in the Audiences table of the ad group or campaign, column Bid adj. Change in small steps, for example 10 to 20% at a time, and run the script again next period. "No" (Smart Bidding, Target impression share): an adjustment you set is not used. Your levers are an exclusion for a much worse audience, or a separate ad group or campaign that targets a much better one.
3. **A much worse observed audience in a Brand campaign** is often a broad interest segment that overlaps with everyone. Excluding it removes those people from the campaign entirely, also when they search your brand. Check how many conversions the audience brought in absolute numbers before you exclude it.
4. **A much better remarketing list** is expected: people who already know you convert better. That alone is not a reason to raise bids; compare it with what it would cost to reach them anyway.
5. **No conversions with 100+ clicks** while the ad group has some is the strongest signal in the sheet. Still check the conversion window: buyers who need a week to decide may show up next period.

## Limits

- One person can be in several audiences at once. The audience rows overlap, do not add up to the ad group total, and the same conversion can count in several rows.
- The average is the whole ad group or campaign, including people in no audience. An audience that is most of the ad group sits close to the average by definition.
- Performance Max audience signals have no performance report: the API has no metrics on signals, and Performance Max can show ads to people outside them. Performance Max campaigns are not in this report.
- Audience names come from Google's display name. Interest and in-market segments sometimes come back as a code like "uservertical::90212"; the script looks those up and shows the real name ("Swimming Enthusiasts"). A name it cannot look up stays as the code.
- A bid adjustment that is not set comes back as 0; the script shows "none". 1.0 means set to 0%.
- The bid strategy is read as it is today. A campaign that switched strategy during the period is labelled with the current one.
- By default only enabled campaigns and ad groups. A campaign paused yesterday after a month of spend is left out unless `INCLUDE_PAUSED` is `true`.
- Conversions are counted on the click date, so the last days of the period can still grow.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `ad_group_audience_view` | [ad_group_audience_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_audience_view) | "Includes performance data from interests and remarketing lists for Display Network and YouTube Network ads, and remarketing lists for search ads (RLSA)" |
| `campaign_audience_view` | [campaign_audience_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_audience_view) | "This view only includes audiences attached at the campaign level." |
| `ad_group_criterion.display_name`, `.type`, `.bid_modifier` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "The display name of the criterion."; bid modifier "must be in the range: 0.1 - 10.0" |
| `campaign_criterion.display_name`, `.bid_modifier` | [campaign_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_criterion) | "The display name of the criterion." |
| `ad_group.targeting_setting.target_restrictions`, `campaign.targeting_setting.target_restrictions` | [ad_group fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group), [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The per-targeting-dimension setting to restrict the reach of your campaign or ad group." |
| `bid_only` = Observation | [TargetRestriction, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/TargetRestriction) | "A value of true means that these criteria will only apply bid modifiers, and not affect targeting." |
| Dimension `AUDIENCE` | [TargetingDimension, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/TargetingDimensionEnum.TargetingDimension) | "Audience criteria, which include user list, user interest, custom affinity, and custom in market." |
| `user_interest.name`, `user_interest.user_interest_id` | [user_interest fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_interest) | "The name of the user interest." |
| No metrics on Performance Max signals | [asset_group_signal fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset_group_signal) | no `metrics.` field on the page; "The existence of a signal tells the performance max campaign who's most likely to convert." |
| Performance Max shows ads outside signals | [About audience signals for Performance Max](https://support.google.com/google-ads/answer/14530785?hl=en) | "Performance Max may show ads to relevant audiences outside of your signals" |
| Targeting vs Observation | [About "Targeting" and "Observation" settings](https://support.google.com/google-ads/answer/7365594?hl=en) | "the 'Observation' setting won't change who can see your ads"; first-party segments under Observation "will be used as signals for Smart Bidding strategies" |
| Bid strategies and audience adjustments | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | automated strategies table, row "Audiences (incl. RLSA)": supported only under Maximize clicks; "-" for Target Impression Share, Target CPA, Target ROAS, Maximize Conversions, Maximize Conversion Value |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The script's queries ran read-only on one real Google Ads account through the API (30 November to 29 December 2026). With the default settings (enabled campaigns and ad groups only): `ad_group_audience_view` returned 0 rows and `campaign_audience_view` 4 rows, four observed interest segments in one Brand Search campaign on Target impression share, all with the display name in the form "uservertical::90212"; the `user_interest` lookup turned them into "Swimming Enthusiasts", "Do-It-Yourselfers", "Home Decor Enthusiasts" and "Outdoor Recreational Equipment". With paused campaigns included, `ad_group_audience_view` returned 14 rows in 3 paused campaigns (1 Demand Gen, 2 Display), all bid adjustments 0 ("none"); the Display ad groups had the audience line set to targeting, the Demand Gen ad group had no audience line at all ("Not stated"). Six Performance Max campaigns (3 enabled, 3 paused) had impressions in the same period and none appeared in either view.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): a Manual CPC ad group with two observed audiences within 30% of the average and a strong list with only 40 clicks → 2 tabs written, "+20%" and "none" adjustments read, an interest code resolved to its name, nothing flagged, no email; the real account with defaults → 4 audiences, average CPA 26.05, "Do-It-Yourselfers" flagged (CPA 1,759.12, 113 clicks, "the lever is an exclusion" because Target impression share ignores audience adjustments), "Home Decor Enthusiasts" at -28% not flagged, 1 email; the real account with paused campaigns, ROAS mode, campaigns with "gdn" filtered out and an extra Manual CPC targeting audience → 10 audiences, Demand Gen rows "Not stated", the Demand Gen lookalike list with 72 clicks not flagged, 3 flagged (Home Decor ROAS 3.56 vs 5.9, Do-It-Yourselfers, and the Manual CPC list at ROAS 20 vs 8 with "Candidate for a higher bid adjustment or more budget"), no email. Not yet run inside Google Ads Scripts itself.
