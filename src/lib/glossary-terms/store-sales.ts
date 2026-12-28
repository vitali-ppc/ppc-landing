import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/9994849',
  action: 'https://support.google.com/google-ads/answer/9995886',
  elig: 'https://support.google.com/google-ads/answer/15885010',
};

const term: GlossaryTerm = {
  slug: 'store-sales',
  term: 'Store sales',
  heading: 'What is store sales measurement in Google Ads?',
  aliases: ['store sales', 'store sales measurement', 'store sales conversions', 'in-store sales', 'offline sales measurement'],
  short: 'A Google Ads measurement that estimates in-store purchases and their value driven by your ads',
  seoTitle: 'What Is Store Sales Measurement in Google Ads?',
  description:
    'Store sales measurement estimates in-store purchases driven by Google Ads. See the eligibility thresholds, how counts and values are reported and how to set the value.',
  definition:
    'Store sales is a Google Ads measurement that estimates how many in-store purchases, and how much in-store revenue, your ads drove. It combines store visits, ad interactions, Google Opinion Rewards surveys and optional first-party transaction data. Accounts must be allowlisted, and only aggregated, modeled numbers are reported.',
  takeaways: [
    'Estimates in-store transactions and value driven by ads.',
    'Needs about 300,000 store visits in 90 days.',
    'Store sales can be used in Smart Bidding.',
  ],
  simple:
    'Store sales is like asking a sample of shoppers at the till whether they saw your ad, then estimating the total for the whole shop.',
  rule: {
    title: 'Who can get store sales?',
    paragraphs: [
      [
        'Your account must be allowlisted. For counts and default values you need ',
        { label: 'approximately 300,000 store visits in the last 90 days and over 500,000 account-level ad interactions', href: G.elig },
        ', plus store visit reporting based on location assets.',
      ],
      ['Supported verticals are retail, restaurants, automotive OEM and telecommunications.'],
    ],
    example: [
      ['Made-up numbers: Google reports 1,200 store sales and your default value is $60. Store sales value = 1,200 × $60 = $72,000.'],
      ['With uploaded transactions or automated values, Google uses dynamic values instead of the $60.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 1,200 estimated store sales at a $60 default value give $72,000 of store sales value',
  },
  share: 'Store sales: ad impact on in-store purchases',
  tables: [
    {
      id: 'store-sales-values',
      title: 'How store sales value is reported',
      intro: [['Three ways Google puts a value on store sales.']],
      head: ['Model', 'Where the value comes from'],
      rows: [
        ['Default value', 'One average order value you set'],
        ['Manual dynamic', 'Your uploaded, hashed in-store transactions'],
        ['Automated dynamic', 'Third-party partners (US) or shared receipts'],
      ],
    },
    {
      id: 'store-sales-uploads',
      title: 'Thresholds for transaction uploads',
      intro: [['For manual dynamic values.']],
      head: ['Requirement', 'Minimum'],
      rows: [
        ['Transactions in 90 days', '30,000'],
        ['New transactions in 30 days', '10,000+'],
        ['Upload frequency', 'Daily, or at least weekly'],
      ],
    },
  ],
  how: {
    title: 'How to set it up',
    paragraphs: [
      [
        'After allowlisting, Google ',
        { label: 'automatically creates a conversion action called "Store sales"', href: G.action },
        '. Set its default value to your average order value and choose Last click or Data-driven attribution.',
      ],
      [
        'Store sales counts draw on ',
        { label: 'store visits, Google Opinion Rewards surveys, ad event data and time spent in the store', href: G.about },
        '. To use your own transactions you must accept the customer data terms in Goals settings.',
      ],
    ],
    bullets: [
      ['Check eligibility with your Google rep.'],
      ['Set the default value to your AOV.'],
      ['Upload transactions for dynamic values.'],
      ['Decide if store sales go into bidding.'],
    ],
  },
  mistakes: [
    { title: 'Leaving the default value', body: ['Set it to your real average order value.'] },
    { title: 'Reading it as exact', body: ['It is a modeled estimate, not a till count.'] },
    { title: 'Expecting it without volume', body: ['Small chains do not meet the thresholds.'] },
  ],
  steps: [
    { title: 'Offline data', body: ['See ', { label: 'offline conversion imports', href: '/glossary/offline-conversion-imports' }, '.'] },
    { title: 'Value', body: ['See ', { label: 'conversion value', href: '/glossary/conversion-value' }, '.'] },
    { title: 'Local campaigns', body: ['See ', { label: 'local ads', href: '/glossary/local-ads' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'How do I get store sales in Google Ads?', a: 'Contact your Google Ads representative or support to request allowlisting, if you meet the thresholds.' },
    { q: 'Which campaigns support store sales?', a: 'Search, Shopping, Performance Max, Display, Demand Gen and Video campaigns.' },
    { q: 'Is store sales the same as store visits?', a: 'No. Store visits count visits; store sales estimate purchases and their value.' },
  ],
  bottomLine:
    'Store sales estimate what your ads did in physical stores. It needs large volume and allowlisting; set a real default value and upload transactions for better values.',
  related: ['offline-conversion-imports', 'conversion-value', 'local-ads', 'smart-bidding-exploration', 'first-party-data'],
  sources: [
    { label: 'Google Ads Help: About Google Ads store sales measurement', href: G.about },
    { label: 'Google Ads Help: About store sales conversion action', href: G.action },
    { label: 'Google Ads Help: About store sales availability and eligibility', href: G.elig },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
