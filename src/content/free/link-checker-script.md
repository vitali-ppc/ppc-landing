# Link Checker: a free Google Ads script that emails you when an ad sends people to a broken page

A product gets removed, a page moves, a redirect rule changes, and your ads keep paying for clicks that land on a 404 or lose the gclid on the way. This script opens the pages behind your ads, keywords and sitelinks every day, the ones that spent the most first, and emails you only when something is wrong.

- **What it checks:** the final URLs of enabled ads, keywords with their own final URL, and sitelinks (campaign, ad group and account level) in enabled campaigns. Each unique URL is opened once, in order of cost over the last 30 days.
- **When it alerts:** the page answers 4xx or 5xx or does not answer at all; a redirect drops URL parameters (gclid, utm_...) or sends the visitor to another domain; optionally, the page shows a text you name, like "out of stock".
- **What it changes:** nothing. It reads ads, keywords, sitelinks and cost, opens your pages and sends one email.
- **Time to set up:** 5 minutes.

## Install

1. In Google Ads, click **Tools > Bulk actions > Scripts**, then the **+** button.
2. Name it "Link Checker" and paste the code below.
3. Put your email in `EMAIL` at the top. Add failure texts in `FAILURE_TEXTS` if you want them.
4. Click **Authorize now**, then **Preview**. In the Logs you see either "OK: no broken pages, lost parameters or failure texts." or the list of problems.
5. On the Scripts page, set Frequency to **Daily**.

Source: [Using scripts to make automated changes](https://support.google.com/google-ads/answer/188712?hl=en)

## The code

See `link-checker.js` (the page shows it with a Copy button).

## Settings

| Setting | Default | What it means |
|---|---|---|
| EMAIL | you@example.com | where alerts go; several addresses separated by commas |
| MAX_URLS | 300 | check at most this many unique URLs per run, most spent first |
| FAILURE_TEXTS | [] (off) | words that mark a page as broken, e.g. `['out of stock', 'sold out']`; not case-sensitive |
| TEST_PARAM | gclid=kampaio-link-check | added to every URL to see whether redirects keep parameters; `''` turns it off |
| CHECK_SITELINKS | true | also check sitelink URLs |
| CAMPAIGN_NAME_CONTAINS | '' (all) | only campaigns whose name contains this text |
| CAMPAIGN_NAME_DOES_NOT_CONTAIN | '' (none) | skip campaigns whose name contains this text |

Defaults are a **rule of thumb**, not a Google number. 300 URLs fit in one run on most sites; if your pages are slow, lower it. The script also follows at most 5 redirects per URL and stops checking when less than 2 minutes are left of the 30-minute limit.

## What the email shows

Problems in three groups: broken pages, redirects that lose parameters or leave your domain, pages with a failure text. For each URL: what is wrong (the HTTP code, the redirect chain, the lost parameters or the text found), how many ads, keywords and sitelinks use it and in which campaigns, and its cost over the last 30 days. The first line says how many URLs were checked, for example "Checked 300 of 412", so you know if part of the account was left for the next run.

No email when everything is fine; the Logs still show "OK".

## When you get an alert

1. **Broken page (404, 410, 5xx):** pause the ads or sitelinks that use it, or change their final URL to a live page. If the page is temporarily down, check it again in an hour before changing anything.
2. **Redirect drops gclid or utm parameters:** fix the redirect on your site so it passes the query string on. Without gclid, auto-tagged conversions can't be tied back to the click. Better still, put the final URL of the ad on the page the redirect ends at.
3. **Redirect to another domain:** check that it is meant to happen. An unexpected domain can mean a hacked page, an expired domain or a wrong redirect rule. If the move is real, change the final URL to the new address.
4. **Failure text found:** the product is out of stock or discontinued. Pause the ad, or point it to a page that sells.

## Limits

- Opens each page as a server would, without running JavaScript. A page that only shows "out of stock" after scripts load will not be caught by `FAILURE_TEXTS`.
- Checks the final URL with a test parameter. It does not run your tracking template or final URL suffix, so a broken tracking redirect is not caught.
- Some sites block or slow down automated requests: a 403 or a timeout from such a site can be a false alarm. Open the page in a browser to confirm.
- Final URLs with ValueTrack parameters in braces are skipped and listed in the Logs.
- Performance Max and Shopping URLs that come from the product feed are not in ads or keywords, so they are not checked.
- Cost comes from the landing page report. URLs that appear only in sitelinks often show 0 there and are checked after the paid ones.
- Account-level sitelinks are skipped when `CAMPAIGN_NAME_CONTAINS` is set, because they belong to no campaign.

## Verification log (December 2026)

| What | Google source | What it says |
|---|---|---|
| `AdsApp.search(query)` runs a GAQL query | [AdsApp reference](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp) | "Executes a Google Ads Search." |
| Fields come back in lowerCamelCase (`row.adGroupAd.ad.finalUrls`) | [Reporting in scripts](https://developers.google.com/google-ads/scripts/docs/features/reports) | "fields are returned in lowerCamelCase even if specified in underscore_case" |
| `ad_group_ad.ad.final_urls`, `ad_group_ad.status` | [ad_group_ad fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_ad) | "The list of possible final URLs after all cross-domain redirects for the ad." |
| `ad_group_criterion.final_urls`, `.status`, `.type`, `.negative` | [ad_group_criterion fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_criterion) | "Whether to target (false) or exclude (true) the criterion." |
| `campaign_asset.field_type = 'SITELINK'`, `campaign_asset.status` | [campaign_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/campaign_asset) | "Role that the asset takes under the linked campaign." SITELINK is in the list |
| `ad_group_asset.field_type`, `ad_group_asset.status` | [ad_group_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/ad_group_asset) | "Role that the asset takes under the linked ad group." |
| `customer_asset.field_type`, `customer_asset.status` | [customer_asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/customer_asset) | "Role that the asset takes for the customer link." |
| `asset.final_urls` | [asset fields, v26](https://developers.google.com/google-ads/api/fields/v26/asset) | "A list of possible final URLs after all cross domain redirects." |
| `landing_page_view.unexpanded_final_url`, `metrics.cost_micros` | [landing_page_view fields, v26](https://developers.google.com/google-ads/api/fields/v26/landing_page_view) | "The advertiser-specified final URL." |
| `campaign.status`, `campaign.name`, `ad_group.status` | [campaign](https://developers.google.com/google-ads/api/fields/v26/campaign), [ad_group](https://developers.google.com/google-ads/api/fields/v26/ad_group) fields, v26 | "The status of the campaign." |
| `UrlFetchApp.fetch(url, {muteHttpExceptions, followRedirects})` | [UrlFetchApp](https://developers.google.com/apps-script/reference/url-fetch/url-fetch-app) | "If false the fetch doesn't automatically follow HTTP redirects; it returns the original HTTP response." |
| `getResponseCode()`, `getAllHeaders()`, `getContentText()` | [HTTPResponse](https://developers.google.com/apps-script/reference/url-fetch/http-response) | "Get the HTTP status code (200 for OK, etc.) of an HTTP response." |
| `AdsApp.getExecutionInfo().getRemainingTime()` | [AdsApp.ExecutionInfo](https://developers.google.com/google-ads/scripts/docs/reference/adsapp/adsapp_executioninfo) | "Returns the remaining time in seconds the script is allowed to execute." |
| 30-minute limit | [Limits](https://developers.google.com/google-ads/scripts/docs/limits) | "can execute for a maximum of 30 minutes, after which they will be cancelled" |
| `MailApp.sendEmail(recipient, subject, body)` | [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) | sends an email |

The five GAQL queries ran read-only on a real Google Ads account through the API (December 2026): 7 ads, 4 keywords (none with its own final URL), 28 campaign sitelinks, 53 ad group sitelinks, 0 account sitelinks, and landing page cost rows. The API refused `campaign_asset` and `landing_page_view` until `campaign.status` was added to SELECT, so it is there.

Local test on 3 data sets (mock of AdsApp, UrlFetchApp and MailApp, node): all pages fine → no email; one 404 on a keyword URL and one 301 that dropped gclid and both utm parameters → 1 email with both; "out of stock" on a page used by 2 ads → 1 email. A run with too little time left stopped before the first URL and logged "Checked 0 of 4". Not yet run inside Google Ads Scripts itself.
