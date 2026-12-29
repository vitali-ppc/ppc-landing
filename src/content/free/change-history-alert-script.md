# Change History Alert: a free Google Ads script that emails you who changed what in your account

A budget raised by a colleague, a campaign paused by an agency, a target ROAS lowered by an auto-applied recommendation: each one shows up in Change history, but only if someone opens it. This script reads the change history every day (or every hour) and emails you the changes in plain words, grouped by who made them, with the old and the new value.

- **What it reports:** budget changes (old → new), campaigns paused, enabled, created or removed, target CPA and target ROAS changes (old → new), ad groups and keywords paused, enabled or removed. Everything else (ads, assets, targeting) is counted per user.
- **Who made it:** grouped by user email. Changes Google applied by itself (auto-applied recommendations) get their own section, "Google applied automatically". People you list in `KNOWN_USERS` get their own section, or are left out with `ONLY_UNKNOWN_USERS = true`.
- **What it changes:** nothing. It reads the change history and sends one email.
- **Time to set up:** 5 minutes.

Example lines from the email:

```
someone@example.com
  2026-12-29 07:12  Budget of campaign 'Search Brand' changed from 50.00 EUR to 120.00 EUR  [Google Ads website]
  2026-12-29 06:40  Campaign 'PMax DE' paused  [Google Ads website]
  + 1 other change(s): ads 1

Google applied automatically
  2026-12-29 07:12  Target ROAS of 'PMax DE' changed from 400% to 350%
```

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Change History Alert" and paste the code below.
3. Put your email in `EMAIL` at the top. Add the people who are allowed to change the account to `KNOWN_USERS`.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no changes to report." or the list of changes.
5. On the Scripts page, set Frequency to **Daily** (keep `LOOKBACK_HOURS = 24`) or **Hourly** (set `LOOKBACK_HOURS = 1`).

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `change-history-alert.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| LOOKBACK_HOURS | 24 | read changes from the last N hours; match it to the schedule (Daily = 24, Hourly = 1). Capped at 29 days |
| KNOWN_USERS | [] (empty) | emails of people who are allowed to change the account, e.g. `['you@example.com']` |
| ONLY_UNKNOWN_USERS | false | true = leave out changes by `KNOWN_USERS`; false = list them in their own section at the end |
| IGNORE_CLIENT_TYPES | [] (empty) | leave out changes made through these tools, e.g. `['GOOGLE_ADS_SCRIPTS']` to hide your own scripts |
| GOOGLE_AUTO_CLIENT_TYPES | ['GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION'] | changes shown as "Google applied automatically" |
| CAMPAIGN_NAME_CONTAINS | '' | only campaigns whose name contains this (empty = all) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' | skip campaigns whose name contains this (empty = skip none) |
| SHOW_OTHER_CHANGES | true | also count other changes (ads, assets, targeting) per user |

Defaults are a **rule of thumb**, not a Google number. The one exception is the 30-day limit on change history and the 10,000-row limit per query, which come from Google (see the Verification log).

Values you can put in `IGNORE_CLIENT_TYPES` and `GOOGLE_AUTO_CLIENT_TYPES` are the ones Google lists for `client_type`: `GOOGLE_ADS_WEB_CLIENT`, `GOOGLE_ADS_API`, `GOOGLE_ADS_SCRIPTS`, `GOOGLE_ADS_AUTOMATED_RULE`, `GOOGLE_ADS_BULK_UPLOAD`, `GOOGLE_ADS_MOBILE_APP`, `GOOGLE_ADS_RECOMMENDATIONS` (a person clicked Apply on a recommendation), `GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION` (auto-apply), `SEARCH_ADS_360_POST`, `SEARCH_ADS_360_SYNC`, `INTERNAL_TOOL`, `OTHER`.

## What the email shows

One section per user, newest change first. Unknown users come first, then "Google applied automatically", then known users. Each line has the time (account time zone), what changed in one sentence, and the tool it was made with in brackets: Google Ads website, Google Ads API (a tool or app), scripts, automated rule and so on.

- **Budgets:** "Budget of campaign 'X' changed from 50.00 to 120.00 EUR". A shared budget used by several campaigns shows as "A shared budget".
- **Campaign status:** paused, enabled (and "was paused"), created, removed.
- **Bidding targets:** target CPA as money, target ROAS as a percentage (4.0 in the API = 400%). Both the old "Target CPA / Target ROAS" strategies and Maximize conversions / Maximize conversion value with a target are read.
- **Ad groups and keywords:** paused, enabled, removed. The keyword text is looked up separately, because the change itself only carries the fields that changed.
- **Everything else:** "+ N other change(s)" with a count by type.

No changes in the window: no email, only a line in the Logs.

## When you get an alert

1. **A change by someone you don't know:** open **Tools > Change history** in Google Ads, filter by that user and check what else they did. Then check who has access under **Admin > Access and security** and remove access you did not give.
2. **"Google applied automatically":** these come from auto-applied recommendations. If you don't want them, turn them off in **Recommendations > Auto-apply**. Undo a single change from Change history.
3. **A budget or target changed by a known user, but more than you expected:** ask them first. A budget raise usually shows in cost the same day; a target change can take days to settle, so don't undo it on the first day's numbers alone.

Google Help on change history: [About change history](https://support.google.com/google-ads/answer/19888?hl=en).

## Limits

- **Changes made in Google Ads Editor are not in the email.** Google lists `GOOGLE_ADS_EDITOR` as a placeholder: "The API does not return these changes."
- Google says change events "may not include every change" seen in Change history in the web interface. Change history itself is the full record.
- At most 10,000 changes per run (a Google limit). An account with more changes in the window gets a note in the Logs; schedule it hourly instead.
- A change can take up to three minutes to show up. With an hourly schedule a change made in the last minutes can fall between two runs.
- Bid changes on keywords, ad edits, asset changes and targeting changes are counted, not described.
- Campaign name filters use the campaign the change belongs to. Shared budgets and account-level changes have no campaign name and are skipped when `CAMPAIGN_NAME_CONTAINS` is set.
- Runs in one account. For a manager account (MCC) you need to run it in each client account.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Change event: date filter, 30 days, LIMIT 10,000 | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | "The date range must be within the past 30 days." and "at most 10,000 rows" |
| Old and new values, who and which tool | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | "both new and old values are returned" for updates |
| Delay | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | "A change can take up to three minutes" |
| Not every change | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | change event "may not include every change" in the web Change History |
| `change_event.change_date_time`, `user_email`, `client_type`, `change_resource_type`, `change_resource_name`, `resource_change_operation`, `changed_fields`, `old_resource`, `new_resource`; `campaign` and `ad_group` can be selected with it | [change_event fields](https://developers.google.com/google-ads/api/fields/v22/change_event) | old/new resource: "Only changed fields will be populated." |
| `client_type` values, Editor not returned | [ChangeClientType](https://developers.google.com/google-ads/api/reference/rpc/v22/ChangeClientTypeEnum.ChangeClientType) | GOOGLE_ADS_EDITOR: "The API does not return these changes."; RECOMMENDATIONS_SUBSCRIPTION: "Changes made by subscribing to Google Ads recommendations." |
| Which object is in old/new resource | [ChangeEvent.ChangedResource](https://developers.google.com/google-ads/api/reference/rpc/v22/ChangeEvent.ChangedResource) | campaign_budget: "Set if change_resource_type == CAMPAIGN_BUDGET" |
| `campaign_budget.amount_micros` | [campaign_budget fields](https://developers.google.com/google-ads/api/fields/v22/campaign_budget) | "One million micros is equivalent to one currency unit." |
| `campaign.status`, `campaign.target_cpa.target_cpa_micros`, `campaign.maximize_conversions.target_cpa_micros`, `campaign.target_roas.target_roas`, `campaign.maximize_conversion_value.target_roas` | [campaign fields](https://developers.google.com/google-ads/api/fields/v22/campaign) | target_roas: "revenue ... per unit of spend", between 0.01 and 1000.0 |
| `ad_group.status` | [ad_group fields](https://developers.google.com/google-ads/api/fields/v22/ad_group) | ENABLED, PAUSED, REMOVED |
| `ad_group_criterion.status`, `.type`, `.keyword.text`, `.resource_name` (filterable) | [ad_group_criterion fields](https://developers.google.com/google-ads/api/fields/v22/ad_group_criterion) | keyword.text: "The text of the keyword" |
| `AdsApp.search` returns lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The two Google Help pages (188712, 19888) could not be re-read on 29 December 2026: Google showed an automated-traffic check to the fetcher. The links are the standard Help pages for scripts and change history.

Local test on 3 data sets (mock of AdsApp, node): no changes → no email; a budget raise from 50 to 120 EUR and a paused campaign by an unknown user, plus an auto-applied target ROAS change and a paused keyword → 1 email with old → new values, the user's section first and "Google applied automatically" separate; only changes by known users with `ONLY_UNKNOWN_USERS = true` → no email. The same query ran read-only on one real Google Ads account for 22–29 December 2026 (196 change rows), and the script's wording logic on those rows turned 21 of them into sentences (budget changes, campaigns paused, enabled, created) and counted the other 175. Not yet run inside Google Ads Scripts itself.
