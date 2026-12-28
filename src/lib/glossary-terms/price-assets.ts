import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example prices are made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/7065415',
  search: 'https://support.google.com/google-ads/answer/12073962',
};

const term: GlossaryTerm = {
  slug: 'price-assets',
  term: 'Price assets',
  heading: 'What are price assets in Google Ads?',
  aliases: ['price assets', 'price asset', 'price extensions', 'price extension', 'price menu'],
  short: 'Cards under a Search ad showing services or product categories with their prices, each linking to its own page',
  seoTitle: 'What Are Price Assets in Google Ads? With Example',
  description:
    'Price assets show up to 8 cards with your services and prices under a Search ad. See how they work, where to add them and how to set them up well.',
  definition:
    'Price assets are an addition to Search text ads that shows your services or product categories with their prices. They appear below the ad on desktop and mobile as a set of up to 8 cards people can scroll, and each card links straight to its page on your site. You can add them at account, campaign or ad group level.',
  takeaways: [
    'Up to 8 cards with prices under the ad.',
    'Each card links to its own page.',
    'Edits keep the asset\'s statistics.',
  ],
  simple:
    'Price assets are the price board outside a café: people see what things cost before they walk in.',
  rule: {
    title: 'How do price assets show?',
    paragraphs: [
      [
        'They ',
        { label: 'show as a set of up to 8 cards that people can view to review the different options and prices', href: G.about },
        ', below your text ad on desktop and mobile.',
      ],
    ],
    example: [
      ['Made-up example: a cleaning company shows Standard clean $90, Deep clean $180 and Move-out clean $250.'],
      ['Each card opens the page for that service, so people skip the home page.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: a Search ad with price cards for standard, deep and move-out cleaning, each linking to its own page',
  },
  share: 'Price assets: prices under your Search ad',
  tables: [
    {
      id: 'price-asset-levels',
      title: 'Where to add price assets',
      intro: [['Match the asset to how specific the keywords are.']],
      head: ['Level', 'Use for'],
      rows: [
        ['Account', 'General services across all ads'],
        ['Campaign', 'A product line'],
        ['Ad group', 'Specific options for narrow keywords'],
      ],
    },
    {
      id: 'price-asset-benefits',
      title: 'What Google says they do',
      intro: [["From Google's price assets article."]],
      head: ['Benefit', 'How'],
      rows: [
        ['Show offerings', 'Scrollable cards'],
        ['Shortcut to conversion', 'Each card opens its own page'],
        ['Easy updates', 'Edit without resetting statistics'],
        ['Scheduling', 'Dates, days or times you choose'],
      ],
    },
  ],
  how: {
    title: 'How to set them up well',
    paragraphs: [
      [
        'Match the asset to the keywords: general services for broad keywords, specific options for narrow ad groups. Google advises to ',
        { label: 'link to landing pages that represent each product category or service', href: G.search },
        '.',
      ],
      [
        'Price assets are available in English, Dutch, French, German, Italian, Japanese, Polish, Portuguese, Spanish and Swedish.',
      ],
    ],
    bullets: [
      ['Use real, current prices.'],
      ['Link each card to its own page.'],
      ['Match items to the keywords.'],
      ['Schedule sale prices.'],
    ],
  },
  mistakes: [
    { title: 'Every card to the home page', body: ['People have to search again.'] },
    { title: 'Outdated prices', body: ['The ad promises what the page does not show.'] },
    { title: 'Generic cards on narrow keywords', body: ['Match the asset to the ad group.'] },
  ],
  steps: [
    { title: 'All asset types', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'The ad', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'The page', body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'] },
  ],
  faq: [
    { q: 'What happened to price extensions?', a: 'They are now called price assets and work the same way.' },
    { q: 'How many items can a price asset show?', a: 'Up to 8 cards that people can scroll through.' },
    { q: 'Do I lose statistics when I change prices?', a: 'No. Google says you can edit price assets without resetting their performance statistics.' },
  ],
  bottomLine:
    'Price assets show your prices before the click. Use real prices, link every card to its own page and match the asset to the ad group.',
  related: ['ad-assets', 'responsive-search-ads', 'landing-page', 'ad-customizers', 'location-assets'],
  sources: [
    { label: 'Google Ads Help: About price assets', href: G.about },
    { label: 'Google Ads Help: Create effective Search ads', href: G.search },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
