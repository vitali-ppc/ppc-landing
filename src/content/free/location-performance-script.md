# Location Performance: a free Google Ads script that shows which countries, regions and cities cost you money without converting

The Locations report in Google Ads mixes two things: where people physically were and which location they showed interest in. It also does not put each location next to its own campaign's CPA. This script reads where people physically were, splits every enabled campaign by country, region or city, writes cost, conversions, CPA and ROAS next to the campaign's own numbers in a Google Sheet, flags the places that spend without results, and shows how much money went to people outside the locations you target.

- **What it shows:** per campaign and location (country, region or city, your choice): impressions, clicks, cost, conversions, conversion value, CPA and ROAS, with the campaign's CPA and ROAS in the same row and the location CPA divided by the campaign CPA. A Summary tab has one line per campaign with its location option.
- **What it flags:** locations that spent 50 or more with no conversions, or with a CPA 1.5 times the campaign's CPA or more.
- **What it finds outside your targeting:** the cost, clicks and conversions of people who were not in any location the campaign targets, with the campaign's location option ("Presence or interest" or "Presence") next to it.
- **What it changes:** nothing. It reads stats, location names and each campaign's location option, writes to a spreadsheet and, if you want, sends one email. It never touches bids, bid adjustments or targeting.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Location Performance" and paste the code below.
3. Put your email in `EMAIL` at the top if you want the flags by email (for example you@example.com). Leave `SPREADSHEET_URL` empty for now. Pick `LEVEL`: 'COUNTRY', 'REGION' or 'CITY'.
4. Click **Authorize now**, then **Preview**. The Logs show the totals, the number of flagged locations, the cost outside your targeting and the link of the new spreadsheet. Paste that link into `SPREADSHEET_URL`, so the next runs update the same sheet.
5. On the Scripts page, set Frequency to **Monthly** (or **Weekly**). A region needs a few weeks of clicks before its CPA means anything.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `location-performance.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | '' (new sheet) | empty on the first run creates a spreadsheet; paste its link here afterwards |
| EMAIL | '' (no email) | where the flags go; several addresses separated by commas; empty = sheet and Logs only |
| DAYS | 30 | how many days to add up, ending yesterday |
| LEVEL | 'REGION' | 'COUNTRY', 'REGION' (state, province, Bundesland) or 'CITY'. CITY can give thousands of rows in a big account |
| MIN_COST | 50 | a location must have spent at least this much (account currency) before it can be flagged |
| CPA_ALERT | 1.5 | flag a location whose CPA is this many times its campaign's CPA, or more |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text (not case sensitive) |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text, for example "Brand" |

Defaults are a **rule of thumb**, not a Google number. Set `MIN_COST` near your usual CPA, so a location is only flagged after it spent about one conversion's worth of money. The campaign CPA is the whole campaign over the same days, all locations together.

## Physical location and location of interest

Google Ads knows two kinds of location for every impression. The **physical location** is where the person was, from signals such as the IP address. The **location of interest** is a place the person searched for or looked at, for example someone in Munich searching "hotel vienna". Google's Help names two views: "Targeted locations" shows "your performance by the locations you targeted", "Matched locations" shows "the locations where your ads appeared", which "could be users' physical locations or locations of interest".

This script reads the user location view of the Google Ads API, which "reports metrics at the actual physical location of the user by targeted or not targeted location". So the numbers are where people were, and every row says whether that place is one the campaign targets. The geographic view (the other API view) can report either kind of location; it is not used here.

Which people can see your ads from outside your locations depends on the campaign's location option. **Presence or interest** (the default) reaches people who are in or regularly in your locations and also people who show interest in them. **Presence** reaches people who are in or regularly in your locations. Even with Presence, someone who regularly is in your area can see the ad while physically elsewhere, so a small amount outside targeting is normal.

## What the sheet shows

- **Summary:** the account, period, currency and level; the cost outside your targeting and its share; then one line per campaign, most expensive first: campaign type, location option, cost, conversions, conversion value, CPA, ROAS, cost outside targeting and its share, number of flagged locations and their cost. A Total line at the end.
- **Locations:** one line per campaign and location: the location name and its country, "Targeted?" (yes or no), impressions, clicks, cost, conversions, conversion value, CPA, ROAS, campaign CPA, campaign ROAS, CPA vs campaign (1.50 = 50% more per conversion) and the flag, if any. With REGION or CITY, the third line says how much of the cost has no known region or city; Google cannot place every click that precisely, so that part appears as "Unknown" or not at all.
- **Flags:** only the flagged rows, most expensive first, with the reason: "no conversions", "no conversions (the campaign has none either)" or "CPA 2.41x the campaign". If nothing passes the limits, one line says so.
- **Outside targeting:** the rows where people were outside every targeted location, with the campaign's location option in the first column. If there are none, one line says so.

Every run rewrites all four tabs with the latest period.

## What the email shows

Sent only when `EMAIL` is set and there is at least one flagged location or a location outside your targeting with `MIN_COST` or more. The subject says how many locations are flagged and how much went outside your targeting. The body lists the top 20 flagged locations (campaign, place and country, cost, conversions, reason) and the top 10 places outside your targeting with their location option. No email when nothing passes the limits; the Logs still show "OK".

## When a location is flagged

1. **Look at the size first.** One region with 2 conversions instead of 4 can be luck. Compare the clicks: a location with a few dozen clicks and a high CPA needs another month, not a change.
2. **No conversions, real spend:** check whether you deliver there, whether prices, shipping or language fit that place, and whether the campaign should target it at all. If not, exclude it in the campaign's Locations page.
3. **CPA much higher than the campaign:** on Manual CPC or Maximize clicks you can set a location bid adjustment by hand in the campaign's Locations page. Google's bid adjustment table shows no location adjustments for Target CPA, Target ROAS, Maximize conversions, Maximize conversion value and Target impression share, and none for Performance Max; there the levers are excluding the location or moving it to a separate campaign with its own budget or target.
4. **Money outside your targeting:** if the campaign is on "Presence or interest" and those people do not buy, switch the location option to "Presence" in the campaign settings. If they do buy (tourists, people abroad ordering for home), leave it.
5. **Change one thing, then wait** a full period and run the script again.

## Limits

- The campaign CPA includes every location of the campaign. In a campaign where one region is almost all the cost, the average is nearly that region, so the others look further off than they are.
- Region and city rows do not add up to the campaign total: clicks Google cannot place at that level are left out of the detail rows. The campaign totals and the outside-targeting numbers come from the country rows, which do add up.
- "Targeted?" is Google's own flag (`targeting_location`) on each row. The script does not read your location list itself, and it does not show location exclusions.
- Conversions are counted on the click date, so the last days of the period can still grow.
- The location option is read as it is today. A campaign that switched option during the period is labelled with the current one.
- Only enabled campaigns with impressions in the period. With CITY in a big account the sheet can be large and the run slower.
- Location names come from Google's geo target list in English. A location whose name cannot be found is shown as "ID" and its number.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `user_location_view`: physical location | [user_location_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_location_view) | "It reports metrics at the actual physical location of the user by targeted or not targeted location." |
| `user_location_view.targeting_location` | [user_location_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_location_view) | "Indicates whether location was targeted or not." BOOLEAN |
| `user_location_view.country_criterion_id` | [user_location_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_location_view) | "Criterion Id for the country." |
| `segments.geo_target_region`, `segments.geo_target_city` | [user_location_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_location_view) | "Resource name of the geo target constant that represents a region." (and "a city") |
| `geographic_view`: either kind of location | [geographic_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/geographic_view) | "It reports metrics at either actual physical location of the user or an area of interest." `location_type` values AREA_OF_INTEREST, LOCATION_OF_PRESENCE |
| `campaign.geo_target_type_setting.positive_geo_target_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The setting used for positive geotargeting in this particular campaign." Values PRESENCE, PRESENCE_OR_INTEREST, SEARCH_INTEREST |
| `campaign.status`, `campaign.advertising_channel_type` | [campaign fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign) | "The status of the campaign." Values ENABLED, PAUSED, REMOVED |
| `metrics.impressions`, `clicks`, `cost_micros`, `conversions`, `conversions_value` on `user_location_view` | [user_location_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/user_location_view) | listed as selectable metrics of the view |
| `geo_target_constant.name`, `canonical_name`, `target_type`, `resource_name` | [geo_target_constant fields, v26](https://developers.google.com/google-ads/api/fields/v26/geo_target_constant) | "Geo target constant English name."; resource names "have the form: geoTargetConstants/{geo_target_constant_id}" |
| Targeted and Matched locations views | [About measuring geographic performance](https://support.google.com/google-ads/answer/2453994?hl=en) | Matched locations "could be users' physical locations or locations of interest"; "Unspecified" when "We can't determine the location from the IP address" |
| Location options | [About advanced location options](https://support.google.com/google-ads/answer/1722038?hl=en) | Presence or interest is the "default and recommended option"; Presence reaches people "likely to be located, or regularly located" in your locations |
| Location bid adjustments by bid strategy | [About bid adjustments](https://support.google.com/google-ads/answer/2732132?hl=en) | table for automated strategies, row Location: Maximize clicks supported; Target Impression Share, Target CPA, Target ROAS, Maximize Conversions, Maximize Conversion Value "-"; eligibility table: Performance Max campaign "-" under Location |
| `AdsApp.search(query)`, fields in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `segments.date BETWEEN 'YYYY-MM-DD' AND 'YYYY-MM-DD'` | [GAQL date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges) | custom dates with BETWEEN, format YYYY-MM-DD |
| `SpreadsheetApp.create`, `openByUrl`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The queries ran read-only on one real Google Ads account through the API, with the script's own filters (enabled campaigns, 30 November to 29 December 2026, impressions above 0). Country query: 6 rows in 6 campaigns, cost 40,887.03 USD, all rows targeted, so 0 outside targeting; every campaign is on "Presence". Region query: 82 rows (16 German states, 9 Austrian states). With the default settings that gives 8 flagged regions with 2,184.52 USD cost, for example Saxony-Anhalt in the biggest Performance Max campaign (CPA 2.41x the campaign) and Baden-Wurttemberg in the German brand campaign (4.26x); Styria in the Austrian Performance Max campaign stays unflagged at 1.496x. City query: ran with a LIMIT of 5 to check the field; city names came from `geo_target_constant`. The geographic view on the same account returned only LOCATION_OF_PRESENCE rows, which fits the "Presence" option.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): two campaigns at country level, all inside 1.5x and converting → four tabs written, nothing flagged, nothing outside targeting, no email; the real rows of the two Austrian campaigns at region level → campaign CPA 67.03, Vorarlberg flagged (CPA 3.26x) and Carinthia flagged (69.28 USD, no conversions), Burgenland under 50 USD and Styria at 1.496x not flagged, the brand campaign not flagged, 1 email; city level with "Presence or interest", no email set and a Brand filter → 150 USD (13.3%) outside targeting listed with the option, a row without city shown as "Unknown", a city without a name shown as "ID 9999999", Munich flagged at 3.54x, a campaign without any conversions flagged as "the campaign has none either", Brand campaign left out, no email. Not yet run inside Google Ads Scripts itself.
