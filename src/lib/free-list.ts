// Free gifts list without file reading, so client components (blog articles) can import it.
// Texts and parsing: ./free.ts. Background: see the header of ./free.ts.
export const FREE_URL = 'https://www.kampaio.com/free';
export const FREE_PUBLISHED = '2026-12-13';
export const FREE_CHECKED = 'December 2026';
/** Email form under each gift: built, switched off until there is a newsletter (task, point 7). */
export const FREE_EMAIL_FORM_ON = false;

export type GiftKind = 'Checklist' | 'Script' | 'Prompt';

export type GiftDef = {
  slug: string;
  kind: GiftKind;
  /** Source markdown in src/content/free/. */
  file: string;
  /** Short name for cards and breadcrumbs. */
  name: string;
  /** One line of benefit for cards (no facts that are not in the gift). */
  line: string;
  /** Under 50 characters: the root layout appends " | Kampaio". */
  seoTitle: string;
  description: string;
  /** Label of the Copy button. */
  copyLabel: string;
  /** Scripts only: the code file in src/content/free/, shown with a Copy button. */
  code?: string;
  /** Scripts only: how often it runs, shown in the first screen. Default "Runs daily". */
  runs?: string;
};

export const GIFTS: GiftDef[] = [
  {
    slug: 'google-ads-audit-checklist',
    kind: 'Checklist',
    file: 'google-ads-audit-checklist.md',
    name: 'Google Ads account audit checklist',
    line: 'Audit an account from tracking to policy, with the checks that move the most money first.',
    seoTitle: 'Free Google Ads Audit Checklist (2026)',
    description:
      'A free Google Ads audit checklist: 25 checks in 8 sections, each with the click path, why it matters, a pass condition and the Google Ads Help page behind it.',
    copyLabel: 'Copy checklist',
  },
  {
    slug: 'conversion-tracking-checklist',
    kind: 'Checklist',
    file: 'conversion-tracking-checklist.md',
    name: 'Conversion tracking checklist',
    line: 'Check that Google Ads, GA4, Tag Manager and consent mode send Smart Bidding the right conversions.',
    seoTitle: 'Conversion Tracking Checklist: Ads, GA4, GTM',
    description:
      'A free conversion tracking checklist for Google Ads, GA4 and Google Tag Manager: 25 checks with click paths, pass conditions and Google Help sources.',
    copyLabel: 'Copy checklist',
  },
  {
    slug: 'merchant-center-shopping-checklist',
    kind: 'Checklist',
    file: 'merchant-center-shopping-checklist.md',
    name: 'Merchant Center and Shopping checklist',
    line: 'Audit the account, feed, products and campaigns behind Shopping and Performance Max.',
    seoTitle: 'Merchant Center and Shopping Checklist (Free)',
    description:
      'A free Merchant Center and Shopping checklist: 25 checks for the account, feed, products and campaigns, each with a click path and a Google Help source.',
    copyLabel: 'Copy checklist',
  },
  {
    slug: 'conversion-watchdog-script',
    kind: 'Script',
    file: 'conversion-watchdog-script.md',
    name: 'Conversion Watchdog script',
    line: 'A Google Ads script that emails you when a campaign keeps spending with zero conversions.',
    seoTitle: 'Free Google Ads Script: Zero Conversions Alert',
    description:
      'Conversion Watchdog, a free Google Ads script: it emails you when a campaign that used to convert keeps spending with 0 conversions. Changes nothing.',
    copyLabel: 'Copy code',
    code: 'conversion-watchdog.js',
  },
  {
    slug: 'budget-pacing-script',
    kind: 'Script',
    file: 'budget-pacing-script.md',
    name: 'Budget Pacing script',
    line: 'A Google Ads script that emails you when a daily budget spends too fast or too slow for the month.',
    seoTitle: 'Free Google Ads Budget Pacing Script',
    description:
      'Budget Pacing, a free Google Ads script: every day it compares spend to date with an even pace to the monthly limit and emails you the budgets that drift.',
    copyLabel: 'Copy code',
    code: 'budget-pacing.js',
  },
  {
    slug: 'ngram-negatives-script',
    kind: 'Script',
    file: 'ngram-negatives-script.md',
    name: 'N-gram Negatives script',
    line: 'A Google Ads script that finds the words and word pairs in your search terms that spend with zero conversions.',
    seoTitle: 'Free Google Ads N-gram Script for Negatives',
    description:
      'N-gram Negatives, a free Google Ads script: it splits 30 days of search terms into words and pairs and lists in a Google Sheet the ones that spent with 0 conversions.',
    copyLabel: 'Copy code',
    code: 'ngram-negatives.js',
    runs: 'Runs weekly or monthly',
  },
  {
    slug: 'pmax-search-terms-script',
    kind: 'Script',
    file: 'pmax-search-terms-script.md',
    name: 'PMax Search Terms script',
    line: 'A Google Ads script that exports the search terms of every Performance Max campaign to a Google Sheet, with cost and conversions.',
    seoTitle: 'Free Performance Max Search Terms Script',
    description:
      'PMax Search Terms, a free Google Ads script: it exports 30 days of Performance Max search terms with cost, conversions, CPA and ROAS to a Google Sheet. Changes nothing.',
    copyLabel: 'Copy code',
    code: 'pmax-search-terms.js',
    runs: 'Runs weekly or monthly',
  },
  {
    slug: 'anomaly-alert-script',
    kind: 'Script',
    file: 'anomaly-alert-script.md',
    name: 'Anomaly Alert script',
    line: 'A Google Ads script that emails you when a campaign\'s cost, clicks or conversions suddenly change.',
    seoTitle: 'Free Google Ads Anomaly Alert Script',
    description:
      'Anomaly Alert, a free Google Ads script: every morning it compares yesterday with the same weekday of the 4 weeks before and emails you the campaigns that moved.',
    copyLabel: 'Copy code',
    code: 'anomaly-alert.js',
  },
  {
    slug: 'link-checker-script',
    kind: 'Script',
    file: 'link-checker-script.md',
    name: 'Link Checker script',
    line: 'A Google Ads script that emails you when an ad, keyword or sitelink sends people to a broken page or a redirect that loses your tracking.',
    seoTitle: 'Free Google Ads Link Checker Script',
    description:
      'Link Checker, a free Google Ads script: every day it opens the pages behind your ads, keywords and sitelinks, the most expensive first, and emails you broken pages and bad redirects.',
    copyLabel: 'Copy code',
    code: 'link-checker.js',
  },
  {
    slug: 'quality-score-tracker-script',
    kind: 'Script',
    file: 'quality-score-tracker-script.md',
    name: 'Quality Score Tracker script',
    line: 'A Google Ads script that saves Quality Score and its three parts to a Google Sheet every day and emails you when it drops.',
    seoTitle: 'Free Google Ads Quality Score Tracker Script',
    description:
      'Quality Score Tracker, a free Google Ads script: a daily Google Sheet of Quality Score and its three parts, weighted by impressions, with an email when an expensive keyword drops.',
    copyLabel: 'Copy code',
    code: 'quality-score-tracker.js',
  },
  {
    slug: 'high-cpc-alert-script',
    kind: 'Script',
    file: 'high-cpc-alert-script.md',
    name: 'High CPC Alert script',
    line: 'A Google Ads script that emails you when a keyword or search term suddenly costs much more per click than usual.',
    seoTitle: 'Free Google Ads High CPC Alert Script',
    description:
      'High CPC Alert, a free Google Ads script: every morning it compares each keyword with its own usual CPC and emails you the ones that got expensive, with the extra money spent.',
    copyLabel: 'Copy code',
    code: 'high-cpc-alert.js',
  },
  {
    slug: 'merchant-center-health-script',
    kind: 'Script',
    file: 'merchant-center-health-script.md',
    name: 'Merchant Center Health script',
    line: 'A Google Ads script that lists products that cannot show, ranked by the money they made, and emails you new ones.',
    seoTitle: 'Free Merchant Center Health Script',
    description:
      'Merchant Center Health, a free Google Ads script: products that are disapproved or limited, ranked by clicks and sales of the last 30 days, in a Google Sheet, with an email about new ones.',
    copyLabel: 'Copy code',
    code: 'merchant-center-health.js',
  },
  {
    slug: 'change-history-alert-script',
    kind: 'Script',
    file: 'change-history-alert-script.md',
    name: 'Change History Alert script',
    line: 'A Google Ads script that emails you who changed what in your account, in plain words, with old and new values.',
    seoTitle: 'Free Google Ads Change History Alert Script',
    description:
      'Change History Alert, a free Google Ads script: every day or every hour it emails you budget, status and target changes in plain words, grouped by user, with automatic changes by Google apart.',
    copyLabel: 'Copy code',
    code: 'change-history-alert.js',
    runs: 'Runs daily or hourly',
  },
  {
    slug: 'zero-impressions-alert-script',
    kind: 'Script',
    file: 'zero-impressions-alert-script.md',
    name: 'Zero Impressions Alert script',
    line: 'A Google Ads script that emails you when enabled campaigns, ad groups or keywords stop showing, with the reason Google gives.',
    seoTitle: 'Free Google Ads Zero Impressions Alert Script',
    description:
      'Zero Impressions Alert, a free Google Ads script: every day it finds enabled campaigns, ad groups and keywords with no impressions in 7 days, newly stopped ones first, with the status reason.',
    copyLabel: 'Copy code',
    code: 'zero-impressions-alert.js',
  },
  {
    slug: 'budget-overdelivery-alert-script',
    kind: 'Script',
    file: 'budget-overdelivery-alert-script.md',
    name: 'Budget Overdelivery Alert script',
    line: 'A Google Ads script that emails you when a daily budget spent clearly more than set: yesterday, in 7 days or this month.',
    seoTitle: 'Free Google Ads Budget Overdelivery Alert Script',
    description:
      'Budget Overdelivery Alert, a free Google Ads script: every morning it checks what each daily budget spent yesterday, in the last 7 days and this month, shared budgets included, and emails you the overspends.',
    copyLabel: 'Copy code',
    code: 'budget-overdelivery-alert.js',
  },
  {
    slug: 'monthly-budget-tracker-script',
    kind: 'Script',
    file: 'monthly-budget-tracker-script.md',
    name: 'Monthly Budget Tracker script',
    line: 'A Google Ads script that forecasts where the month will end against your monthly budget, every campaign type included.',
    seoTitle: 'Free Google Ads Monthly Budget Tracker Script',
    description:
      'Monthly Budget Tracker, a free Google Ads script: spend this month across all campaign types, Performance Max included, a month-end forecast and an email when it will miss your monthly budget.',
    copyLabel: 'Copy code',
    code: 'monthly-budget-tracker.js',
  },
  {
    slug: 'account-summary-report-script',
    kind: 'Script',
    file: 'account-summary-report-script.md',
    name: 'Account Summary Report script',
    line: 'A Google Ads script that emails yesterday against last week and the usual day, and keeps a daily history in a Google Sheet.',
    seoTitle: 'Free Google Ads Account Summary Report Script',
    description:
      'Account Summary Report, a free Google Ads script: a daily email with yesterday against the same weekday last week, 7 and 30 day averages and top campaigns, plus a Google Sheet history.',
    copyLabel: 'Copy code',
    code: 'account-summary-report.js',
  },
  {
    slug: 'rsa-overview-script',
    kind: 'Script',
    file: 'rsa-overview-script.md',
    name: 'RSA Overview script',
    line: 'A Google Ads script that lists weak responsive search ads and ad groups without enough of them in one Google Sheet.',
    seoTitle: 'Free Google Ads RSA Overview Script',
    description:
      'RSA Overview, a free Google Ads script: ad groups with no or only one responsive search ad, and every RSA with Ad Strength, headline and description counts and pins, in one Google Sheet.',
    copyLabel: 'Copy code',
    code: 'rsa-overview.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'unexpected-search-terms-script',
    kind: 'Script',
    file: 'unexpected-search-terms-script.md',
    name: 'Unexpected Search Terms script',
    line: 'A Google Ads script that lists search terms with no word of the keyword they matched, sorted by cost, in one Google Sheet.',
    seoTitle: 'Free Google Ads Unexpected Search Terms Script',
    description:
      'Unexpected Search Terms, a free Google Ads script: search terms that share no word with their keyword, plus Shopping and Performance Max terms without your required words, sorted by cost in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'unexpected-search-terms.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'pmax-asset-groups-script',
    kind: 'Script',
    file: 'pmax-asset-groups-script.md',
    name: 'PMax Asset Groups script',
    line: 'A Google Ads script that shows cost, conversions and value for every Performance Max asset group and asset in one Google Sheet.',
    seoTitle: 'Free Google Ads PMax Asset Groups Script',
    description:
      'PMax Asset Groups, a free Google Ads script: every Performance Max asset group and asset with cost, conversions, value, ad strength and missing assets, against the period before, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'pmax-asset-groups.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'pmax-placements-script',
    kind: 'Script',
    file: 'pmax-placements-script.md',
    name: 'PMax Placements script',
    line: 'A Google Ads script that lists where Performance Max showed your ads and picks out placements worth excluding.',
    seoTitle: 'Free Google Ads PMax Placements Script',
    description:
      'PMax Placements, a free Google Ads script: the websites, apps and YouTube videos where Performance Max showed your ads, with a list of placements worth checking for exclusion, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'pmax-placements.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'target-deviation-script',
    kind: 'Script',
    file: 'target-deviation-script.md',
    name: 'Target Deviation script',
    line: "A Google Ads script that emails you when a campaign's real CPA or ROAS is far from its target.",
    seoTitle: 'Free Google Ads Target Deviation Script',
    description:
      "Target Deviation, a free Google Ads script: every day it compares each campaign's real CPA or ROAS with its target, portfolio strategies included, and emails you the ones that miss it by more than 20%.",
    copyLabel: 'Copy code',
    code: 'target-deviation.js',
  },
  {
    slug: 'hour-day-heatmap-script',
    kind: 'Script',
    file: 'hour-day-heatmap-script.md',
    name: 'Hour and Day Heatmap script',
    line: 'A Google Ads script that shows cost, conversions, CPA and ROAS by day of the week and hour as a heatmap in a Google Sheet.',
    seoTitle: 'Free Google Ads Hour and Day Heatmap Script',
    description:
      'Hour and Day Heatmap, a free Google Ads script: a 7 by 24 heatmap of cost, conversions, CPA and ROAS by day of the week and hour, with suggested schedule bid adjustments, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'hour-day-heatmap.js',
    runs: 'Runs weekly or monthly',
  },
  {
    slug: 'negative-keyword-conflicts-script',
    kind: 'Script',
    file: 'negative-keyword-conflicts-script.md',
    name: 'Negative Keyword Conflicts script',
    line: 'A Google Ads script that finds negative keywords blocking your own active keywords.',
    seoTitle: 'Free Google Ads Negative Keyword Conflicts Script',
    description:
      'Negative Keyword Conflicts, a free Google Ads script: checks ad group, campaign, shared list and account-level negatives against your active keywords and lists every negative that blocks one, with its cost, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'negative-keyword-conflicts.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'disapproved-ads-alert-script',
    kind: 'Script',
    file: 'disapproved-ads-alert-script.md',
    name: 'Disapproved Ads Alert script',
    line: 'A Google Ads script that emails you when an ad or asset is disapproved or limited, with the reason.',
    seoTitle: 'Free Google Ads Disapproved Ads Alert Script',
    description:
      'Disapproved Ads Alert, a free Google Ads script: every day it checks the policy status of your ads, Performance Max assets and extensions and emails you what is disapproved or eligible (limited), with the policy and the evidence.',
    copyLabel: 'Copy code',
    code: 'disapproved-ads-alert.js',
  },
  {
    slug: 'device-performance-script',
    kind: 'Script',
    file: 'device-performance-script.md',
    name: 'Device Performance script',
    line: 'A Google Ads script that shows cost, conversions, CPA and ROAS by device in every campaign.',
    seoTitle: 'Free Google Ads Device Performance Script',
    description:
      'Device Performance, a free Google Ads script: cost, conversions, CPA and ROAS on mobile, computers and tablets for every campaign, with suggested device bid adjustments and whether your bid strategy uses them, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'device-performance.js',
    runs: 'Runs monthly or weekly',
  },
  {
    slug: 'close-variants-monitor-script',
    kind: 'Script',
    file: 'close-variants-monitor-script.md',
    name: 'Close Variants Monitor script',
    line: 'A Google Ads script that shows which close variants your exact and phrase keywords matched and what they cost.',
    seoTitle: 'Free Google Ads Close Variants Monitor Script',
    description:
      'Close Variants Monitor, a free Google Ads script: the searches your exact and phrase keywords matched as close variants, their cost and CPA next to the keyword as written, and variants that spend without converting, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'close-variants-monitor.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'high-cpa-search-terms-script',
    kind: 'Script',
    file: 'high-cpa-search-terms-script.md',
    name: 'High-CPA Search Terms script',
    line: 'A Google Ads script that lists search terms that convert, but at a CPA far above your target.',
    seoTitle: 'Free Google Ads High-CPA Search Terms Script',
    description:
      'High-CPA Search Terms, a free Google Ads script: search terms from Search, Shopping and Performance Max that bring conversions at more than twice your target CPA (or far below target ROAS), with a suggestion for each, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'high-cpa-search-terms.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'pmax-channel-split-script',
    kind: 'Script',
    file: 'pmax-channel-split-script.md',
    name: 'PMax Channel Split script',
    line: "A Google Ads script that shows where Performance Max spends: Search, YouTube, Display, Discover, Gmail and Maps.",
    seoTitle: 'Free Google Ads PMax Channel Split Script',
    description:
      "PMax Channel Split, a free Google Ads script: cost, conversions, CPA and ROAS of every Performance Max campaign by channel and by format (product data, video), from Google's own channel report, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'pmax-channel-split.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'pmax-search-categories-script',
    kind: 'Script',
    file: 'pmax-search-categories-script.md',
    name: 'PMax Search Categories Trends script',
    line: "A Google Ads script that shows which Performance Max search categories are rising or falling.",
    seoTitle: 'Free Google Ads PMax Search Categories Trends Script',
    description:
      "PMax Search Categories Trends, a free Google Ads script: Performance Max search categories this period against the one before, with impressions, clicks and conversions, the ones rising or falling against the campaign trend and the searches inside them, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'pmax-search-categories.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'optimization-score-tracker-script',
    kind: 'Script',
    file: 'optimization-score-tracker-script.md',
    name: 'Optimization Score Tracker script',
    line: "A Google Ads script that keeps a daily history of your optimization score and lists open recommendations.",
    seoTitle: 'Free Google Ads Optimization Score Tracker Script',
    description:
      "Optimization Score Tracker, a free Google Ads script: a daily history of the account and campaign optimization score, the open recommendations with Google's estimates, and an email when the score drops sharply, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'optimization-score-tracker.js',
  },
  {
    slug: 'auto-applied-recommendations-script',
    kind: 'Script',
    file: 'auto-applied-recommendations-script.md',
    name: 'Auto-applied Recommendations script',
    line: "A Google Ads script that emails you what Google changed by itself through auto-applied recommendations.",
    seoTitle: 'Free Google Ads Auto-applied Recommendations Script',
    description:
      "Auto-applied Recommendations, a free Google Ads script: every day it emails the changes Google applied automatically, with old and new values, and the auto-apply types that are switched on, with where to turn them off.",
    copyLabel: 'Copy code',
    code: 'auto-applied-recommendations.js',
  },
  {
    slug: 'out-of-stock-ads-script',
    kind: 'Script',
    file: 'out-of-stock-ads-script.md',
    name: 'Out of Stock Ads script',
    line: "A Google Ads script that emails you when out-of-stock products still get ad spend.",
    seoTitle: 'Free Google Ads Out of Stock Ads Script',
    description:
      "Out of Stock Ads, a free Google Ads script: every day it emails the Shopping and Performance Max products that are out of stock in your feed but still spent money, for the last 7 days and for yesterday.",
    copyLabel: 'Copy code',
    code: 'out-of-stock-ads.js',
  },
  {
    slug: 'converting-terms-not-keywords-script',
    kind: 'Script',
    file: 'converting-terms-not-keywords-script.md',
    name: 'Converting Terms Not Keywords script',
    line: "A Google Ads script that lists searches that bring conversions but are not your keywords yet.",
    seoTitle: 'Free Google Ads Converting Terms Not Keywords Script',
    description:
      "Converting Terms Not Keywords, a free Google Ads script: search terms with conversions from Search, Shopping and Performance Max that are not keywords in your account yet, with cost, CPA, ROAS and where to add them, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'converting-terms-not-keywords.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'trending-search-terms-script',
    kind: 'Script',
    file: 'trending-search-terms-script.md',
    name: 'Trending Search Terms script',
    line: "A Google Ads script that shows which search terms are new or growing fast, week over week.",
    seoTitle: 'Free Google Ads Trending Search Terms Script',
    description:
      "Trending Search Terms, a free Google Ads script: search terms from Search, Shopping and Performance Max that are new this week or growing fast against the week before, with impressions, clicks, cost and conversions, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'trending-search-terms.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'duplicate-keywords-script',
    kind: 'Script',
    file: 'duplicate-keywords-script.md',
    name: 'Duplicate Keywords script',
    line: "A Google Ads script that finds keywords you added more than once in different ad groups or campaigns.",
    seoTitle: 'Free Google Ads Duplicate Keywords Script',
    description:
      "Duplicate Keywords, a free Google Ads script: the same keyword in several ad groups or campaigns, each copy with Quality Score, cost, conversions and CPA, the copy that works best, and the search terms caught by two keywords, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'duplicate-keywords.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'negative-list-cleaner-script',
    kind: 'Script',
    file: 'negative-list-cleaner-script.md',
    name: 'Negative List Cleaner script',
    line: "A Google Ads script that finds negative keywords you can delete: duplicates and ones covered by a broader negative.",
    seoTitle: 'Free Google Ads Negative List Cleaner Script',
    description:
      "Negative List Cleaner, a free Google Ads script: duplicate negative keywords and negatives already covered by a broader one, across ad groups, campaigns, shared lists and the account-level list, and how full each list is, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'negative-list-cleaner.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'shopping-brand-split-script',
    kind: 'Script',
    file: 'shopping-brand-split-script.md',
    name: 'Shopping Brand Split script',
    line: "A Google Ads script that shows how much Shopping and Performance Max money goes to your own brand name.",
    seoTitle: 'Free Google Ads Shopping Brand Split Script',
    description:
      "Shopping Brand Split, a free Google Ads script: Shopping and Performance Max search terms split into brand, competitor and non-brand, with cost share, CPA and ROAS for each campaign, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'shopping-brand-split.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'location-performance-script',
    kind: 'Script',
    file: 'location-performance-script.md',
    name: 'Location Performance script',
    line: "A Google Ads script that shows which countries, regions and cities cost you money without converting.",
    seoTitle: 'Free Google Ads Location Performance Script',
    description:
      "Location Performance, a free Google Ads script: cost, conversions, CPA and ROAS by country, region or city where people really were, next to the campaign average, plus spend outside your targeted locations, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'location-performance.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'audience-performance-script',
    kind: 'Script',
    file: 'audience-performance-script.md',
    name: 'Audience Performance script',
    line: "A Google Ads script that shows which audience segments do better or worse than their ad group.",
    seoTitle: 'Free Google Ads Audience Performance Script',
    description:
      "Audience Performance, a free Google Ads script: every audience segment in your campaigns and ad groups with targeting or observation mode, bid adjustment, cost, CPA and ROAS against the average, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'audience-performance.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'gender-age-performance-script',
    kind: 'Script',
    file: 'gender-age-performance-script.md',
    name: 'Gender and Age script',
    line: "A Google Ads script that shows results by gender, age, parental status and household income.",
    seoTitle: 'Free Google Ads Gender and Age Script',
    description:
      "Gender and Age, a free Google Ads script: cost, conversions, CPA and ROAS by gender, age range, parental status and household income for every campaign, with current adjustments, exclusions and what your bid strategy lets you change, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'gender-age-performance.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'ad-performance-script',
    kind: 'Script',
    file: 'ad-performance-script.md',
    name: 'Ad Performance script',
    line: "A Google Ads script that compares the ads inside each ad group and marks the best and the worst.",
    seoTitle: 'Free Google Ads Ad Performance Script',
    description:
      "Ad Performance, a free Google Ads script: the ads in each ad group side by side with CTR, conversion rate, cost per conversion and conversions per impression, the best and the worst ad with a plain significance test, and ad groups with only one ad, in a Google Sheet.",
    copyLabel: 'Copy code',
    code: 'ad-performance.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'lin-rodnitzky-ratio-script',
    kind: 'Script',
    file: 'lin-rodnitzky-ratio-script.md',
    name: 'Lin-Rodnitzky Ratio script',
    line: "A Google Ads script that emails you one number for how much search money goes to searches that never convert.",
    seoTitle: 'Free Google Ads Lin-Rodnitzky Ratio Script',
    description:
      "Lin-Rodnitzky Ratio, a free Google Ads script: the ratio for the account and each campaign with its band, the share of cost the search terms report shows, and the most expensive search terms without conversions, by email, with an optional history sheet.",
    copyLabel: 'Copy code',
    code: 'lin-rodnitzky-ratio.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'zero-sale-products-script',
    kind: 'Script',
    file: 'zero-sale-products-script.md',
    name: 'Zero-Sale Products script',
    line: "A Google Ads script that lists the Shopping and Performance Max products that spend money and never sell.",
    seoTitle: 'Free Google Ads Zero-Sale Products Script',
    description:
      'Zero-Sale Products, a free Google Ads script: every product in Shopping and Performance Max with cost and no conversions in the last 30 days, plus low ROAS products, with clicks, cost and the campaigns they run in, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'zero-sale-products.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'unknown-search-terms-share-script',
    kind: 'Script',
    file: 'unknown-search-terms-share-script.md',
    name: 'Unknown Search Terms Share script',
    line: "A Google Ads script that shows how much of your clicks and cost Google hides from the search terms report.",
    seoTitle: 'Free Google Ads Unknown Search Terms Share Script',
    description:
      'Unknown Search Terms Share, a free Google Ads script: for each campaign, the clicks, cost and conversions the search terms report does not show, against the campaign total, with history, in a Google Sheet and an optional email.',
    copyLabel: 'Copy code',
    code: 'unknown-search-terms-share.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'asset-performance-script',
    kind: 'Script',
    file: 'asset-performance-script.md',
    name: 'Asset Performance script',
    line: "A Google Ads script that shows how your sitelinks, callouts, snippets and images perform and which ones are missing or disapproved.",
    seoTitle: 'Free Google Ads Asset Performance Script',
    description:
      'Asset Performance, a free Google Ads script: every sitelink, callout, structured snippet, image and other asset with impressions, clicks, cost and conversions, disapproved and unused assets, and campaigns with fewer than Google recommends, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'asset-performance.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'conversion-lag-script',
    kind: 'Script',
    file: 'conversion-lag-script.md',
    name: 'Conversion Lag script',
    line: "A Google Ads script that shows how many days after the click your conversions arrive.",
    seoTitle: 'Free Google Ads Conversion Lag Script',
    description:
      'Conversion Lag, a free Google Ads script: for the account and each campaign, the share of conversions that arrive the same day, within 3, 7, 14 and 30 days, and the days until 50%, 90% and 95%, so you know when the numbers of a day are final, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'conversion-lag.js',
    runs: 'Runs monthly',
  },
  {
    slug: 'new-vs-returning-customers-script',
    kind: 'Script',
    file: 'new-vs-returning-customers-script.md',
    name: 'New vs Returning Customers script',
    line: "A Google Ads script that splits your conversions into new and returning customers for every campaign.",
    seoTitle: 'Free Google Ads New vs Returning Customers Script',
    description:
      'New vs Returning Customers, a free Google Ads script: conversions and value from new, returning and unknown customers per campaign, the share of new customers and cost per new-customer conversion, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'new-vs-returning-customers.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'conversion-action-health-script',
    kind: 'Script',
    file: 'conversion-action-health-script.md',
    name: 'Conversion Action Health script',
    line: "A Google Ads script that emails you when a single conversion action stops recording conversions.",
    seoTitle: 'Free Google Ads Conversion Action Health Script',
    description:
      'Conversion Action Health, a free Google Ads script: checks every enabled conversion action each day against its own last 28 days and emails you when one stops or drops sharply, plus actions that never record anything.',
    copyLabel: 'Copy code',
    code: 'conversion-action-health.js',
    runs: 'Runs daily',
  },
  {
    slug: 'search-partners-alert-script',
    kind: 'Script',
    file: 'search-partners-alert-script.md',
    name: 'Search Partners Alert script',
    line: "A Google Ads script that emails you when Search partners cost more per conversion than Google Search.",
    seoTitle: 'Free Google Ads Search Partners Alert Script',
    description:
      'Search Partners Alert, a free Google Ads script: compares Google Search and Search partners in every Search, Shopping and Performance Max campaign by cost, CPA and ROAS and emails you when partners do worse.',
    copyLabel: 'Copy code',
    code: 'search-partners-alert.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'ad-grants-policy-checker-script',
    kind: 'Script',
    file: 'ad-grants-policy-checker-script.md',
    name: 'Ad Grants Policy Checker script',
    line: "A Google Ads script that checks a Google Ad Grants account against the program rules and emails you what breaks them.",
    seoTitle: 'Free Google Ads Ad Grants Policy Checker Script',
    description:
      'Ad Grants Policy Checker, a free Google Ads script for nonprofits: account CTR against 5%, monthly conversions, single-word keywords, Quality Score 1 and 2, ad groups, ads, sitelinks, location targeting and bid strategy, checked against Google Ad Grants policies, by email.',
    copyLabel: 'Copy code',
    code: 'ad-grants-policy-checker.js',
    runs: 'Runs daily',
  },
  {
    slug: 'smart-bidding-without-target-script',
    kind: 'Script',
    file: 'smart-bidding-without-target-script.md',
    name: 'Smart Bidding Without Target script',
    line: "A Google Ads script that lists campaigns on Maximize conversions or Maximize conversion value without a target.",
    seoTitle: 'Free Google Ads Smart Bidding Without Target Script',
    description:
      'Smart Bidding Without Target, a free Google Ads script: emails you every campaign on Maximize conversions or Maximize conversion value with no target CPA or ROAS, with its cost, CPA, ROAS and how much of its budget it spends.',
    copyLabel: 'Copy code',
    code: 'smart-bidding-without-target.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'experiments-tracker-script',
    kind: 'Script',
    file: 'experiments-tracker-script.md',
    name: 'Experiments Tracker script',
    line: "A Google Ads script that tracks your experiments and compares the trial with the base campaign.",
    seoTitle: 'Free Google Ads Experiments Tracker Script',
    description:
      'Experiments Tracker, a free Google Ads script: every experiment with its status, dates and split, the trial against the base campaign for cost, conversions, CPA and ROAS, Google p-values, and experiments that ended without a decision, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'experiments-tracker.js',
    runs: 'Runs daily',
  },
  {
    slug: 'impression-share-report-script',
    kind: 'Script',
    file: 'impression-share-report-script.md',
    name: 'Impression Share Report script',
    line: "A Google Ads script that shows how much impression share each campaign loses to budget and to rank, week by week.",
    seoTitle: 'Free Google Ads Impression Share Report Script',
    description:
      'Impression Share Report, a free Google Ads script: search impression share, share lost to budget and to rank for every Search, Shopping and Performance Max campaign over the last 8 weeks, with CPA and ROAS, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'impression-share-report.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'landing-page-report-script',
    kind: 'Script',
    file: 'landing-page-report-script.md',
    name: 'Landing Page Report script',
    line: "A Google Ads script that shows clicks, cost, conversions and ROAS for every landing page.",
    seoTitle: 'Free Google Ads Landing Page Report Script',
    description:
      'Landing Page Report, a free Google Ads script: clicks, cost, conversions, conversion rate, CPA and ROAS per landing page across Search and Performance Max, with pages that spend without converting flagged, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'landing-page-report.js',
    runs: 'Runs weekly',
  },
  {
    slug: 'keyword-health-script',
    kind: 'Script',
    file: 'keyword-health-script.md',
    name: 'Keyword Health script',
    line: "A Google Ads script that finds keywords Google rarely shows or limits, and keywords whose match type does not fit the ad group name.",
    seoTitle: 'Free Google Ads Keyword Health Script',
    description:
      'Keyword Health, a free Google Ads script: keywords with low search volume, disapproved or limited keywords, match types that do not fit the ad group or campaign name, and keywords that spend without converting, in a Google Sheet with an email for new problems.',
    copyLabel: 'Copy code',
    code: 'keyword-health.js',
    runs: 'Runs daily',
  },
  {
    slug: 'policy-violations-history-script',
    kind: 'Script',
    file: 'policy-violations-history-script.md',
    name: 'Policy Violations History script',
    line: "A Google Ads script that keeps a history of disapproved and limited ads and assets: when each appeared and when it was fixed.",
    seoTitle: 'Free Google Ads Policy Violations History Script',
    description:
      'Policy Violations History, a free Google Ads script: a daily log of Google Ads policy findings on ads and assets, with when each appeared, when it was fixed, which policies come back, and a monthly email summary, in a Google Sheet.',
    copyLabel: 'Copy code',
    code: 'policy-violations-history.js',
    runs: 'Runs daily',
  },
  {
    slug: 'mcc-overview-script',
    kind: 'Script',
    file: 'mcc-overview-script.md',
    name: 'MCC Overview script',
    line: "A Google Ads manager account script that puts every client account in one sheet: spend, conversions, budgets and pace.",
    seoTitle: 'Free Google Ads MCC Overview Script',
    description:
      'MCC Overview, a free Google Ads manager account script: every client account in one Google Sheet with cost yesterday, last 7 days and month to date, conversions, CPA, ROAS, daily budgets, monthly pace and flags.',
    copyLabel: 'Copy code',
    code: 'mcc-overview.js',
    runs: 'Runs daily',
  },
  {
    slug: 'search-terms-negatives-prompt',
    kind: 'Prompt',
    file: 'search-terms-negatives-prompt.md',
    name: 'Search terms review prompt',
    line: 'Paste your search terms report into Claude or ChatGPT and get negative keyword candidates.',
    seoTitle: 'Search Terms Prompt: Find Negative Keywords',
    description:
      'A free prompt for Claude, ChatGPT or Gemini: paste your Google Ads search terms report and get negative keyword candidates with match type and level.',
    copyLabel: 'Copy prompt',
  },
];

// 15.12.2026: the audit checklist button opens the automatic check of the same 25 items
// (dashboard.kampaio.com/check: sign in with Google, pick an account, green / yellow / red).
// 15.12.2026: conversion and Merchant Center checklists got their own automatic checks too
// (Google Ads data only for now; GA4, Tag Manager and Merchant Center items show "Check yourself").
const CHECK_PAGES: Record<string, string> = {
  'google-ads-audit-checklist': 'check',
  'conversion-tracking-checklist': 'check/conversions',
  'merchant-center-shopping-checklist': 'check/merchant',
  'search-terms-negatives-prompt': 'check/negatives',
  'conversion-watchdog-script': 'check/watchdog',
  'budget-pacing-script': 'check/budget',
  'ngram-negatives-script': 'check/negatives',
  'pmax-search-terms-script': 'check/pmax',
  'anomaly-alert-script': 'check/anomaly',
  'link-checker-script': 'check/links',
  'quality-score-tracker-script': 'check/quality-score',
  'high-cpc-alert-script': 'check/cpc',
  'merchant-center-health-script': 'check/merchant',
  'change-history-alert-script': 'check/changes',
  'zero-impressions-alert-script': 'check/zero-impressions',
  'budget-overdelivery-alert-script': 'check/overdelivery',
  'monthly-budget-tracker-script': 'check/monthly-budget',
  'account-summary-report-script': 'check/summary',
  'rsa-overview-script': 'check/ads',
  'unexpected-search-terms-script': 'check/unexpected-terms',
  'pmax-asset-groups-script': 'check/asset-groups',
  'pmax-placements-script': 'check/placements',
  'target-deviation-script': 'check/targets',
  'hour-day-heatmap-script': 'check/heatmap',
  'negative-keyword-conflicts-script': 'check/negative-conflicts',
  'disapproved-ads-alert-script': 'check/disapproved',
  'device-performance-script': 'check/devices',
  'close-variants-monitor-script': 'check/close-variants',
  'high-cpa-search-terms-script': 'check/high-cpa-terms',
  'pmax-channel-split-script': 'check/pmax-channels',
  'pmax-search-categories-script': 'check/pmax-categories',
  'optimization-score-tracker-script': 'check/optimization-score',
  'auto-applied-recommendations-script': 'check/auto-applied',
  'out-of-stock-ads-script': 'check/out-of-stock',
  'converting-terms-not-keywords-script': 'check/converting-terms',
  'trending-search-terms-script': 'check/trending-terms',
  'duplicate-keywords-script': 'check/duplicate-keywords',
  'negative-list-cleaner-script': 'check/negative-cleanup',
  'shopping-brand-split-script': 'check/brand-split',
  'location-performance-script': 'check/locations',
  'audience-performance-script': 'check/audiences',
  'gender-age-performance-script': 'check/demographics',
  'ad-performance-script': 'check/ad-performance',
  'lin-rodnitzky-ratio-script': 'check/lin-rodnitzky',
  'zero-sale-products-script': 'check/zero-sale-products',
  'unknown-search-terms-share-script': 'check/unknown-terms',
  'asset-performance-script': 'check/assets',
  'conversion-lag-script': 'check/conversion-lag',
  'new-vs-returning-customers-script': 'check/new-customers',
  'conversion-action-health-script': 'check/conversion-actions',
  'search-partners-alert-script': 'check/search-partners',
  'ad-grants-policy-checker-script': 'check/ad-grants',
  'smart-bidding-without-target-script': 'check/no-target',
  'experiments-tracker-script': 'check/experiments',
  'impression-share-report-script': 'check/impression-share',
  'landing-page-report-script': 'check/landing-pages',
  'keyword-health-script': 'check/keyword-health',
  'policy-violations-history-script': 'check/policy-history',
  'mcc-overview-script': 'check/mcc',
};
export const startFreeUrl = (slug: string) =>
  `https://dashboard.kampaio.com/${CHECK_PAGES[slug] ?? ''}?utm_source=website&utm_medium=giveaway&utm_campaign=${slug}`;

/** Blog articles that end with a "Free checklist" card (task, part 3). */
export const ARTICLE_GIFTS: Record<string, string[]> = {
  'google-ads-conversion-tracking-not-working': ['conversion-tracking-checklist', 'conversion-watchdog-script'],
  'ppc-audit-checklist': ['google-ads-audit-checklist'],
  'google-ads-optimization': ['google-ads-audit-checklist'],
  'google-ads-negative-keywords': ['search-terms-negatives-prompt', 'ngram-negatives-script'],
  'google-ads-search-terms-report': ['search-terms-negatives-prompt', 'ngram-negatives-script'],
  'performance-max-negative-keywords': ['search-terms-negatives-prompt', 'pmax-search-terms-script'],
  'google-ads-anomaly-detection': ['anomaly-alert-script'],
  'google-ads-scripts': ['conversion-watchdog-script', 'budget-pacing-script', 'ngram-negatives-script', 'pmax-search-terms-script', 'anomaly-alert-script', 'link-checker-script', 'quality-score-tracker-script', 'high-cpc-alert-script', 'merchant-center-health-script', 'change-history-alert-script', 'zero-impressions-alert-script', 'budget-overdelivery-alert-script', 'monthly-budget-tracker-script', 'account-summary-report-script', 'rsa-overview-script', 'unexpected-search-terms-script', 'pmax-asset-groups-script', 'pmax-placements-script', 'target-deviation-script', 'hour-day-heatmap-script', 'negative-keyword-conflicts-script', 'disapproved-ads-alert-script', 'device-performance-script', 'close-variants-monitor-script', 'high-cpa-search-terms-script', 'pmax-channel-split-script', 'pmax-search-categories-script', 'optimization-score-tracker-script', 'auto-applied-recommendations-script', 'out-of-stock-ads-script', 'converting-terms-not-keywords-script', 'trending-search-terms-script', 'duplicate-keywords-script', 'negative-list-cleaner-script', 'shopping-brand-split-script', 'location-performance-script', 'audience-performance-script', 'gender-age-performance-script', 'ad-performance-script', 'lin-rodnitzky-ratio-script', 'zero-sale-products-script', 'unknown-search-terms-share-script', 'asset-performance-script', 'conversion-lag-script', 'new-vs-returning-customers-script', 'conversion-action-health-script', 'search-partners-alert-script', 'ad-grants-policy-checker-script', 'smart-bidding-without-target-script', 'experiments-tracker-script', 'impression-share-report-script', 'landing-page-report-script', 'keyword-health-script', 'policy-violations-history-script', 'mcc-overview-script'],
  'google-shopping-feed-optimization': ['merchant-center-shopping-checklist'],
  'google-shopping-optimization': ['merchant-center-shopping-checklist'],
};

/** News get the card by their product chip; a news about search terms gets the prompt. */
/** News whose topic matches a gift but not by product chip (owner "давай" 24.12.2026, Search Console 2.0, stage 1). */
const NEWS_GIFTS: Record<string, string[]> = {
  'italy-shopping-ads-pause-performance-max': ['merchant-center-shopping-checklist'],
  'smart-bidding-learning-status-budget-changes': ['google-ads-audit-checklist'],
  'google-ads-smart-campaigns-performance-max': ['google-ads-audit-checklist'],
};

export function giftSlugsForNews(n: { slug?: string; product: string; title: string }): string[] {
  if (n.slug && NEWS_GIFTS[n.slug]) return NEWS_GIFTS[n.slug];
  if (n.product === 'Merchant Center') return ['merchant-center-shopping-checklist'];
  if (n.product === 'GA4' || n.product === 'Google Tag Manager') return ['conversion-tracking-checklist'];
  if (/search terms?\b/i.test(n.title)) return ['search-terms-negatives-prompt'];
  return [];
}


/** What a card shows (kind, name, one line). */
export const giftCards = (slugs: string[]) =>
  slugs.map((s) => GIFTS.find((g) => g.slug === s)).filter((g): g is GiftDef => !!g).map((g) => ({ slug: g.slug, kind: g.kind, name: g.name, line: g.line }));
export type GiftCard = ReturnType<typeof giftCards>[number];
