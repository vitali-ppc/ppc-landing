import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, 2026-12-25. Quality Score and Ad Rank pages were read in full, the landing
// page definition and report pages only as search excerpts (Help was blocked).
const G = {
  def: 'https://support.google.com/google-ads/answer/14086',
  qs: 'https://support.google.com/google-ads/answer/6167118',
  improve: 'https://support.google.com/google-ads/answer/6167130',
  report: 'https://support.google.com/google-ads/answer/7543502',
  optimize: 'https://support.google.com/google-ads/answer/6238826',
  rank: 'https://support.google.com/google-ads/answer/1722122',
  expansion: 'https://support.google.com/google-ads/answer/16672777',
};

const term: GlossaryTerm = {
  slug: 'landing-page',
  term: 'Landing page',
  heading: 'What is a landing page?',
  inline: 'landing page',
  aliases: ['landing pages', 'Landing pages', 'landing page', 'Landing page'],
  short: 'The page people see right after they click your ad',
  seoTitle: 'What Is a Landing Page? Google Ads Examples',
  description:
    'A landing page is the page people reach after clicking your ad. See which page fits which search, how Google rates it, and what one change can save.',
  definition:
    'A landing page is the web page people reach after they click your ad. In Google Ads you choose it with the final URL. It can be a product, a category, a form or a special page for one campaign. It should show exactly what the ad promised, because the click is already paid.',
  takeaways: [
    'Send each click to the page closest to the search, not to the home page.',
    'Landing page experience is one of the three parts of Quality Score, and landing page quality also counts in Ad Rank, so the page affects your price and place.',
    'The same ad money can bring three times more orders only because of the page.',
  ],
  simple:
    'You ask a shop assistant for a red shirt. A good one takes you to the red shirts. A bad one points at the front door and says "it is all in there". The front door is your home page.',
  rule: {
    title: 'Which page should an ad lead to?',
    paragraphs: [
      ['The rule: the page must answer the search without another click. The more exact the search, the more exact the page.'],
      [
        'Google gives the same advice: if someone searches for "flannel shirts" and clicks your ad, ',
        { label: 'the page should show your flannel shirts', href: G.improve },
        '. The exact words of the search do not have to be on the page. What counts is that people find what they came for.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop advertises flannel shirts and pays $1 per click. First the ad leads to the home page: 500 clicks cost $500 and bring 5 orders. The conversion rate is 1% and an order costs $100.',
      ],
      [
        'Then the same ad leads to the flannel shirt category: 500 clicks, $500, 15 orders. The conversion rate is 3% and an order costs $33. Same ad, same bids, three times the orders.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Landing page example: the same ad with 500 clicks for $500 brings 5 orders at $100 on the home page and 15 orders at $33 on the category page',
  },
  share: 'Ad promise = first thing on the page',
  tables: [
    {
      id: 'which-page-for-which-search',
      title: 'Which landing page fits which search?',
      intro: [['Find the kind of search your keyword brings and compare it with the final URL you use now.']],
      head: ['Search', 'Best page', 'Why'],
      rows: [
        ['red flannel shirt', 'Filtered category', 'Several red ones to choose'],
        ['brand + model number', 'Product page', 'They know what they want'],
        ['flannel shirts', 'Category', 'They want to compare'],
        ['accounting software price', 'Pricing page', 'They asked for the price'],
        ['your shop name', 'Home page', 'They look for you'],
      ],
    },
    {
      id: 'landing-page-vs-home-page',
      title: 'Landing page vs home page',
      intro: [['A home page can be a landing page, but it is rarely the best one for an ad.']],
      head: ['Point', 'Landing page', 'Home page'],
      rows: [
        ['For whom', 'People from one ad', 'Everybody'],
        ['Topic', 'One offer', 'The whole company'],
        ['Next step', 'One clear action', 'Many links'],
        ['Good for', 'General searches', 'Searches for your name'],
      ],
    },
  ],
  how: {
    title: 'How does Google Ads use your landing page?',
    paragraphs: [
      [
        'You enter a final URL for the ad, and Google sends the click there. With Final URL expansion turned on, Google can also ',
        { label: 'choose another page of your site when it fits the search better', href: G.expansion },
        '. Exclude pages that should never get paid clicks, such as jobs or the blog.',
      ],
      [
        'Google rates ',
        { label: 'how relevant and useful the page is to people who click your ad', href: G.qs },
        '. You see the result as "Landing page exp." with three levels: below average, average, above average. The quality of the page is also part of ',
        { label: 'Ad Rank', href: G.rank },
        ', so a weak page can cost you position or money.',
      ],
      [
        'The ',
        { label: 'Landing pages report', href: G.report },
        ' in "Insights and reports" lists every page that got paid clicks. Google also names speed as ',
        { label: 'one of the easiest ways to get more from mobile ads', href: G.report },
        '.',
      ],
    ],
    bullets: [
      ['A person clicks the ad and you pay for the click.'],
      ['The final URL opens, with tracking added to the address.'],
      ['In a few seconds the person decides: is this what I asked for?'],
      ['They order, look further or go back to the search.'],
      ['Google rates how useful such a page is, and the rating goes into your ad quality.'],
    ],
  },
  mistakes: [
    { title: 'Everything goes to the home page', body: ['The person has to search a second time, now on your site. Many do not. This is the cheapest mistake to repair: you change only the final URL.'] },
    { title: 'The ad promises, the page is silent', body: ['The ad says "20% off boots" and the page shows normal prices. Put the offer in the first screen, in the same words as in the ad.'] },
    { title: 'Testing only on your computer', body: ['Open the page on a phone, with mobile internet and without being logged in. Look at the cookie window, the size of the button and the delivery cost.'] },
    {
      title: 'Clicks on sold-out products',
      body: ['A product page without stock still costs money per click. Pause the ad, or send people to a category with similar products.'],
    },
  ],
  steps: [
    {
      title: 'Open the Landing pages report',
      body: ['Sort by cost. The first ten pages usually take most of the money, so start there.'],
    },
    {
      title: 'Compare the search with the page',
      body: [
        'Read the main ',
        { label: 'search terms', href: '/glossary/search-terms-report' },
        ' of each page and open it on your phone. Can you see the answer without scrolling?',
      ],
    },
    {
      title: 'Change the final URL first',
      body: ['If a better page already exists, use it. This takes a minute and often does more than a new design.'],
    },
    {
      title: 'Then improve the page itself',
      body: [
        'Change one thing, wait for a few hundred clicks and compare the ',
        { label: 'conversion rate', href: '/glossary/conversion-rate' },
        '. A full list is in ',
        { label: 'landing page optimization for Google Ads', href: '/blog/landing-page-optimization-for-google-ads' },
        '.',
      ],
    },
  ],
  faq: [
    { q: 'Is a landing page the same as a home page?', a: 'No. A landing page is any page people reach from an ad. The home page can be one, but it fits mostly searches for your company name.' },
    { q: 'Do I need a separate landing page for every keyword?', a: 'No. One page per topic is enough, as long as it answers all searches in that ad group.' },
    { q: 'Does the landing page affect what I pay per click?', a: 'Yes, through ad quality. Landing page experience is part of Quality Score, and page quality is a factor in Ad Rank.' },
    { q: 'Must the keyword be on the landing page?', a: 'Not word for word. Google says the page should give people what they look for, not repeat the phrase.' },
  ],
  bottomLine:
    'The landing page decides what happens to a click you already paid for. Match the page to the search, show the promise of the ad on the first screen, and check it on a phone before you raise the budget.',
  related: ['conversion-rate', 'quality-score', 'cost-per-click', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Landing page', href: G.def },
    { label: 'Google Ads Help: About Quality Score for Search campaigns', href: G.qs },
    { label: 'Google Ads Help: 5 ways to use Quality Score', href: G.improve },
    { label: 'Google Ads Help: Evaluate the performance of your landing pages', href: G.report },
    { label: 'Google Ads Help: Optimize your ads and landing pages', href: G.optimize },
    { label: 'Google Ads Help: About Final URL expansion', href: G.expansion },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
