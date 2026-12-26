import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  about: 'https://support.google.com/google-ads/answer/15489627',
  how: 'https://support.google.com/google-ads/answer/18743168',
  faq: 'https://support.google.com/google-ads/answer/16294223',
};

const term: GlossaryTerm = {
  slug: 'smart-bidding-exploration',
  term: 'Smart Bidding Exploration',
  heading: 'What is Smart Bidding Exploration?',
  aliases: ['Smart Bidding Exploration', 'smart bidding exploration', 'bidding exploration', 'flexible ROAS'],
  short: 'An opt-in Target ROAS setting that accepts a 5% to 30% lower ROAS so Google can bid on new kinds of searches',
  seoTitle: 'What Is Smart Bidding Exploration in Google Ads?',
  description:
    'Smart Bidding Exploration lets Target ROAS accept a 5% to 30% lower return to win new searches. See how it works, who can use it, how to judge it.',
  definition:
    'Smart Bidding Exploration is an opt-in Google Ads setting for Target ROAS campaigns on Search, Shopping and Performance Max. You accept a ROAS 5% to 30% below your target, and Google uses that room to bid higher on promising searches you already qualify for but were losing. It does not widen your keywords.',
  takeaways: [
    'Only with Target ROAS, and only if the campaign is not limited by budget.',
    'You pick a tolerance of 5% to 30%. A 200% target with 10% becomes 180%.',
    'Judge it on traffic diversity after at least 6 weeks, not on ROAS alone.',
  ],
  simple:
    'Your rule says "every $1 must bring back $2". Exploration says "for a while, $1.80 is fine, if it lets me try new kinds of customers". Google uses that slack to test new searches.',
  rule: {
    title: 'How does the ROAS tolerance work?',
    paragraphs: [
      [
        'Exploration ',
        { label: 'lowers your target ROAS by up to the tolerance you choose, between 5% and 30%', href: G.how },
        '. That gives the algorithm room to bid higher on high-potential searches.',
      ],
      [
        'Unlike simply lowering the target, it ',
        { label: 'raises bids selectively, not uniformly across all traffic', href: G.about },
        '. Google says a plain lower target often does not add much traffic diversity.',
      ],
    ],
    example: [
      [
        'Google\'s example: target ROAS 200%, tolerance 10%. The effective target becomes 180%.',
      ],
      [
        'Google says to expect results within about 15% of that 180% over 1 to 2 conversion cycles. If 180% is still profitable for you, the test is safe to run.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Smart Bidding Exploration example from Google: target ROAS 200% with 10% tolerance becomes 180% effective target, used to bid on new search categories',
  },
  share: 'Smart Bidding Exploration: a bit less ROAS, new searches',
  tables: [
    {
      id: 'exploration-eligibility',
      title: 'Who can use Smart Bidding Exploration?',
      intro: [['Eligibility rules from Google Ads Help.']],
      head: ['Rule', 'Requirement', 'Note'],
      rows: [
        ['Campaign type', 'Search, Shopping, PMax', 'PMax without feed: Search only'],
        ['Bid strategy', 'Target ROAS', 'Required'],
        ['Budget', 'Not limited', 'Limits pause exploring'],
        ['Portfolio strategy', 'Search only', 'Not Shopping or PMax'],
      ],
      outro: [['Google does not recommend it for campaigns with heavy budget limits or rigid ROAS targets.']],
    },
    {
      id: 'exploration-vs-lower-target',
      title: 'Exploration vs just lowering the target',
      intro: [['Google compares the two directly.']],
      head: ['Point', 'Exploration', 'Lower target ROAS'],
      rows: [
        ['Bids', 'Raised selectively', 'Raised everywhere'],
        ['New search categories', 'Main goal', 'Often few'],
        ['Main metric', 'Traffic diversity', 'ROAS and volume'],
      ],
      outro: [
        [
          'Read the basics first: ',
          { label: 'Target ROAS', href: '/glossary/target-roas' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to use Smart Bidding Exploration',
    paragraphs: [
      [
        'Think of your keywords as a pond. Google says exploration ',
        { label: 'does not change the size of the pond, it upgrades the rod', href: G.how },
        ': it catches long-tail searches you already qualify for.',
      ],
      [
        'It works with broad match, Dynamic Search Ads and AI Max. Google suggests turning it on ',
        { label: 'at least 6 weeks before a big sales peak', href: G.about },
        ' and running it at least 6 weeks to see the impact.',
      ],
      [
        'Success is measured by traffic diversity: the number of distinct search categories with impressions, clicks and conversions, in the bid strategy report.',
      ],
    ],
    bullets: [
      ['Check the campaign uses Target ROAS.'],
      ['Make sure the budget is not limiting it.'],
      ['Pick a tolerance you can afford, 5% to 30%.'],
      ['Run at least 6 weeks.'],
      ['Read traffic diversity and ROAS in the bid strategy report.'],
    ],
  },
  mistakes: [
    { title: 'Turning it on with a tight budget', body: ['Budget limits pause exploration.'] },
    { title: 'Judging by ROAS in week 1', body: ['Google says at least 6 weeks.'] },
    { title: 'A tolerance you cannot afford', body: ['Check the lower ROAS is still profitable.'] },
    { title: 'Expecting new keywords', body: ['It does not expand broad match.'] },
  ],
  steps: [
    {
      title: 'Know your break-even',
      body: ['See ', { label: 'break-even ROAS', href: '/glossary/break-even-roas' }, '.'],
    },
    { title: 'Pick a safe tolerance', body: ['Start low, such as 10%.'] },
    { title: 'Plan ahead of peaks', body: ['6 weeks before major sales.'] },
    { title: 'Track diversity', body: ['New search categories with conversions.'] },
  ],
  faq: [
    { q: 'What is Smart Bidding Exploration?', a: 'An opt-in Target ROAS setting that accepts a 5% to 30% lower ROAS so Google can bid on more high-potential searches.' },
    { q: 'Which campaigns can use it?', a: 'Search, Shopping and Performance Max campaigns using Target ROAS and not limited by budget.' },
    { q: 'Does it expand my keywords?', a: 'No. It does not expand broad match; it bids on searches you already qualify for.' },
    { q: 'How long should I run it?', a: 'Google recommends at least 6 weeks to understand the impact.' },
  ],
  bottomLine:
    'Smart Bidding Exploration buys new kinds of searches with a small, chosen ROAS discount. Use it only if the lower ROAS is still profitable, give it 6 weeks, and judge it on traffic diversity.',
  related: ['target-roas', 'smart-bidding', 'break-even-roas', 'value-based-bidding', 'ai-max'],
  sources: [
    { label: 'Google Ads Help: About Smart Bidding Exploration', href: G.about },
    { label: 'Google Ads Help: How Smart Bidding Exploration for Search, Performance Max, and Shopping campaigns works', href: G.how },
    { label: 'Google Ads Help: Frequently asked questions about Smart Bidding Exploration', href: G.faq },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
