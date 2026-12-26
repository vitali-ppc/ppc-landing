import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  ecpc: 'https://support.google.com/google-ads/answer/2390590',
  cpc: 'https://support.google.com/google-ads/answer/6297',
  hotel: 'https://support.google.com/google-ads/answer/2464964',
};

const term: GlossaryTerm = {
  slug: 'enhanced-cpc',
  term: 'Enhanced CPC',
  full: 'Enhanced cost per click',
  heading: 'What is Enhanced CPC (ECPC)?',
  aliases: ['Enhanced CPC', 'enhanced CPC', 'ECPC', 'eCPC', 'enhanced cost per click'],
  short: 'A bid strategy that raised or lowered manual bids by conversion chance. Gone from Search and Display since March 2025',
  seoTitle: 'What Is Enhanced CPC (ECPC)? Retired in 2025',
  description:
    'Enhanced CPC adjusted manual bids by how likely a click was to convert. Google removed it from Search and Display in 2025. See what to use instead.',
  definition:
    'Enhanced CPC (ECPC) was a bid strategy that raised your manual bids for clicks that looked likely to convert and lowered them for clicks that did not. From the week of March 31, 2025 it is no longer available for Search and Display campaigns. Campaigns that were not moved to another strategy now effectively run on Manual CPC.',
  takeaways: [
    'ECPC is gone from Search and Display since the week of March 31, 2025.',
    'Campaigns left on ECPC did not stop: they now effectively use Manual CPC.',
    'Google points to Maximize conversions, Target CPA, Maximize conversion value or Target ROAS instead.',
  ],
  simple:
    'ECPC was like a helper who could add a bit to your bid when a buyer looked serious. Google retired the helper. If you never chose a replacement, you are now bidding alone, by hand.',
  rule: {
    title: 'What happened to Enhanced CPC?',
    paragraphs: [
      [
        'Google writes that ',
        { label: 'effective the week of March 31, 2025 ECPC is no longer available for Search and Display campaigns', href: G.ecpc },
        '. Campaigns not migrated before that are now effectively on Manual CPC.',
      ],
      [
        'That matters because Manual CPC never raises a bid on its own. If a campaign relied on ECPC to push bids up for likely buyers, that push is gone without any warning in the campaign.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): your max CPC is $1.00. With ECPC, a click that looked very likely to convert could get a higher bid, for example $1.30, and a weak one less, for example $0.70.',
      ],
      [
        'Now every click gets the same $1.00. The likely buyer may be lost to a competitor, and the weak click costs more than before. Check old ECPC campaigns for that change.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Enhanced CPC example: with ECPC a $1.00 bid could rise to $1.30 for a likely buyer and drop to $0.70 for a weak click. Since March 2025 every click gets the same $1.00, as on Manual CPC',
  },
  share: 'Enhanced CPC: retired from Search and Display in 2025',
  tables: [
    {
      id: 'ecpc-replacements',
      title: 'What to use instead of Enhanced CPC',
      intro: [['Google\'s own list on the ECPC page.']],
      head: ['Goal', 'Bid strategy', 'Needs'],
      rows: [
        ['Most conversions', 'Max conversions, Target CPA', 'Conversion tracking'],
        ['Most value', 'Max conv. value, Target ROAS', '2+ different values'],
        ['Visits or reach', 'Max clicks, Target CPM', 'No conversions needed'],
        ['Display, pay for results', 'Pay for conversions', 'If eligible'],
      ],
      outro: [
        [
          'Before value bidding, Google asks for ',
          { label: 'enough conversions with value, two or more different values', href: G.ecpc },
          '.',
        ],
      ],
    },
    {
      id: 'ecpc-vs-manual',
      title: 'Enhanced CPC vs Manual CPC',
      intro: [['What changed for campaigns that were not moved.']],
      head: ['Point', 'ECPC (before 2025)', 'Manual CPC (now)'],
      rows: [
        ['Bid per click', 'Adjusted by conversion chance', 'Your bid as set'],
        ['Can pay above max CPC', 'Yes', 'Only with bid adjustments'],
        ['Uses conversion data', 'Yes', 'No'],
      ],
      outro: [
        [
          'Google notes that actual CPC ',
          { label: 'may exceed max CPC with Enhanced CPC or a bid adjustment', href: G.cpc },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How did Enhanced CPC work?',
    paragraphs: [
      [
        'ECPC ',
        { label: 'combined manual bidding with Smart Bidding', href: G.ecpc },
        '. You set the bid, and each time the ad could show, ECPC adjusted it up or down by how likely the click was to convert. With conversion value it also looked at the expected value, but only in Search campaigns.',
      ],
      [
        'After the change, Google advises to watch performance closely while switching, and to manage spend with budgets and targets as bidding adjusts. Hotel campaigns have ',
        { label: 'their own Enhanced CPC bids page', href: G.hotel },
        ', separate from Search and Display.',
      ],
    ],
    bullets: [
      ['You set a manual max CPC.'],
      ['ECPC estimated how likely each click was to convert.'],
      ['It raised the bid for likely clicks and lowered it for weak ones.'],
      ['Since March 2025 this stopped in Search and Display.'],
      ['Those campaigns now bid your manual CPC as set.'],
    ],
  },
  mistakes: [
    { title: 'Thinking the campaign still uses ECPC', body: ['The setting may have shown in the interface for a while, but the strategy itself was gone. It behaves like Manual CPC.'] },
    { title: 'Switching to value bidding with one value', body: ['Target ROAS needs conversions with different values. With one fixed value, use Target CPA.'] },
    { title: 'No monitoring after the switch', body: ['A new strategy changes bids. Watch cost and conversions for the first weeks.'] },
    { title: 'Following old guides', body: ['Articles before 2025 still recommend ECPC. It is not an option in Search or Display anymore.'] },
  ],
  steps: [
    { title: 'Find old ECPC campaigns', body: ['Look for Search and Display campaigns that were on ECPC and are now on Manual CPC.'] },
    { title: 'Check the data', body: ['With enough conversions, Smart Bidding is the natural next step.'] },
    { title: 'Pick by goal', body: ['Conversions: Target CPA. Value with different amounts: Target ROAS.'] },
    {
      title: 'Give it time',
      body: ['A new strategy goes through a ', { label: 'learning phase', href: '/glossary/learning-phase' }, '. Judge after it settles.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows if your conversion tracking is ready for Smart Bidding, the step after Enhanced CPC.',
  },
  faq: [
    { q: 'Is Enhanced CPC still available?', a: 'Not for Search and Display campaigns. Google removed it from the week of March 31, 2025.' },
    { q: 'What happened to campaigns on ECPC?', a: 'Campaigns that were not moved to another strategy now effectively use Manual CPC.' },
    { q: 'What should I use instead of ECPC?', a: 'Google suggests Maximize conversions or Target CPA for conversions, and Maximize conversion value or Target ROAS for value.' },
    { q: 'Could ECPC pay more than my max CPC?', a: 'Yes. Google notes actual CPC may exceed max CPC with Enhanced CPC or a bid adjustment.' },
  ],
  bottomLine:
    'Enhanced CPC is retired from Search and Display, and campaigns left on it now bid like Manual CPC. Find them, check if conversion tracking is ready, and move them to the Smart Bidding strategy that matches your goal.',
  related: ['bid-strategy', 'smart-bidding', 'target-cpa', 'target-roas', 'cost-per-click'],
  sources: [
    { label: 'Google Ads Help: Enhanced CPC (ECPC)', href: G.ecpc },
    { label: 'Google Ads Help: Actual cost-per-click (CPC)', href: G.cpc },
    { label: 'Google Ads Help: About Enhanced CPC bids for hotel campaigns', href: G.hotel },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
