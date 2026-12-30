# Auto-applied Recommendations: a free Google Ads script that emails you what Google changed by itself

Auto-apply lets Google change your account without asking: add keywords, switch bidding, move targets, add assets. Each change lands in Change history, but nobody opens Change history every day, and the auto-apply settings are easy to forget once someone has ticked them. This script checks both every day: what Google applied automatically in the last 7 days, and which auto-apply types are switched on right now.

- **What it finds:** every change in the change history made by auto-applied recommendations in the last 7 days, with date, campaign, ad group, what kind of object it was (budget, campaign, keyword, ad, asset) and what changed, old -> new where Google gives it.
- **What it lists:** the auto-apply types that are switched on now, when each was turned on, and where in Google Ads to turn it off.
- **When it emails:** when something was applied, or when any auto-apply type is on (you can switch that second part off). Nothing applied and nothing on: no email.
- **What it changes:** nothing. It reads the change history and the auto-apply settings and sends one email. It never turns auto-apply off and never undoes a change.
- **Time to set up:** 5 minutes.

Example lines from the email:

```
Google applied 2 changes automatically (newest first):
  2026-12-28 05:10  Campaign, pMax / AT: changed (maximizeConversionValue.targetRoas 4 -> 3.5)
  2026-12-27 05:10  Keyword or ad group targeting, Search / DE > Dreieck: added (keyword.text = kletterdreieck holz; keyword.matchType = BROAD; status = enabled)

Auto-apply is switched on for 1 recommendation type:
  Use broad match keyword (USE_BROAD_MATCH_KEYWORD), on since 2026-11-02
To turn one off: Campaigns > Recommendations > Auto-apply settings, untick it, Save.
```

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Auto-applied Recommendations" and paste the code below.
3. Put your email in `EMAIL` at the top.
4. Click **Authorize now**, then **Preview**. The Logs show how many changes were applied automatically and which auto-apply types are on, or "OK: nothing was applied automatically".
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `auto-applied-recommendations.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where the email goes; several addresses separated by commas; empty = Logs only |
| DAYS | 7 | changes from the last N days; 1 to 29, because Google keeps change history for 30 days |
| ALWAYS_LIST_SUBSCRIPTIONS | true | true = also email when nothing was applied but an auto-apply type is on; false = email only when something was applied |
| AUTO_CLIENT_TYPES | ['GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION'] | the change history "client type" Google uses for auto-applied recommendations |
| AUTO_USER_EMAILS | ['Recommendations Auto-Apply'] | the "user" name auto-apply shows in change history; `[]` = do not check it |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only changes in campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip changes in campaigns whose name contains this text |
| MAX_LINES | 100 | most changes listed in the email, newest first |

Defaults are a **rule of thumb**, not a Google number. The exceptions come from Google: change history covers 30 days, a query returns at most 10,000 changes, and `GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION` is Google's own name for the client type (see the Verification log). The "Recommendations Auto-Apply" user name is not in Google's documentation: it is the filter the adsscripts.com script uses. The script checks both, so a change is found if either one matches, and a change that matches both is listed once.

Why 7 days on a daily schedule: a weekend or a failed run does not hide a change, and you see a change again for a week, so a colleague who missed the first email still gets it. Set `DAYS = 1` if you only want each change once.

## What the email shows

- **The period** in the account time zone.
- **Each change Google applied automatically**, newest first: time, the kind of object (Budget, Campaign, Ad group, Ad, Keyword or ad group targeting, Campaign targeting, assets, bid adjustment), campaign and ad group, and what happened: "added", "changed" or "removed". For changes, each field that changed with old -> new; for additions, the new values. Money fields (names ending in `Micros`) are shown in your currency, statuses as enabled, paused or removed, other values as Google gives them. Up to 5 fields per change.
- **A count by type**, so you see at a glance whether Google mostly adds keywords or touches budgets and bids.
- **The auto-apply types switched on now**, each with Google's name for it, the date it was turned on and the date it was last changed, plus the path to turn it off. Types that were on and are now paused are not listed.

No changes and no auto-apply type on: no email, only "OK" in the Logs. With `ALWAYS_LIST_SUBSCRIPTIONS = true`, a day with no changes but auto-apply on still sends a short email, so a setting someone ticked months ago does not stay forgotten.

## When you get an alert

1. **You did not know auto-apply was on:** open **Campaigns > Recommendations > Auto-apply settings** and untick the types you don't want, then **Save**. Google's Help also shows them under **Admin > Account settings > Auto-apply**. To find out who turned it on, open the **History** tab there and check Change history for that date.
2. **A change you don't want:** open **Tools > Change history**, find it (the email gives the time and campaign) and undo it there. Then turn off the auto-apply type that made it, or it can come back.
3. **New keywords added, especially broad match:** look at their search terms after a few days. Pause the ones that bring searches you don't sell for.
4. **A budget, bidding strategy or target changed:** check that it still fits your goal. Smart bidding needs time after a change, so judge the result after one or two weeks, not on the first day.
5. **Changes you are happy with:** keep that type on. The email is there so you know, not to make you turn everything off.

Google Help: [About applying recommendations automatically](https://support.google.com/google-ads/answer/10279006?hl=en) and [Manage auto-apply recommendations](https://support.google.com/google-ads/answer/10276359?hl=en).

## Limits

- Google says change history through the API "may not include every change seen in the web client's Change History". **Change history** in Google Ads and the **History** tab of auto-apply settings are the full record.
- Change history goes back 30 days, so `DAYS` stops at 29. A change can take up to three minutes to show up.
- At most 10,000 changes per query (a Google limit). The script reads only auto-applied changes, so this is very unlikely; if it happens, the Logs say so.
- Some changes carry many fields or nested values. The email shows up to 5 fields per change and cuts long values; Change history has the rest.
- Auto-apply is set for the whole account (Google: "You can only apply recommendations automatically on the account level"). Campaign filters apply to the list of changes only, not to the list of auto-apply types. With a filter set, account-level changes (no campaign) are left out.
- Field names in the email are Google's own (for example `amountMicros`, `targetRoas`), not translated.
- Runs in one account. For a manager account (MCC) you need to run it in each client account.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| Client type for auto-applied changes | [ChangeClientType, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ChangeClientTypeEnum.ChangeClientType) | GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION: "Changes made by subscribing to Google Ads recommendations." (there is no value named "auto applied") |
| `change_event.client_type` and `user_email` can be filtered | [change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event) | client_type: "Where the change was made through." Filterable: True; user_email: "The email of the user who made this change." Filterable: True |
| `change_event.change_date_time`, `change_resource_type`, `change_resource_name`, `resource_change_operation` (CREATE, UPDATE, REMOVE), `changed_fields`, `old_resource`, `new_resource`; `campaign` and `ad_group` can be selected with it | [change_event fields, v26](https://developers.google.com/google-ads/api/fields/v26/change_event) | old/new resource: "Only changed fields will be populated." Attributed resources: ad_group, asset, campaign, customer |
| 30 days, 10,000 rows, delay, not every change | [Change Event guide](https://developers.google.com/google-ads/api/docs/change-event) | "must filter by date within the past 30 days and be limited to a maximum of 10,000 rows"; "A change can take up to three minutes" |
| Which auto-apply types are on | [recommendation_subscription fields, v26](https://developers.google.com/google-ads/api/fields/v26/recommendation_subscription) | status: "Status of the subscription, either enabled or paused."; type: "The type of recommendation subscribed to." |
| When it was turned on and last changed | [recommendation_subscription fields, v26](https://developers.google.com/google-ads/api/fields/v26/recommendation_subscription) | create_date_time: "Time in seconds when the subscription was first created." |
| Auto-apply is account level, Change history shows the changes | [About applying recommendations automatically](https://support.google.com/google-ads/answer/10279006?hl=en) | "You can only apply recommendations automatically on the account level." |
| Where to turn it off and see it | [Manage auto-apply recommendations](https://support.google.com/google-ads/answer/10276359?hl=en) | "Go to the Recommendations page within the Campaigns menu. Select Auto-apply settings. Uncheck the recommendation you want to turn off." |
| `AdsApp.search` returns lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

Both queries ran read-only on one real Google Ads account through the API on 30 December 2026. `recommendation_subscription`: 0 rows (no auto-apply type set, on or paused). `change_event` for 1 to 30 December 2026 with `client_type IN ('GOOGLE_ADS_RECOMMENDATIONS_SUBSCRIPTION')`: 0 rows; with `user_email IN ('Recommendations Auto-Apply')`: 0 rows. The same account had other change rows in that window, all made through the Google Ads website or the API, so the filter works and the account simply has no auto-applied changes. A start date older than 30 days was refused by Google: "The requested start date is too old. It cannot be older than 30 days."

Local test on 3 data sets (mock of AdsApp and MailApp, node), with change rows shaped like the real account's budget and status rows: the real state (no auto-apply type, only a budget change by a person) → no email, "OK" in the Logs; 4 auto-applied changes (a budget 1146.89 -> 803.00 USD, a campaign paused, a broad match keyword added, a target ROAS 4 -> 3.5), one of them matching both the client type and the user name, plus a person's change and a change older than 7 days, with 2 auto-apply types on and 1 paused → 1 email with 4 changes newest first, the double match listed once, the person's and the old change left out, the 2 types on listed and the paused one not; edge cases: auto-apply on but nothing applied → short email, the same with `ALWAYS_LIST_SUBSCRIPTIONS = false` → no email, a campaign filter that keeps 1 of 5 changes with `DAYS = 50` and no `EMAIL` → window capped at 29 days, "1 (4 left out by the campaign filters)", no email, no crash. Not yet run inside Google Ads Scripts itself.
