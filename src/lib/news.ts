// Kampaio News hub (kampaio.com/news). Separate from /blog (evergreen guides) and from the
// dashboard. Brief: seo-agent-team/BRIEF-kampaio-news-0812.md.
//
// One entry = one news page. Input comes from the "Новости" sheet of the Koka agent, where each
// item is already checked against Google's own documentation. Rules for every entry:
// - only news where an advertiser has something to do in the account (R1);
// - official news: link to the Google source in the first paragraph and in `sources` (R6);
// - a spotted test or feature: `spottedBy` with a link to the author's post, and say Google
//   has not announced it (R7);
// - our own wording, no rewriting of other news sites (R8);
// - 500 to 700 words in `lead` + `changed` + `who` + `steps` + `take` (R4).
// No em dashes anywhere in the copy.

export type NewsLink = { label: string; href: string };

// A paragraph is a run of plain strings and links, so text and citations stay together.
export type Rich = (string | NewsLink)[];
/** Like Rich, plus inline code for API field and value names (shown in monospace). */
export type CodeRich = (string | NewsLink | { code: string })[];

export type NewsItem = {
  slug: string;
  /** Full headline: H1, JSON-LD headline, social cards. */
  title: string;
  /** Under 60 characters; the root layout appends " | Kampaio". */
  seoTitle: string;
  /** One-sentence summary under the H1, also the meta description. */
  dek: string;
  /** ISO date (YYYY-MM-DD) the news page is published. */
  date: string;
  /** Exact time the page went live, ISO with offset (e.g. 2026-12-12T12:57:29+02:00). Used for
   *  datePublished, article:published_time, the sitemap lastmod and the RSS pubDate, so Google
   *  sees how fresh the news is (owner, 12.12.2026). Falls back to `date` at midnight UTC. */
  published?: string;
  /** Set only when a fact was changed after publishing (Koka, step 8 "trust", 12.12.2026): `at` is
   *  the ISO time of the change, `note` says what changed. Shown as "Updated <date>" in the byline and
   *  as a line above Sources; feeds dateModified and the sitemap lastmod. */
  updated?: { at: string; note: string };
  /** Short product label for the chip, e.g. "Merchant Center". */
  product: string;
  /** Badge row above the H1 (Koka, 12.12.2026). official = Google announced it (Help page, release
   *  notes, blog, official email); testing = Google is testing it, not every account sees it;
   *  spotted = seen in accounts, Google has not confirmed it. */
  status: 'official' | 'testing' | 'spotted';
  /** Exact date (YYYY-MM-DD) the change takes effect, only when the news names one ("early 2027" or
   *  "first half of 2027" is not exact: leave it out). Never guessed. With `action` and a date
   *  after the publish day, the badge reads "Action needed by Dec 16". */
  effective?: string;
  /** Timing in the news's own words when there is no exact `effective` date, e.g. "Early 2027". Shown in
   *  the Date column of /news/tracker; only wording already in this news (Koka, 13.12.2026). */
  when?: string;
  /** Sort key for `when` only, never shown: the latest date the wording can mean (e.g. "Early 2027" ->
   *  2027-03-31, "First half of 2027" -> 2027-06-30), so the tracker orders rough dates correctly. */
  whenSort?: string;
  /** The change already applies, and the news text says so (e.g. "now asks", "no longer permits").
   *  With `action` and no `effective`, the tracker shows "In effect now" first in Coming up. */
  inEffect?: boolean;
  /** 'turning-off' ONLY when the news text says outright that Google removes, stops, turns off, retires or
   *  replaces a feature with no way back. Shown as a small "Turning off" note in /news/tracker only, not on
   *  the news page (Koka, 13.12.2026; model: GitHub Changelog "Retired"). */
  kind?: 'turning-off';
  /** Action needed: true when "What to do in your account" has something to do before the date or
   *  right away; false when the steps only adjust reports or are optional. */
  action: boolean;
  /** "In short" block under the cover, like Axios (owner via Koka, 12.12.2026): three lines of up to
   *  ~20 words, only facts already in this news (sections 01-03). `todo` says "by <date>" when there is
   *  a deadline, and starts with "Nothing required." when `action` is false. Also sent as `abstract`. */
  summary: { changed: string; who: string; todo: string };
  /** Opening paragraph. Must carry the link to the Google source. */
  lead: Rich;
  /** "What changed" paragraphs and optional bullet list. */
  changed: { paragraphs: Rich[]; bullets?: Rich[] };
  /** One line at the end of "What changed?" when Google announced the change (blog, email, Ads Liaison,
   *  release notes) but its Help page on the topic, opened on the check date, says the old thing or nothing:
   *  "As of <date>, Google's <page> (link) does not yet mention this change." Only after really opening
   *  the page. When the page catches up, remove it and set `updated` (Koka, 13.12.2026; model: SEJ). */
  helpGap?: Rich;
  /** "What to watch next" before the FAQ: 1-3 points, ONLY what Google itself promised or scheduled
   *  (a launch date, "rolling out gradually", beta -> general launch), each with a link to that source.
   *  No predictions of our own; nothing to say from the facts = no block (Koka, 13.12.2026; model: SEJ). */
  watchNext?: Rich[];
  /** "For API and script users" before the FAQ: only when the change touches an API or scripts. Field
   *  and value names exactly as in Google's documentation (checked there), and Google's own way to find
   *  affected items if it gives one, with a link to the docs. Otherwise no block (Koka, 13.12.2026). */
  api?: CodeRich[];
  /** "Who it affects" bullets. */
  who: Rich[];
  /** Step-by-step: what to do in the account. */
  steps: {
    title: string;
    body: Rich;
    /** Deep link into the product screen for this step, shown as "Open in <product> →" (Koka, 13.12.2026).
     *  ONLY a link Google itself gives on a Help page (`from` = that page); never built by guess. */
    open?: { href: string; product: 'Google Ads' | 'Merchant Center' | 'GA4' | 'Google Tag Manager' | 'Search Console'; from: string };
  }[];
  /** Screenshot with a caption "Screenshot: who, date". */
  screenshot: { src: string; alt: string; caption: string; width: number; height: number };
  /** Our take: why it matters, with links to blog guides. */
  take: Rich[];
  /** Last line: one sentence on how Kampaio Dashboard helps with this news, link to the dashboard,
   *  "free during early access". Dashboard features only from GUIDELINE.md (seo-agent-team). */
  cta: Rich;
  /** Set only for a spotted feature or test (not announced by Google). */
  spottedBy?: NewsLink;
  sources: NewsLink[];
  /** 2-3 short questions and answers on the news, only facts already in the article. Shown as an
   *  FAQ block before Sources and sent as FAQPage JSON-LD for AI search (owner via Koka, 12.12.2026). */
  faq?: { q: string; a: string }[];
  /** Credit line before Sources, like "Spotted by Thomas Eccel, The PPC Times." Only a name we
   *  really have (Koka's sheet column C or the last line of Koka's LinkedIn post); never invented.
   *  Left out when the news was found by us (owner via Koka, 12.12.2026). */
  credit?: Rich;
  /** Cover = the image of our LinkedIn post on this news (1080 x 1350, headline + the source
   *  screenshot), copied from Koka's наши-посты/<date>-<topic>.png into public/news/<slug>/cover.png.
   *  `of` names what the screenshot shows, for the alt text. Without it the page keeps the generated
   *  card (owner via Koka, 12.12.2026). */
  cover?: { src: string; of: string };
};

export const COVER_W = 1080;
export const COVER_H = 1350;
export const newsCoverAlt = (n: NewsItem) => (n.cover ? `${n.title}, screenshot of ${n.cover.of}` : '');

const DASHBOARD = 'https://dashboard.kampaio.com/';
const MC_UPV = 'https://support.google.com/merchants/answer/19029296?hl=en';
const MC_PRICING = 'https://merchants.google.com/mc/reporting/performance/pricing';

const GA_SHOPPING = 'https://support.google.com/google-ads/answer/2454022?hl=en';
const SEL_ITALY_PMAX = 'https://searchengineland.com/google-clarifies-how-italys-shopping-ads-suspension-will-impact-pmax-503983';
const GTM_NOTES = 'https://support.google.com/tagmanager/answer/4620708?hl=en';
const GTM_BUILTIN = 'https://support.google.com/tagmanager/answer/7182738?hl=en';
const GTM_USER_VARS = 'https://support.google.com/tagmanager/answer/7683362?hl=en#geographic-match';
const GA_AI_BRIEF = 'https://support.google.com/google-ads/answer/17092784?hl=en';
const GA_TEXT_GUIDELINES = 'https://support.google.com/google-ads/answer/16489313?hl=en';
const PPCT_AI_BRIEF = 'https://ppctimes.com/news/google-ads-ai-brief-text-guidelines-upgrade';
const GSC_ANOMALIES = 'https://support.google.com/webmasters/answer/6211453?hl=en';
const GSC_BRAND_FILTER = 'https://support.google.com/webmasters/answer/17010961?hl=en';
const GSC_DIMENSIONS = 'https://support.google.com/webmasters/answer/17011259?hl=en';
const SER_GSC_BRAND = 'https://www.seroundtable.com/google-search-console-improvements-in-branded-query-classification-42704.html';
const GA_SB_LEARNING = 'https://support.google.com/google-ads/answer/13020501?hl=en';
const GA_PMAX_CREATE = 'https://support.google.com/google-ads/answer/9918441?hl=en';
const GA_PMAX_TIPS = 'https://support.google.com/google-ads/answer/11385582?hl=en';
const PPCT_PMAX_LEARNING ='https://ppctimes.com/news/google-ads-performance-max-learning-status-budget-changes';
const MC_AUTO_IMAGES = 'https://support.google.com/merchants/answer/12724659?hl=en';
const MC_IMAGE_TOO_SMALL = 'https://support.google.com/merchants/answer/12159030?hl=en';
const MC_ITEMS = 'https://merchants.google.com/mc/items';
const PPCT_MC_UPSCALING = 'https://ppctimes.com/news/merchant-center-automatic-image-upscaling';
const MC_CREATE_PROMO = 'https://support.google.com/merchants/answer/13422393?hl=en';
const MC_COMBINED_PROMO = 'https://support.google.com/merchants/answer/2877565?hl=en#combinedpromotion';
const MC_EDIT_PROMO = 'https://support.google.com/merchants/answer/13506134?hl=en';
const MC_PROMO_LIST = 'https://merchants.google.com/mc/promotions/list';
const PPCT_MC_PROMO = 'https://ppctimes.com/news/merchant-center-promotions-up-to-titles-first-order-rules';
const GA_EMPTY_FILTER = 'https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/FilterExpression#EmptyFilter';
const GA_NOT_SET = 'https://support.google.com/analytics/answer/13504892?hl=en';
const API_LIFT_OUTCOME = 'https://developers.google.com/google-ads/api/reference/rpc/v26/LiftOutcomeEnum.LiftOutcome';
const API_RELEASE_NOTES = 'https://developers.google.com/google-ads/api/docs/release-notes';
const GA_CONVERSION_LIFT = 'https://support.google.com/google-ads/answer/12005564?hl=en';
const PPCLAND_LIFT = 'https://ppc.land/eight-verdicts-on-googles-lift-tests-and-none-of-them-says-cut-spend/';
const MC_THIRD_PARTY = 'https://support.google.com/merchants/answer/12160276?hl=en';
const MC_ACCESS = 'https://merchants.google.com/mc/users';
const SER_MC_WOO = 'https://www.seroundtable.com/google-updates-connect-merchant-center-42758.html';
const MC_AUTO_TAGGING = 'https://support.google.com/merchants/answer/15191080?hl=en';
const MC_HOME = 'https://merchants.google.com/';
const BLOG_UNIVERSAL_CART = 'https://blog.google/products-and-platforms/products/shopping/google-shopping-cart/';
const PPCT_UNIVERSAL_CART = 'https://ppctimes.com/news/merchant-center-auto-tagging-universal-cart-utm';
const GA_COMMERCE_POLICY = 'https://support.google.com/adspolicy/answer/19048431?hl=en';
const GA_COMMERCE_SHARING = 'https://support.google.com/google-ads/answer/16966242?hl=en';
const GA_AUDIENCE_MANAGER = 'https://ads.google.com/aw/audiences/management';
const GA_DATA_MANAGER = 'https://ads.google.com/aw/datamanager';
const PPCNF_COMMERCE = 'https://ppcnewsfeed.com/ppc-news/2026-12/update-to-google-commerce-audiences-policy/';
const GA_SMART_FEATURES = 'https://support.google.com/google-ads/answer/7457632?hl=en';
const GA_SMART_HOW = 'https://support.google.com/google-ads/answer/7652860?hl=en';
const GA_PMAX_CREATE_10724896 = 'https://support.google.com/google-ads/answer/10724896?hl=en';
const GA_CAMPAIGNS = 'https://ads.google.com/aw/campaigns';
const PPCNF_SMART_PMAX = 'https://ppcnewsfeed.com/ppc-news/2026-12/google-ads-upgrades-smart-campaigns-to-performance-max/';
const GA_AI_TRANSLATION = 'https://support.google.com/google-ads/answer/17218209?hl=en';
const GA_TRANSLATION_TOOL = 'https://ads.google.com/aw/campaignlocalizer/opportunity';
const SER_AI_TRANSLATION = 'https://www.seroundtable.com/google-ads-expands-ai-campaign-translation-42840.html';
const GA_GOV_POLICY = 'https://support.google.com/adspolicy/answer/13156083?hl=en';
const GA_GOV_LIST = 'https://support.google.com/adspolicy/answer/13156083?hl=en#comprehensive_list';
const GA_GOV_FORM = 'https://support.google.com/adspolicy/contact/godos_certification';
const GA_ADV_VERIFICATION = 'https://ads.google.com/aw/identity/verification';
const GA_MISLEADING = 'https://support.google.com/adspolicy/answer/15936666';
const PPCNF_GOV_LABEL = 'https://ppcnewsfeed.com/ppc-news/2026-12/not-government-website-label-spotted-search-ads/';
const MC_SHIPPING_ATTR = 'https://support.google.com/merchants/answer/6324484?hl=en';
const MC_MOV_ATTR = 'https://support.google.com/merchants/answer/16989009?hl=en';
const MC_MOV_ACCOUNT = 'https://support.google.com/merchants/answer/14955659?hl=en';
const MC_SHIPPING_SERVICES = 'https://merchants.google.com/mc/shipping/services';

const GA_PAUSE_UPDATE = 'https://support.google.com/adspolicy/answer/19018884?hl=en';
const GA_PAUSE_ABOUT = 'https://support.google.com/adspolicy/answer/9872152?hl=en';
const GA_POLICIES = 'https://support.google.com/adspolicy/answer/6008942?hl=en';
const GA_POLICIES_RESTRICTED = 'https://support.google.com/adspolicy/answer/6008942?hl=en#res';
const GA_GAMBLING_ONLINE = 'https://support.google.com/adspolicy/answer/15132179#102';
const GA_POLICY_MANAGER = 'https://ads.google.com/aw/policymanager/issues';
const GA_POLICY_ACCOUNT = 'https://ads.google.com/aw/policy/account';
const SER_ACCOUNT_PAUSE = 'https://www.seroundtable.com/google-ads-pause-without-cert-42879.html';

export const newsItems: NewsItem[] = [
  {
    slug: 'merchant-center-unified-pricing-view',
    title: 'Merchant Center moves sale price clicks out of Promotions into a new Pricing view',
    seoTitle: 'Merchant Center Unified Pricing View: What Changed',
    dek: 'Google moved sale price and price drop clicks out of the Promotions report into a new Pricing scorecard. Mark December 7 before you compare months.',
    date: '2026-12-08',
    published: '2026-12-08T20:16:40+02:00',
    product: 'Merchant Center',
    status: 'official',
    effective: '2026-12-07',
    action: false,
    summary: {
      changed: "Merchant Center moved sale price and price drop badge clicks from Promotions into a new Unified Pricing View.",
      who: "Stores running sale prices, promotions or automated discounts, and teams reporting Promotions clicks month over month.",
      todo: "Nothing required. Mark December 7 in reports so a Promotions drop is not read as weaker promotions.",
    },
    lead: [
      'Google Merchant Center moved clicks from sale price and price drop badges out of the Promotions report on December 7, 2026, according to ',
      { label: "Google's Merchant Center announcement", href: MC_UPV },
      '. The Promotions report can now show fewer clicks even if nothing changed in your account. The moved clicks appear in a new Unified Pricing View.',
    ],
    changed: {
      paragraphs: [
        [
          'The Unified Pricing View is a new scorecard at the top of Analytics > Pricing. The scorecard shows how your prices bring clicks to your product pages.',
        ],
        [
          'Before this update, pricing data lived in two places. Sale price suggestions sat under Pricing, while sale price clicks were reported under Promotions. Google now puts the pricing results in one dashboard, titled "How prices affect clicks to your online store". Each number covers organic listings and ads together, when you run ads.',
        ],
      ],
      bullets: [
        ['Clicks: all clicks on your products that lead to your product pages.'],
        ['Sale prices: clicks on products shown with a sale price.'],
        ['Promotions: clicks on products shown with a promotion.'],
        ['Price changes: clicks on products where Google detected a price change.'],
        ['Automated discounts: clicks on products with automated discounts in ads.'],
      ],
    },
    who: [
      ['Stores that run sale prices, promotions or automated discounts in Merchant Center.'],
      ['Teams and agencies that report Promotions clicks month over month, or pull them into a client dashboard.'],
      ['Anyone planning Christmas and January discounts from last month\'s Promotions numbers.'],
    ],
    steps: [
      {
        title: 'Mark December 7 in your reports',
        body: [
          'Add a note to every dashboard and client report that shows Promotions clicks. A drop in December versus November can be the moved badge clicks, not weaker promotions.',
        ],
      },
      {
        title: 'Open the new Pricing scorecard',
        open: { href: MC_PRICING, product: 'Merchant Center', from: MC_UPV },
        body: [
          'In Merchant Center go to Analytics > ',
          { label: 'Pricing', href: MC_PRICING },
          '. The scorecard is at the top. Your Price competitiveness cards and Sale price suggestions stay below it on the same page.',
        ],
      },
      {
        title: 'See which part of your pricing brings clicks',
        body: [
          'Compare Sale prices, Promotions, Price changes and Automated discounts. The scorecard only shows the features you actually use, so a missing row means that feature is off.',
        ],
      },
      {
        title: 'Recheck the Promotions report on the new basis',
        body: [
          'Analytics > Products > Promotions now counts only real promotions, broken down by promotion title with click, impression and CTR change. Judge each promotion against the weeks after December 7.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-unified-pricing-view/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-unified-pricing-view/google-help-unified-pricing-view.png',
      alt: 'Google Merchant Center Help announcement "Introducing the Unified Pricing View in Merchant Center", dated December 7, 2026, listing the new scorecard metrics: Clicks, Sale prices, Promotions, Price changes and Automated discounts',
      caption: 'Screenshot: Google Merchant Center Help, December 8, 2026, cropped to the top of the announcement.',
      width: 820,
      height: 800,
    },
    take: [
      [
        'The Unified Pricing View is a reporting change, not a performance change. The risk is a wrong decision: a store sees Promotions clicks fall in December, decides promotions stopped working and cuts them before the holiday peak. Compare like with like, and read the Pricing scorecard first.',
      ],
      [
        'The useful part is the split itself. For the first time you can see in one place whether shoppers react to a sale price, a promotion or an automated discount, and put the discount budget where clicks actually come from. If your product data is the weak link, start with our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ', then the wider ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard audits Shopping and Performance Max products and flags campaigns with ROAS below target across all your accounts, so a December dip is checked against real numbers. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Why did my Merchant Center Promotions clicks drop in December?", a: "From December 7, 2026, clicks from sale price and price drop badges moved out of the Promotions report into the new Unified Pricing View, so Promotions can show fewer clicks with no change in your account." },
      { q: "Where is the Unified Pricing View?", a: "In Merchant Center under Analytics > Pricing, as a scorecard at the top of the page." },
      { q: "What does the Pricing scorecard show?", a: "Clicks, sale prices, promotions, price changes and automated discounts, with organic listings and ads counted together." },
    ],
    sources: [
      { label: 'Google Merchant Center Help: Introducing the Unified Pricing View in Merchant Center, December 7, 2026', href: MC_UPV },
    ],
  },
  {
    slug: 'gtm-geographic-variables',
    title: 'Google Tag Manager adds visitor country and region variables',
    seoTitle: 'GTM Visitor Country, Region and Geographic Match',
    dek: 'Web containers get built-in Visitor Country and Visitor Region variables and a new Geographic Match variable. Test them against your current geo setup before you switch.',
    date: '2026-12-08',
    published: '2026-12-08T22:58:47+02:00',
    product: 'Google Tag Manager',
    status: 'official',
    action: false,
    summary: {
      changed: "Google Tag Manager web containers get Visitor Country, Visitor Region and a Geographic Match variable, without custom code.",
      who: "Sites that fire tags by country or run separate tag rules for visitors in Europe.",
      todo: "Nothing required. To replace a third-party geo script, test the new variables in Preview first.",
    },
    lead: [
      'Google Tag Manager web containers can now read the visitor\'s location without custom code, according to the ',
      { label: 'Google Tag Manager release notes for December 8, 2026', href: GTM_NOTES },
      '. The release adds two built-in variables, Visitor Country and Visitor Region, and a new user-defined variable, Geographic Match.',
    ],
    changed: {
      paragraphs: [
        [
          'The new variables are documented in the ',
          { label: 'built-in variables help page', href: GTM_BUILTIN },
          ' and the ',
          { label: 'user-defined variables help page', href: GTM_USER_VARS },
          '. The release note names web containers only; it does not mention server containers.',
        ],
        [
          'In practice this covers the most common country rules: firing a market-specific conversion tag only for its own country, sending a different pixel per market, or using a stricter tag setup for visitors in Europe. Until now each of these needed a lookup table fed by an outside geo service or custom code on the site. Sites that fire tags by country with a third-party geo script now get a built-in way to do it.',
        ],
      ],
      bullets: [
        ['Visitor Country: a built-in variable under Utilities that returns the ISO 3166-1 alpha-2 country code, such as US or DE.'],
        ['Visitor Region: a built-in variable that returns the ISO 3166-2 region code, such as US-CA.'],
        ['Geographic Match: a user-defined variable that returns true or false, based on whether the visitor is in the countries, regions or ready groups you pick, such as Geographic region - Europe.'],
        ['All of them work in tags, triggers, lookup tables, RegEx tables and custom JavaScript variables.'],
      ],
    },
    who: [
      ['Sites on Google Tag Manager that fire tags by market, for example a different pixel or conversion setup per country.'],
      ['Teams that run separate consent or tag rules for visitors in Europe.'],
      ['Anyone paying for or maintaining a third-party geo lookup only to feed tag triggers.'],
    ],
    steps: [
      {
        title: 'Turn on the built-in variables',
        body: [
          'In your web container open Variables, then Configure in the built-in section, and tick Visitor Country and Visitor Region under Utilities.',
        ],
      },
      {
        title: 'Create a Geographic Match variable',
        body: [
          'Under User-Defined Variables click New, pick Geographic Match and select the countries, regions or group you need, for example Europe.',
        ],
      },
      {
        title: 'Compare with your current setup in Preview',
        body: [
          'Open Preview and check that the new variables give the same answer as your existing geo script on the same visits. Switch a trigger only when they match.',
        ],
      },
      {
        title: 'Keep consent logic where it is',
        body: [
          'A location variable helps choose which tags fire. It does not replace your consent setup, so leave consent mode and your banner rules as they are.',
        ],
      },
    ],
    cover: { src: '/news/gtm-geographic-variables/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/gtm-geographic-variables/google-help-gtm-release-notes.png',
      alt: 'Google Tag Manager release notes, December 8, 2026: Geographic variables for web containers, describing Visitor Country, Visitor Region and Geographic Match',
      caption: 'Screenshot: Google Tag Manager Help, release notes, December 8, 2026, cropped to the December 8 entry.',
      width: 740,
      height: 490,
    },
    take: [
      [
        'Fewer moving parts means fewer silent tracking gaps. A third-party geo script is one more request that can fail or slow the page, and when it fails, country rules fire wrong and conversions go missing without an error anywhere.',
      ],
      [
        'Do not switch blindly. Location data can differ between providers near borders and on VPNs, so check the new variables against your current setup first. If tracking already looks off, our ',
        { label: 'conversion tracking troubleshooting guide', href: '/blog/google-ads-conversion-tracking-not-working' },
        ' walks through the usual causes, and the ',
        { label: 'attribution models guide', href: '/blog/google-ads-attribution-models-guide' },
        ' explains why clean data matters for bidding.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns where conversions suddenly drop or spend runs without conversions, so a country rule that fires wrong shows up within days, not at month end. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Which new location variables does Google Tag Manager have?", a: "Two built-in variables, Visitor Country and Visitor Region, and a user-defined variable, Geographic Match, added on December 8, 2026." },
      { q: "Do the GTM geographic variables work in server containers?", a: "The release note names web containers only and does not mention server containers." },
      { q: "What does Geographic Match return?", a: "True or false, depending on whether the visitor is in the countries, regions or ready groups you pick, such as Europe." },
    ],
    sources: [
      { label: 'Google Tag Manager Help: Release notes, December 8, 2026', href: GTM_NOTES },
      { label: 'Google Tag Manager Help: Built-in variables for web containers', href: GTM_BUILTIN },
      { label: 'Google Tag Manager Help: User-defined variable types, Geographic Match', href: GTM_USER_VARS },
    ],
  },
  {
    slug: 'italy-shopping-ads-pause-performance-max',
    title: 'Shopping ads in Italy stop on December 16, and feed-only PMax loses most',
    seoTitle: 'Italy Shopping Ads Pause: What Happens to PMax',
    dek: 'Google has no restart date for Shopping ads in Italy. Feed-only Performance Max campaigns lose the most reach, so add assets and a Search backup before the pause.',
    date: '2026-12-08',
    published: '2026-12-08T22:58:47+02:00',
    product: 'Google Ads',
    status: 'official',
    effective: '2026-12-16',
    action: true,
    kind: 'turning-off',
    summary: {
      changed: "Google removes Shopping ads in Italy by December 16, with no restart date. Feed-only Performance Max loses the most.",
      who: "Stores selling to Italy with Standard Shopping or Performance Max, plus CSS partners and local inventory ads.",
      todo: "Add assets to Performance Max and start a backup Search text campaign by December 16.",
    },
    lead: [
      'Google will temporarily remove Shopping ads in Italy by the morning of December 16, 2026, according to a notice on the ',
      { label: 'About Shopping ads page in Google Ads Help', href: GA_SHOPPING },
      '. Feed-only Performance Max campaigns lose the most reach, Google Ads Liaison Ginny Marvin said on December 8. Campaigns with full assets shift spend to other placements.',
    ],
    changed: {
      paragraphs: [
        [
          'The Italy pause covers Merchant Shopping ads, Comparison Shopping Service (CSS) Shopping ads and local inventory ads on Google Search, Google Image Search and Google Lens.',
        ],
        [
          'Google says the removal is a response to an application for an interim injunction on Shopping ads. Free listings on Google Search keep running, and Shopping ads that target other European and global markets are not affected. There is no restart date. Asked about rumours of a January 2 return, Ginny Marvin said Google has not announced a date and expects to launch a new iteration of Shopping ads in the EEA, including Italy, in January 2027 (',
          { label: 'Search Engine Land, December 8, 2026', href: SEL_ITALY_PMAX },
          ').',
        ],
        ['For Performance Max, Google drew a line between two kinds of campaigns:'],
      ],
      bullets: [
        ['Feed-only campaigns, without your own text, image or video assets, will not be able to serve Search text ads or ads on YouTube and Discover.'],
        ['Campaigns with full assets will move eligible spend to Search text ads, YouTube, Discover, Gmail and Display. Google warns that CPC and ROAS will recalibrate for a while.'],
      ],
    },
    helpGap: ["As of December 13, 2026, Google's ", { label: 'About Shopping ads page', href: GA_SHOPPING }, ' does not yet mention the Performance Max split.'],
    watchNext: [
      ['Google expects to launch a new iteration of Shopping ads in the EEA, including Italy, in January 2027, Google Ads Liaison Ginny Marvin said (', { label: 'Search Engine Land, December 8, 2026', href: SEL_ITALY_PMAX }, '). Google has announced no restart date for the current Shopping ads in Italy.'],
    ],
    who: [
      ['Stores that sell to Italy with Standard Shopping or Performance Max on a Merchant Center feed.'],
      ['Feed-only Performance Max campaigns targeting Italy: they are the most exposed.'],
      ['CSS partners and retailers with local inventory ads in Italy.'],
    ],
    steps: [
      {
        title: 'Find what targets Italy',
        body: [
          'List every Shopping and Performance Max campaign with Italy in its locations, and note how much revenue in Italy comes from Shopping placements.',
        ],
      },
      {
        title: 'Add assets to Performance Max before December 16',
        body: [
          'Give each asset group approved headlines, descriptions, images and a video. Without them a feed-only campaign has almost nowhere left to serve in Italy.',
        ],
      },
      {
        title: 'Start a Search text campaign as a backup',
        body: [
          'Google recommends companion Search text campaigns to keep coverage, with URL exclusions where Performance Max should not send traffic.',
        ],
      },
      {
        title: 'Loosen targets and watch daily',
        body: [
          'Expect CPC and ROAS to move while delivery shifts. Review budgets and ROAS targets for Italy every day in the first week after December 16.',
        ],
      },
      {
        title: 'Keep the feed clean',
        body: [
          'Free listings still show in Italy, and the feed still powers YouTube and Display ads, so keep Merchant Center products approved.',
        ],
      },
    ],
    cover: { src: '/news/italy-shopping-ads-pause-performance-max/cover.png', of: 'Search Engine Land' },
    screenshot: {
      src: '/news/italy-shopping-ads-pause-performance-max/google-help-shopping-ads-italy.png',
      alt: 'Google Ads Help page "About Shopping ads" with a notice that Merchant Shopping ads, CSS Shopping ads and local inventory ads in Italy are temporarily removed by the morning of 16 December 2026',
      caption: 'Screenshot: Google Ads Help, About Shopping ads, December 8, 2026, cropped to the title and the Italy notice.',
      width: 800,
      height: 276,
    },
    take: [
      [
        'The timing is the problem: nine days before Christmas, with no confirmed end. A feed-only Performance Max campaign was the easiest way to run products in Italy, and it is exactly the setup that loses most reach. Adding assets is a few hours of work; finding out on December 17 that spend stopped is a lost week.',
      ],
      [
        'Do not plan around a January restart. Plan around what serves today: text ads, video and Display, with the feed kept healthy for when the new EEA format arrives. If Performance Max is already shaky, start with our ',
        { label: 'Performance Max optimization guide', href: '/blog/performance-max-optimization' },
        ' and the ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags spend spikes, ROAS below target and campaigns that stop serving across all your accounts, so the first week after December 16 is easy to watch. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "When do Shopping ads stop in Italy?", a: "Google said it will temporarily remove Shopping ads in Italy by the morning of December 16, 2026. Google has not announced a restart date." },
      { q: "Are free listings affected by the Italy Shopping pause?", a: "No. Free listings on Google Search keep running, and Shopping ads for other markets are not affected." },
      { q: "What happens to feed-only Performance Max campaigns in Italy?", a: "Campaigns without your own text, image or video assets cannot serve Search text ads or ads on YouTube and Discover, so they lose the most reach." },
    ],
    credit: ['Spotted by Andrea Lombardi, answered by Google Ads Liaison Ginny Marvin, via ', { label: 'Search Engine Land', href: SEL_ITALY_PMAX }, '.'],
    sources: [
      { label: 'Google Ads Help: About Shopping ads (Italy notice), December 2026', href: GA_SHOPPING },
      { label: 'Search Engine Land: Google clarifies how Italy\'s Shopping ads suspension will impact PMax, December 8, 2026', href: SEL_ITALY_PMAX },
    ],
  },
  {
    slug: 'google-ads-text-guidelines-ai-brief',
    title: 'Google Ads will move text guidelines into AI Brief in 2027',
    seoTitle: 'Google Ads Text Guidelines Move to AI Brief',
    dek: 'Accounts with text guidelines will be upgraded to AI Brief automatically in the first half of 2027, with no way back. Save your rules and check how you manage them first.',
    date: '2026-12-08',
    published: '2026-12-08T23:26:57+02:00',
    product: 'Google Ads',
    status: 'official',
    action: true,
    kind: 'turning-off',
    when: 'First half of 2027',
    whenSort: '2027-06-30',
    summary: {
      changed: "Google Ads will move all text guidelines into AI Brief in the first half of 2027, with no way back.",
      who: "Advertisers using text guidelines in AI Max for Search or Performance Max, and teams working in Editor or the API.",
      todo: "Export your term exclusions and messaging restrictions now, then rewrite vague rules before the upgrade.",
    },
    lead: [
      'Google Ads will automatically upgrade every account that still uses text guidelines to AI Brief, targeted for the first half of 2027, according to ',
      { label: "Google's AI Brief help page", href: GA_AI_BRIEF },
      ' (checked December 8, 2026). After the upgrade you cannot switch back to text guidelines.',
    ],
    changed: {
      paragraphs: [
        [
          'Text guidelines are the beta setting in AI Max for Search and Performance Max where you list words to avoid and messaging restrictions for AI-written ads. AI Brief, powered by Gemini, replaces that setting with one free-text brief that also covers which searches you want to reach.',
        ],
        [
          'Google describes the move in two stages. Stage 1 is a voluntary closed beta: advertisers request the upgrade through their Google account team, for AI Max for Search and Performance Max campaigns without a Merchant Center feed. Stage 2 is the automated open beta in the first half of 2027, with full Google Ads Editor and API support.',
        ],
        [
          'Google also lists what happens to an upgraded account:',
        ],
      ],
      bullets: [
        ['Your term exclusions and messaging restrictions move into Messaging guidelines inside the AI Brief panel.'],
        ['The standalone Text guidelines option and Asset preview tool disappear.'],
        ['Some migrated rules can be flagged as unsupported or ambiguous. Flagged rules do not pause ads, but you must fix or remove them before you can save any edit in the panel.'],
        ['After an early upgrade, Google Ads Editor and the API reject changes to AI Brief or old text guidelines. Editor and API support is planned for the first half of 2027.'],
      ],
    },
    watchNext: [
      ['Stage 2, the automatic upgrade of all remaining accounts with active text guidelines, is targeted for the first half of 2027 (', { label: "Google's AI Brief help page", href: GA_AI_BRIEF }, ').'],
      ['Google Ads Editor and Google Ads API support for AI Brief is planned for the first half of 2027, according to the same page.'],
    ],
    api: [
      ['Google Ads Editor and the Google Ads API do not yet support AI Brief. After an upgrade, a change to AI Brief or legacy text guidelines sent through the API or Editor is rejected with an error, so manage them in the Google Ads UI (', { label: "Google's AI Brief help page", href: GA_AI_BRIEF }, ').'],
      ['Google gives no field names for AI Brief in the API yet. Support is planned for the first half of 2027.'],
    ],
    who: [
      ['Advertisers running AI Max for Search or Performance Max with text guidelines switched on.'],
      ['Agencies and teams that bulk-edit campaigns in Google Ads Editor, or push changes through the Ads API and scripts.'],
      ['Brands with strict wording rules, such as regulated claims, competitor names or price promises.'],
    ],
    steps: [
      {
        title: 'Export your current rules today',
        open: { href: 'https://ads.google.com/aw/settings', product: 'Google Ads', from: GA_TEXT_GUIDELINES },
        body: [
          'Open each campaign that uses ',
          { label: 'text guidelines', href: GA_TEXT_GUIDELINES },
          ' and copy every term exclusion and messaging restriction into a shared document. The list is your backup if a rule gets flagged or reworded after the upgrade.',
        ],
      },
      {
        title: 'Decide on an early upgrade by tool',
        body: [
          'If you work only in the Google Ads interface, an early upgrade through your account team is possible. If you rely on Editor, the API or scripts, wait for the automatic upgrade, because early accounts lose those tools for AI Brief until 2027.',
        ],
      },
      {
        title: 'Rewrite vague rules as clear ones',
        body: [
          'Google says unsupported guidelines include bidding, reporting, performance goals, time-bound offers and ad format rules. Replace a rule like "mention the spring sale until April 30" with something AI Brief accepts, such as "never use the word deal".',
        ],
      },
      {
        title: 'Fix flagged rules on the first visit',
        body: [
          'After the upgrade, open the AI Brief panel, check every rule against your backup, and edit or remove anything with an inline error before you change other settings.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-text-guidelines-ai-brief/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-text-guidelines-ai-brief/google-help-ai-brief-upgrade.png',
      alt: 'Google Ads Help page "About AI Brief in Google Ads (beta)", section "Upgrading from text guidelines to AI Brief", listing Stage 1 voluntary closed beta, Stage 2 automated open beta in the first half of 2027, and the behaviors after upgrade',
      caption: 'Screenshot: Google Ads Help, About AI Brief in Google Ads (beta), December 8, 2026, cropped to the upgrade section.',
      width: 800,
      height: 800,
    },
    take: [
      [
        'AI Brief is a bigger control than text guidelines, because the same brief also steers search matching. The risk sits in the move itself: rules you wrote for one tool get reinterpreted by another, and a flagged rule blocks every edit until you deal with it. Keep a written copy of your rules, so the check after the upgrade takes minutes.',
      ],
      [
        'Teams that live in Editor should not rush. Losing bulk edits in December or January costs more than an early look at a beta. If AI Max is new for you, start with our ',
        { label: 'Google Ads AI Max guide', href: '/blog/google-ads-ai-max' },
        ', and for the campaign side see the ',
        { label: 'Performance Max optimization guide', href: '/blog/performance-max-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags spend spikes, CPA above target and lost conversions across all your accounts, so a shift in AI Max or Performance Max after the upgrade shows up early. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "When will Google Ads move text guidelines to AI Brief?", a: "Google targets the first half of 2027 for the automatic upgrade of every account that still uses text guidelines." },
      { q: "Can I switch back to text guidelines after the AI Brief upgrade?", a: "No. Google says you cannot switch back after the upgrade." },
      { q: "Where do my word exclusions go after the upgrade?", a: "Term exclusions and messaging restrictions move into Messaging guidelines inside the AI Brief panel." },
    ],
    credit: ['Spotted by Thomas Eccel, ', { label: 'The PPC Times', href: PPCT_AI_BRIEF }, '.'],
    sources: [
      { label: 'Google Ads Help: About AI Brief in Google Ads (beta), upgrading from text guidelines', href: GA_AI_BRIEF },
      { label: 'Google Ads Help: Use text guidelines with Performance Max and Search campaigns (beta)', href: GA_TEXT_GUIDELINES },
      { label: 'The PPC Times: Google Ads AI Brief text guidelines upgrade, December 8, 2026', href: PPCT_AI_BRIEF },
    ],
  },
  {
    slug: 'search-console-branded-queries-reclassified',
    title: 'Search Console now counts fewer queries as branded from December 5',
    seoTitle: 'Search Console Branded Queries Drop After Dec 5',
    dek: 'Google tightened how Search Console classifies branded queries. Brand clicks and impressions can fall in your reports from December 5 while real Search traffic stays the same.',
    date: '2026-12-09',
    published: '2026-12-09T11:40:17+02:00',
    product: 'Search Console',
    status: 'official',
    effective: '2026-12-05',
    action: false,
    summary: {
      changed: "Search Console counts fewer queries as branded from December 5, so branded clicks can drop without any real change.",
      who: "Advertisers and agencies who report brand versus non-brand traffic or compare brand ads with organic brand clicks.",
      todo: "Nothing required. Mark December 5 in brand reports and compare weeks after it with each other.",
    },
    lead: [
      'Search Console may show fewer clicks and impressions under the branded queries filter starting December 5, 2026, according to ',
      { label: "Google's Search Console data anomalies page", href: GSC_ANOMALIES },
      '. Google says the cause is more precise branded query classification. Search itself is not affected, only how the report labels queries.',
    ],
    changed: {
      paragraphs: [
        [
          'The branded and non-branded filter in the Performance report splits your search traffic into two groups. Google defines branded queries as searches that include your brand name, your domain, or a brand-specific product or service, including common misspellings and variations. Non-branded queries are everything else.',
        ],
        [
          'Google added an entry dated December 5 to its list of known data anomalies. The note says the change is internal to Search Console. Queries that the old model counted as branded can now land in the non-branded group, so branded totals can drop and non-branded totals can rise without any change in rankings or real visits.',
        ],
        [
          'Google already warns on its ',
          { label: 'dimensions help page', href: GSC_DIMENSIONS },
          ' that some queries may be identified incorrectly as branded or non-branded, and that the labels are for information only and do not affect ranking. The December 5 update is a correction to that model.',
        ],
      ],
      bullets: [
        ['Where: Performance report for Search results, Query filter, Branded or Non-branded.'],
        ['When: data from December 5, 2026 onwards.'],
        ['What moves: clicks and impressions in the branded view can go down.'],
        ['What does not move: rankings, real traffic and data in the unfiltered report.'],
      ],
    },
    who: [
      ['Advertisers who compare brand search ads in Google Ads with organic brand clicks in Search Console.'],
      ['Agencies that send clients monthly brand versus non-brand reports, or pull the filter into Looker Studio.'],
      ['SEO and paid teams who treat non-branded growth as a sign of new audience reach.'],
    ],
    steps: [
      {
        title: 'Mark December 5 in every brand report',
        body: [
          'Add an annotation to dashboards and client decks that use the branded filter. A drop in early December can be the new classification, not lost brand demand.',
        ],
      },
      {
        title: 'Check the filter in Search Console',
        body: [
          'Open Performance, click the filter bar, choose Query and pick Branded, as described in ',
          { label: "Google's guide to the branded filter", href: GSC_BRAND_FILTER },
          '. Compare the weeks before and after December 5 with the unfiltered total next to it.',
        ],
      },
      {
        title: 'Compare like with like',
        body: [
          'Compare weeks after December 5 with each other, not with November. For year-over-year views, add a note that the split changed mid-period.',
        ],
      },
      {
        title: 'Recheck brand ads decisions',
        body: [
          'If you judge brand campaign value by how organic brand clicks react when ads pause, rerun that check on post-December 5 data before you cut or raise brand budgets.',
        ],
      },
    ],
    cover: { src: '/news/search-console-branded-queries-reclassified/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/search-console-branded-queries-reclassified/google-help-branded-queries.png',
      alt: 'Google Search Console Help page "Data anomalies in Search Console", Performance reports section, entry dated December 5, 2026 about precision improvements in branded query classification',
      caption: 'Screenshot: Google Search Console Help, Data anomalies in Search Console, December 9, 2026, cropped to the December 5 entry.',
      width: 770,
      height: 560,
    },
    take: [
      [
        'Search Console changed a label, not your traffic. The risk is a wrong budget call: someone sees organic brand clicks fall in December, decides brand demand is shrinking and moves money, or claims brand ads now carry more of the load. Both conclusions read a reporting change as a market change.',
      ],
      [
        'Brand versus non-brand splits feed decisions on brand bidding and incrementality, so a quiet shift in the split deserves a note in every report. For testing whether brand ads add real value, see our ',
        { label: 'incrementality testing guide for Google Ads', href: '/blog/incrementality-testing-google-ads' },
        ', and for reports that leadership actually reads, ',
        { label: 'what CEOs want from Google Ads reports', href: '/blog/what-ceos-want-google-ads-reports' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags spend spikes, lost conversions and campaigns with CPA above target across all your accounts, so you can tell a real brand campaign problem from a reporting change. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Why did branded clicks drop in Search Console after December 5?", a: "Google made branded query classification more precise from December 5, 2026, so some queries moved from the branded to the non-branded group." },
      { q: "Does the branded query change affect rankings or traffic?", a: "No. Google says the change is internal to Search Console and only changes how queries are labelled." },
      { q: "Which report is affected?", a: "The Performance report for Search results, when you filter queries by Branded or Non-branded." },
    ],
    credit: ['Reported by Barry Schwartz, ', { label: 'Search Engine Roundtable', href: SER_GSC_BRAND }, '.'],
    sources: [
      { label: 'Google Search Console Help: Data anomalies in Search Console, December 5, 2026 entry', href: GSC_ANOMALIES },
      { label: 'Google Search Console Help: Performance report, measuring brand awareness', href: GSC_BRAND_FILTER },
      { label: 'Search Engine Roundtable: Google Search Console improvements in branded query classification', href: SER_GSC_BRAND },
    ],
  },
  {
    slug: 'smart-bidding-learning-status-budget-changes',
    title: 'Google Ads says budget and target edits no longer trigger Learning',
    seoTitle: 'Budget and tROAS Edits No Longer Trigger Learning',
    dek: 'Google rewrote its Smart Bidding and Performance Max help pages. Budget, Target CPA, Target ROAS and targeting edits apply in the next auction, with no "Learning" status and no lost history.',
    date: '2026-12-10',
    published: '2026-12-10T17:29:12+02:00',
    product: 'Google Ads',
    status: 'official',
    action: false,
    summary: {
      changed: "Google Ads says budget, Target CPA, Target ROAS and targeting edits no longer trigger \"Learning\" status.",
      who: "Advertisers using Smart Bidding in Performance Max, Search or Shopping, and teams with rules that freeze edits.",
      todo: "Nothing required. You can move budgets when demand moves, but keep structural changes out of peak weeks.",
    },
    lead: [
      'Google Ads now says that changing a budget, Target CPA, Target ROAS or targeting never puts a campaign into "Learning" status, according to ',
      { label: "Google's About Smart Bidding learning page", href: GA_SB_LEARNING },
      ', checked on December 10, 2026. The new setting applies in the next auction and keeps your historical data. Google rewrote its Performance Max setup guide the same way.',
    ],
    changed: {
      paragraphs: [
        [
          'Google\'s help pages now split account changes into two groups. Settings changes apply right away: daily budget, Target CPA, Target ROAS, targeting such as location or audience, and creatives. Google says none of them remove historical data or trigger the "Learning" status, while structural changes still show it for up to 7 days.',
        ],
        [
          'The ',
          { label: 'Create a Performance Max campaign', href: GA_PMAX_CREATE },
          ' guide carries the same rule in its Smart Bidding learning section. Google writes that you can adjust budgets anytime to capture demand and relax a target that is too tight. One limit stays: avoid several target changes within a single conversion cycle.',
        ],
        [
          'The PPC Times, which tracks edits to Google help pages, reports that the earlier Performance Max page described a learning period of 1-2 weeks and asked advertisers to hold changes during it. One older Google page, ',
          { label: 'Optimization tips for Performance Max', href: GA_PMAX_TIPS },
          ', still advises against frequent budget changes in a new campaign\'s first 6 weeks. According to Google, the "Learning" status still appears for these reasons:',
        ],
      ],
      bullets: [
        ['New strategy: a bid strategy was created or reactivated.'],
        ['Composition change: campaigns, ad groups or keywords added to or removed from the strategy.'],
        ['Goal change: conversion goals or actions changed significantly.'],
      ],
    },
    who: [
      ['Advertisers using Smart Bidding in Performance Max, Search or Shopping.'],
      ['Stores going into the Christmas peak with budgets held flat to "protect learning".'],
      ['Agencies and in-house teams whose rules block budget or target edits for 1-2 weeks after any change.'],
    ],
    steps: [
      {
        title: 'Check the bid status, not the calendar',
        open: { href: 'https://ads.google.com/aw/campaigns', product: 'Google Ads', from: GA_PMAX_CREATE },
        body: [
          'Open the bid strategy status of the campaign and hover over "Learning" to see the reason Google gives: New strategy, Composition change or Goal change.',
        ],
      },
      {
        title: 'Move the budget on the day demand moves',
        body: [
          'Raise the daily budget when demand rises instead of waiting out a learning window. Google says budget changes take effect immediately and let campaigns scale without triggering "Learning".',
        ],
      },
      {
        title: 'Relax a target that limits serving',
        body: [
          'If a campaign barely spends because the Target ROAS is set too high or the Target CPA too low, loosen it now. Make one target change, then leave the target alone for a full conversion cycle.',
        ],
      },
      {
        title: 'Rewrite your freeze rule',
        body: [
          'Replace "no edits for 1-2 weeks" with two rules from Google\'s pages: at most one target change per conversion cycle, and judge new campaigns over 2 conversion cycles or 2 weeks, whichever is longer, allowing for conversion delay.',
        ],
      },
      {
        title: 'Keep structural changes out of peak weeks',
        body: [
          'New bid strategies, portfolio moves and conversion goal changes still trigger up to 7 days of "Learning". Schedule them for quiet weeks, not the days before a sale.',
        ],
      },
    ],
    cover: { src: '/news/smart-bidding-learning-status-budget-changes/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/smart-bidding-learning-status-budget-changes/google-help-smart-bidding-learning.png',
      alt: 'Google Ads Help page "About Smart Bidding learning": updates to budgets, ROI targets or targeting settings take effect in the next auction but never trigger "Learning" status, which lasts up to 7 days after structural changes',
      caption: 'Screenshot: Google Ads Help, About Smart Bidding learning, December 10, 2026, cropped to the top of the page.',
      width: 830,
      height: 445,
    },
    take: [
      [
        'The update removes a reason to wait, not the need for patience. Google still says Smart Bidding results settle on a new target over 1 to 2 conversion cycles.',
      ],
      [
        'The costly habit was the freeze. A store that kept its budget flat for two weeks after an edit could miss its busiest days, and a team that never loosened an over-tight Target ROAS kept the campaign starved. If a tight target is the reason Performance Max barely spends, start with ',
        { label: 'Performance Max not converting: 9 fixes', href: '/blog/performance-max-not-converting' },
        ', and for target problems see ',
        { label: 'Target ROAS underperforming after a Google update', href: '/blog/target-roas-underperforming-after-google-update' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns with ROAS below target, CPA above target and sudden spend spikes across all your accounts, so every budget or target change is checked against real numbers. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Does changing a budget put a campaign into Learning?", a: "No. Google Ads now says budget, Target CPA, Target ROAS and targeting changes never trigger the Learning status." },
      { q: "What still triggers Smart Bidding Learning?", a: "A new or reactivated bid strategy, a composition change such as adding or removing campaigns, and a significant change to conversion goals. Learning lasts up to 7 days." },
      { q: "How often can I change a Target ROAS or Target CPA?", a: "Google advises against several target changes within a single conversion cycle." },
    ],
    credit: ['Spotted by Thomas Eccel, ', { label: 'The PPC Times', href: PPCT_PMAX_LEARNING }, '.'],
    sources: [
      { label: 'Google Ads Help: About Smart Bidding learning', href: GA_SB_LEARNING },
      { label: 'Google Ads Help: Create a Performance Max campaign, Smart Bidding learning section', href: GA_PMAX_CREATE },
      { label: 'The PPC Times: Performance Max learning status and budget changes, December 10, 2026', href: PPCT_PMAX_LEARNING },
    ],
  },
  {
    slug: 'merchant-center-automatic-image-upscaling',
    title: 'Merchant Center now upscales small product images automatically',
    seoTitle: 'Merchant Center Image Upscaling: What to Do',
    dek: 'Automatic image improvements in Merchant Center now also upscale low-resolution product photos. The setting is off by default, and the 500 x 500 pixel minimum starts January 31, 2027.',
    date: '2026-12-11',
    published: '2026-12-11T17:04:38+02:00',
    product: 'Merchant Center',
    status: 'official',
    effective: '2027-01-31',
    action: true,
    summary: {
      changed: "Merchant Center can now upscale low-resolution product images. The setting is off by default and rolls out gradually.",
      who: "Stores whose feeds use small supplier, manufacturer or marketplace photos below 500 x 500 pixels.",
      todo: "Turn on automatic image improvements and replace small photos on best sellers by January 31, 2027.",
    },
    lead: [
      'Google Merchant Center can now upscale low-resolution product images, not only remove promotional overlays, according to ',
      { label: "Google's About automatic image improvements page", href: MC_AUTO_IMAGES },
      ', checked on December 11, 2026. The setting is off by default, and upscaling is rolling out gradually. From January 31, 2027, every product image must be at least 500 x 500 pixels.',
    ],
    changed: {
      paragraphs: [
        [
          'Automatic image improvements used to fix one problem: promotional text, watermarks and logos on product photos. Google\'s help page now lists a second fix. When an image is below the minimum size, Merchant Center tries to raise its resolution so it meets the requirements while keeping product details.',
        ],
        [
          'Merchant Center checks every improved image before it goes live. If an image cannot be improved without losing quality, the original stays unchanged, and Google says the process keeps the product\'s original look and adds no new scenes. Upscaling reaches accounts gradually, so image size issues should fall over time after you switch the setting on.',
        ],
        [
          'The deadline is what makes the update urgent. Google\'s ',
          { label: 'How to fix: Image too small', href: MC_IMAGE_TOO_SMALL },
          ' page says enforcement of the 500 x 500 pixel minimum begins January 31, 2027, across all product categories. Until then, the current limits apply:',
        ],
      ],
      bullets: [
        ['Apparel: at least 250 x 250 pixels.'],
        ['All other products: at least 100 x 100 pixels.'],
        ['YouTube Shopping ads on TV: at least 500 x 500 pixels already.'],
        ['Recommended for the best performance across listing formats: 1500 x 1500 pixels or larger.'],
      ],
    },
    watchNext: [
      ['Automatic upscaling is rolling out gradually. Google says image size issues decrease over time once automatic image improvements are on (', { label: 'About automatic image improvements', href: MC_AUTO_IMAGES }, ').'],
      ['Enforcement of the 500 x 500 pixel minimum begins January 31, 2027, across all product categories (', { label: 'How to fix: Image too small', href: MC_IMAGE_TOO_SMALL }, ').'],
    ],
    who: [
      ['Stores whose feeds use supplier or manufacturer photos, which often come in below 500 x 500 pixels.'],
      ['Merchants importing product data from marketplaces or old catalogues with small thumbnails.'],
      ['Agencies with multi-client accounts: sub-accounts can choose "Use same settings as main account" to follow the main account\'s choice.'],
    ],
    steps: [
      {
        title: 'Count the products at risk',
        open: { href: 'https://merchants.google.com/mc/products/diagnostics', product: 'Merchant Center', from: MC_AUTO_IMAGES },
        body: [
          'In Merchant Center open Products, then the Needs attention tab, and select "View history". Look for the warnings "Image too small for upcoming enforcement" and "Image resolution optimizations applied". Select "View fix", then "Download impacted products" for the full list.',
        ],
      },
      {
        title: 'Turn on automatic image improvements',
        open: { href: MC_ITEMS, product: 'Merchant Center', from: MC_AUTO_IMAGES },
        body: [
          'Go to Products & shop > ',
          { label: 'Products', href: MC_ITEMS },
          ', open the Automations tab, find Automatic image improvements and select View details. Switch the toggle on. In a multi-client account, set the main account first and let sub-accounts inherit it.',
        ],
      },
      {
        title: 'Replace photos on your best sellers',
        body: [
          'Google says upscaling may not resolve every disapproval. For the products that bring most of your sales, submit new images of 1500 x 1500 pixels or more in the image_link attribute. Keep the product at 75 to 90 percent of the frame, as Google recommends.',
        ],
      },
      {
        title: 'Recheck the list before January 31',
        body: [
          'Return to the Needs attention tab every week in January. If you dislike an upscaled image, upload a new one that meets the requirements, and the tab will show whether the issue is gone.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-automatic-image-upscaling/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-automatic-image-upscaling/google-help-automatic-image-improvements.png',
      alt: 'Google Merchant Center Help page "About automatic image improvements": the setting is off by default, all product images must be at least 500 x 500 pixels from January 31, 2027, and the feature removes promotional overlays and upscales low-resolution images',
      caption: 'Screenshot: Google Merchant Center Help, About automatic image improvements, December 11, 2026, cropped to the top of the page.',
      width: 840,
      height: 870,
    },
    take: [
      [
        'Automatic upscaling helps stores with thousands of small supplier images, where manual replacement before the deadline is not realistic. The risk sits on the other side of January 31. A product whose image could not be upscaled without quality loss keeps its original file and can be disapproved, which takes it out of Shopping and Performance Max with no change in the campaign itself.',
      ],
      [
        'Google also asks for a sharp original with no heavy text overlays, dense watermarks or multi-panel layouts, because the tool needs good input to work. For more on clean product data, see our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ', and if disapprovals already cut Performance Max volume, read ',
        { label: 'Performance Max not converting: 9 fixes', href: '/blog/performance-max-not-converting' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard audits Shopping and Performance Max products and flags campaigns that stopped or lost their conversions across all your accounts, so a wave of image disapprovals after January 31 shows up fast. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    spottedBy: { label: 'Thomas Eccel, The PPC Times', href: PPCT_MC_UPSCALING },
    faq: [
      { q: "Does Merchant Center upscale product images automatically?", a: "Yes, when automatic image improvements is switched on. The setting is off by default and upscaling is rolling out gradually." },
      { q: "What is the new minimum product image size?", a: "From January 31, 2027, every product image must be at least 500 x 500 pixels." },
      { q: "What happens if an image cannot be upscaled?", a: "Merchant Center keeps the original image unchanged, and the product can still be disapproved for a small image." },
    ],
    credit: ['Spotted by Thomas Eccel, ', { label: 'The PPC Times', href: PPCT_MC_UPSCALING }, '.'],
    sources: [
      { label: 'Google Merchant Center Help: About automatic image improvements', href: MC_AUTO_IMAGES },
      { label: 'Google Merchant Center Help: How to fix: Image too small', href: MC_IMAGE_TOO_SMALL },
      { label: 'The PPC Times: Merchant Center automatic image upscaling, December 10, 2026', href: PPCT_MC_UPSCALING },
    ],
  },
  {
    slug: 'merchant-center-promotion-title-rules',
    title: 'Merchant Center promotion titles must now state the minimum discount',
    seoTitle: 'Merchant Center "Up to" Promotion Titles: New Rules',
    dek: 'Google\'s promotions help page now asks for the minimum discount in the title, a code for free shipping and a minimum purchase for percentage cashback. Check holiday promotions now.',
    date: '2026-12-12',
    published: '2026-12-12T12:21:12+02:00',
    product: 'Merchant Center',
    status: 'official',
    action: true,
    inEffect: true,
    summary: {
      changed: "Merchant Center promotion titles must state the minimum discount. \"Up to\" alone stays only for eligible sitewide events.",
      who: "Stores running holiday or January promotions, free shipping without a code, cashback or first order offers.",
      todo: "Rewrite ceiling-only titles with the minimum discount and add a promo code to standalone free shipping.",
    },
    lead: [
      'Google Merchant Center no longer generally permits promotion titles that only state a ceiling, such as "Up to 50% off", according to the updated ',
      { label: "Step 2: Create a promotion help page", href: MC_CREATE_PROMO },
      ', checked on December 12, 2026. Titles now need the minimum discount. The same page adds rules for free shipping, cashback and first order promotions.',
    ],
    changed: {
      paragraphs: [
        [
          'The title rule sits under Discount range, the incentive for offers like "$15-$20 off" or "starting at $15". Google asks you to state the minimum discount floor in the title. A ceiling alone is allowed only when the promotion is submitted as an eligible sitewide event promotion.',
        ],
        [
          'Google\'s help page gives no date for the edit. The PPC Times noticed the new wording on December 10, 2026, in the middle of holiday sales, when "Up to" copy from site banners and emails is most common.',
        ],
        [
          'The Merchant API does not support the newer conditions and incentives yet, including first order, discount range and cashback, so stores that send promotions through an API should check how these offers are submitted. Three more notes now appear on the same page, next to the title rule:',
        ],
      ],
      bullets: [
        ['Free shipping must have a code, unless it is combined with another permissible promotion, for example "Free shipping + 10% off".'],
        ['Percentage cashback requires a minimum purchase condition, for both ads and free listings.'],
        ['First order promotions can show only on Shopping ads. Free listings are not supported.'],
        ['Discount range promotions cannot be mapped to specific products.'],
      ],
    },
    api: [
      ['The newer conditions (subscribe and save, first order, sign up for email, text, custom) and incentives (discount range, cashback) are not yet supported in Merchant API (', { label: 'Step 2: Create a promotion, Use the Merchant API for promotions', href: 'https://support.google.com/merchants/answer/13422393?hl=en#use_content_API' }, ').'],
      ['In Merchant API (beta), Google says you can add ', { code: 'audience' }, ' as ', { code: 'new_users' }, ' via ', { code: 'customAttributes' }, ' to create a 1st Order Promotion.'],
    ],
    who: [
      ['Stores running holiday or January sale promotions in Merchant Center, especially with titles copied from site banners.'],
      ['Merchants that offer free shipping without a promo code as a standalone promotion.'],
      ['Stores using percentage cashback or first order offers, including US merchants that pair a 1st Order Promotion with New Customer Acquisition goals in their campaigns.'],
      ['Agencies that upload promotions in bulk through a promotions data source or an API.'],
    ],
    steps: [
      {
        title: 'List active and scheduled promotions',
        open: { href: MC_PROMO_LIST, product: 'Merchant Center', from: MC_CREATE_PROMO },
        body: [
          'In Merchant Center open Marketing > ',
          { label: 'Promotions', href: MC_PROMO_LIST },
          '. Go through active and scheduled offers and note every title that starts with "Up to" or names only the top discount.',
        ],
      },
      {
        title: 'Rewrite ceiling-only titles',
        body: [
          'Put the minimum discount in the title, for example "20% to 50% off" or "starting at $15 off". Keep "Up to" only for an eligible sitewide event promotion. Google explains how to change a live offer in ',
          { label: 'Edit a promotion or change promotion status', href: MC_EDIT_PROMO },
          '.',
        ],
      },
      {
        title: 'Add a code to free shipping',
        body: [
          'A standalone free shipping promotion now needs a promo code. Add one, or combine free shipping with another permissible offer, as described in Google\'s ',
          { label: 'combined promotions policies', href: MC_COMBINED_PROMO },
          '.',
        ],
      },
      {
        title: 'Check cashback and first order offers',
        body: [
          'Give every percentage cashback promotion a minimum purchase amount. A first order promotion appears on Shopping ads only, so do not count on it for free listing traffic.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-promotion-title-rules/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-promotion-title-rules/google-help-promotion-rules.png',
      alt: 'Google Merchant Center Help page "Step 2: Create a promotion", section "Use the promotion builder tool": free shipping must have a code, titles that only state a ceiling such as "Up to 50% off" are not generally permitted, and percentage cashback requires a minimum purchase',
      caption: 'Screenshot: Google Merchant Center Help, Step 2: Create a promotion, December 12, 2026, cropped to the promotion builder incentives.',
      width: 1050,
      height: 630,
    },
    take: [
      [
        'A promotion that breaks these rules does not appear on Google. The product still shows, but without the promotion annotation, and Google\'s own page says products with promotion annotations often get more clicks and conversions. In December that annotation is part of why a shopper picks your listing over a store with the same product and price.',
      ],
      [
        'Holiday promotions are usually written once for the site and copied everywhere, so one banner phrase can break every offer in the account. Promotions sit on top of product data, so start from a clean feed: see our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ' and the wider ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard audits Shopping and Performance Max products and flags campaigns with ROAS below target across all your accounts, so a holiday promotion that stopped showing is checked against real numbers. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    spottedBy: { label: 'Thomas Eccel, The PPC Times', href: PPCT_MC_PROMO },
    faq: [
      { q: "Can a Merchant Center promotion title say \"Up to 50% off\"?", a: "Not for a standard promotion. Google says titles that only state a ceiling are not generally permitted, unless the offer is an eligible sitewide event promotion." },
      { q: "Does a free shipping promotion need a code?", a: "Yes, unless free shipping is combined with another permissible promotion, for example \"Free shipping + 10% off\"." },
      { q: "Do first order promotions show in free listings?", a: "No. Google says first order promotions are eligible for Shopping ads only." },
    ],
    credit: ['Spotted by Thomas Eccel, ', { label: 'The PPC Times', href: PPCT_MC_PROMO }, '.'],
    sources: [
      { label: 'Google Merchant Center Help: Step 2: Create a promotion', href: MC_CREATE_PROMO },
      { label: 'Google Merchant Center Help: Combined promotions policies', href: MC_COMBINED_PROMO },
      { label: 'The PPC Times: Merchant Center promotions, "Up to" titles and first order rules, December 10, 2026', href: PPCT_MC_PROMO },
    ],
  },
  {
    // Owner exception to R6 (12.12.2026): the only source is Google's mandatory email to
    // Analytics users; no public Google page lists the change yet. The text says so openly.
    slug: 'ga4-not-set-empty-string',
    title: 'Google Analytics will replace "(not set)" with an empty value in 2027',
    seoTitle: 'GA4 "(not set)" Becomes Empty: Fix API Filters',
    dek: 'Google emailed Analytics users: from early 2027, missing dimension values are stored as an empty string. Data API and Admin API filters on "(not set)" need EmptyFilter.',
    date: '2026-12-12',
    published: '2026-12-12T12:57:29+02:00',
    product: 'GA4',
    status: 'official',
    action: true,
    when: 'Early 2027',
    whenSort: '2027-03-31',
    summary: {
      changed: "Google Analytics will store an empty string instead of \"(not set)\" for missing dimension values in early 2027.",
      who: "Teams, agencies and tool developers that read GA4 data through the Data or Admin API.",
      todo: "Find filters on \"(not set)\" in your API queries and scripts and switch them to EmptyFilter.",
    },
    lead: [
      'Google Analytics will store an empty string instead of "(not set)" for missing dimension values in early 2027, according to a mandatory email Google sent to Analytics users on December 12, 2026. Filters that match the text "(not set)" through the Data or Admin API need to switch to the ',
      { label: 'EmptyFilter type', href: GA_EMPTY_FILTER },
      '.',
    ],
    changed: {
      paragraphs: [
        [
          'Google Analytics writes "(not set)" today when it receives no data for a dimension, as explained on ',
          { label: 'What the value (not set) means in your reports', href: GA_NOT_SET },
          '. After the change, the same field holds an empty string. Google gives no exact date, only "early 2027".',
        ],
        [
          'The notice arrived by email from the Google Analytics team, marked as a mandatory service announcement, with the subject "[Action Required] Google Analytics Data and Admin APIs empty field changes". On December 12, 2026, the change was not yet listed in the Data API or Admin API changelogs.',
        ],
        [
          'The EmptyFilter already exists in the Data API, so the fix can ship today. Google\'s email and API reference say:',
        ],
      ],
      bullets: [
        ['Automated reports or tools that look for the text "(not set)" to sort or filter data will stop working correctly.'],
        ['Without an update, those reports may show incorrect or empty results.'],
        ['Data API and Admin API filters that compare against "(not set)" should compare against a blank value with EmptyFilter instead.'],
        ['EmptyFilter matches both "" and "(not set)", and combined with notExpression it excludes both in one step.'],
      ],
    },
    helpGap: ["As of December 13, 2026, Google's ", { label: 'What the value (not set) means in your reports', href: GA_NOT_SET }, ' page does not yet mention this change.'],
    api: [
      ['In the Data API, a ', { code: 'Filter' }, ' that matches the text "(not set)" with ', { code: 'stringFilter' }, ' should use ', { code: 'emptyFilter' }, ' on the same ', { code: 'fieldName' }, ' instead (', { label: 'FilterExpression reference', href: GA_EMPTY_FILTER }, ').'],
      [{ code: 'EmptyFilter' }, ' has no fields and matches dimension values that are "" or "(not set)". Combine it with ', { code: 'notExpression' }, ' to exclude both from a report in one step.'],
    ],
    who: [
      ['Teams that pull GA4 data into dashboards or spreadsheets through the Google Analytics Data API.'],
      ['Agencies with client reporting scripts that filter out or relabel "(not set)" rows.'],
      ['Developers of tools that read GA4 property configuration through the Admin API.'],
    ],
    steps: [
      {
        title: 'Search your queries and code for "(not set)"',
        body: [
          'Look through API requests, scripts, SQL and spreadsheet formulas that use GA4 API data for the exact string "(not set)". Each match is a filter or a label that stops matching once the empty string arrives.',
        ],
      },
      {
        title: 'Switch those filters to EmptyFilter',
        body: [
          'In the Data API, replace a stringFilter on "(not set)" with an ',
          { label: 'emptyFilter', href: GA_EMPTY_FILTER },
          ' on the same field. To drop empty rows, wrap it in notExpression. Because the filter matches both values, the new version works before and after the switch.',
        ],
      },
      {
        title: 'Recheck labels, groups and counts',
        body: [
          'Rows that showed "(not set)" will come back blank. Update any formula, chart or lookup table that renames, groups or counts rows by that text.',
        ],
      },
      {
        title: 'Reduce (not set) values at the source',
        body: [
          'Google lists the usual causes on its (not set) help page, for example a missing session_start event when the Google tag does not fire on the Initialization trigger. Fewer empty values mean fewer rows that depend on this change.',
        ],
      },
    ],
    cover: { src: '/news/ga4-not-set-empty-string/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/ga4-not-set-empty-string/google-data-api-emptyfilter.png',
      alt: 'Google Analytics Data API reference, EmptyFilter: a filter for empty values that matches dimension values that are "" or (not set), and can be combined with notExpression to exclude them',
      caption: 'Screenshot: Google Analytics Data API reference, FilterExpression, December 12, 2026, cropped to the EmptyFilter section. The change itself was announced by email.',
      width: 770,
      height: 200,
    },
    take: [
      [
        'Reporting scripts rarely fail loudly. A filter that excluded "(not set)" will simply stop excluding anything, and a client table can gain a blank row nobody explains. Fixing it now costs one search and one filter swap, while finding it after a strange month costs a meeting.',
      ],
      [
        'Reports that feed budget decisions deserve that check first. Our guides on ',
        { label: 'what CEOs want from Google Ads reports', href: '/blog/what-ceos-want-google-ads-reports' },
        ' and ',
        { label: 'Google Ads conversion tracking that stopped working', href: '/blog/google-ads-conversion-tracking-not-working' },
        ' cover how to keep reported numbers trustworthy.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns whose conversions disappeared or whose spend jumped across all your Google Ads accounts, so a broken GA4 report is not your only warning. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "When will Google Analytics stop using \"(not set)\"?", a: "In early 2027, according to Google's email to Analytics users. Google has not given an exact date." },
      { q: "What replaces \"(not set)\" in Google Analytics?", a: "An empty string. Rows that showed \"(not set)\" will come back blank." },
      { q: "How do I filter empty values in the GA4 Data API?", a: "Use EmptyFilter. Google says it matches both \"\" and \"(not set)\", so it works before and after the change." },
    ],
    sources: [
      { label: 'Google Analytics Data API reference: FilterExpression, EmptyFilter', href: GA_EMPTY_FILTER },
      { label: 'Google Analytics Help: What the value (not set) means in your reports', href: GA_NOT_SET },
    ],
  },
  {
    slug: 'google-ads-lift-study-outcomes',
    title: 'Google Ads API now labels every Lift study with one of eight outcomes',
    seoTitle: 'Google Ads Lift Study Outcomes: 8 Verdicts Explained',
    dek: 'Google Ads API v26.3 adds a one-word outcome to Brand, Conversion, A/B and Search Lift results, each with Google\'s own advice on how to read it.',
    date: '2026-12-14',
    published: '2026-12-14T11:37:11+02:00',
    product: 'Google Ads',
    status: 'official',
    action: false,
    summary: {
      changed: "Google Ads API v26.3 labels each Lift study result with one of eight outcomes, and none of them advises cutting spend.",
      who: "Advertisers and agencies running Brand, Conversion, A/B or Search Lift studies on allowlisted accounts.",
      todo: "Nothing required. Check study length and compare any A/B winner with the holdback before acting on a result.",
    },
    lead: [
      'Google Ads API v26.3, released on December 9, 2026, gives Brand Lift, Conversion Lift, A/B + Lift and Search Lift results a one-word outcome, according to ',
      { label: "Google's LiftOutcome reference", href: API_LIFT_OUTCOME },
      '. The same page links each lift type to its own Google Ads Help article on statistical thresholds.',
    ],
    changed: {
      paragraphs: [
        [
          'Lift studies compare people who saw your ads with a holdback group that did not. Until now the API returned raw lift numbers and left the reading to you. Google Ads API v26.3 adds an outcome on top of those numbers, at the level of the whole study, an experiment arm, a keyword bundle or a single slice.',
        ],
        [
          'Google attaches "Interpretation & Guardrails" text to every outcome. For the overall study, several outcomes repeat one line: do not pause campaigns or reduce budgets. Google keeps that advice even for a study that reached its precision thresholds and found no significant positive lift.',
        ],
        [
          'Lift reporting stays in limited availability. ',
          { label: "Google's API release notes", href: API_RELEASE_NOTES },
          ' say the resources are restricted to accounts on the allowlist for each lift type. The eight outcomes are:',
        ],
      ],
      bullets: [
        ['Positive lift detected: a significant lift over the holdback group.'],
        ['A/B winner with lift: one arm won head-to-head and also beat the holdback.'],
        ['A/B winner at parity vs control: one arm won head-to-head, but neither arm drove significant extra conversions over the holdback.'],
        ['No significant lift: the study met its thresholds and found no significant positive lift.'],
        ['Not enough data: too few conversions, survey responses or searches to reach the thresholds.'],
        ['Three in-progress outcomes: still collecting data, no lift yet, or early lift emerging.'],
      ],
    },
    api: [
      [
        'Three new metrics return the ', { code: 'LiftOutcome' }, ' enum: ', { code: 'metrics.conversion_lift_outcome' }, ' for Conversion Lift and A/B + Lift queries on ', { code: 'lift_measurement_config' }, ', ', { code: 'metrics.brand_lift_outcome' }, ' for Brand Lift queries, and ', { code: 'metrics.search_lift_outcome' }, ' for Search Lift queries on ', { code: 'lift_measurement_config' }, '.',
      ],
      [
        'Brand Lift outcomes also work on ', { code: 'lift_measurement_campaign' }, ', ', { code: 'lift_measurement_age_range' }, ', ', { code: 'lift_measurement_gender' }, ', ', { code: 'lift_measurement_device' }, ' and ', { code: 'lift_measurement_video' }, '. Values: ', { code: 'POSITIVE_LIFT_DETECTED' }, ', ', { code: 'AB_WINNER_WITH_LIFT' }, ', ', { code: 'AB_WINNER_PARITY_VS_CONTROL' }, ', ', { code: 'NO_SIGNIFICANT_LIFT' }, ', ', { code: 'NOT_ENOUGH_DATA' }, ', ', { code: 'STUDY_IN_PROGRESS_WITH_LIFT' }, ', ', { code: 'STUDY_IN_PROGRESS_NO_LIFT_YET' }, ' and ', { code: 'STUDY_IN_PROGRESS_COLLECTING_DATA' }, ' (', { label: 'LiftOutcome reference', href: API_LIFT_OUTCOME }, ').',
      ],
    ],
    watchNext: [
      [
        'Google plans a live session on the December 2026 Google Ads API release, including v26.3, on December 17 at 10 AM EST on Discord and YouTube, as announced on the ',
        { label: 'Google Ads API release notes', href: API_RELEASE_NOTES },
        '.',
      ],
    ],
    who: [
      ['Advertisers whose accounts are allowlisted for Brand Lift, Conversion Lift or Search Lift, usually through a Google account representative.'],
      ['Agencies that pull Lift results into client reports through the Google Ads API.'],
      ['Teams that use Lift results to split budget between Video, Demand Gen, Performance Max and Search campaigns.'],
    ],
    steps: [
      {
        title: 'Check the study length first',
        body: [
          'For a Not enough data result, Google advises relaunching with a duration of at least twice the average conversion lag, in full-week intervals. The ',
          { label: 'Conversion Lift Help page', href: GA_CONVERSION_LIFT },
          ' adds that studies can run for 7 days, but more than 14 days is recommended.',
        ],
      },
      {
        title: 'Compare an A/B winner with the holdback',
        body: [
          'An A/B winner at parity vs control beat the other arm, yet neither arm drove significant incremental conversions. Before you scale the winning arm, Google suggests checking All Conversions and segment breakdowns for lift in specific cohorts.',
        ],
      },
      {
        title: 'Read slices with care',
        body: [
          'A single age range, device or keyword bundle marked Not enough data or No significant lift is not a reason to exclude an audience. Google says to check the overall result and other segments before moving budget away from one slice.',
        ],
      },
      {
        title: 'Fix the data before the next study',
        body: [
          'Google recommends enhanced conversions and, for campaigns targeting the EEA, advanced consent mode. In Google Ads, open Goals > Conversions > Summary > Diagnostics to see the Conversion Lift checks for web actions.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-lift-study-outcomes/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-lift-study-outcomes/google-ads-api-lift-outcome.png',
      alt: 'Google Ads API reference page LiftOutcome: enum describing the statistical outcome and interpretation guidance of a Brand Lift, Conversion Lift, A/B + Lift or Search Lift study, with the first value AB_WINNER_PARITY_VS_CONTROL and its guidance',
      caption: 'Screenshot: Google Ads API reference, LiftOutcome, December 14, 2026, cropped to the page header and the first outcome.',
      width: 790,
      height: 700,
    },
    take: [
      [
        'A one-word outcome is easy to paste into a client report and easy to misread. A study shorter than the conversion lag can come back as Not enough data, and a team that reads it as "Video does nothing" may cut a channel that works. The opposite mistake costs money too: scaling an A/B winner at parity buys a better arm, not extra sales.',
      ],
      [
        'Google wrote the reading guide, and Google also sells the media, so weigh every outcome against your own margins and conversion data. Our guides on ',
        { label: 'incrementality testing in Google Ads', href: '/blog/incrementality-testing-google-ads' },
        ' and ',
        { label: 'Google Ads experiments', href: '/blog/google-ads-experiments' },
        ' explain how to set up tests whose result you can act on.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns whose conversions disappeared, whose spend jumped or whose ROAS fell below target across all your Google Ads accounts, so you have a signal between Lift studies. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "What does \"no significant lift\" mean in a Google Ads Lift study?", a: "The study met its precision thresholds and found no statistically significant positive lift. Google still advises not to pause campaigns or reduce budgets based on that result." },
      { q: "How long should a Conversion Lift study run?", a: "Google recommends more than 14 days, and at least twice the average conversion lag in full weeks when relaunching a study that lacked data." },
      { q: "Who can see Lift outcomes in the Google Ads API?", a: "Only accounts on the allowlist for each lift type. Google lists Lift reporting as limited availability." },
    ],
    credit: ['Reported by ', { label: 'PPC Land', href: PPCLAND_LIFT }, '.'],
    sources: [
      { label: 'Google Ads API reference: LiftOutcome (v26)', href: API_LIFT_OUTCOME },
      { label: 'Google Ads API release notes: v26.3, December 9, 2026', href: API_RELEASE_NOTES },
      { label: 'Google Ads Help: Set up Conversion Lift based on users', href: GA_CONVERSION_LIFT },
      { label: 'PPC Land: report on Google\'s Lift study outcomes', href: PPCLAND_LIFT },
    ],
  },
  {
    slug: 'merchant-center-woocommerce-one-way-sync',
    title: 'Merchant Center says WooCommerce product edits belong in the store',
    seoTitle: 'WooCommerce and Merchant Center: Edit Products in the Store',
    dek: 'Google now tells WooCommerce stores to manage synced products in WooCommerce, because edits made in Merchant Center can be overwritten by the plugin.',
    date: '2026-12-16',
    published: '2026-12-16T11:36:31+02:00',
    product: 'Merchant Center',
    status: 'official',
    inEffect: true,
    action: true,
    summary: {
      changed: "Merchant Center Help now calls WooCommerce the single source of truth and advises against editing synced products in Merchant Center.",
      who: "Stores that sync WooCommerce products through the Google for WooCommerce plugin, and teams that patch those products in Merchant Center.",
      todo: "Move manual Merchant Center edits of synced products into WooCommerce, then review your connections in Access and services.",
    },
    lead: [
      'Google rewrote its Merchant Center Help page ',
      { label: 'Connect Merchant Center to a third-party app', href: MC_THIRD_PARTY },
      ', and Search Engine Roundtable reported the update on December 15, 2026. The new WooCommerce section says changes made in WooCommerce typically reach Merchant Center within 24 to 48 hours.',
    ],
    changed: {
      paragraphs: [
        [
          'Google now describes the Google for WooCommerce plugin as a one-way synchronization tool. Product data flows from WooCommerce to Merchant Center, never back, and WooCommerce is treated as the single source of truth for the catalog. Google recommends managing all store-synced product data directly in WooCommerce.',
        ],
        [
          'The page also names the risk. A manual edit to a WooCommerce-synced product inside Merchant Center, or an override through a non-automatic method, can cause data discrepancies. Google warns that such edits may be overwritten during the next scheduled or incremental sync from the plugin.',
        ],
        [
          'Connection rules are spelled out by platform. For WooCommerce, PrestaShop and BigCommerce, you start the connection from your platform by installing the official Google integration plugin. Google services, PayPal and the Google & YouTube app for Shopify are connected from the Discover services tab in Merchant Center instead.',
        ],
      ],
      bullets: [
        ['A connected store appears on the Connected services tab under Settings > Access and services.'],
        ['A new section explains how to check a connection, approve a pending request and remove access.'],
        ['Google advises removing a connection when a third-party partnership ends, because your data may still be available to that third party.'],
        ['Some connections, such as providers that manage UCP services, can only be removed on the provider\'s platform.'],
      ],
    },
    who: [
      ['Stores that send products to Merchant Center through the Google for WooCommerce plugin.'],
      ['Teams and agencies that fix titles, prices or images of synced products by hand in Merchant Center instead of in the store.'],
      ['Merchants on PrestaShop or BigCommerce, and anyone who has given access to an agency, app or service provider in the past.'],
    ],
    steps: [
      {
        title: 'Check how your store is connected',
        open: { href: MC_ACCESS, product: 'Merchant Center', from: MC_THIRD_PARTY },
        body: [
          'In Merchant Center open Settings > Access and services and go to the Connected services tab. Select the WooCommerce app to open its details panel and confirm the status and connection details.',
        ],
      },
      {
        title: 'List the hand edits made in Merchant Center',
        body: [
          'Ask whoever manages the account which synced products were changed directly in Merchant Center or overridden in another non-automatic way. Write down the product, the field and the value you want to keep.',
        ],
      },
      {
        title: 'Move every fix into WooCommerce',
        body: [
          'Make the same change on the product in WooCommerce, so the plugin sends the value you want. Allow 24 to 48 hours, then open the product in Merchant Center and confirm the value came through from the store.',
        ],
      },
      {
        title: 'Clean up pending and old connections',
        body: [
          'On the Connected services tab, an app with a Needs your approval badge waits for you: select Review under Pending services, then Accept or Decline. For a partner you no longer work with, select Remove access and confirm.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-woocommerce-one-way-sync/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-woocommerce-one-way-sync/google-help-woocommerce-sync.png',
      alt: 'Google Merchant Center Help page "Connect Merchant Center to a third-party app" with the WooCommerce section: one-way sync, manage synced products in WooCommerce within 24 to 48 hours, and avoid editing WooCommerce-synced products in Merchant Center',
      caption: 'Screenshot: Google Merchant Center Help, December 16, 2026, cropped to the page title and the WooCommerce section.',
      width: 790,
      height: 945,
    },
    take: [
      [
        'A fix made in the wrong place does not stay fixed. A store corrects a price or a title in Merchant Center, the plugin syncs again, and the old value comes back with no warning. Any problem the edit was meant to solve, from a mismatch with the landing page to a weak title, returns while the team believes it is closed.',
      ],
      [
        'Old connections carry a quieter risk. Google says data may remain available to a third party until you remove its access, so an agency or app you stopped using years ago can still be linked. For product data that sells, start with our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ' and the ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard audits Shopping and Performance Max products and flags campaigns with ROAS below target, so a product fix that reverted after a sync shows up in your numbers. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Can I edit WooCommerce products directly in Merchant Center?", a: "Google advises against it. Manual edits to WooCommerce-synced products in Merchant Center can cause data discrepancies and may be overwritten at the next sync from the plugin." },
      { q: "How long do WooCommerce changes take to reach Merchant Center?", a: "Typically 24 to 48 hours, according to Google's Merchant Center Help." },
      { q: "Where do I see my WooCommerce connection in Merchant Center?", a: "In Settings > Access and services, on the Connected services tab." },
    ],
    credit: ['Reported by Barry Schwartz, ', { label: 'Search Engine Roundtable', href: SER_MC_WOO }, '.'],
    sources: [
      { label: 'Google Merchant Center Help: Connect Merchant Center to a third-party app', href: MC_THIRD_PARTY },
      { label: 'Search Engine Roundtable: report on the updated Merchant Center help page', href: SER_MC_WOO },
    ],
  },
  {
    slug: 'merchant-center-universal-cart-utm-content',
    title: 'Merchant Center auto-tagging now marks Universal Cart clicks with a UTM tag',
    seoTitle: 'Merchant Center Tags Universal Cart Clicks With utm_content',
    dek: 'With auto-tagging on, Google adds utm_content=universal_cart to Universal Cart product links, so stores can split that traffic in their own analytics.',
    date: '2026-12-18',
    published: '2026-12-18T11:36:05+02:00',
    product: 'Merchant Center',
    status: 'official',
    inEffect: true,
    action: true,
    summary: {
      changed: "Merchant Center auto-tagging now appends utm_content=universal_cart to Universal Cart product links.",
      who: "Stores whose products show in Universal Cart, which Google is rolling out in the U.S., and teams that report on store traffic.",
      todo: "Confirm auto-tagging is on, test a landing page with the parameter, then build a universal_cart filter in your reports.",
    },
    lead: [
      'Google updated its Merchant Center Help page ',
      { label: 'About auto-tagging', href: MC_AUTO_TAGGING },
      ', and The PPC Times spotted the new text on December 16, 2026. The page gives a sample final URL for a Universal Cart click: www.example.com/?utm_content=universal_cart.',
    ],
    changed: {
      paragraphs: [
        [
          'Auto-tagging in Merchant Center already added a parameter called srsltid to clicks from Google Search to your store. When auto-tagging is turned on, Google now also appends utm_content=universal_cart to Universal Cart product links. Google says the purpose is to let you identify Universal Cart traffic in your own analytics or BI tools.',
        ],
        [
          'Google also notes what you do not need for that filter. Neither Google Analytics 4 nor a Merchant Center key event source is required to filter utm_content=universal_cart traffic. Full key event tracking for free listings still needs auto-tagging plus a key event source, so the two setups are separate.',
        ],
        [
          'Universal Cart is the shopping cart Google introduced in its ',
          { label: 'Universal Cart announcement', href: BLOG_UNIVERSAL_CART },
          '. Shoppers add products from several merchants while browsing Search or chatting with Gemini, then check out with Google Pay or move the items to the merchant\'s site. Google wrote that the cart is rolling out across Search and the Gemini app in the U.S., with YouTube and Gmail to follow.',
        ],
      ],
      bullets: [
        ['Auto-tagging is on by default for new Merchant Center accounts.'],
        ['The Help page gives no start date for the new tag.'],
        ['Google\'s page does not say what happens when a product link already carries its own utm_content value.'],
      ],
    },
    who: [
      ['Stores in the U.S. whose products can appear in Universal Cart on Search or in the Gemini app.'],
      ['Merchant Center accounts where someone turned auto-tagging off, for example after a landing page error.'],
      ['Analysts who report on store traffic in a tool other than GA4, or who already use utm_content on product links.'],
    ],
    steps: [
      {
        title: 'Confirm auto-tagging is on',
        open: { href: MC_HOME, product: 'Merchant Center', from: MC_AUTO_TAGGING },
        body: [
          'In Merchant Center click Settings in the left menu, select General and open the Key event setup tab. Check the Auto-tagging switch. Without it, Universal Cart clicks reach your store with no universal_cart tag at all.',
        ],
      },
      {
        title: 'Test a landing page with the parameter',
        body: [
          'Open one of your product pages with ?utm_content=universal_cart added to the URL. Google warns that a small share of websites refuse unknown URL parameters and show an error page. If yours does, ask your developer to allow arbitrary parameters before you rely on the tag.',
        ],
      },
      {
        title: 'Check redirects keep the parameters',
        body: [
          'If product URLs redirect, follow one to the final page and confirm the parameters survive. Google says the GCLID must reach the final landing page to track key events, and a redirect that strips the query string drops the UTM tag too.',
        ],
      },
      {
        title: 'Build a universal_cart segment in your reports',
        body: [
          'In your analytics or BI tool, add a filter or segment where utm_content equals universal_cart. Keep it next to your existing Merchant Center traffic, so you can compare sessions, orders and revenue from Universal Cart with other Google traffic.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-universal-cart-utm-content/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-universal-cart-utm-content/google-help-auto-tagging-universal-cart.png',
      alt: 'Google Merchant Center Help page "About auto-tagging" with the Why use it and How it works sections: Google appends utm_content=universal_cart to Universal Cart product links when auto-tagging is on',
      caption: 'Screenshot: Google Merchant Center Help, December 18, 2026, cropped to the page title, Why use it and How it works.',
      width: 800,
      height: 1060,
    },
    take: [
      [
        'Universal Cart moves part of the shopping journey onto Google\'s own surfaces, and orders from it can look like ordinary Google traffic in your reports. Without the tag, a store cannot tell whether a cart built in Gemini brought new buyers or simply took sales that free listings or Shopping ads would have made anyway. Budget and feed decisions then rest on a blended number.',
      ],
      [
        'A broken tag costs data quietly: an account with auto-tagging off, or a redirect that drops parameters, records nothing and raises no alert. Before you judge Universal Cart, make sure the basics are sound with our guide to ',
        { label: 'fixing Google Ads conversion tracking', href: '/blog/google-ads-conversion-tracking-not-working' },
        ' and the ',
        { label: 'Google Shopping optimization checklist', href: '/blog/google-shopping-optimization' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags Shopping and Performance Max campaigns whose conversions suddenly disappear or whose ROAS falls below target, so a tracking gap after this change shows up fast. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "Does Merchant Center add a UTM tag to Universal Cart clicks?", a: "Yes, when auto-tagging is turned on. Google appends utm_content=universal_cart to Universal Cart product links." },
      { q: "Do I need GA4 to see Universal Cart traffic?", a: "No. Google says you can filter utm_content=universal_cart traffic in your own analytics or BI tools without Google Analytics 4 or a Merchant Center key event source." },
      { q: "Where do I turn on auto-tagging in Merchant Center?", a: "In Settings > General, on the Key event setup tab, using the Auto-tagging switch." },
    ],
    credit: ['Spotted by Thomas Eccel, ', { label: 'The PPC Times', href: PPCT_UNIVERSAL_CART }, '.'],
    sources: [
      { label: 'Google Merchant Center Help: About auto-tagging', href: MC_AUTO_TAGGING },
      { label: 'Google blog: Introducing the Universal Cart', href: BLOG_UNIVERSAL_CART },
      { label: 'The PPC Times: report on the Universal Cart UTM tag', href: PPCT_UNIVERSAL_CART },
    ],
  },
  {
    slug: 'google-ads-commerce-audiences-policy',
    title: 'Google Ads makes Commerce Audiences a standalone policy on January 18',
    seoTitle: 'Google Ads Commerce Audiences Policy From January 18, 2027',
    dek: "Ads that use an audience shared by a retailer or marketplace must send people to that partner's domain, now under one Google Ads and DV360 policy.",
    date: '2026-12-21',
    published: '2026-12-21T11:36:40+02:00',
    product: 'Google Ads',
    status: 'official',
    effective: '2027-01-18',
    action: true,
    summary: {
      changed: "Google turns the Commerce Audiences domain rule into a standalone Google Ads and Display & Video 360 policy on January 18, 2027.",
      who: "Brands and sellers that target audiences shared by retailers or marketplaces, and the commerce partners that share them.",
      todo: "Find every campaign using a Shared segment and confirm it sends clicks to the partner's approved domain by January 18.",
    },
    lead: [
      'Google posted an ',
      { label: 'update to its Commerce Audiences policy', href: GA_COMMERCE_POLICY },
      ' in the Advertising Policies Help Center on December 18, 2026. Google says advertisers already in the program are not expected to change their active campaigns, but asks them to review the full policy before it takes effect.',
    ],
    changed: {
      paragraphs: [
        [
          'Commerce Audiences lets a commerce partner, such as a retailer or a marketplace, share its first-party data segments with the brands and sellers whose products it sells. The brand then targets those segments in its own Google Ads campaigns. Google explains the setup on its help page ',
          { label: 'About commerce audience sharing through Google Ads', href: GA_COMMERCE_SHARING },
          '.',
        ],
        [
          "The core rule stays the same. All ads served on Google's owned and operated inventory with commerce audiences must send users to that commerce partner's domains. Until now the rule lived in the program requirements; from January 18, 2027, it becomes a standalone policy for Google Ads and Display & Video 360. Google adds that the policy clarifies eligibility for new advertisers that sell through commerce partners.",
        ],
        [
          "Google's program page gives more detail on the domain. When a commerce partner invites a brand to link to its advertising data sharing account, the partner can specify the approved domain for shared audiences. A brand may combine a shared audience with its own first-party data, but every campaign using a shared audience must still direct traffic back to that approved domain.",
        ],
      ],
      bullets: [
        ['Commerce Audiences are not available in the European Economic Area, Switzerland or the United Kingdom.'],
        ['Shared audiences work only with eligible commerce media network campaigns.'],
        ['Accepting a data sharing link creates new conversion actions, such as a purchase reported by the partner.'],
      ],
    },
    who: [
      ['Brands and sellers that run commerce media campaigns in Google Ads with audiences shared by a retailer or marketplace.'],
      ['Retailers and marketplaces that share first-party segments with their advertising partners through Google Ads or Display & Video 360.'],
      ['New advertisers planning to join the program in 2027, since the policy spells out who is eligible.'],
    ],
    steps: [
      {
        title: 'Find segments with a Shared badge',
        open: { href: GA_AUDIENCE_MANAGER, product: 'Google Ads', from: GA_COMMERCE_SHARING },
        body: [
          'In Google Ads open Tools > Audience Manager and scan the list for segments with a "Shared" badge under the name. Hover over each badge to see which commerce partner shares it.',
        ],
      },
      {
        title: 'Check which campaigns use them',
        body: [
          "For every shared segment, note the campaigns and ad groups it is added to. A shared segment inside a campaign that sends clicks to your own store breaks the domain rule.",
        ],
      },
      {
        title: 'Compare final URLs with the approved domain',
        body: [
          'Open the ads in those campaigns and read the final URLs. Every click must land on the domain the commerce partner approved when it invited you to link accounts. If you are unsure which domain that is, ask the partner before January 18.',
        ],
      },
      {
        title: 'Confirm the links in Data Manager',
        open: { href: GA_DATA_MANAGER, product: 'Google Ads', from: GA_COMMERCE_SHARING },
        body: [
          "Go to Tools > Data Manager and, under Connected Products, check that the Advertising partners and Google Merchant Center entries are actively linked to the commerce partner's accounts. Google lists both links as a requirement for using shared audiences.",
        ],
      },
    ],
    cover: { src: '/news/google-ads-commerce-audiences-policy/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-commerce-audiences-policy/google-help-commerce-audiences-policy.png',
      alt: 'Google Advertising Policies Help page "Update to our Commerce Audiences policy (December 2026)": from January 18, 2027, ads using commerce audiences on Google-owned inventory must direct users to the commerce partner\'s domains',
      caption: 'Screenshot: Google Advertising Policies Help, December 21, 2026, cropped to the title and the first two paragraphs.',
      width: 800,
      height: 560,
    },
    take: [
      [
        "A rule buried in program requirements is easy to miss. A standalone policy sits in the Advertising Policies Help Center next to every other Google Ads policy. Ignoring it means paying for clicks bought with a retailer's data that land on your own site, plus a compliance problem in the account.",
      ],
      [
        'Shared segments also bring partner purchase data into your conversion settings, since accepting a data sharing link creates new conversion actions. Check which goals your Smart Bidding campaigns optimize toward with our ',
        { label: 'guide to Google Ads Smart Bidding strategies', href: '/blog/google-ads-smart-bidding-strategies' },
        ', and if retail sales look wrong in reports, start with ',
        { label: 'fixing Google Ads conversion tracking', href: '/blog/google-ads-conversion-tracking-not-working' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns whose spend jumps or whose conversions suddenly disappear across all your accounts, so a commerce media campaign that changes after January 18 shows up fast. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: "When does the Google Ads Commerce Audiences policy take effect?", a: "On January 18, 2027, according to the update Google posted in its Advertising Policies Help Center on December 18, 2026." },
      { q: "Where must ads using commerce audiences send users?", a: "To the commerce partner's domains. Google says all ads on its owned and operated inventory that use commerce audiences must direct users there." },
      { q: "Is Commerce Audiences available in the EU or the UK?", a: "No. Google says Commerce Audiences are not available in the European Economic Area, Switzerland and the United Kingdom." },
    ],
    credit: ['Reported by ', { label: 'PPC News Feed', href: PPCNF_COMMERCE }, '.'],
    sources: [
      { label: 'Google Advertising Policies Help: Update to our Commerce Audiences policy (December 2026)', href: GA_COMMERCE_POLICY },
      { label: 'Google Ads Help: About commerce audience sharing through Google Ads', href: GA_COMMERCE_SHARING },
      { label: 'PPC News Feed: report on the Commerce Audiences policy update', href: PPCNF_COMMERCE },
    ],
  },
  {
    slug: 'google-ads-smart-campaigns-performance-max',
    title: 'Google Ads now sends new Smart campaign setups to Performance Max',
    seoTitle: 'Google Ads Smart Campaigns Upgraded to Performance Max',
    dek: 'Existing Smart campaigns can still be managed as before, while Google Ads Help points every new campaign to Performance Max setup.',
    date: '2026-12-23',
    published: '2026-12-23T14:10:31+02:00',
    product: 'Google Ads',
    status: 'official',
    action: true,
    summary: {
      changed: 'Google Ads Help now says Smart campaigns have been upgraded to Performance Max and points new campaigns to Performance Max setup.',
      who: 'Small businesses and agencies that run Smart campaigns or planned to launch new ones for local clients.',
      todo: 'Build new campaigns in Performance Max, and first confirm calls, forms and direction clicks count as conversions.',
    },
    lead: [
      'Google added a note to its ',
      { label: 'About Smart campaigns benefits and features', href: GA_SMART_FEATURES },
      ' help page, live on December 23, 2026, saying Smart campaigns "have been upgraded to Performance Max." The same note now opens ',
      { label: 'How Smart campaigns work', href: GA_SMART_HOW },
      ', so both main guides for the campaign type carry it.',
    ],
    changed: {
      paragraphs: [
        [
          'Google Ads Help keeps its Smart campaign guides online, but each now starts with the same short note. Advertisers with an existing Smart campaign "can still manage it using these instructions." For new campaigns, the note links to ',
          { label: 'Create a Performance Max campaign', href: GA_PMAX_CREATE_10724896 },
          ' instead of the Smart campaign signup.',
        ],
        [
          'Google describes Smart campaigns as a campaign type that shows ads on Google Search, Google Maps, YouTube and partner websites, aimed at a goal such as customer calls, visits to your location, or website sales and leads. The Smart campaign dashboard reports calls and location actions, meaning clicks on your Maps pin or requests for directions.',
        ],
        [
          'Performance Max works on different inputs. Google says Performance Max automates bidding, budget, audiences and creatives, and that Google AI maximizes the conversion events and conversion value you track. You can create a campaign without conversion tracking, but Google warns that its spend may be limited.',
        ],
      ],
      bullets: [
        ['Existing Smart campaigns can still be managed with the current help instructions.'],
        ['In campaign creation, Performance Max appears when the objective is Sales, Leads, or Local store visits and promotions.'],
      ],
    },
    who: [
      ['Local businesses that run Smart campaigns for calls, store visits or leads and plan to launch another campaign.'],
      ['Agencies and freelancers who set up Smart campaigns for small clients and now need a different setup routine for new accounts.'],
    ],
    steps: [
      {
        title: 'List your Smart campaigns',
        open: { href: GA_CAMPAIGNS, product: 'Google Ads', from: GA_PMAX_CREATE_10724896 },
        body: [
          'In Google Ads open Campaigns and filter by campaign type to find every Smart campaign, with its goal and budget.',
        ],
      },
      {
        title: 'Turn calls, forms and directions into conversion actions',
        body: [
          'Before you build a Performance Max campaign, open the list of conversion actions in Google Ads. Phone calls, lead or contact form submissions, and directions or store visits each need a conversion action, because Google asks you to add the relevant conversion actions as goals to the campaign.',
        ],
      },
      {
        title: 'Pick the objective in campaign creation',
        body: [
          "Click New campaign and choose Sales, Leads, or Local store visits and promotions to see Performance Max as a campaign type. If the option does not appear, Google suggests Create a campaign without a goal's guidance, which shows every campaign type.",
        ],
      },
      {
        title: 'Check the Business Profile link and brand assets',
        body: [
          'If you use location assets, confirm that your Google Business Profile is linked and the locations are approved. Add the business name and logo to brand guidelines, where Performance Max now manages them, using your verified legal name or domain.',
        ],
      },
      {
        title: 'Judge the new campaign after two weeks',
        body: [
          'Expect 24 to 48 hours before data fills in and a Learning status for up to 7 days. Google advises evaluating over 2 conversion cycles or 2 weeks, whichever is longer, before you compare results with the old Smart campaign.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-smart-campaigns-performance-max/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-smart-campaigns-performance-max/google-help-smart-campaigns-pmax.png',
      alt: 'Google Ads Help page "About Smart campaigns benefits and features" with a note that Smart campaigns have been upgraded to Performance Max and new campaigns should use Performance Max',
      caption: 'Screenshot: Google Ads Help, December 23, 2026, cropped to the title, the note and the first paragraphs.',
      width: 800,
      height: 400,
    },
    take: [
      [
        'Smart campaigns counted calls and Maps actions in their own dashboard, so many small accounts never created conversion actions. A Performance Max campaign launched on such an account can only optimize toward the conversion actions it is given, and Google says spend may be limited without tracking. Clicks keep costing money while the phone calls that pay the bills stay unmeasured.',
      ],
      [
        'If conversion numbers look wrong after the switch, start with our ',
        { label: 'guide to fixing Google Ads conversion tracking', href: '/blog/google-ads-conversion-tracking-not-working' },
        ', and read ',
        { label: 'why Performance Max is not converting', href: '/blog/performance-max-not-converting' },
        ' before you judge the first weeks.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns that spend without conversions and campaigns whose conversions suddenly disappear, so a new Performance Max campaign with broken call tracking shows up within days. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: 'Can I still run my existing Smart campaign?', a: 'Yes. Google Ads Help says that if you have an existing Smart campaign, you can still manage it using the current instructions.' },
      { q: 'What should I use for a new campaign instead of a Smart campaign?', a: 'Performance Max. The note on the Smart campaign help pages sends new campaigns to the guide Create a Performance Max campaign.' },
      { q: 'Does Performance Max need conversion tracking?', a: 'Google recommends it. You can create a Performance Max campaign without conversion tracking, but Google says its spend may be limited.' },
    ],
    spottedBy: { label: 'Hana Kobzová, PPC News Feed', href: PPCNF_SMART_PMAX },
    credit: ['Spotted by Hana Kobzová, ', { label: 'PPC News Feed', href: PPCNF_SMART_PMAX }, '.'],
    sources: [
      { label: 'Google Ads Help: About Smart campaigns benefits and features', href: GA_SMART_FEATURES },
      { label: 'Google Ads Help: How Smart campaigns work', href: GA_SMART_HOW },
      { label: 'Google Ads Help: Create a Performance Max campaign', href: GA_PMAX_CREATE_10724896 },
      { label: 'PPC News Feed: report on Smart campaigns and Performance Max', href: PPCNF_SMART_PMAX },
    ],
  },
  {
    slug: 'google-ads-ai-campaign-translation-32-languages',
    title: 'Google Ads AI campaign translation tool now covers 32 languages',
    seoTitle: 'Google Ads AI Translation Tool Now Supports 32 Languages',
    dek: 'The beta tool turns an English (US) Search campaign into a paused copy in Polish, Japanese, Arabic and 29 other languages.',
    date: '2026-12-25',
    published: '2026-12-25T11:37:07+02:00',
    product: 'Google Ads',
    status: 'official',
    action: false,
    summary: {
      changed: 'Google Ads Help now lists 32 target languages for the AI campaign translation tool, a beta for Search campaigns.',
      who: 'Advertisers with English (US) Search campaigns who want to reach new countries or speakers of other languages.',
      todo: 'Nothing required. Before publishing a translated campaign, read the back-translation and reset the copied budget.',
    },
    lead: [
      'Google rewrote its help page ',
      { label: 'About the AI campaign translation tool for Search campaigns (beta)', href: GA_AI_TRANSLATION },
      ', first reported on December 23, 2026, and the page now lists 32 target languages. The tool never edits your original campaign: each translation becomes a brand new, independent Search campaign.',
    ],
    changed: {
      paragraphs: [
        [
          'Google Ads Help describes the tool as a way to translate entire Search campaigns for new languages and locations with generative AI, instead of manual translation and spreadsheet uploads. The source campaign must be in English (US), and only Search campaigns are supported.',
        ],
        [
          'The translation covers headlines, descriptions, sitelinks, callouts and keywords. For images with text overlays, Google AI can remove the text and add the translated message as supplemental text assets. Landing pages are handled either by a JavaScript snippet that translates the page when someone clicks the ad, or by a bulk find-and-replace rule for your URLs.',
        ],
        [
          'Budgets and bids are copied exactly, with no currency conversion. Google gives the example of a $100 USD budget that stays a $100 USD budget in the translated campaign. By default the new campaign is published in a Paused state.',
        ],
      ],
      bullets: [
        ['European targets include Polish, Czech, Romanian, Hungarian, Bulgarian, Croatian, Estonian, Latvian, Lithuanian, Danish, Finnish, Norwegian and Swedish.'],
        ['Outside Europe, the list includes Arabic, Hindi, Japanese, Korean, Thai, Indonesian, Malay, Turkish, and Simplified and Traditional Chinese.'],
        ['Removed, draft, experimental and shadow campaigns cannot be translated, and election-verified advertisers are not eligible.'],
      ],
    },
    who: [
      ['Advertisers who run English (US) Search campaigns and want to test a new country without building the account from scratch.'],
      ['Businesses that want to reach people who speak other languages inside the markets where they already advertise.'],
      ['Agencies that translate client campaigns by hand or through spreadsheet uploads today.'],
    ],
    steps: [
      {
        title: 'Open the translation tool',
        open: { href: GA_TRANSLATION_TOOL, product: 'Google Ads', from: GA_AI_TRANSLATION },
        body: [
          'In Google Ads go to Tools and select Translation, or tick an eligible campaign in the Campaigns table and choose the translation option. Check that every asset and keyword in the source campaign is in English (US), because a campaign with unsupported languages cannot be translated.',
        ],
      },
      {
        title: 'Write global instructions first',
        body: [
          'Set the location and budget, then use the free-form instructions field before you click Translate. Google gives examples such as "Don\'t translate the brand name" and "Keep the tone formal". Add the product names and legal terms you want kept as they are.',
        ],
      },
      {
        title: 'Review with the Translation back column',
        body: [
          'The review table shows the original asset, the translated asset, a translation back into English and translation notes. Read the back-translation of every headline and keyword, and fix any line whose meaning has shifted with the inline edit pencil.',
        ],
      },
      {
        title: 'Pick a landing page strategy',
        body: [
          'Choose AI translation, which needs a code snippet on your site (the Google tag is installed once per account), or Bulk domain update, a find-and-replace rule such as example.com/en to example.com/fr. Pick the second option if you already have pages in the target language.',
        ],
      },
      {
        title: 'Reset the budget before you unpause',
        body: [
          'Keep the default Paused state when you publish. Then set the budget and bids for the new market by hand, since Google copies the original figures with no currency conversion.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-ai-campaign-translation-32-languages/cover.png', of: 'Search Engine Roundtable' },
    screenshot: {
      src: '/news/google-ads-ai-campaign-translation-32-languages/google-help-ai-campaign-translation.png',
      alt: 'Google Ads Help page "About the AI campaign translation tool for Search campaigns (beta)" with its introduction and table of contents',
      caption: 'Screenshot: Google Ads Help, December 25, 2026, cropped to the title, the introduction and the page contents.',
      width: 800,
      height: 520,
    },
    take: [
      [
        'Google copies the budget and bids figure for figure, so a translated campaign for a smaller market starts with the spend level of your main English campaign. Ads in a language nobody on the team reads can also run with a wrong keyword or an awkward headline for weeks, and every click on them is paid.',
      ],
      [
        'Before you expand, check the setup against our ',
        { label: 'Google Ads account structure guide', href: '/blog/google-ads-account-structure' },
        ', and make sure the translated pages can convert with our ',
        { label: 'landing page optimization guide', href: '/blog/landing-page-optimization-for-google-ads' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns that spend without conversions, sudden spend spikes and CPA above your target, so a translated campaign that burns budget in a new market shows up early. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: 'How many languages does the Google Ads AI campaign translation tool support?', a: 'Google Ads Help lists 32 target languages, including Polish, Czech, Japanese, Arabic and Hindi. The source campaign must be in English (US).' },
      { q: 'Does the translation tool change my original campaign?', a: 'No. Google says the tool creates a brand new, independent campaign and the original campaign is not modified.' },
      { q: 'Are budgets converted to the local currency?', a: 'No. Google copies budgets and bids exactly, with no currency conversion, and publishes the new campaign paused by default.' },
    ],
    credit: ['Reported by Barry Schwartz, ', { label: 'Search Engine Roundtable', href: SER_AI_TRANSLATION }, '.'],
    sources: [
      { label: 'Google Ads Help: About the AI campaign translation tool for Search campaigns (beta)', href: GA_AI_TRANSLATION },
      { label: 'Search Engine Roundtable: Google Ads expands AI campaign translation', href: SER_AI_TRANSLATION },
    ],
  },
  {
    slug: 'google-ads-not-a-government-website-label',
    title: 'Google Ads labels government service ads "Not a government website"',
    seoTitle: 'Google Ads "Not a Government Website" Label Explained',
    dek: 'Google adds the disclosure automatically when people appear to search for passports, visas, licenses and other government services.',
    date: '2026-12-28',
    published: '2026-12-28T11:37:21+02:00',
    product: 'Google Ads',
    status: 'official',
    inEffect: true,
    action: true,
    summary: {
      changed: 'Google automatically adds a "Not a government website" disclosure to Search ads under its Government documents and services policy.',
      who: 'Paid services for passports, visas, licenses, certificates and other government documents that are not government bodies.',
      todo: 'Check which ads fall under the policy, apply for the right certification, and watch CTR on these queries.',
    },
    lead: [
      'Google Ads Policy Help says in its ',
      { label: 'Government documents and services policy', href: GA_GOV_POLICY },
      ', checked on December 28, 2026, that Search ads in this category get an automatic "Not a government website" disclosure. Authorized, non-government providers are not spared: Google drops the disclosure only for advertisers certified as a government provider.',
    ],
    changed: {
      paragraphs: [
        [
          'The disclosure sits in the Automatic ads disclosures section of the policy. Google generates it when users appear to be searching for government documents and services, for Search ads that promote a category covered by the policy. Google says disclosures will be on all Search ad formats.',
        ],
        [
          'The category stays restricted as before. Only certified governments and authorized providers may run ads that promote direct acquisition of specific government documents and services. An authorized provider needs its domain linked from an official government website that names it as authorized, and its ads must target only the regions that match that authorization.',
        ],
        [
          'PPC News Feed reported the first sighting of the label in live Search results on December 28, 2026. Google lists the categories in scope on the same page:',
        ],
      ],
      bullets: [
        ['Passports, electronic travel visas and authorizations such as ESTA, and border entrance travel documents.'],
        ['Birth or death certificates, name or address changes, and regional ID numbers such as the US Social Security Number.'],
        ['Business identifiers, criminal background checks, driver licenses, vehicle registration and license plate numbers.'],
        ['Health and welfare benefits, unclaimed tax rebates, public road access fees, hunting or fishing licenses and residency lotteries.'],
      ],
    },
    who: [
      ['Businesses that help people apply for or renew passports, visas, driver licenses or certificates for a fee, without being a government body.'],
      ['Authorized providers with a link from a government website, since Google exempts only certified government providers from the disclosure.'],
      ['Driving schools and advertisers in excluded regions, who do not need government authorization but still have to apply for an exclusion.'],
    ],
    steps: [
      {
        title: 'Check your services against the list',
        body: [
          'Compare each landing page with the ',
          { label: 'comprehensive list of restricted government documents and services', href: GA_GOV_LIST },
          '. Note the regional exclusions under each category, for example business identifiers in France or vehicle registration in Germany.',
        ],
      },
      {
        title: 'Apply for the right certification',
        body: [
          'Use the ',
          { label: 'Government documents and services application form', href: GA_GOV_FORM },
          ' and pick one option: government provider, authorized non-government provider, regional or business exclusion, or not in scope because you do not promote government documents and services.',
        ],
      },
      {
        title: 'Finish advertiser verification',
        open: { href: GA_ADV_VERIFICATION, product: 'Google Ads', from: GA_GOV_POLICY },
        body: [
          'Check your status on the Advertiser Verification page in Google Ads. Google says the status can take 5 to 7 business days to update after you submit documents, and the certification email typically arrives within 10 to 12 business days.',
        ],
      },
      {
        title: 'Watch CTR on government queries',
        body: [
          'In the search terms report, filter for passport, visa, license and certificate queries. Compare CTR, conversion rate and cost per lead before and after December 28, so a change from the disclosure is not mistaken for a bidding problem.',
        ],
      },
      {
        title: 'Say what your service adds',
        body: [
          'State clearly in headlines and on the landing page that you are a private service, and what people get for the fee. Google reminds authorized providers that the ',
          { label: 'Misleading representation policy', href: GA_MISLEADING },
          ' still applies.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-not-a-government-website-label/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-not-a-government-website-label/google-help-government-documents.png',
      alt: 'Google Ads Policy Help page "Government documents and services": the section on applying to advertise and the Automatic ads disclosures paragraph about the "Not a government website" disclosure on all Search ad formats',
      caption: 'Screenshot: Google Ads Policy Help, December 28, 2026, cropped to "Apply to advertise" and "Automatic ads disclosures".',
      width: 780,
      height: 560,
    },
    take: [
      [
        'The label appears on exactly the queries where many searchers expect the free official form, so part of your paid clicks can disappear overnight. The clicks that remain come from people who read the warning and still chose a paid service. Lead volume and cost per lead can move in different directions, and a budget set for last month may no longer match demand.',
      ],
      [
        'Review your queries with our ',
        { label: 'Google Ads search terms report guide', href: '/blog/google-ads-search-terms-report' },
        ', and if clicks get pricier, see ',
        { label: 'what to do when cost per click is too high', href: '/blog/google-ads-cost-per-click-too-high' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags CPA above your target, sudden spend spikes and campaigns that spend without conversions, so a lead drop on government queries shows up across all your accounts. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: 'When does Google show "Not a government website" on an ad?', a: 'When users appear to be searching for government documents and services, Google adds the disclosure to Search ads that promote categories covered by its Government documents and services policy.' },
      { q: 'Do authorized providers get the label?', a: 'Yes. Google removes the disclosure only for advertisers certified as a government provider.' },
      { q: 'Which ad formats show the disclosure?', a: 'Google says the disclosure will be on all Search ad formats.' },
    ],
    credit: ['Spotted by Vojtěch Audy, ', { label: 'PPC News Feed', href: PPCNF_GOV_LABEL }, '.'],
    sources: [
      { label: 'Google Ads Policy Help: Government documents and services', href: GA_GOV_POLICY },
      { label: 'PPC News Feed: "Not a government website" label spotted in Search ads', href: PPCNF_GOV_LABEL },
    ],
  },
  {
    slug: 'merchant-center-shipping-minimum-order-value',
    title: 'Feed shipping attributes override your Merchant Center minimum order value',
    seoTitle: 'Merchant Center Shipping Overrides Minimum Order Value',
    dek: 'Products that send shipping or carrier_shipping in the feed skip the minimum order value set in your shipping settings, so they need their own minimum_order_value.',
    date: '2026-12-30',
    published: '2026-12-30T11:37:57+02:00',
    product: 'Merchant Center',
    status: 'official',
    inEffect: true,
    action: true,
    summary: {
      changed: 'Google says shipping and carrier_shipping attributes override account shipping settings, including the account minimum order value.',
      who: 'Stores with a minimum order value in Merchant Center shipping settings that also send shipping costs in the feed.',
      todo: 'Find products with shipping or carrier_shipping and add minimum_order_value to them where a minimum spend applies.',
    },
    lead: [
      'Google Merchant Center Help added a note to its ',
      { label: 'Shipping [shipping] attribute page', href: MC_SHIPPING_ATTR },
      ', checked on December 30, 2026. Feed shipping costs now cancel the account minimum order value for those products. The page gives no edit date; our earlier copy from around December 27 did not have the note.',
    ],
    changed: {
      paragraphs: [
        [
          'The new note sits under Additional guidelines. If you use the shipping or carrier shipping attribute to specify shipping costs, Google says this overrides your account-level settings, including the minimum order value set in your shipping settings. Google asks you to set the minimum order value attribute on those products when you need a minimum spend.',
        ],
        [
          'Earlier wording on the same page tied the minimum order value attribute only to products that submit the price sub-attribute of shipping. The note now names both attributes, so products that send carrier_shipping are covered too. Google repeats the rule on the ',
          { label: 'Minimum order value [minimum_order_value] page', href: MC_MOV_ATTR },
          ', in its minimum requirements: provide the attribute even if a minimum order is defined in your account settings.',
        ],
        [
          'Google\'s older guide, ',
          { label: 'Add a minimum order value', href: MC_MOV_ACCOUNT },
          ', still gives the earlier advice: set shipping costs at account level if you need a minimum order value. Google lists the attribute details on the attribute page:',
        ],
      ],
      bullets: [
        ['Country (required) and price (required), the minimum spend for orders shipped to that country.'],
        ['Service (optional), matched against the service sub-attribute of shipping, for example Standard and Express.'],
        ['Surface (optional): online, local or both. Without it, the value applies to all destinations.'],
        ['Up to 100 values per product. A value set on a product overrides the account minimum order value.'],
      ],
    },
    who: [
      ['Stores that set "No shipping below a specific order value" in Merchant Center shipping settings.'],
      ['Feeds that send shipping costs per product, which Google suggests for bulky or fragile items.'],
      ['Merchants using carrier_shipping for carrier-calculated rates alongside an account minimum spend.'],
    ],
    steps: [
      {
        title: 'Confirm your account minimum order value',
        open: { href: MC_SHIPPING_SERVICES, product: 'Merchant Center', from: MC_MOV_ACCOUNT },
        body: [
          'In Merchant Center open Shipping and returns and note each shipping service with a minimum order value, and the country it covers. Google says to set one only if you do not ship orders below that amount.',
        ],
      },
      {
        title: 'Find products that send their own shipping',
        body: [
          'Filter your feed or product list for products with a shipping or carrier_shipping value. Google says submitting the price sub-attribute of shipping makes Merchant Center ignore your account shipping services for that product.',
        ],
      },
      {
        title: 'Add minimum_order_value to those products',
        body: [
          'In a text feed use a header such as minimum_order_value(country:service:price) and a value such as US:standard:20 USD, following the format on the ',
          { label: 'attribute page', href: MC_MOV_ATTR },
          '. Keep the same number of sub-attributes as the header names, or Merchant Center shows an invalid format warning.',
        ],
      },
      {
        title: 'Match currency, price and website',
        body: [
          'Use the currency of the product price attribute. Only add the value when the product price is equal to or lower than the minimum spend, and keep it the same as your checkout, since Google checks it against your website.',
        ],
      },
    ],
    cover: { src: '/news/merchant-center-shipping-minimum-order-value/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/merchant-center-shipping-minimum-order-value/google-help-shipping-minimum-order-value.png',
      alt: 'Google Merchant Center Help page "Shipping [shipping]", section Additional guidelines: a note that the shipping and carrier_shipping attributes override account-level settings, including the minimum order value, and that the minimum order value attribute should be set',
      caption: 'Screenshot: Google Merchant Center Help, December 30, 2026, cropped to "Additional guidelines".',
      width: 830,
      height: 250,
    },
    take: [
      [
        'Google shows the minimum order value on ads and free listings so shoppers know about it before they click. When the value silently drops off a product, a shopper can click a cheap item, find a minimum spend at checkout and leave. You pay for that click, and Google notes the minimum order value exists to prevent exactly that.',
      ],
      [
        'Shopping and Performance Max campaigns can then show weaker conversion rates on low-priced products with no change in bids. Before you cut those products, rule out feed causes with our ',
        { label: 'Google Shopping feed optimization guide', href: '/blog/google-shopping-feed-optimization' },
        ' and the ',
        { label: 'Performance Max not converting checklist', href: '/blog/performance-max-not-converting' },
        '.',
      ],
    ],
    cta: [
      'Kampaio Dashboard audits Shopping and Performance Max products and flags campaigns that spend without conversions, so low-priced items losing sales at checkout show up across all your accounts. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: 'Does the shipping attribute override the Merchant Center minimum order value?', a: 'Yes. Google says the shipping and carrier_shipping attributes override account-level settings, including the minimum order value set in your shipping settings.' },
      { q: 'How do I keep a minimum order value for products with feed shipping?', a: 'Add the minimum_order_value attribute to those products, with at least the country and price sub-attributes.' },
      { q: 'When should I set minimum_order_value on a product?', a: 'Only when the product price is equal to or lower than the minimum spend, in the same currency as the product price.' },
    ],
    sources: [
      { label: 'Google Merchant Center Help: Shipping [shipping]', href: MC_SHIPPING_ATTR },
      { label: 'Google Merchant Center Help: Minimum order value [minimum_order_value]', href: MC_MOV_ATTR },
      { label: 'Google Merchant Center Help: Add a minimum order value', href: MC_MOV_ACCOUNT },
    ],
  },
  {
    slug: 'google-ads-account-pause-restricted-certification',
    title: 'Google Ads will pause accounts running restricted ads without certification',
    seoTitle: 'Google Ads Account Pausing for Missing Certification',
    dek: 'Deleting the ads will not lift the pause, only the certification does, and Google sets a January 30, 2027 deadline.',
    date: '2027-01-01',
    published: '2027-01-01T15:31:35+02:00',
    product: 'Google Ads',
    status: 'official',
    effective: '2027-01-30',
    action: true,
    summary: {
      changed: 'Google will pause whole accounts that run ads under any restricted policy without the required certification, not only online gambling.',
      who: 'Advertisers in gambling, healthcare, cryptocurrency, dating and other restricted categories without the matching certification.',
      todo: 'Find restricted ads, check which need certification, and apply or remove them by January 30, 2027.',
    },
    lead: [
      'Google Ads Policy Help posted an ',
      { label: 'Update to Google Ads Account Pausing', href: GA_PAUSE_UPDATE },
      ' on December 30, 2026. Google will begin enforcing it in January 2027, and full enforcement will roll out gradually over the following weeks, so accounts will not all be checked on the same day.',
    ],
    changed: {
      paragraphs: [
        [
          'Until now, Google paused a whole account for a missing certification only under its policy on ',
          { label: 'online gambling and gambling-promoting content', href: GA_GAMBLING_ONLINE },
          '. The update extends the same enforcement to every ',
          { label: 'restricted content and features policy', href: GA_POLICIES_RESTRICTED },
          ' that requires a certification or verification. Accounts found serving such ads without valid certification will be paused.',
        ],
        [
          'Google also spells out how a pause ends. Advertisers must apply for and receive the certification through the policy page for their industry, and deleting or editing the violating ads will not unpause the account. Once Google approves the certification, the account is unpaused, provided it meets all other policy requirements.',
        ],
        [
          'Google asks advertisers to review the update and either remove those ads or apply for the certification before January 30, 2027. The Google Ads policies overview names several restricted areas where certification is part of the rules:',
        ],
      ],
      bullets: [
        ['Gambling and games: ads run only after the advertiser receives the proper Google Ads certification.'],
        ['Healthcare and medicines: for most policies, the domain must be certified to run in allowed locations.'],
        ['Cryptocurrencies: most advertisers must be certified, for example exchanges, wallets and coin trusts.'],
        ['Dating and companionship, prediction markets and authorized use of copyrighted content, each with its own certification.'],
      ],
    },
    helpGap: [
      "As of January 1, 2027, Google's ",
      { label: 'About Google Ads account pausing', href: GA_PAUSE_ABOUT },
      ' page does not yet mention this change.',
    ],
    watchNext: [
      [
        'Google says enforcement begins in January 2027 and full enforcement rolls out gradually over the following weeks (',
        { label: 'Google Ads Policy Help', href: GA_PAUSE_UPDATE },
        ').',
      ],
    ],
    who: [
      ['Advertisers in gambling, healthcare, cryptocurrency, dating and other restricted categories that run ads without the matching Google certification.'],
      ['Agencies and MCC managers with clients in these categories. Google notes that accounts related to a paused account, for example ones using the same payment method, may be paused too.'],
      ['Stores with Merchant Center linked to Google Ads, since Google says a linked Merchant Center account may be paused along with a paused Google Ads account.'],
    ],
    steps: [
      {
        title: 'Review restricted ads in Policy Manager',
        open: { href: GA_POLICY_MANAGER, product: 'Google Ads', from: GA_POLICIES },
        body: [
          'Open Policy Manager in each account and list ads and assets with restricted policy topics. Note the policy name for each one, for example Gambling and games or Healthcare and medicines.',
        ],
      },
      {
        title: 'Match each policy to its certification',
        body: [
          'Open the page for each restricted topic from the ',
          { label: 'Google Ads policies overview', href: GA_POLICIES },
          ' and check whether your country and business type need a certification or verification. Google says some cryptocurrency businesses, such as those that only accept payment in crypto, may not need one.',
        ],
      },
      {
        title: 'Apply through the industry policy page',
        body: [
          'Submit the application from that policy page well before January 30, 2027. Google unpauses an account only after it reviews and approves the certification, so start early.',
        ],
      },
      {
        title: 'Remove ads you cannot certify',
        body: [
          'If no certification is available for your country or business, remove those ads before the deadline. Google says editing or deleting them after a pause will not unpause the account.',
        ],
      },
      {
        title: 'Watch account notifications in January',
        open: { href: GA_POLICY_ACCOUNT, product: 'Google Ads', from: GA_PAUSE_ABOUT },
        body: [
          'Google sends an in-account notification when an account is paused. Check notifications and the Advertiser Verification page in every account you manage while enforcement rolls out.',
        ],
      },
    ],
    cover: { src: '/news/google-ads-account-pause-restricted-certification/cover.png', of: 'Google documentation' },
    screenshot: {
      src: '/news/google-ads-account-pause-restricted-certification/google-help-account-pausing.png',
      alt: 'Google Advertising Policies Help page "Update to Google Ads Account Pausing": accounts serving restricted content without valid certification will be paused, deleting ads will not unpause them, enforcement begins in January 2027 and the deadline is 30 January 2027',
      caption: 'Screenshot: Google Advertising Policies Help, January 1, 2027, cropped to the policy update text.',
      width: 780,
      height: 730,
    },
    take: [
      [
        'A paused account cannot run any ads, so every campaign stops, not only the restricted ones. Google notes on its account pausing page that related accounts, new accounts you try to create and linked Merchant Center accounts may be paused as well. For a store or a lead generation business, paid traffic stays at zero until Google approves the certification.',
      ],
      [
        'Pausing and suspension are different enforcement steps, but the policy checks overlap. Our guide ',
        { label: 'Why is my Google Ads account suspended?', href: '/blog/why-is-my-google-ads-account-suspended' },
        ' explains how to read policy notices and prepare an appeal.',
      ],
    ],
    cta: [
      'Kampaio Dashboard flags campaigns that stopped serving and conversions that suddenly disappear, so a paused account shows up across all your accounts. ',
      { label: 'Open Kampaio Dashboard', href: DASHBOARD },
      ': free during early access.',
    ],
    faq: [
      { q: 'When will Google Ads start pausing accounts for missing certifications?', a: 'Google says it begins enforcing the update in January 2027, with full enforcement rolling out gradually over the following weeks.' },
      { q: 'Does deleting the restricted ads unpause the account?', a: 'No. Google says deleting or editing the violating ads will not unpause the account. You must apply for and receive the required certification.' },
      { q: 'What is the deadline to avoid an account pause?', a: 'Google asks advertisers to remove those ads or apply for the necessary certification before January 30, 2027.' },
    ],
    credit: ['Reported by Barry Schwartz, ', { label: 'Search Engine Roundtable', href: SER_ACCOUNT_PAUSE }, '.'],
    sources: [
      { label: 'Google Ads Policy Help: Update to Google Ads Account Pausing', href: GA_PAUSE_UPDATE },
      { label: 'Google Ads Policy Help: About Google Ads account pausing', href: GA_PAUSE_ABOUT },
      { label: 'Google Ads Policy Help: Google Ads policies', href: GA_POLICIES },
      { label: 'Search Engine Roundtable: Google Ads to pause accounts without required certification', href: SER_ACCOUNT_PAUSE },
    ],
  },
];

/** Exact publish time as ISO string (falls back to the date at 00:00 UTC). */
export const newsPublished = (n: NewsItem) => n.published ?? `${n.date}T00:00:00Z`;

/** dateModified: the correction time if there is one, else the publish time. */
export const newsModified = (n: NewsItem) => n.updated?.at ?? newsPublished(n);

/** "12:57" from `published` (stored in Kyiv time), or null when there is no exact time. */
export const newsPublishedTime = (n: NewsItem) => n.published?.match(/T(\d{2}:\d{2})/)?.[1] ?? null;

/** Status badge, shown only when the news is not official (owner via Koka, 12.12.2026: "как у лидеров",
 *  no OFFICIAL badge). */
export const newsStatusBadge = (n: NewsItem) =>
  n.status === 'testing' ? 'Testing' : n.status === 'spotted' ? 'Spotted in accounts' : null;

/** Action badge, only when action is true: "Action needed by Dec 16" when `effective` is after the
 *  publish day, otherwise "Action needed" (no date, or the date already passed). */
export const newsActionBadge = (n: NewsItem) => {
  if (!n.action) return null;
  if (n.effective && n.effective > n.date) {
    const d = new Date(`${n.effective}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    return `Action needed by ${d}`;
  }
  return 'Action needed';
};

export const newsBySlug = (slug: string) => newsItems.find((n) => n.slug === slug);

/** Newest first. */
// Same date: the entry added later comes first.
export const newsSorted = () =>
  newsItems
    .map((n, i) => ({ n, i }))
    .sort((a, b) => b.n.date.localeCompare(a.n.date) || b.i - a.i)
    .map((x) => x.n);

export const richText = (r: Rich) => r.map((p) => (typeof p === 'string' ? p : p.label)).join('');

export const newsWordCount = (n: NewsItem) =>
  [n.lead, ...n.changed.paragraphs, ...(n.changed.bullets ?? []), ...n.who, ...n.steps.map((s) => [s.title, ...s.body] as Rich), ...n.take, n.cta]
    .map(richText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

/** "Dec 12, 2026" for narrow screens in the /news list. */
export const formatNewsDateShort = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatNewsDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
