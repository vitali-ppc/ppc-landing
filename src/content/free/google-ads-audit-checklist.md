# Google Ads Account Audit Checklist (2026)

A free checklist for auditing a Google Ads account, for both ecommerce and lead gen. It has 25 checks in 8 sections. The sections that move the most money come first.

Each check gives you five things:

- **Check:** what to look at.
- **Where:** the click path in the Google Ads interface.
- **Why it matters:** the reason, in plain words.
- **Pass if:** a condition you can verify yourself.
- **Source:** a Google Ads Help page that supports the check.

How to use it: work top to bottom. A failed check in section 1 can make every later check meaningless, because Smart Bidding learns from your conversion data. Paths were checked against Google Ads Help in December 2026. Google renames menus often. If a path has moved, search for the last item in the path inside Google Ads.

Numbers in "Pass if" come from the linked Google page. Where a number does not come from Google, it is marked **rule of thumb**.

---

## 1. Conversion tracking and goals

### 1.1 Every conversion action used for bidding is recording

- **Check:** Look at the status of each conversion action, especially the ones your campaigns bid on.
- **Where:** Goals > Conversions > Summary, "Status" column. Click a status to see its alerts.
- **Why it matters:** If the purchase or lead action stops recording, Smart Bidding loses its signal and keeps spending. The account looks normal while it optimizes toward nothing.
- **Pass if:** Every primary conversion action shows "Active". None show "Misconfigured". Any "Needs attention" or "Awaiting conversions" status has a known reason, such as a paused campaign or an action created in the last 48 hours.
- **Source:** https://support.google.com/google-ads/troubleshooter/10028419?hl=en

### 1.2 Only real business outcomes are primary, and the goals are set up correctly

- **Check:** See which conversion actions are set to Primary, and which goals each campaign uses.
- **Where:** Goals > Conversions > Summary. Then Campaigns > Settings tab > campaign > Conversion goals. Hover over each goal to see its Primary actions.
- **Why it matters:** Bidding uses an action only when it is Primary and its goal is selected in the campaign. If a micro action like "page view" or "add to cart" is Primary next to "purchase", the bidder will chase cheap micro actions.
- **Pass if:** Primary actions are the outcomes you get paid for: purchases, qualified leads, booked calls. Micro steps are Secondary. If several goals track stages of the same funnel, only one of them is the account-default goal.
- **Source:** https://support.google.com/google-ads/answer/10995103?hl=en

### 1.3 Purchases send a unique transaction ID (ecommerce)

- **Check:** Confirm the purchase tag sends a dynamic, unique order ID.
- **Where:** Test outside Google Ads: Google Tag Assistant > your Google Ads tag (AW-...) > Hits tab > `transaction_id`. Also check Goals > Conversions > Summary for a "Google tag is missing transaction ID" diagnostic.
- **Why it matters:** Without an ID, page reloads can count one order twice. With a hardcoded ID, Google may drop real orders as duplicates. Either way your ROAS figures are wrong.
- **Pass if:** Each test order shows its own real order number in `transaction_id`. No IDs start with `GG_`, because Google says to treat a `GG_` ID as a blank one.
- **Source:** https://support.google.com/google-ads/answer/6386790?hl=en

### 1.4 Enhanced conversions are on for the main conversion

- **Check:** Confirm enhanced conversions are set up for your main purchase or lead action.
- **Where:** Your conversion settings under Goals > Conversions. Since April 2026, web and leads share one enhanced conversions setting. Validate with Google's enhanced conversions assist tool for Chrome. The cited page does not give the exact menu label.
- **Why it matters:** Enhanced conversions send hashed first-party data, such as an email address, to match conversions that cookies miss. More measured conversions means better bidding data.
- **Pass if:** Enhanced conversions are turned on. A test conversion shows hashed user-provided data being sent: via the Google tag, Google Tag Manager or the API.
- **Source:** https://support.google.com/google-ads/answer/15712870?hl=en

### 1.5 The attribution model is a deliberate choice

- **Check:** Look at the attribution model on each primary conversion action.
- **Where:** Goals > Conversions > Summary > click the conversion action > Edit settings > Attribution model. To compare models: Goals > Attribution > Model comparison.
- **Why it matters:** The model decides which clicks get credit. That feeds Target CPA and Target ROAS bids. First click, linear, time decay and position-based are no longer supported.
- **Pass if:** Each primary action uses "Data-driven", or uses "Last click" for a reason you can name.
- **Source:** https://support.google.com/google-ads/answer/6259715?hl=en

### 1.6 Auto-tagging is on

- **Check:** Confirm auto-tagging adds the GCLID to ad clicks.
- **Where:** Admin > Account settings > Auto-tagging. The box "Tag the URL that people click through from my ad" should be checked.
- **Why it matters:** Auto-tagging is needed for conversion tracking on all browsers, for offline conversion imports and for Google Analytics data. If redirects strip the GCLID, conversions are lost.
- **Pass if:** The box is checked. A test click on your ad lands on a working page with `gclid=` in the final URL.
- **Source:** https://support.google.com/google-ads/answer/3095550?hl=en

---

## 2. Bidding and targets

### 2.1 No bid strategy is "Limited" or "Misconfigured"

- **Check:** Read the status of every automated bid strategy.
- **Where:** Tools > Bid strategies, "Status" column. Hover to see the reason. For standard strategies, add the "Bid strategy type" column on the Campaigns table.
- **Why it matters:** "Limited" means something stops the strategy from bidding well: low search volume, bid limits, budget or the strategy type. "Misconfigured" can mean campaigns share a budget without sharing one portfolio strategy, or the conversion actions are not usable.
- **Pass if:** All strategies show "Active". "Learning" is fine only when you recently made a structural change. Google says Learning never lasts more than 7 days.
- **Source:** https://support.google.com/google-ads/answer/6263057?hl=en

### 2.2 Target ROAS campaigns have enough conversion volume

- **Check:** For each campaign on Target ROAS, count conversions with values over the last 30 days.
- **Where:** Campaigns > Campaigns, date range "Last 30 days", columns "Conversions" and "Conv. value".
- **Why it matters:** Value bidding needs enough conversions with values to predict which searches are worth more. Below the minimum, targets swing and spend becomes erratic.
- **Pass if:** Search and Shopping campaigns on Target ROAS have at least 15 conversions in the past 30 days. Google counts this at the conversion tracking level. If you only recently started sending values, wait 1-2 conversion cycles before switching.
- **Source:** https://support.google.com/google-ads/answer/6268637?hl=en

### 2.3 Targets are realistic, and nothing restricts the bidder

- **Check:** Compare each campaign's target with its actual result. Look for ad group targets and bid limits.
- **Where:** Campaigns > Campaigns. Add "Avg. target ROAS" from the "Performance" column category next to "Conv. value / cost". Bid limits are in Tools > Bid strategies > portfolio strategy settings.
- **Why it matters:** A target set too high limits traffic. Bid limits and separate ad group targets stop Smart Bidding from setting the bid it predicts is best.
- **Pass if:** Targets are close to actual results from recent weeks, leaving out the most recent conversion delay. No bid limits on Target ROAS portfolios. No ad group targets without a written reason. After a target change, you waited 1-2 conversion cycles before judging it.
- **Source:** https://support.google.com/google-ads/answer/6268637?hl=en

---

## 3. Budgets and lost impression share

### 3.1 Profitable campaigns are not losing impressions to budget

- **Check:** For each Search campaign, read lost impression share due to budget and due to rank.
- **Where:** Campaigns > Campaigns > Columns icon > Competitive metrics > "Search impr. share", "Search lost IS (budget)", "Search lost IS (rank)". For the budget status: filter the Campaigns table by Status > "Limited by budget".
- **Why it matters:** Lost IS (budget) is demand you could buy but don't, because the budget runs out. Lost IS (rank) points to bids or ad quality instead. Each has a different fix.
- **Pass if:** Campaigns that meet their CPA or ROAS target show little Search lost IS (budget) and are not "Limited by budget". If they are, the budget cap is a written business decision. High Search lost IS (rank) is followed by work on ad quality or bids, not budget.
- **Source:** https://support.google.com/google-ads/answer/7103314?hl=en and https://support.google.com/google-ads/answer/6385220?hl=en

---

## 4. Search terms, match types and structure

### 4.1 Search terms are reviewed and waste is excluded

- **Check:** Read the search terms that triggered your ads and the cost behind each one.
- **Where:** Campaigns > Insights and reports > Search terms. Add the "Keyword" column (Columns > Attributes > Keyword). For account-wide lists: shared negative keyword lists.
- **Why it matters:** Irrelevant searches cost money and teach the bidder the wrong things. Negative keywords do not match close variants, so a negative for "flowers" still lets "flower" through.
- **Pass if:** No search term with meaningful spend and zero conversions is irrelevant to what you sell. Irrelevant terms are added as negatives, including singular, plural and synonym forms. Negatives do not block your own converting terms.
- **Source:** https://support.google.com/google-ads/answer/2472708?hl=en and https://support.google.com/google-ads/answer/2453972?hl=en

### 4.2 Broad match runs only with Smart Bidding

- **Check:** List campaigns with broad match keywords and their bid strategies.
- **Where:** Campaigns > Audiences, keywords, and content > Search keywords. Add the "Match type" column and compare with the campaign "Bid strategy type".
- **Why it matters:** Broad match reaches searches that do not contain your keyword. Google says Smart Bidding is what keeps it to the searches worth bidding on.
- **Pass if:** Every campaign with broad match keywords uses a Smart Bidding strategy (Target CPA, Target ROAS, Maximize conversions or Maximize conversion value) on working conversion tracking. No broad match on manual CPC.
- **Source:** https://support.google.com/google-ads/answer/7478529?hl=en

### 4.3 The account is not split into many thin campaigns

- **Check:** Count campaigns and ad groups that get very few conversions.
- **Where:** Campaigns > Campaigns and Campaigns > Ad groups, last 30 days, sorted by "Conversions".
- **Why it matters:** Smart Bidding learns from conversions. Splitting the same demand by match type, device or near-identical themes spreads the data thin.
- **Pass if:** Campaigns are split only by real differences: budget, target, location, language or product line. Thin campaigns with the same goal are merged. **Rule of thumb** (Google "Hagakure" method, from our notes in `knowledge/02-structure-match-rsa.md`): about 3,000 impressions per week per ad group.
- **Source:** https://support.google.com/google-ads/answer/6268637?hl=en

---

## 5. Performance Max

### 5.1 Brand exclusions match your intent

- **Check:** See whether PMax campaigns have a brand list applied, and how the Shopping checkbox is set.
- **Where:** Campaigns > Campaigns > Settings tab > campaign > Additional settings > Brand exclusions.
- **Why it matters:** Without exclusions, PMax can serve on your own brand searches and claim cheap conversions. That makes PMax look better than it is. For PMax, exclusions cover Search, Shopping and YouTube search inventory.
- **Pass if:** If you run a separate brand Search campaign, or want PMax judged on non-brand demand, your brand list is applied to PMax. The "Allow Shopping ads on searches that mention excluded brands" box is set on purpose.
- **Source:** https://support.google.com/google-ads/answer/14505308?hl=en

### 5.2 Asset groups have every asset type

- **Check:** Open each asset group and check its assets and Ad Strength.
- **Where:** Campaigns > Asset groups.
- **Why it matters:** PMax builds ads for every channel from your assets. If a type is missing, Google may fill the gap, for example with auto-generated videos.
- **Pass if:** Every asset group has text, images and at least one video you uploaded. Google allows up to 15 headlines, 5 descriptions, 20 images and 5 videos. Low performers are replaced only after 2-3 weeks of data.
- **Source:** https://support.google.com/google-ads/answer/14528220?hl=en

### 5.3 Listing groups include the right products (ecommerce)

- **Check:** See which products each asset group can serve, and which are excluded.
- **Where:** Campaigns > (PMax campaign) > Asset groups > Listing groups.
- **Why it matters:** If PMax is not spending, getting impressions or converting as expected, Google names listing groups as a likely cause. A wrong subdivision can quietly drop bestsellers or push spend into low-margin items.
- **Pass if:** Every product you want to advertise is in exactly one intended listing group. Exclusions are deliberate. Products are grouped by custom labels. Each asset group stays well under 1,000 listing groups.
- **Source:** https://support.google.com/google-ads/answer/11596074?hl=en

### 5.4 Search themes point PMax at real customer searches

- **Check:** Read the search themes in each asset group's signals.
- **Where:** Campaigns > Asset groups > Summary view > pencil icon next to "Signals" > Search themes.
- **Why it matters:** Search themes tell PMax which searches matter to you. They have the same priority as phrase and broad keywords in Search campaigns. An exact match keyword that is identical to the search still wins.
- **Pass if:** Asset groups that need Search traffic have themes based on searches that convert for you. No near-synonym duplicates like "car" and "automobile". At most 50 themes per asset group.
- **Source:** https://support.google.com/google-ads/answer/14767319?hl=en

### 5.5 Final URL expansion is controlled

- **Check:** See whether Final URL expansion is on, and which URLs are excluded.
- **Where:** Campaigns > gear icon next to the PMax campaign > Campaign settings > Asset optimization. Exclusions: Text customization > "Exclude some URLs". Review served pages in asset reporting > "Expanded Final URL assets".
- **Why it matters:** Final URL expansion is on by default. It can send paid clicks to any page on your domain, including careers, blog or support pages.
- **Pass if:** Either expansion is off and every click lands on a page you chose, or expansion is on and non-commercial pages are excluded. The "Expanded Final URL assets" tab shows no unwanted pages.
- **Source:** https://support.google.com/google-ads/answer/14337539?hl=en and https://support.google.com/google-ads/answer/14337773?hl=en

---

## 6. Locations, networks and automation

### 6.1 The location option fits the business

- **Check:** Look at targeted locations and the advanced location option for each campaign.
- **Where:** Campaigns > Settings tab > campaign > Locations, then the location options under it ("Presence or interest" or "Presence").
- **Why it matters:** The default "Presence or interest" also shows ads to people outside your area who show interest in it. That is wasted money if you can only serve people who are physically there. Ecommerce should target every location it ships to.
- **Pass if:** Businesses that only serve people inside the area (local services, limited shipping) use "Presence". Otherwise the default is kept on purpose. Targeted locations match where you can actually sell or deliver.
- **Source:** https://support.google.com/google-ads/answer/1722038?hl=en

### 6.2 Search partners and Display Expansion are deliberate choices

- **Check:** Check the network settings on each Search campaign.
- **Where:** Campaigns > gear icon next to the campaign > Networks. Check "Include Google search partners" and, under "View network settings", "Include Google Display Network" and Channel prioritization. To see results by network, use Segment > Network.
- **Why it matters:** Search partners are on by default, and Google notes their clicks may not always be highly targeted. Display Expansion is moving to a new channel prioritization model, and Google says spend between channels may shift.
- **Pass if:** Each network is on only if its segmented results meet your CPA or ROAS target. If Display stays on, its priority tier and optional budget cap are set on purpose.
- **Source:** https://support.google.com/google-ads/answer/1722047?hl=en and https://support.google.com/google-ads/answer/7193800?hl=en

### 6.3 Auto-applied recommendations are under control

- **Check:** List which recommendation types are set to apply automatically.
- **Where:** Campaigns > Recommendations > auto-apply in the top bar. Look at the "Manage" and "History" tabs. Individual applied changes also appear in Change history.
- **Why it matters:** Auto-apply can add broad match keywords, turn on search partners or Display Expansion, and change CPA or ROAS targets without anyone reviewing it first.
- **Pass if:** Every auto-applied type is one you have accepted on purpose. The "History" tab shows no changes that surprise you, especially to targets, match types or networks.
- **Source:** https://support.google.com/google-ads/answer/10279006?hl=en

---

## 7. Ads and assets

### 7.1 Each ad group has strong responsive search ads with light pinning

- **Check:** Read Ad Strength and pinning for the responsive search ads in each ad group.
- **Where:** Campaigns > Ads, "Ad strength" column. If you can't see it, add it: Columns > Attributes > Ad strength. Pins are shown in the ad editor.
- **Why it matters:** More strong headline and description combinations let ads match more searches. Each pin cuts the number of combinations. Ad Strength does not decide whether an ad can serve, so treat it as a guide.
- **Pass if:** Each active ad group has 2 or more RSAs rated "Good" or "Excellent". If you pin, there are 2 or 3 unique assets per pinned position, not one.
- **Source:** https://support.google.com/google-ads/answer/9921843?hl=en and https://support.google.com/google-ads/answer/7684791?hl=en

### 7.2 At least 6 sitelinks are available to every Search ad

- **Check:** Count sitelinks that can show with each campaign's ads, adding up account, campaign and ad group levels.
- **Where:** Campaigns > Assets (sitelink rows), or the Ad Strength feedback on each RSA.
- **Why it matters:** Sitelinks count toward Ad Strength and give searchers more ways into your site.
- **Pass if:** Each Search campaign has at least 6 sitelinks across account, campaign and ad group level. No sitelink points to a broken or irrelevant page.
- **Source:** https://support.google.com/google-ads/answer/9921843?hl=en

---

## 8. Policy and change history

### 8.1 No important ads or assets are disapproved

- **Check:** Filter ads and assets by policy status.
- **Where:** Campaigns > Ads, or Campaigns > Assets, "Status" column. Add Columns > Attributes > Policy details. Account-wide: Policy Manager.
- **Why it matters:** A disapproved ad stays off until you fix it and it is reviewed again. Landing page problems like "Destination not working" can take down every ad that uses that page.
- **Pass if:** No ads or assets in enabled ad groups show "Disapproved". Any "Eligible (limited)" status has been read and accepted. Open appeals are tracked.
- **Source:** https://support.google.com/google-ads/answer/1704381?hl=en

### 8.2 Every big performance change has a known cause

- **Check:** Match the biggest shifts in cost, conversions or CPA over the last 90 days against logged changes.
- **Where:** Campaigns > Change history. Use the "User" column to see who made each change, including "Google Ads system".
- **Why it matters:** Change history shows every change next to performance data for the past 2 years. It is the fastest way to find out whether a drop came from a person, an auto-applied recommendation or the market.
- **Pass if:** Each major shift lines up with a change you know about, or with a confirmed outside cause. No unexplained changes to budgets, bid strategies, targets or conversion goals.
- **Source:** https://support.google.com/google-ads/answer/19888?hl=en

---

## Verification log

Every Source URL above was fetched on 13 December 2026 with firecrawl-local. The quote next to each one is copied word for word from the fetched page.

| Check | Source URL | Quote from the fetched page |
|---|---|---|
| 1.1 | https://support.google.com/google-ads/troubleshooter/10028419?hl=en | "Conversions have stopped recording entirely due to a setup error or a broken tag." |
| 1.2 | https://support.google.com/google-ads/answer/10995103?hl=en | "we recommend that you set only one of them as the account-default goal" |
| 1.3 | https://support.google.com/google-ads/answer/6386790?hl=en | "Treat it as a blank transaction ID" |
| 1.4 | https://support.google.com/google-ads/answer/15712870?hl=en | "Recover conversions that otherwise wouldn’t have been measured" |
| 1.5 | https://support.google.com/google-ads/answer/6259715?hl=en | "is the default attribution model for most conversion actions" |
| 1.6 | https://support.google.com/google-ads/answer/3095550?hl=en | "Some browsers require auto-tagging to track conversions." |
| 2.1 | https://support.google.com/google-ads/answer/6263057?hl=en | "Your bid strategy is limited by one of the following 4 factors." |
| 2.2 | https://support.google.com/google-ads/answer/6268637?hl=en | "At least 15 conversions in the past 30 days at the conversion tracking level." |
| 2.3 | https://support.google.com/google-ads/answer/6268637?hl=en | "Setting bid limits for Target ROAS isn't recommended" |
| 3.1 | https://support.google.com/google-ads/answer/7103314?hl=en | "weren't shown on the Search Network due to insufficient budget" |
| 3.1 | https://support.google.com/google-ads/answer/6385220?hl=en | "Applying your campaign’s recommended budget will help you increase clicks and impressions." |
| 4.1 | https://support.google.com/google-ads/answer/2472708?hl=en | "provides insight into the searches that trigger your ads" |
| 4.1 | https://support.google.com/google-ads/answer/2453972?hl=en | "Negative keywords won’t match to close variants or other expansions." |
| 4.2 | https://support.google.com/google-ads/answer/7478529?hl=en | "It’s critical to use Smart Bidding with broad match." |
| 4.3 | https://support.google.com/google-ads/answer/6268637?hl=en | "Performance will generally improve if you run fewer, larger campaigns that get more conversions." |
| 5.1 | https://support.google.com/google-ads/answer/14505308?hl=en | "Brand exclusions keep your campaigns from serving for branded queries you want to avoid." |
| 5.2 | https://support.google.com/google-ads/answer/14528220?hl=en | "Ensure that all asset types (text, images and videos) are covered in every asset group." |
| 5.3 | https://support.google.com/google-ads/answer/11596074?hl=en | "Properly configured listing groups are crucial for campaign performance." |
| 5.4 | https://support.google.com/google-ads/answer/14767319?hl=en | "Add up to 50 search themes per asset group." |
| 5.5 | https://support.google.com/google-ads/answer/14337539?hl=en | "Turning off Final URL expansion can help prevent your campaign from using unexpected URLs." |
| 5.5 | https://support.google.com/google-ads/answer/14337773?hl=en | "you can use URL exclusion or URL parameter rules" |
| 6.1 | https://support.google.com/google-ads/answer/1722038?hl=en | "You only want to target users in specific locations" |
| 6.2 | https://support.google.com/google-ads/answer/1722047?hl=en | "clicks from these sites may not always reflect highly targeted traffic" |
| 6.2 | https://support.google.com/google-ads/answer/7193800?hl=en | "Display Expansion is transitioning to a new channel prioritization model." |
| 6.3 | https://support.google.com/google-ads/answer/10279006?hl=en | "You can only apply recommendations automatically on the account level." |
| 7.1 | https://support.google.com/google-ads/answer/9921843?hl=en | "2+ responsive search ads with “Good” or “Excellent” ratings per ad group" |
| 7.1 | https://support.google.com/google-ads/answer/7684791?hl=en | "try to pin 2 or 3 unique headlines or descriptions to each position" |
| 7.2 | https://support.google.com/google-ads/answer/9921843?hl=en | "you should provide at least 6 sitelinks" |
| 8.1 | https://support.google.com/google-ads/answer/1704381?hl=en | "A disapproved ad won't be able to run until the policy violation is fixed" |
| 8.2 | https://support.google.com/google-ads/answer/19888?hl=en | "Compare your changes with the timeline of performance data" |

Rule-of-thumb numbers that do not come from a Google Help page:

- 4.3: about 3,000 impressions per week per ad group. Source: Google "Hagakure" deck, summarized in `knowledge/02-structure-match-rsa.md`.
