# Conversion Action Health: a free Google Ads script that emails you when a conversion action stops recording

Most accounts have several conversion actions: a purchase, an add to cart, a lead form, an uploaded purchase from a shop tool, page views from an app. When one of them breaks (the tag was removed from the thank-you page, an upload stopped, a consent change hit one event), the campaigns often still show conversions, because the other actions keep recording. Nothing looks wrong in the campaign view, but the action bidding relies on is silent. This script checks every enabled conversion action once a day and emails you when one stops.

- **What it checks:** each enabled conversion action. Alert when, in the last 3 days, it recorded 0 conversions or more than 80% fewer than the 28 days before would lead you to expect, as long as that expectation was at least 3 conversions. The email also lists enabled actions that recorded nothing in the whole 31 days, and how much the other actions changed in the same days.
- **What it changes:** nothing. It reads conversion actions and conversion stats and sends one email.
- **Time to set up:** 5 minutes.

How it differs from [Conversion Watchdog](/free/conversion-watchdog-script): the Watchdog looks at each campaign and warns when a campaign keeps spending with zero conversions. This script looks at each conversion action, across all campaigns. A purchase action can stop while add to cart keeps the campaign's conversions above zero: the Watchdog stays quiet, this script does not. It also watches secondary actions, which the "Conversions" column the Watchdog reads does not include. [Anomaly Alert](/free/anomaly-alert-script) compares each campaign's spend, clicks and conversions with the same weekday; it does not split by action either.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Conversion Action Health" and paste the code below.
3. Put your email in `EMAIL` at the top. Change the thresholds if you want.
4. Click **Authorize now**, then **Preview**. The Logs show every action with its recent count, the expected count and the change, then either "OK: no conversion action stopped recording..." or the alert text.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `conversion-action-health.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| RECENT_DAYS | 3 | the window to check, ending yesterday |
| BASELINE_DAYS | 28 | the window before it, used as "normal" |
| MIN_EXPECTED | 3 | an action is judged only if the baseline says at least this many conversions in `RECENT_DAYS` |
| DROP_ALERT_PCT | 80 | also alert when an action recorded this many percent fewer than expected; 0 = alert only when it is at zero |
| PRIMARY_ONLY | false | true = watch only primary actions (the ones bidding uses) |
| LIST_NEVER_RECORDED | true | the email also lists enabled actions with 0 conversions in both windows; they never trigger an email on their own |
| CAMPAIGN_NAME_CONTAINS | '' (all) | count only conversions from campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip conversions from campaigns whose name contains this text |

"Expected" is simple: the baseline count divided by `BASELINE_DAYS`, times `RECENT_DAYS`. 120 purchases in 28 days means about 12.9 in 3 days.

All defaults are a **rule of thumb**, not a Google number. `MIN_EXPECTED = 3` keeps small actions out: an action that normally records one conversion every few days will often show three empty days by chance. 80% is set high on purpose: whole accounts drop 50 to 70% in some weeks (see the real-account run below), and a tracking break usually goes to zero or close to it.

**Why "by conversion date".** Normal conversion columns put a conversion on the day of the click, so the last days always look low until late conversions arrive. This script counts `all_conversions_by_conversion_date`: every action, primary or secondary, on the day the conversion happened. A tag that broke on Monday shows zero from Monday on, not slowly over the next weeks.

## What the email shows

Sent only when at least one action stopped or dropped. For each flagged action:

- recent count, expected count, the baseline count and the change in percent;
- whether it is **primary** (bidding uses it) or secondary, whether it is counted in the "Conversions" column, its category (purchase, lead, add to cart...), type (website tag, Google Analytics, upload...) and counting (every or one per click);
- the 3 campaigns where it recorded the most in the baseline, so you know where to look.

Primary actions come first. Then one line on the **other** judged actions: their median change, and what it suggests. If they fell a lot too, the drop is more likely less traffic (a season, a budget cut, paused campaigns) than one broken action; if they held up, look at the flagged action itself. Last, if `LIST_NEVER_RECORDED` is on, the enabled actions that recorded nothing at all in the 31 days.

There is no cost or CPA per action. Google Ads gives cost per campaign, ad group or keyword, not per conversion action, so cost cannot be split between the actions of one campaign.

## When you get an alert

1. **Goals > Conversions > Summary**, the Status column of the flagged action. Google shows statuses like "Inactive", "Unverified", "Needs attention" or "Misconfigured" there ([troubleshoot your conversion tracking status](https://support.google.com/google-ads/answer/12674892?hl=en)). The API does not give that status, so the script cannot read it for you.
2. **Website tag** (types like WEBPAGE, GOOGLE_ANALYTICS_4_PURCHASE): complete a test conversion with Google Tag Assistant, and think of recent site changes: new checkout, new thank-you page, new consent banner, a Google Tag Manager publish.
3. **Uploaded action** (types like UPLOAD_CLICKS): check the tool or connection that sends the uploads, and the upload diagnostics in Google Ads. For uploads the API has a separate summary with status and alerts (`offline_conversion_upload_conversion_action_summary`); this script does not read it.
4. **Primary or not:** a stopped primary action changes what Smart Bidding learns from, so fix it first. A stopped secondary action does not affect bidding, but your reports lose it.
5. **Never recorded:** an enabled action with nothing in 31 days is either set up for something you do not use (an app install action without an app, a call action without calls) or broken since before the baseline. Remove it if you do not need it, test it if you do.

## Limits

- **Only enabled actions.** Removed and hidden actions are skipped, even if their old stats show up.
- **Counts are "all conversions".** That includes secondary actions and does not care about the "Conversions" column setting. The email says for each action whether it is in "Conversions".
- **Actions shared from a manager account** are only watched if they show up in this account's list of conversion actions.
- **Uploads can come late.** Conversions you upload (from a CRM or a shop tool) are dated by their conversion time, but they arrive when the upload runs. If your uploads run once a day or less, the last day can look empty. Raise `RECENT_DAYS` in that case.
- **3 days is short.** A real drop of the whole account can be close to 80% around holidays. Read the line on the other actions before you act.
- **The name filter works on campaigns,** because conversion stats come per campaign. Conversions that Google does not tie to any campaign are not counted.
- **Google's own status is not read.** The "Status" column of the Summary page and the tag diagnostics are not in the API fields for conversion actions; see the verification log.

## Verification log (December 2026)

| What | Source | What it says |
|---|---|---|
| `conversion_action.status` and its values | [conversion_action fields, v26](https://developers.google.com/google-ads/api/fields/v26/conversion_action) | "The status of this conversion action for conversion event accrual." ENABLED, HIDDEN, REMOVED |
| `conversion_action.primary_for_goal` | same page | "If a conversion action's primary_for_goal bit is false, the conversion action is non-biddable for all campaigns" |
| `conversion_action.include_in_conversions_metric` | same page | "Whether this conversion action should be included in the "conversions" metric." |
| `conversion_action.counting_type`, `.category`, `.type` | same page | "How to count conversion events for the conversion action."; "The category of conversions reported for this conversion action."; "Immutable. The type of this conversion action." |
| No tracking status field | same page | the selectable fields are id, name, status, type, origin, owner, category, counting, lookback windows, value and attribution settings, app and Firebase settings, tag snippets; nothing like "Inactive" or "Needs attention" |
| `segments.conversion_action` works with `campaign` | [segments fields, v26](https://developers.google.com/google-ads/api/fields/v26/segments) | "Resource name of the conversion action."; selectable with ... campaign ... customer ... |
| `segments.conversion_action_name` | same page | "Conversion action name." |
| `metrics.all_conversions_by_conversion_date` | [metrics fields, v26](https://developers.google.com/google-ads/api/fields/v26/metrics) | "This includes all conversions regardless of the value of include_in_conversions_metric. When this column is selected with date, the values in date column means the conversion date." |
| Click date vs conversion date | [Understand your conversion tracking data](https://support.google.com/google-ads/answer/6270625?hl=en) | default conversion columns use the time of the click, "by conv. time" columns use the time of the conversion |
| Statuses in the interface | [Troubleshoot your conversion tracking status](https://support.google.com/google-ads/answer/12674892?hl=en) | "If your tag status shows as "Inactive," "Unverified," or "Needs Attention,"..." |
| Upload summary (not used) | [offline_conversion_upload_conversion_action_summary, v26](https://developers.google.com/google-ads/api/fields/v26/offline_conversion_upload_conversion_action_summary) | "Overall status for offline conversion upload conversion action summary. Status is generated from most recent calendar day with upload stats." |
| `AdsApp.search(query)`, lowerCamelCase fields | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |
| Other scripts for this | one web search for "Google Ads script conversion action stopped tracking alert" | returned Google Help pages on conversion status and one forum thread about an hourly zero-conversion alert for the whole account; no script that checks each conversion action to compare with |

The script's queries ran read-only on one real Google Ads account through the API, with the script's own windows for a run on 31 December 2026 (recent 28 to 30 December, baseline 30 November to 27 December, all campaigns). The conversion action query returned 10 enabled actions; the stats query returned 77 rows (15 campaigns) for the recent window and 177 rows (24 campaigns) for the baseline (the baseline numbers were summed from the same query with a date column, because the tool could not show the result without it). Result: 9 actions judged, none at zero, none down more than 80%, so **no email**. The primary action, an uploaded purchase, recorded 44 conversions against about 169.4 expected (1581 in the baseline), -74%; the website purchase action 46 against 163.2, -71.8%. The median change of the 9 judged actions was -70.7%: every action fell together after Christmas, a drop in demand, not a broken tag, which is why the default threshold is 80% and not 50%. One enabled action, "Android installs (all other apps)", recorded nothing in the 31 days and is listed as "never recorded".

Local test on 3 data sets (mock of AdsApp and MailApp, node): the real account's actions and rows → the numbers above, OK in the Logs with the silent Android action named, no email; a purchase action at zero while add to cart keeps going → 1 email, Purchase STOPPED with about 12.9 expected, marked primary, top campaigns "Shop 90, Brand 30", the other action -4.3% "held up much better", a 1.6-expected newsletter action not judged, a phone call action listed as never recorded; string "true"/"false" values, `PRIMARY_ONLY`, a name filter that removes the brand campaign, and a lead form at 1 against 9 expected → 1 email, DROPPED -88.9%, secondary action skipped, "No other judged action to compare with"; the same with `DROP_ALERT_PCT = 0` → no email; an account with no enabled actions → no email, no crash. Not yet run inside Google Ads Scripts itself.
