import type { GlossaryTerm } from '../glossary-types';

const ABOUT = 'https://support.google.com/google-ads/answer/10724817';
const ASSET_GROUPS = 'https://support.google.com/google-ads/answer/10724748';
const TEXT_ASSETS = 'https://support.google.com/google-ads/answer/14528373';
const IMAGE_ASSETS = 'https://support.google.com/google-ads/answer/14530211';
const VIDEO_ASSETS = 'https://support.google.com/google-ads/answer/14528532';
const PRIORITY = 'https://support.google.com/google-ads/answer/2756257';
const THEMES = 'https://support.google.com/google-ads/answer/14767319';
const NEG_KW = 'https://support.google.com/google-ads/answer/15726455';
const NEG_GUIDE = 'https://support.google.com/google-ads/answer/16668865';
const BRAND_EX = 'https://support.google.com/google-ads/answer/16669487';
const BRAND_EX_APPLY = 'https://support.google.com/google-ads/answer/14505308';
const FUE = 'https://support.google.com/google-ads/answer/16672777';
const CHANNEL = 'https://support.google.com/google-ads/answer/16260130';
const AI_MAX_FAQ = 'https://support.google.com/google-ads/answer/15913066';
const API_NOTES = 'https://developers.google.com/google-ads/api/docs/release-notes';

const term: GlossaryTerm = {
  slug: 'performance-max',
  term: 'Performance Max',
  aliases: ['Performance Max', 'PMax'],
  short: 'Goal-based Google Ads campaign that serves on Search, YouTube, Display, Discover, Gmail and Maps',
  seoTitle: 'What Is Performance Max in Google Ads?',
  description:
    'Performance Max is a Google Ads campaign type that serves on all Google channels from one campaign. Asset limits, controls, mistakes and setup steps.',
  definition:
    'Performance Max is a goal-based Google Ads campaign type that serves ads across all Google Ads inventory, including YouTube, Display, Search, Discover, Gmail and Maps, from a single campaign. You supply conversion goals, assets, feeds and audience signals, and Google AI decides where each impression goes based on predicted conversions or conversion value.',
  takeaways: [
    'One Performance Max campaign covers Search, YouTube, Display, Discover, Gmail and Maps with one budget and one Smart Bidding goal.',
    'Creatives live in asset groups: Google allows up to 15 headlines, 5 long headlines, 5 descriptions, 20 images, 5 logos and 15 videos.',
    'Control is indirect: you steer with search themes, brand exclusions, negative keywords, URL controls and the channel performance report, not keyword bids.',
  ],
  simple:
    'Performance Max works like hiring one shop assistant for every street in town instead of a separate assistant per street. You hand over your photos, your product list and your sales target, and the assistant decides where to stand each day to sell the most.',
  googleChange: {
    date: '2026-10-28',
    note: [
      'Google Ads API v26.1 added household income exclusions for Performance Max campaigns, plus waterfall channel prioritization and budget caps on campaign budgets (',
      { label: 'Google Ads API release notes, v26.1, October 28, 2026', href: API_NOTES },
      ').',
    ],
  },
  rule: {
    title: 'How many assets does a Performance Max asset group need?',
    paragraphs: [
      [
        'Every Performance Max ad is assembled from an asset group. Google\'s ',
        { label: 'text asset specifications', href: TEXT_ASSETS },
        ' set hard minimums and maximums: headlines of up to 30 characters (minimum 3, maximum 15, with at least one of 15 characters or less), long headlines of up to 90 characters (minimum 1, maximum 5) and descriptions of up to 90 characters (minimum 2, maximum 5). Google recommends 11 or more headlines, 2 or more long headlines and 4 or more descriptions, plus a business name of up to 25 characters.',
      ],
      [
        'For visuals, the ',
        { label: 'image asset requirements', href: IMAGE_ASSETS },
        ' make horizontal 1.91:1 and square 1:1 images required, with 4 or more of each recommended and up to 20 images in total. A square logo is required, and you can add up to 5 logos. The ',
        { label: 'video asset page', href: VIDEO_ASSETS },
        ' allows up to 15 videos of 10 seconds or more, and Google may auto-generate videos from your other assets when you add none.',
      ],
      [
        'Google advises waiting about 2 to 3 weeks after uploading before you judge Ad strength and asset group status, then replacing low performers.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a garden tools store builds an asset group for pruning shears with 5 headlines, 1 long headline, 2 descriptions, 4 square images, 1 horizontal image, a square logo and no video.',
      ],
      [
        'The group passes Google\'s minimums (3 headlines, 1 long headline, 2 descriptions, one square and one horizontal image, a logo), so the campaign can run. Against the recommended counts it is short by 6 headlines (11 minus 5), 1 long headline (2 minus 1), 2 descriptions (4 minus 2) and 3 horizontal images (4 minus 1), and Google may generate a video for it from the existing assets.',
      ],
      [
        'Closing those gaps means writing 9 more text lines, uploading 3 horizontal images and one vertical video of 10 to 60 seconds, which Google recommends for YouTube Shorts eligibility.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Performance Max asset group compared with the counts Google recommends: 5 of 11 headlines, 1 of 2 long headlines, 2 of 4 descriptions, 1 of 4 horizontal and 4 of 4 square images',
  },
  share: 'One campaign, all Google channels',
  tables: [
    {
      id: 'pmax-vs-search',
      title: 'How is Performance Max different from a Search campaign?',
      intro: [
        [
          'A Search campaign answers people who type a query. Performance Max does that too, and also shows ads where nobody is searching.',
        ],
      ],
      head: ['What you compare', 'Performance Max', 'Search campaign'],
      rows: [
        ['Where ads show', 'All Google channels', 'Google Search results'],
        ['Targeting', 'Signals and search themes', 'Keywords you choose'],
        ['Ads', 'Text, images, logos, video', 'Mostly text'],
        ['Bidding', 'Conversions or value', 'Also clicks and impression share'],
        ['Identical exact keyword', 'Steps back', 'Goes first'],
      ],
      outro: [
        [
          'The last line matters most when you run both: ',
          { label: 'an exact match keyword identical to the search', href: PRIORITY },
          ' goes before Performance Max. Keep your brand and your best searches in a Search campaign as exact keywords, and let Performance Max look for the rest.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Performance Max work in Google Ads?',
    paragraphs: [
      [
        'Performance Max shares Search inventory with your keyword campaigns. Under Google\'s ',
        { label: 'ad group and asset group prioritization rules', href: PRIORITY },
        ', an exact match keyword identical to the search term wins over Performance Max, and search themes carry the same priority as phrase and broad match keywords. When a query can match both ',
        { label: 'AI Max', href: '/glossary/ai-max' },
        ' and Performance Max, the candidate with the highest Ad Rank serves, per the ',
        { label: 'AI Max FAQ', href: AI_MAX_FAQ },
        '.',
      ],
      [
        'Google gives you indirect controls instead of keyword bids: ',
        { label: 'search themes', href: THEMES },
        ' (up to 50 per asset group), ',
        { label: 'negative keywords', href: NEG_KW },
        ' (Search and Shopping inventory only), ',
        { label: 'brand exclusions', href: BRAND_EX_APPLY },
        ' (Search, Shopping and YouTube search inventory) and ',
        { label: 'Final URL expansion', href: FUE },
        ', which may swap your final URL for a more relevant page and allows URL exclusions only while it is on.',
      ],
    ],
    bullets: [
      [
        'You set a conversion goal with an optional ROAS or CPA target and a daily budget (',
        { label: 'About Performance Max', href: ABOUT },
        ').',
      ],
      [
        'You build asset groups with text, images, logos, videos and, for retail, a Merchant Center feed, plus audience signals and search themes (',
        { label: 'How asset groups work', href: ASSET_GROUPS },
        ').',
      ],
      [
        'Google AI combines assets from the same group into ads for Search, Maps, Display, YouTube, Gmail, Discover and partner sites (',
        { label: 'How asset groups work', href: ASSET_GROUPS },
        ').',
      ],
      [
        'Smart Bidding bids in each real-time auction on conversion probability. Search, YouTube, Maps, Gmail and Discover share one "Google channels" tier, while Search partners and the Display Network can get their own priority tiers and optional daily budget allocations (',
        { label: 'About Performance Max', href: ABOUT },
        ').',
      ],
      [
        'You read results by channel in the channel performance report, where a status column flags "Not eligible", "Eligible (Limited)" or "Missing required assets" (',
        { label: 'About the channel performance report', href: CHANNEL },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Paying Performance Max for your own brand searches',
      body: [
        'Advertisers who run a separate brand Search campaign often leave Performance Max free to bid on the same brand queries. Google ',
        { label: 'recommends brand exclusions', href: BRAND_EX },
        ' for this case, because a brand list also blocks misspellings and subsidiary brands that a negative keyword misses.',
      ],
    },
    {
      title: 'Treating negative keywords as the main steering wheel',
      body: [
        'Google calls negative keywords in Performance Max ',
        { label: 'a highly restrictive control', href: NEG_GUIDE },
        ' meant for brand safety and clearly irrelevant terms. Negatives also stop only Search and Shopping traffic, so YouTube and Display spend stays untouched. For query work in depth, see our ',
        { label: 'Performance Max negative keywords guide', href: '/blog/performance-max-negative-keywords' },
        '.',
      ],
    },
    {
      title: 'Running thin or feed-only asset groups',
      body: [
        'An asset group with only a product feed or the bare minimum of text cannot fill every format. The ',
        { label: 'channel performance report', href: CHANNEL },
        ' shows "Missing required assets" when a channel lacks the network-specific assets it needs, and Google may fill missing video with auto-generated clips you did not design.',
      ],
    },
    {
      title: 'Judging the campaign in the first week',
      body: [
        'Google says to wait about 2 to 3 weeks before checking Ad strength and asset group status on the ',
        { label: 'text asset page', href: TEXT_ASSETS },
        '. Replacing assets daily resets what the system is still learning. If results stay flat after that window, our ',
        { label: 'Performance Max not converting checklist', href: '/blog/performance-max-not-converting' },
        ' walks through the usual causes.',
      ],
    },
  ],
  steps: [
    {
      title: 'Read the channel mix first',
      body: [
        'Go to Campaigns, then Channel performance, and select the Performance Max campaign in the campaign filter. Check the status column for any channel marked "Missing required assets" or "Eligible (Limited)" and hover for Google\'s fix (',
        { label: 'Google steps', href: CHANNEL },
        ').',
      ],
    },
    {
      title: 'Fill every asset group to the recommended counts',
      body: [
        'Open Campaigns, then Asset groups, and compare each group with the spec: 11 or more headlines, 2 long headlines, 4 descriptions, 4 horizontal and 4 square images, a square logo and at least one video per orientation (',
        { label: 'How asset groups work', href: ASSET_GROUPS },
        ').',
      ],
    },
    {
      title: 'Add search themes',
      body: [
        'In Asset groups, switch to the Summary view, select the pencil next to "Signals", choose Search themes, type up to 50 distinct themes (press Enter after each) and select Save (',
        { label: 'Google steps', href: THEMES },
        ').',
      ],
    },
    {
      title: 'Exclude your brand if a Search campaign owns it',
      body: [
        'Go to Campaigns, open the Settings tab, select the Performance Max campaign, click Additional settings, then Brand exclusions, pick a brand list and Save (',
        { label: 'Google steps', href: BRAND_EX_APPLY },
        ').',
      ],
    },
    {
      title: 'Block irrelevant queries with negatives',
      body: [
        'Go to Campaigns, then Keywords, open the Negative keywords tab, select the plus button, choose the Performance Max campaign, add one keyword per line and Save (',
        { label: 'Google steps', href: NEG_KW },
        '). For a fuller tuning routine, use our ',
        { label: 'Performance Max optimization guide', href: '/blog/performance-max-optimization' },
        '.',
      ],
    },
  ],
  faq: [
    {
      q: 'What is the difference between Performance Max and AI Max?',
      a: 'Performance Max is a separate campaign type that serves on all Google channels. AI Max is a feature suite inside Search campaigns, and when a query fits both, the candidate with the highest Ad Rank serves.',
    },
    {
      q: 'Can you add negative keywords to Performance Max?',
      a: 'Yes. You can add them at the campaign or account level, and they apply to Search and Shopping inventory only.',
    },
    {
      q: 'How many search themes can a Performance Max asset group have?',
      a: 'Google allows up to 50 search themes per asset group.',
    },
  ],
  bottomLine:
    'Performance Max trades keyword-level control for reach across every Google channel from one campaign. Fill each asset group to Google\'s recommended counts, protect brand traffic with brand exclusions, and check the channel performance report before you change targets.',
  related: ['ai-max', 'smart-bidding', 'merchant-center', 'target-roas', 'demand-gen'],
  sources: [
    { label: 'Google Ads Help: About Performance Max campaigns', href: ABOUT },
    { label: 'Google Ads Help: How asset groups work', href: ASSET_GROUPS },
    { label: 'Google Ads Help: About text assets for Performance Max campaigns', href: TEXT_ASSETS },
    { label: 'Google Ads Help: About image assets for Performance Max campaigns', href: IMAGE_ASSETS },
    { label: 'Google Ads Help: About video assets for Performance Max campaigns', href: VIDEO_ASSETS },
    { label: 'Google Ads Help: About ad group and asset group prioritization within a Google Ads account', href: PRIORITY },
    { label: 'Google Ads Help: Use search themes with your Performance Max campaign', href: THEMES },
    { label: 'Google Ads Help: Negative keywords in Performance Max campaigns', href: NEG_KW },
    { label: 'Google Ads Help: About negative keywords (Performance Max controls)', href: NEG_GUIDE },
    { label: 'Google Ads Help: About brand exclusions (Performance Max controls)', href: BRAND_EX },
    { label: 'Google Ads Help: Apply brand exclusions to Performance Max or Search campaigns', href: BRAND_EX_APPLY },
    { label: 'Google Ads Help: About Final URL expansion (asset optimization)', href: FUE },
    { label: 'Google Ads Help: About the channel performance report', href: CHANNEL },
    { label: 'Google Ads Help: Frequently asked questions about AI Max for Search campaigns', href: AI_MAX_FAQ },
    { label: 'Google Ads API: Release notes (v26.1, October 28, 2026)', href: API_NOTES },
  ],
  updated: '2026-12-25',
};

export default term;
