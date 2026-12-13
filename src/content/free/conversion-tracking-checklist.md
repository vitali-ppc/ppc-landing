# Conversion tracking checklist: Google Ads, GA4 and GTM

Is your tracking good enough for Smart Bidding? Smart Bidding can only optimize toward the conversions you send it. This checklist covers 25 checks, sorted by impact within each section. Each check gives the exact click path, the reason it matters, a pass condition you can test, and the Google help page it comes from.

Last checked against Google's help pages: 13 December 2026.

---

## Section 1. Google Ads

### 1. Only the actions you bid on are Primary

- **Check:** Every conversion action marked Primary is one you actually want Smart Bidding to optimize for.
- **Where:** Google Ads > Goals > Conversions > Summary > find the goal > Edit goal > "Conversion action optimization" > Primary or Secondary (observe only).
- **Why it matters:** Primary actions go into the "Conversions" column and into bidding. Secondary actions only show in "All conversions", so micro-steps marked Primary teach bidding to chase the wrong thing.
- **Pass if:** Each Primary action is a real business outcome (purchase, qualified lead). Page views, scrolls and add-to-carts are Secondary. If you use a custom goal, remember it bids on its actions whether they are Primary or Secondary.
- **Source:** https://support.google.com/google-ads/answer/11461796

### 2. The same event is not counted twice (GA4 import plus Google Ads tag)

- **Check:** A purchase or lead is not tracked as Primary by both a Google Ads tag action and a GA4-imported action.
- **Where:** Google Ads > Goals > Conversions > Summary. Compare actions with the same meaning (for example "Purchase" from the Google tag and "purchase" from Google Analytics).
- **Why it matters:** If both are Primary, one real sale counts as two conversions in bidding and reports. Google sets GA4-based actions to Secondary by default for exactly this reason.
- **Pass if:** Each real-world action has exactly one Primary conversion action. Any duplicate copy is Secondary.
- **Source:** https://support.google.com/analytics/answer/10632359

### 3. Every Primary action shows "Recording"

- **Check:** No Primary action has the status "Unverified", "Tag inactive" or "Needs attention".
- **Where:** Google Ads > Goals > Conversions > Summary > "Tracking status" column. Hover over a bad status > Troubleshoot > Continue to open Tag Assistant.
- **Why it matters:** A broken status means conversions are not reaching Google Ads, so bidding works blind. "No recent conversions" after a test means the tag is verified but nothing has converted yet.
- **Pass if:** All Primary actions show "Recording". For any other status, Tag Assistant confirms the tag fires on the thank-you page and the Google tag is on every page.
- **Source:** https://support.google.com/google-ads/answer/10989978

### 4. Count setting matches the action type

- **Check:** Sales count "Every" conversion and leads count "One" conversion.
- **Where:** Google Ads > Goals > Conversions > Summary > click the action > Edit settings > Count > One or Every > Save.
- **Why it matters:** "Every" counts each sale after a click. "One" counts one conversion per ad click, which stops a person who fills a form three times from looking like three leads.
- **Pass if:** Purchase actions use Every. Lead and sign-up actions use One. Changes apply only to future conversions, so note the date you changed it.
- **Source:** https://support.google.com/google-ads/answer/3438531

### 5. Purchase values are dynamic, not one default number

- **Check:** Purchase actions use "Use different values for each conversion" and the tag passes the real order value and currency.
- **Where:** Google Ads > Goals > Conversions > Summary > click the action > Edit settings > Value > "Use different values for each conversion".
- **Why it matters:** Target ROAS and Maximize conversion value bid on the values you send. If every order reports the same default value, value bidding has nothing real to learn from.
- **Pass if:** In the last 30 days, "Value / conv." varies between orders and is not always equal to the default value. The tag sends `value` as a number with a period as decimal and `currency` as an ISO 4217 code (for example 'EUR').
- **Source:** https://support.google.com/google-ads/answer/6095947

### 6. Each purchase sends a unique transaction ID

- **Check:** The purchase tag sends a unique, dynamic order number as the transaction ID.
- **Where:** On a test order: Chrome DevTools > Network > filter "google" > the conversion request > Payload > look for `oid`. Or Google Ads > Goals > Conversions > Summary > the action > Diagnostics.
- **Why it matters:** If a buyer reloads the thank-you page, the tag can fire again. With a transaction ID, Google Ads ignores the second hit. A hardcoded ID is worse: Google Ads may only count the first order with that ID.
- **Pass if:** Two test orders show two different `oid` values. No ID starts with `GG_` (that means your own ID is missing). No "Google tag is missing transaction ID" alert in Diagnostics.
- **Source:** https://support.google.com/google-ads/answer/6386790

### 7. Enhanced conversions are on and healthy

- **Check:** Enhanced conversions are turned on and the diagnostics report shows "Excellent" or "Good".
- **Where:** Turn on: Google Ads > Goals > Conversions > Settings > expand "Enhanced conversions" > "Turn on enhanced conversions". Health: Goals > Conversions > Summary > Diagnostics tab.
- **Why it matters:** Enhanced conversions send hashed first-party data (such as email) with the conversion, which recovers conversions that cookies miss. Actions imported from Google Analytics goals do not support it, so it needs a Google Ads tag action.
- **Pass if:** Diagnostics shows "Excellent" or "Good" for your Primary website actions, not "Needs attention" or "No recent data". On a test conversion, the request payload has an `em` parameter followed by a long hashed string, not just "tv.1~em".
- **Sources:** https://support.google.com/google-ads/answer/13258081 and https://support.google.com/google-ads/answer/11956168

### 8. Auto-tagging is on and GCLID survives to the landing page

- **Check:** Auto-tagging is enabled and the `gclid` parameter is still in the URL after any redirects.
- **Where:** Google Ads > Admin > Account settings > Auto-tagging > "Tag the URL that people click through from my ad" is checked.
- **Why it matters:** Auto-tagging adds the GCLID to the ad click. It is required to import GA4 key events and offline conversions. If a redirect strips the GCLID, those conversions cannot be tied to the click.
- **Pass if:** The box is checked, and opening your final URL with `?gclid=test` lands on the final page with `gclid=test` still in the address bar and no error page.
- **Source:** https://support.google.com/google-ads/answer/3095550

### 9. Attribution model is Data-driven or Last click on purpose

- **Check:** Each Primary action uses Data-driven or Last click, chosen on purpose.
- **Where:** Google Ads > Goals > Conversions > Summary > click the action > Edit settings > Attribution model. To compare: Goals > Attribution > Model comparison.
- **Why it matters:** The attribution model changes the "Conversions" column and therefore what tCPA and tROAS bid on. First click, linear, time decay and position-based are no longer supported and were moved to data-driven.
- **Pass if:** Every Primary action shows Data-driven or Last click, and you know why. Google recommends at least 200 conversions and 2,000 ad interactions in 30 days for data-driven to work best. Below that it still runs, just with less data.
- **Sources:** https://support.google.com/google-ads/answer/6259715 and https://support.google.com/google-ads/answer/6394265

### 10. Conversion window fits your sales cycle

- **Check:** The click-through conversion window is at least as long as the time most customers take to convert.
- **Where:** Google Ads > Goals > Conversions > Summary > click the action > Edit settings > Click-through conversion window. Check the time lag report under Goals > Attribution first.
- **Why it matters:** Conversions that happen after the window ends are not recorded at all. The default is 30 days. If your buyers take 45 days, you lose part of your conversions.
- **Pass if:** The time lag report shows most conversions inside your window. The window is at least 7 days, which Google recommends. Changes apply only going forward.
- **Source:** https://support.google.com/google-ads/answer/3123169

### 11. Offline conversion uploads succeed (lead gen)

- **Check:** If leads close offline, closed deals are uploaded back to Google Ads and the uploads succeed.
- **Where:** Google Ads > Goals > Conversions > Uploads. Open each upload or schedule and read the success or failure messages.
- **Why it matters:** For lead gen, the form fill is not the sale. Uploading the offline outcome with the GCLID (or with hashed user data through enhanced conversions for leads) lets bidding learn which clicks bring real customers. Google now recommends enhanced conversions for leads over classic offline import.
- **Pass if:** Recent uploads show no errors such as invalid GCLIDs or bad formatting. If you upload through the Google Ads API, you have a plan for the move to the Data Manager API (from 15 June 2026 these uploads are blocked in the Google Ads API).
- **Sources:** https://support.google.com/google-ads/answer/2998031 and https://support.google.com/google-ads/answer/7014069

---

## Section 2. GA4

### 12. GA4 is linked to the right Google Ads account

- **Check:** The GA4 property has an active link to the Google Ads account that runs your campaigns.
- **Where:** GA4 > Admin > Product links > Google Ads links.
- **Why it matters:** Without the link, GA4 key events cannot be imported as Google Ads conversions, GA4 audiences cannot be used in Ads, and Ads data shows in GA4 as "(not set)".
- **Pass if:** The correct Google Ads account ID is listed. Within 48 hours of linking, Google Ads campaign data appears in GA4 reports.
- **Source:** https://support.google.com/analytics/answer/9379420

### 13. The right events are key events

- **Check:** Your business outcomes are marked as key events, and noise is not.
- **Where:** GA4 > Admin > Data display > Events > Recent events tab > star icon next to the event.
- **Why it matters:** Only key events can become Google Ads conversions from GA4. GA4 marks `purchase` as a key event by default. Linking with ads personalization also marks events like `add_to_cart`, `session_start` and `view_item` as key events.
- **Pass if:** Your purchase or lead event is starred. You know which auto-marked events are key events and none of them is Primary in Google Ads. You stay within the limit of 30 key events (50 for Analytics 360).
- **Source:** https://support.google.com/analytics/answer/13128484

### 14. GA4 purchase value, tax, shipping and currency are separate and correct

- **Check:** The `purchase` event sends `value` as the item total, with `tax` and `shipping` in their own parameters and `currency` set.
- **Where:** GTM Preview or GA4 DebugView on a test order. Look at the `purchase` event parameters.
- **Why it matters:** GA4 expects `value` to be the sum of price times quantity for all items. Tax and shipping have their own fields. Google asks you to set `currency` at the event level whenever you send `value`.
- **Pass if:** On a test order, `value` equals the sum of item price x quantity, `tax` and `shipping` are sent separately, and `currency` is a valid code. Use the same value rule for the Google Ads purchase tag so both tools report the same revenue.
- **Source:** https://developers.google.com/analytics/devguides/collection/ga4/ecommerce

### 15. GA4 transaction_id is unique and never empty

- **Check:** Every `purchase` event sends a unique `transaction_id`, and never an empty string.
- **Where:** GTM Preview or GA4 DebugView on two test orders.
- **Why it matters:** GA4 removes purchases that share a transaction ID. If the ID is empty, GA4 treats all those purchases as duplicates of each other. If the ID is static, you undercount sales.
- **Pass if:** Two test orders show two different `transaction_id` values. No event has `transaction_id=""`. The ID contains no personal data.
- **Source:** https://support.google.com/analytics/answer/12313109

### 16. Data retention is set to the maximum you are allowed

- **Check:** Event data retention is not left at 2 months.
- **Where:** GA4 > Admin > Property > Data Settings > Data Retention > Event data retention.
- **Why it matters:** Retention limits explorations and funnel reports, not standard reports. At 2 months, you cannot run an exploration on last year's data.
- **Pass if:** Event data retention is 14 months on a standard property (26, 38 or 50 months are options on Analytics 360). Note that Large and XL properties are limited to 2 months.
- **Source:** https://support.google.com/analytics/answer/7667196

---

## Section 3. Google Tag Manager

### 17. Conversion linker or Google tag loads on all pages

- **Check:** Click information is stored on every page a visitor can land on.
- **Where:** GTM > Tags. Look for a Conversion Linker tag on the All Pages trigger, or a Google tag that loads on every page.
- **Why it matters:** The conversion linker saves the ad click data from the landing page URL in first-party cookies. If it does not run on the landing page, the conversion tag later has no click to attribute to.
- **Pass if:** A Conversion Linker tag fires on All Pages, or a Google tag for your destination loads on every page (then a separate linker is not needed).
- **Source:** https://support.google.com/tagmanager/answer/7549390

### 18. The purchase tag fires on the purchase event, not on page views

- **Check:** The Google Ads conversion tag fires on a Custom Event trigger for the purchase (or on the real thank-you page), and nowhere else.
- **Where:** GTM > Tags > your Google Ads Conversion Tracking tag > Triggering. GTM > Triggers > the trigger > Trigger Configuration.
- **Why it matters:** A purchase tag on "All Pages" or on a broad page-view trigger records fake conversions. Google recommends pushing a `purchase` event to the data layer and firing the tag on that event.
- **Pass if:** The trigger is a Custom Event whose event name exactly matches the `dataLayer.push` event (for example `purchase`), or a page view limited to the confirmation URL only.
- **Sources:** https://support.google.com/google-ads/answer/6386790 and https://support.google.com/google-ads/answer/10989978

### 19. The conversion tag has value, transaction ID and currency filled with variables

- **Check:** The Google Ads Conversion Tracking tag uses variables for Conversion Value, Transaction ID and Currency Code.
- **Where:** GTM > Tags > Google Ads Conversion Tracking tag > Tag Configuration.
- **Why it matters:** Only Conversion ID and Label are required, so the optional fields are easy to skip. If Conversion Value is empty or undefined, GTM sends the value as 0.
- **Pass if:** Conversion Value, Transaction ID and Currency Code each point to a data layer variable (for example `{{DLV - transaction_id}}`), not to a fixed text or an empty field.
- **Source:** https://support.google.com/tagmanager/answer/6105160

### 20. Preview mode shows one firing with real values

- **Check:** A test purchase in Preview mode fires the purchase tag once, with real values.
- **Where:** GTM > Workspace > Preview > enter your site URL > Connect. Make a test order, then open the purchase event in Tag Assistant and click the Google Ads tag under "Tags Fired".
- **Why it matters:** Preview mode lets you test the container before publishing and shows what data each tag sends. It is the fastest way to catch a tag that fires twice or sends "undefined".
- **Pass if:** On the purchase event, the Google Ads tag shows once under Tags Fired. Transaction ID shows the real order number (not static, not "undefined"). A second test order shows a new, different ID.
- **Sources:** https://support.google.com/tagmanager/answer/6107056 and https://support.google.com/google-ads/answer/6386790

---

## Section 4. Privacy and consent

### 21. Consent mode v2 sends all four signals

- **Check:** Your consent setup sends `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`.
- **Where:** Tag Assistant > connect to your site > Summary > earliest Consent event > "API Call" section. Then accept the banner and check the most recent Consent event.
- **Why it matters:** For EEA visitors, Google requires consent signals to keep using tags for measurement and ad personalization. `ad_user_data` and `ad_personalization` are the two parameters Google added for this.
- **Pass if:** The first Consent event sets all four parameters with an "On-page Default" of Denied (for regions where you need consent). After accepting the banner, the "On-page Update" shows Granted.
- **Sources:** https://support.google.com/tagmanager/answer/14218557 and https://support.google.com/tagmanager/answer/13695607

### 22. Google Ads confirms consent mode is active

- **Check:** Google Ads shows a consent mode status for your website conversion actions.
- **Where:** Google Ads > Goals > Conversions > Summary > click a website conversion action > Diagnostics tab.
- **Why it matters:** This is Google's own confirmation that it receives your consent signals. Modeling of lost conversions only starts above a traffic threshold.
- **Pass if:** Status is "Consent mode is implemented" or "Consent mode is implemented and modeling is active". Modeling needs 700 ad clicks over 7 days per domain x country. The status can take 48 hours, sometimes up to 2 weeks, to appear.
- **Source:** https://support.google.com/tagmanager/answer/14218557

### 23. You know whether you run basic or advanced consent mode

- **Check:** You have decided between basic and advanced consent mode and your setup matches that choice.
- **Where:** Your CMP or GTM consent settings. In Tag Assistant, check whether Google tags load before the banner is answered.
- **Why it matters:** Basic mode blocks Google tags until the user answers the banner, so nothing is sent before that. Advanced mode loads tags and sends cookieless pings on denial, which gives an advertiser-specific conversion model instead of a general one.
- **Pass if:** You can say which mode you run, and Tag Assistant behavior matches it: in basic mode no Google tag fires before consent, in advanced mode tags load with consent denied.
- **Source:** https://support.google.com/google-ads/answer/10000067

### 24. Tags without built-in consent checks have consent settings

- **Check:** Every non-Google tag in GTM that uses personal data requires consent.
- **Where:** GTM > Tags > the tag > Advanced Settings > Consent Settings.
- **Why it matters:** Google tags read consent mode by themselves. Other tags do not, unless you add consent checks in Tag Manager.
- **Pass if:** Every third-party marketing tag has consent checks set under Advanced Settings > Consent Settings, and in Tag Assistant (Summary > Tags) it shows as blocked when consent is denied.
- **Source:** https://support.google.com/google-ads/answer/10000067

### 25. Enhanced conversions data is collected with consent

- **Check:** Hashed user data (email, phone) is only sent where you have the right consent, and your EEA uploads follow the customer data policies.
- **Where:** Google Ads > Goals > Conversions > Settings > Enhanced conversions (terms), plus your consent banner text.
- **Why it matters:** Turning on enhanced conversions means agreeing to Google's customer data terms. For EEA users, tools that upload non-Google data, such as enhanced conversions for leads, fall under the customer data policies.
- **Pass if:** The customer data terms are accepted in the Enhanced conversions section, and the `ad_user_data` signal (check 21) is in place for EEA traffic before any hashed data is sent.
- **Sources:** https://support.google.com/google-ads/answer/13258081 and https://support.google.com/tagmanager/answer/13695607

---

## Verification log

Every Source URL was fetched on 13 December 2026 with firecrawl-local. The quote is copied from the fetched page.

| Source URL | Quote from the fetched page |
| --- | --- |
| https://support.google.com/google-ads/answer/11461796 | "These conversion actions are for observation only." |
| https://support.google.com/analytics/answer/10632359 | "to prevent counting the same event twice for bidding" |
| https://support.google.com/google-ads/answer/10989978 | "Verified conversion actions will appear as “no recent conversions”." |
| https://support.google.com/google-ads/answer/3438531 | "Google Ads counts only one conversion per ad click." |
| https://support.google.com/google-ads/answer/6095947 | "dynamically pass to the event snippet the value of the conversion and its currency" |
| https://support.google.com/google-ads/answer/6386790 | "Google Ads may only process the first instance of a given Transaction ID." |
| https://support.google.com/google-ads/answer/13258081 | "Conversions measured by importing Google Analytics goals aren't supported for enhanced conversions." |
| https://support.google.com/google-ads/answer/11956168 | "“Excellent” indicates that your enhanced conversion setup is active and fully optimized." |
| https://support.google.com/google-ads/answer/3095550 | "Auto-tagging is also required for businesses that want to track offline conversions" |
| https://support.google.com/google-ads/answer/6259715 | "first click, linear, time decay, and position-based attribution models are no longer supported" |
| https://support.google.com/google-ads/answer/6394265 | "we recommend having at least 200 conversions and 2,000 ad interactions" |
| https://support.google.com/google-ads/answer/3123169 | "windows of at least 7 days are recommended" |
| https://support.google.com/google-ads/answer/2998031 | "we recommend starting with enhanced conversions for leads instead." |
| https://support.google.com/google-ads/answer/7014069 | "for success or failure messages and download error reports if available" |
| https://support.google.com/analytics/answer/9379420 | "Google Ads data will be in your Google Analytics reports within 48 hours." |
| https://support.google.com/analytics/answer/13128484 | "You can mark up to 30 events as key events for standard properties" |
| https://developers.google.com/analytics/devguides/collection/ga4/ecommerce | "Sum of (price * quantity) for all items." |
| https://support.google.com/analytics/answer/12313109 | "Google Analytics will deduplicate all purchase events that have transaction_id=""." |
| https://support.google.com/analytics/answer/7667196 | "The data retention setting only affects explorations and funnel reports." |
| https://support.google.com/tagmanager/answer/7549390 | "In most cases, you should use the All Pages trigger" |
| https://support.google.com/tagmanager/answer/6105160 | "Google Tag Manager will send the value as “0”." |
| https://support.google.com/tagmanager/answer/6107056 | "find out if tags and triggers fire properly and what data they pass" |
| https://support.google.com/tagmanager/answer/14218557 | "The click threshold for conversion modeling is 700 ad clicks over 7 days" |
| https://support.google.com/tagmanager/answer/13695607 | "Google has updated the consent mode API to include 2 additional parameters" |
| https://support.google.com/google-ads/answer/10000067 | "This implementation enables improved modeling compared to the basic one" |
