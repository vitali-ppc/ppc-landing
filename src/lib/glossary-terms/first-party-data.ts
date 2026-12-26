import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  dm: 'https://support.google.com/google-ads/answer/13761872',
  gateway: 'https://support.google.com/google-ads/answer/16214371',
  sst: 'https://support.google.com/tagmanager/answer/13387731',
};

const term: GlossaryTerm = {
  slug: 'first-party-data',
  term: 'First-party data strategy',
  heading: 'What is a first-party data strategy?',
  aliases: ['first-party data strategy', 'First-party data strategy', 'first-party data', 'first party data', '1P data'],
  short: 'A plan to collect your own customer data with consent and connect it to your ads for measurement and targeting',
  seoTitle: 'What Is a First-Party Data Strategy for Google Ads?',
  description:
    'A first-party data strategy means collecting your own customer data and connecting it to Google Ads. See the parts it needs and the Google tools for it.',
  definition:
    'A first-party data strategy is a plan to collect data about your customers yourself, with their consent, and connect it to your advertising. First-party data is what people share with you directly: purchases, sign-ups, emails, store visits. In Google Ads it feeds conversion measurement, Customer Match audiences and bidding.',
  takeaways: [
    'First-party data comes from your own site, app, store and CRM, not from other companies.',
    'In Google Ads it has three uses: measuring conversions, building audiences and guiding bidding.',
    'Google\'s tools for it: the Google tag, Google tag gateway, Data Manager, enhanced conversions and Customer Match.',
  ],
  simple:
    'It is like a shop keeping its own customer book instead of asking the street for gossip. The shop knows who bought, what and when, and can tell its ads to find more people like them.',
  rule: {
    title: 'What are the parts of a first-party data strategy?',
    paragraphs: [
      [
        'Google describes the goal as ',
        { label: 'getting a clear picture of customers across your website, app and store', href: G.gateway },
        ', and connecting that data to your ads with Google Ads Data Manager.',
      ],
      [
        'In practice it has three steps: collect (a working tag and forms with consent), connect (send the data to Google Ads), and use it (conversions, audiences, bidding). A gap in the first step makes the other two weak.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop has 12,000 customers in its CRM. Through Data Manager it connects the CRM once and uses the same connection for two jobs.',
      ],
      [
        'Job 1: Customer Match, to reach those 12,000 people or exclude them from new-customer campaigns. Job 2: importing offline sales, so Google Ads sees purchases made after a call. One connection, two uses.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'First-party data example: a CRM with 12,000 customers is connected once through Data Manager and used for two jobs, Customer Match audiences and offline conversion import',
  },
  share: 'Collect, connect, use: your own customer data',
  tables: [
    {
      id: 'first-vs-third-party',
      title: 'First-party vs third-party data',
      intro: [['Who collected the data decides what it is.']],
      head: ['Point', 'First-party', 'Third-party'],
      rows: [
        ['Collected by', 'You', 'Another company'],
        ['Examples', 'Orders, sign-ups, CRM', 'Third-party cookies'],
        ['Consent', 'You ask for it', 'Out of your hands'],
      ],
      outro: [
        [
          'Server-side tagging in a first-party context ',
          { label: 'keeps website data and cookies within your domain', href: G.sst },
          '.',
        ],
      ],
    },
    {
      id: 'google-tools',
      title: 'Google tools for first-party data',
      intro: [['Each tool covers one part of the strategy.']],
      head: ['Tool', 'Part', 'What it does'],
      rows: [
        ['Google tag', 'Collect', 'Measures site actions'],
        ['Google tag gateway', 'Collect', 'Serves tags from your domain'],
        ['Data Manager', 'Connect', 'Brings CRM and other data in'],
        ['Customer Match', 'Use', 'Audiences from your lists'],
        ['Enhanced conversions', 'Use', 'Better conversion matching'],
      ],
      outro: [['You do not need all of them on day one. A working tag and one connected customer list are a strong start.']],
    },
  ],
  how: {
    title: 'How do you connect first-party data to Google Ads?',
    paragraphs: [
      [
        'Google Ads Data Manager is ',
        { label: 'a point-and-click tool to bring your customer data from outside Google into Google Ads', href: G.dm },
        '. You connect a data source once, like BigQuery or HubSpot, and use it in several places, like Customer Match and offline conversion import. You find it under Tools, Data manager.',
      ],
      [
        'The same page holds consent settings: ',
        { label: 'default settings for personal data Google receives through your tag or uploads', href: G.dm },
        '. Consent comes first, because data collected without it should not be used.',
      ],
    ],
    bullets: [
      ['Collect: the Google tag and forms record actions with consent.'],
      ['Store: orders and customers live in your CRM or database.'],
      ['Connect: Data Manager brings them into Google Ads.'],
      ['Use: conversions, Customer Match audiences, bidding.'],
      ['Check: consent settings and data strength in Data Manager.'],
    ],
  },
  mistakes: [
    { title: 'Collecting without consent', body: ['Data without proper consent is a legal risk and should not feed ads. Set consent first.'] },
    { title: 'Uploading lists by hand forever', body: ['Lists go stale. Data Manager can keep a connection updated.'] },
    { title: 'Only audiences, no measurement', body: ['First-party data does the most when it improves conversion tracking, because bidding learns from that.'] },
    { title: 'Waiting for a perfect setup', body: ['Start with the tag and one list. Add sources step by step.'] },
  ],
  steps: [
    { title: 'Check the tag', body: ['Make sure the Google tag records your key actions on every page.'] },
    { title: 'Set consent', body: ['In Data manager, review consent settings for your tag and uploads.'] },
    { title: 'Connect one source', body: ['Connect your CRM or customer list through Data Manager.'] },
    {
      title: 'Use it twice',
      body: ['Use the same connection for ', { label: 'Customer Match', href: '/glossary/customer-match' }, ' and for better conversion measurement.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows how your Google Ads conversions are set up, the measurement part of a first-party data strategy.',
  },
  faq: [
    { q: 'What is first-party data?', a: 'Data people share with you directly, like purchases, sign-ups and emails, collected on your own site, app or store.' },
    { q: 'What is a first-party data strategy?', a: 'A plan to collect your own customer data with consent and connect it to your ads for measurement, audiences and bidding.' },
    { q: 'How do I bring first-party data into Google Ads?', a: 'Through Google Ads Data Manager, which connects sources like BigQuery or HubSpot and sends the data to uses like Customer Match.' },
    { q: 'Where is Data Manager?', a: 'In Google Ads under Tools, Data manager.' },
  ],
  bottomLine:
    'A first-party data strategy means knowing your customers from your own data and letting your ads learn from it. Start with consent and a working tag, connect one customer source through Data Manager, and use it for both measurement and audiences.',
  related: ['customer-match', 'enhanced-conversions', 'conversion-tracking', 'server-side-tagging', 'new-customer-acquisition'],
  sources: [
    { label: 'Google Ads Help: About Google Ads Data Manager', href: G.dm },
    { label: 'Google Ads Help: Google tag gateway for advertisers', href: G.gateway },
    { label: 'Tag Manager Help: Client-side tagging vs. server-side tagging', href: G.sst },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
