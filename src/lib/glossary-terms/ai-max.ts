import type { GlossaryTerm } from '../glossary-types';

const ABOUT = 'https://support.google.com/google-ads/answer/15910366';
const HOW = 'https://support.google.com/google-ads/answer/15910187';
const SETUP = 'https://support.google.com/google-ads/answer/15909989';
const FAQ = 'https://support.google.com/google-ads/answer/15913066';
const TEXT_GUIDELINES = 'https://support.google.com/google-ads/answer/16489313';
const BRAND_SETTINGS = 'https://support.google.com/google-ads/answer/13721847';
const DSA_BLOG = 'https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/';
const PMAX = 'https://support.google.com/google-ads/answer/2454022';
const LAUNCH_BLOG = 'https://blog.google/products/ads-commerce/google-ai-max-for-search-campaigns/';

const term: GlossaryTerm = {
  slug: 'ai-max',
  term: 'AI Max',
  full: 'AI Max for Search campaigns',
  aliases: ['AI Max for Search', 'AI Max'],
  short: 'Google Ads feature suite that adds AI query matching, ad text and landing pages to Search campaigns',
  seoTitle: 'What Is AI Max for Search Campaigns?',
  description:
    'AI Max for Search campaigns adds search term matching, text customization and Final URL expansion to Search. Rules, controls, mistakes and setup steps.',
  definition:
    'AI Max for Search campaigns is a Google Ads feature suite that adds search term matching, text customization and Final URL expansion to an existing Search campaign. AI Max is not a new campaign type: Google describes it as an optimization layer that finds queries beyond your keywords, writes ad text and picks landing pages from your site.',
  takeaways: [
    'AI Max lives inside Search campaigns and is on by default in new ones; you can switch it on or off per campaign.',
    'Search term matching works at the ad group level, while text customization and Final URL expansion are campaign settings, and URL expansion needs text customization.',
    'Guardrails stay: negative keywords, brand lists, URL inclusions and exclusions, locations of interest and text guidelines.',
  ],
  simple:
    'AI Max is like letting a smart shop assistant answer customers who ask for things in their own words, not only the exact phrases on your price list. The assistant also rewrites the sign in the window and walks each customer to the shelf that fits what they asked.',
  googleChange: {
    date: '2026-06-11',
    note: [
      'Google moved the automatic upgrade of Dynamic Search Ads to AI Max to February 2027, while campaigns with automatically created assets or campaign-level broad match keep upgrading from September 2026 (',
      { label: 'Google Ads & Commerce Blog, updated June 11, 2026', href: DSA_BLOG },
      '; manual upgrade steps in ',
      { label: 'Google Ads Help', href: `${SETUP}#upgrade` },
      ').',
    ],
  },
  rule: {
    title: 'What does AI Max need to work, and what are its limits?',
    paragraphs: [
      [
        'AI Max has two dependency rules. First, Google says on its ',
        { label: 'setup page', href: SETUP },
        ' that search term matching, Final URL expansion and text customization require conversion-based Smart Bidding to function effectively, and the ',
        { label: 'AI Max FAQ', href: FAQ },
        ' adds that search term matching will not work with Manual CPC. Second, Final URL expansion requires text customization, and turning text customization off switches URL expansion off too.',
      ],
      [
        'Pinned headlines are the trade-off. With both text customization and Final URL expansion on, or with URL inclusions set, Google does not respect pinned responsive search ad assets. To keep pins, leave Final URL expansion and URL inclusions off.',
      ],
      [
        'Text output is limited by ',
        { label: 'text guidelines', href: TEXT_GUIDELINES },
        ': up to 25 term exclusions per campaign (exact words or phrases, not case sensitive) and up to 40 messaging restrictions per campaign. Google labels text guidelines a beta, and guidelines also stop existing Google-generated assets that break them.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a law firm runs a Search campaign on Manual CPC with a pinned headline its compliance team requires, and a list of 12 words it may never use in ads.',
      ],
      [
        'Turned on as is, AI Max would not match new queries, because Manual CPC blocks search term matching, and the pinned headline would stop being respected once Final URL expansion is on.',
      ],
      [
        'A setup that fits the rules: switch to Maximize conversions, keep text customization on with Final URL expansion off so the pin holds, and load the 12 banned words as term exclusions, which uses 12 of the 25 slots and leaves 13 free.',
      ],
    ],
  },
  diagram: {
    height: 410,
    alt: 'AI Max setup: replace Manual CPC with Maximize conversions, turn off Final URL expansion to keep pinned headlines, add banned words as term exclusions',
  },
  share: 'Your keywords + searches Google finds',
  tables: [
    {
      id: 'ai-max-vs-pmax',
      title: 'What is the difference between AI Max and Performance Max?',
      intro: [
        [
          'The names sound alike, but one is a switch inside a campaign and the other is a campaign of its own.',
        ],
      ],
      head: ['What you compare', 'AI Max', 'Performance Max'],
      rows: [
        ['What it is', 'Features inside a Search campaign', 'A separate campaign type'],
        ['Where ads show', 'Google Search', 'YouTube, Display, Search, Demand Gen, Gmail, Maps'],
        ['Brand exclusions', 'Yes', 'Yes, for Search and Shopping inventory'],
      ],
      outro: [
        [
          'When one search fits both, ',
          { label: 'the ad with the highest Ad Rank shows', href: FAQ },
          '. If you have a Search campaign that already sells, AI Max is the smaller step. If you want YouTube, Gmail and Display too, you need ',
          { label: 'Performance Max', href: PMAX },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does AI Max work in a Search campaign?',
    paragraphs: [
      [
        'AI Max is available only for Search campaigns and cannot be applied to Display, Video or Shopping campaigns, per ',
        { label: 'Google\'s AI Max overview', href: ABOUT },
        '. Negative keywords are still respected with AI Max on. When a query can match both an AI Max campaign and ',
        { label: 'Performance Max', href: '/glossary/performance-max' },
        ', the candidate with the highest Ad Rank serves (',
        { label: 'AI Max FAQ', href: FAQ },
        ').',
      ],
      [
        'AI Max left beta in April 2026, and Google reports an average of 7% more conversions or conversion value at a similar CPA or ROAS when the full feature suite is on, compared with search term matching alone (Google internal data, 2026, non-Retail advertisers, per the ',
        { label: 'Google Ads & Commerce Blog', href: DSA_BLOG },
        '). For the migration timeline and when to hold off, see our ',
        { label: 'AI Max guide', href: '/blog/google-ads-ai-max' },
        '.',
      ],
    ],
    bullets: [
      [
        'You turn on AI Max in a Search campaign; new Search campaigns have it selected by default (',
        { label: 'Set up AI Max', href: SETUP },
        ').',
      ],
      [
        'Search term matching expands your keywords with broad match and keywordless technology, learning from your keywords, ads and URLs (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
      [
        'Text customization writes headlines and descriptions from your landing pages, existing ads and assets, within your text guidelines (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
      [
        'Final URL expansion sends each searcher to the page on your domain predicted to perform best, limited to pages relevant to the query and themed to the ad group (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
      [
        'Reports label the results: an "AI Max" match type and a source column in the search terms report, AI Max summary rows in the keywords report and a "Selected by" column in the landing pages report (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Turning AI Max on with Manual CPC',
      body: [
        'Search term matching does not work with Manual CPC, because AI Max relies on signals from automated bidding such as Maximize conversions, per the ',
        { label: 'AI Max FAQ', href: FAQ },
        '. Campaigns on Manual CPC get only part of the suite.',
      ],
    },
    {
      title: 'Counting on pinned headlines after Final URL expansion is on',
      body: [
        'Advertisers with legal or brand lines pinned to position 1 lose that guarantee once Final URL expansion picks a different page. Google states this on the ',
        { label: 'setup page', href: SETUP },
        '. Use text guidelines for wording rules, or keep Final URL expansion off.',
      ],
    },
    {
      title: 'Leaving a tracking template without {lpurl}',
      body: [
        'A tracking template with a static URL, or with {lpurl} buried inside a parameter, can send expanded traffic to the wrong page or a 404 error. Google ',
        { label: 'lists the safe lpurl patterns', href: HOW },
        ' and asks you to test a dynamic landing page before turning AI Max on.',
      ],
    },
    {
      title: 'Switching AI Max off to stop one bad query',
      body: [
        'Turning AI Max off disables every feature in the suite, including brand exclusions set inside AI Max. Google recommends targeted controls instead: negative keywords, brand exclusions, URL exclusions or turning search term matching off for one ad group (',
        { label: 'How AI Max works, FAQ', href: HOW },
        ').',
      ],
    },
  ],
  steps: [
    {
      title: 'Check bidding and budget first',
      body: [
        'Move the campaign to a conversion-based strategy such as Maximize conversions or Maximize conversion value. Google also warns that AI Max will not be effective in a campaign limited by budget (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
    },
    {
      title: 'Turn on AI Max',
      body: [
        'Go to Campaigns, then Settings, select the Search campaign, choose AI Max in the section menu and toggle it on. For several campaigns at once, select them, click Edit and choose "Change AI Max settings" (',
        { label: 'Google steps', href: SETUP },
        ').',
      ],
    },
    {
      title: 'Set the guardrails',
      body: [
        'Under Final URL expansion, select "Add URL exclusions" for pages that should never be landing pages. In the Brands section of the AI Max settings, add brand lists as inclusions or exclusions (',
        { label: 'brand settings', href: BRAND_SETTINGS },
        '), and add term exclusions or messaging restrictions as ',
        { label: 'text guidelines', href: TEXT_GUIDELINES },
        '.',
      ],
    },
    {
      title: 'Test before rolling out',
      body: [
        'Create an AI Max experiment under the Experiments tab, or, if your account is eligible, use the 1-click experiment on the Recommendations page, which runs a 50/50 split against your base campaign (',
        { label: 'AI Max FAQ', href: FAQ },
        ').',
      ],
    },
    {
      title: 'Review the new queries and pages',
      body: [
        'In the search terms report, filter for the "AI Max" match type and read the source column. In the landing pages report, check the "Selected by" column, then add negatives or URL exclusions where needed (',
        { label: 'How AI Max works', href: HOW },
        ').',
      ],
    },
  ],
  faq: [
    {
      q: 'Is AI Max a new campaign type?',
      a: 'No. AI Max is an optimization layer you turn on inside an existing Search campaign, and it cannot be applied to Display, Video or Shopping campaigns.',
    },
    {
      q: 'Does AI Max respect negative keywords?',
      a: 'Yes. Negative keywords are still respected with AI Max turned on.',
    },
    {
      q: 'Is AI Max on by default?',
      a: 'Yes, in new Search campaigns it is selected when you create them. In existing campaigns you usually turn it on yourself, but Google upgrades campaigns with automatically created assets or campaign-level broad match from September 2026, and Dynamic Search Ads from February 2027. You can switch it off for each campaign.',
    },
  ],
  bottomLine:
    'AI Max turns a keyword-based Search campaign into one where Google also picks queries, ad text and landing pages. Put the campaign on conversion-based Smart Bidding, set URL exclusions, brand lists and text guidelines first, and test with an experiment before you roll it out.',
  related: ['performance-max', 'smart-bidding', 'target-cpa', 'target-roas', 'quality-score'],
  sources: [
    { label: 'Google Ads Help: About Shopping ads (Performance Max channels)', href: PMAX },
    { label: 'Google Ads Help: About AI Max for Search campaigns', href: ABOUT },
    { label: 'Google Ads Help: How AI Max for Search campaigns works', href: HOW },
    { label: 'Google Ads Help: Set up AI Max for Search campaigns', href: SETUP },
    { label: 'Google Ads Help: Frequently asked questions about AI Max for Search campaigns', href: FAQ },
    { label: 'Google Ads Help: Use text guidelines with Performance Max and Search campaigns (beta)', href: TEXT_GUIDELINES },
    { label: 'Google Ads Help: About brand settings for Search and Performance Max', href: BRAND_SETTINGS },
    { label: 'Google Ads & Commerce Blog: We\'re upgrading Dynamic Search Ads to AI Max (April 15, 2026, updated June 11, 2026)', href: DSA_BLOG },
    { label: 'Google Ads & Commerce Blog: Unlock next-level performance with AI Max for Search campaigns (May 6, 2025)', href: LAUNCH_BLOG },
  ],
  updated: '2026-12-25',
};

export default term;
