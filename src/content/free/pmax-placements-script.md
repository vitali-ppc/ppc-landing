# PMax Placements: a free Google Ads script that shows where Performance Max put your ads and which placements to check

Performance Max shows your ads on websites, in apps and on YouTube, not only on Google Search and Shopping. Google Ads does show a placement report, but nobody reads thousands of lines every week. This script puts all of it in one Google Sheet and picks out the placements worth a look: mobile apps, game and kids sites, videos in a language your customers do not speak, domains you already distrust, and single sites that eat most of the impressions. You decide what to exclude. The script never excludes anything.

- **What it lists:** every website, mobile app and YouTube video where your Performance Max campaigns got impressions in the last 30 days, with campaign, placement type, name, target URL and impressions.
- **What it picks out:** a "Candidates" tab with mobile apps, names or URLs containing words from your list (kids, games, sudoku, casino and others), names written mostly in another script (Cyrillic, Arabic, Chinese), domains from your own list, optionally domains outside a list of safe endings, and placements with a very large share of the impressions.
- **What it adds up:** a Summary tab with placements and impressions per type, and how many candidates each rule found.
- **What it changes:** nothing. It reads the placement report, writes to a spreadsheet and, if you want, sends one short email.
- **Time to set up:** 5 minutes, plus one Preview to get the spreadsheet link.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "PMax Placements" and paste the code below.
3. Put your email in `EMAIL` at the top if you want a summary by email. Leave `SPREADSHEET_URL` empty for now. Look through `SUSPICIOUS_WORDS`: if you sell toys or games, take those words out.
4. Click **Authorize now**, then **Preview**. The Logs show how many placements were read, how many are candidates and the link of the new spreadsheet. Copy that link into `SPREADSHEET_URL` and save the script, so every run updates the same sheet.
5. On the Scripts page, set Frequency to **Weekly**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `pmax-placements.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| SPREADSHEET_URL | empty | the sheet to write to; empty creates a new one and logs its link |
| EMAIL | empty | where the short summary goes; several addresses separated by commas; empty = no email, results only in the sheet and Logs |
| DAYS | 30 | the last N days, ending yesterday |
| MIN_IMPRESSIONS | 10 | a placement becomes a candidate only with at least this many impressions in the period, all campaigns added up |
| SUSPICIOUS_WORDS | kids, kinder, cartoon, nursery, cocomelon, baby shark, toddler, peppa, game, games, spiele, puzzle, sudoku, solitaire, mahjong, crossword, casino, slots, horoscope, wallpaper, ringtone, vpn, prank, asmr | a placement whose name or URL contains one of these is a candidate; short words must stand alone, so "game" does not match "endgame"; not case sensitive |
| FLAG_NON_LATIN_NAMES | true | names written mostly in another script are candidates; set false if you sell in Russian, Arabic, Greek, Chinese and so on |
| DOMAINS_TO_FLAG | empty | your own list of domains that should always show as candidates; subdomains match too |
| SAFE_TLDS | empty | if you fill it, for example `['.com', '.de', '.org', '.net']`, websites with any other ending are candidates; empty = check off |
| HIGH_SHARE_PCT | 25 | a website, app or video with at least this % of all placement impressions is a candidate, so you check that it is worth it |
| MAX_ALL_ROWS | 20000 | rows on the "All placements" tab, most impressions first |
| CAMPAIGN_NAME_CONTAINS | empty | only campaigns whose name contains this text (not case sensitive); empty = all |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | empty | skip campaigns whose name contains this text; empty = skip none |

`MIN_IMPRESSIONS`, `HIGH_SHARE_PCT` and the word list are a **rule of thumb**, not a Google number. Google does not say which placements are bad for you: that depends on what you sell. The defaults keep the list short enough to read in a few minutes.

## What the sheet shows

- **Summary:** placements and impressions per type (website, mobile app, YouTube video), the line "Google products" (Search, Gmail, Maps and other Google surfaces, which cannot be excluded), then how many placements each rule found and their impressions.
- **Candidates:** one line per placement, all campaigns added up, most impressions first: placement type, name, target URL, placement, impressions, share of all placement impressions, the campaigns it showed in, and "Why it is listed".
- **All placements:** one line per campaign and placement, most impressions first, with "Yes" and a red line where the placement is a candidate.

The email, when `EMAIL` is set and there are candidates, lists the first 15 with impressions and reason, and links the sheet. No email when nothing matched; the Logs still show "OK".

## Before you exclude a placement

1. **Look at it first.** Open the target URL. A word match is a hint, not a verdict: "kinder" is a kids site in German, but "montessori-kinder.de" may be exactly your audience if you sell children's furniture.
2. **High share of impressions:** this is not a bad placement by itself. It is the place where most of your display budget goes, so make sure it brings visits that convert. In Google Analytics, check sessions and orders from that site. Exclude only if it does not pay.
3. **Mobile apps and games:** most advertisers exclude them, because clicks in games are often accidental. If you sell apps or games, keep them.
4. **To exclude:** in Google Ads go to **Tools > Content suitability**, open **Excluded placements** under Advanced settings, add the placement and click **Save**. Google: "Performance Max campaigns will respect all account-level and MCC-level placement exclusions." YouTube videos can be pasted as video URLs; websites and apps are found with the Browse search.
5. **Check next week.** Run the script again: an excluded placement disappears from the report. If budget moved to similar sites, they show up as new candidates.

## Limits

- Performance Max reports only impressions per placement. There are no clicks, cost or conversions here, so the script cannot tell you what a placement cost or sold. Judge by your analytics.
- "Google products" (Search, Shopping, Gmail, Maps, Discover) are one line and cannot be excluded.
- YouTube videos that were removed show as "Video no longer available" without an ID. They are listed, but never as candidates, because there is nothing to exclude.
- The language check only sees the script of the name. A Turkish or Polish title in Latin letters is not caught. Our free script does not read YouTube's own language or "made for kids" setting; that needs the YouTube Data API.
- The sheet is rewritten on every run. It does not keep history; make a copy of the file if you want to compare weeks.
- Very big accounts: the "All placements" tab is capped at `MAX_ALL_ROWS` rows. Candidates are always checked over all rows.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `performance_max_placement_view` | [performance_max_placement_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/performance_max_placement_view) | "A view with impression metrics for Performance Max campaign placements." |
| Only `metrics.impressions` and segments `date`, `ad_network_type`; `campaign` is a segmenting resource | [performance_max_placement_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/performance_max_placement_view) | page lists Segments "ad_network_type date" and Metrics "impressions" |
| `performance_max_placement_view.display_name` | same page | "The name displayed to represent the placement, such as the URL name for websites, YouTube video name for YouTube videos, and translated mobile app name for mobile apps." |
| `performance_max_placement_view.placement` | same page | "The default placement string, such as the website URL, mobile application ID, or a YouTube video ID." |
| `performance_max_placement_view.placement_type`, values WEBSITE, MOBILE_APPLICATION, YOUTUBE_VIDEO (and GOOGLE_PRODUCTS in the enum) | same page | "Possible values for Performance Max placements are WEBSITE, MOBILE_APPLICATION, or YOUTUBE_VIDEO." |
| `performance_max_placement_view.target_url` | same page | "URL of the placement, for example, website, link to the mobile application in app store, or a YouTube video URL." |
| `metrics.impressions` | same page | "The number of times your ad has appeared on a search results page or website on the Google Network." |
| `campaign.advertising_channel_type = PERFORMANCE_MAX` must also be in SELECT on this view | Google Ads API, real query on 2026-12-30 | "The following field must be present in SELECT clause: 'campaign.advertising_channel_type'." |
| Account-level placement exclusions apply to Performance Max; menu path Tools > Content suitability > Advanced settings > Excluded placements | [How to use brand suitability features in Performance Max](https://support.google.com/google-ads/answer/13607727?hl=en) | "Performance Max campaigns will respect all account-level and MCC-level placement exclusions." |
| `AdsApp.search(query)` runs a GAQL query, fields come back in lowerCamelCase | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `SpreadsheetApp.create`, `openByUrl`, `Range.setBackground`, `MailApp.sendEmail` | [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app), [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | create and open a spreadsheet; send an email |

The query ran read-only on one real Google Ads account through the API (Performance Max, 30 November to 29 December 2026): 5,185 campaign and placement rows, 3,951 placements (1,120 websites, 2,831 YouTube videos, no mobile apps) plus "Google Owned & Operated". The script's rules on that data gave 6 candidates: one classifieds site with 80.9% of placement impressions, and 5 game or kids sites found by the word list (sudoku, spiele, solitaire, games, kinder). Video titles in Cyrillic were there, but each had fewer than 10 impressions.

Local test on 3 data sets (mock of AdsApp, SpreadsheetApp and MailApp, node): ordinary news and weather sites with no rule matched → three tabs written, nothing red, no email; rows from the real account plus one solitaire app and a domain list → 7 candidates (high share across 3 campaigns added up, domain list, sudoku, mobile app, "prank" video, two Cyrillic titles), removed video and Google products not listed, 1 email; campaign filters, `SAFE_TLDS` on, "endgame" not matched as "game", placements below `MIN_IMPRESSIONS` and no `EMAIL` → 1 candidate, Brand campaign left out, no email, no crash. Not yet run inside Google Ads Scripts itself.
