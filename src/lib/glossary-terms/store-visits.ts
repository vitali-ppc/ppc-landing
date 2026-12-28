import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  sv: 'https://support.google.com/google-ads/answer/6100636',
  window: 'https://support.google.com/google-ads/answer/9462121',
};

const term: GlossaryTerm = {
  slug: 'store-visits',
  term: 'Store visits',
  heading: 'What are store visit conversions in Google Ads?',
  aliases: ['store visits', 'store visit conversions', 'store visit tracking', 'shop visits', 'cost per store visit'],
  short: 'Modeled visits to your physical stores after people clicked or viewed your ads',
  seoTitle: 'What Are Store Visit Conversions in Google Ads?',
  description:
    'Store visit conversions estimate visits to your physical stores after ad clicks or views. See eligibility, how they are modeled and which conversion window to use.',
  definition:
    'Store visits are conversions that estimate how often people visit your physical locations after clicking or viewing your ads. Google uses anonymous, aggregated data from signed-in users with location history, verified by surveys, and extrapolates it to all your customers. Eligible accounts get a "Store visits" conversion action automatically.',
  takeaways: [
    'Modeled from aggregated data, not counted one by one.',
    'Needs location assets and enough traffic.',
    'Default window is 30 days; 7 is advised for Smart Bidding.',
  ],
  simple:
    'Store visits is like counting a sample of people at the shop door who saw your ad, then estimating the total.',
  rule: {
    title: 'Who is eligible?',
    paragraphs: [
      [
        'You need stores in eligible countries, active ',
        { label: 'location assets or affiliate location assets', href: G.sv },
        ', and enough clicks, impressions and foot traffic to pass privacy thresholds. Sensitive locations, such as those related to religion or health, are not eligible.',
      ],
      ['You cannot bid for store visits and store sales at the same time.'],
    ],
    example: [
      ['Made-up numbers: a campaign spends $2,000 and Google reports 500 store visits. Cost per store visit = $2,000 / 500 = $4.'],
      ['With a store visit value of $15, those visits are worth 500 × $15 = $7,500.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $2,000 spend and 500 modeled store visits give a cost per store visit of $4',
  },
  share: 'Store visits: ad-driven visits to your stores',
  tables: [
    {
      id: 'store-visit-windows',
      title: 'Store visit conversion windows',
      intro: [["From Google's conversion window article."]],
      head: ['Interaction', 'Visit counted within'],
      rows: [
        ['Click', '30 days by default, 1 to 30 days custom'],
        ['Engaged view (10 s of video)', '3 days'],
        ['View-through', '1 day'],
      ],
    },
    {
      id: 'store-visit-bidding',
      title: 'Smart Bidding with store visits',
      intro: [['Bid strategies Google lists.']],
      head: ['Campaign', 'Bid strategies'],
      rows: [
        ['Search', 'Max conversions, max value, tCPA, tROAS, ECPC'],
        ['Performance Max', 'tROAS, tCPA, max conversions, max value'],
        ['Shopping', 'tROAS, max conversion value'],
        ['Demand Gen', 'Max conversions, tCPA'],
      ],
    },
  ],
  how: {
    title: 'How store visits are reported',
    paragraphs: [
      [
        'Visits go into "All conversions" and, for YouTube and Display, "View-through conversions". To bid on them, include them in Conversions. Google ',
        { label: 'recommends a 7-day conversion window', href: G.window },
        ' for Smart Bidding, and the 30-day default for long purchase cycles such as auto dealerships.',
      ],
      [
        'In a manager account, store visits can be viewed at the manager or client account level.',
      ],
    ],
    bullets: [
      ['Turn on location assets.'],
      ['Verify locations in Business Profile.'],
      ['Set a store visit value.'],
      ['Pick store visits or store sales, not both.'],
    ],
  },
  mistakes: [
    { title: 'Location assets turned off', body: ['No assets, no store visit reporting.'] },
    { title: 'Window under 7 days', body: ['Google does not recommend it for bidding.'] },
    { title: 'Bidding on visits and sales together', body: ['Google allows only one.'] },
  ],
  steps: [
    { title: 'Add locations', body: ['See ', { label: 'location assets', href: '/glossary/location-assets' }, '.'] },
    { title: 'In-store purchases', body: ['See ', { label: 'store sales', href: '/glossary/store-sales' }, '.'] },
    { title: 'Windows', body: ['See ', { label: 'conversion window', href: '/glossary/conversion-window' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'How does Google know someone visited my store?', a: 'From anonymous, aggregated data of signed-in users with location history, checked with surveys and extrapolated.' },
    { q: 'Why do I not see store visits?', a: 'You may not meet eligibility: location assets, enough traffic or eligible country. Google suggests contacting your sales rep.' },
    { q: 'What is the difference between store visits and store sales?', a: 'Store visits estimate visits; store sales estimate purchases and their value.' },
  ],
  bottomLine:
    'Store visits show what your ads do for foot traffic. Keep location assets on, set a visit value and use a 7-day window if you bid on them.',
  related: ['store-sales', 'location-assets', 'google-business-profile', 'conversion-window', 'local-ads'],
  sources: [
    { label: 'Google Ads Help: About store visit conversions', href: G.sv },
    { label: 'Google Ads Help: About store visit conversion window', href: G.window },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
