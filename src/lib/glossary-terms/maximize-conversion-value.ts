import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  mcv: 'https://support.google.com/google-ads/answer/7684216',
  mc: 'https://support.google.com/google-ads/answer/7381968',
};

const term: GlossaryTerm = {
  slug: 'maximize-conversion-value',
  term: 'Maximize conversion value',
  heading: 'What is Maximize conversion value bidding?',
  aliases: ['Maximize conversion value', 'Maximise conversion value', 'max conversion value', 'maximize conversion value bidding'],
  short: 'A Smart Bidding strategy that tries to get the most total conversion value from your daily budget',
  seoTitle: 'What Is Maximize Conversion Value Bidding in Google Ads?',
  description:
    'Maximize conversion value is a Smart Bidding strategy that aims for the most conversion value within your budget. See how it differs from Maximize conversions and Target ROAS.',
  definition:
    'Maximize conversion value is a Smart Bidding strategy in Google Ads that sets bids in each auction to get the most total conversion value, such as revenue or profit, while spending your budget. It needs conversion tracking with transaction-specific values. With a target ROAS set, it behaves like Target ROAS, and Google now labels that version Target ROAS.',
  takeaways: [
    'Aims for the most value, not the most conversions.',
    'Tries to spend the full daily budget.',
    'Needs real conversion values to work.',
  ],
  simple:
    'Maximize conversions fills the basket with as many items as possible. Maximize conversion value fills it with the most expensive ones it can afford.',
  rule: {
    title: 'How is it different from Maximize conversions?',
    paragraphs: [
      [
        'Maximize conversions aims for the most conversions regardless of their value. Maximize conversion value ',
        { label: 'may bid higher for auctions that would result in greater conversion value', href: G.mcv },
        '.',
      ],
    ],
    example: [
      ['Made-up numbers: with $200 a day, one setup brings 10 orders worth $40 each = $400. Another brings 6 orders worth $90 each = $540.'],
      ['Maximize conversions prefers the 10 orders. Maximize conversion value prefers the $540.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 10 orders at $40 give $400, 6 orders at $90 give $540; Maximize conversion value chases the higher total value',
  },
  share: 'Maximize conversion value: most value from the budget',
  tables: [
    {
      id: 'mcv-vs-others',
      title: 'Value strategies compared',
      intro: [["Based on Google's bidding articles."]],
      head: ['Strategy', 'Goal'],
      rows: [
        ['Maximize conversions', 'Most conversions for the budget'],
        ['Maximize conversion value', 'Most conversion value for the budget'],
        ['Target ROAS', 'Hit an average return on ad spend'],
      ],
    },
    {
      id: 'mcv-demand-gen',
      title: 'Demand Gen eligibility',
      intro: [['You need one of these.']],
      head: ['Option', 'Conversions with value'],
      rows: [
        ['Campaign history', '50 in 35 days, including 10 in the last 7 days'],
        ['Account history', '100 across all Demand Gen campaigns in 35 days'],
        ['Otherwise', 'The strategy cannot be selected'],
      ],
    },
  ],
  how: {
    title: 'Before you switch',
    paragraphs: [
      [
        'Without a target ROAS the strategy tries to spend your full average daily budget. If you spend much less than your budget today, ',
        { label: 'this strategy could significantly increase your spend', href: G.mcv },
        '.',
      ],
      [
        'It ignores existing bid adjustments, except device adjustments of −100%. Google ',
        { label: 'recommends budget simulator and impression share metrics', href: G.mc },
        ' to see the budget opportunity, not the Lost IS (budget) column.',
      ],
    ],
    bullets: [
      ['Send real values with each conversion.'],
      ['Check that the daily budget is one you accept spending.'],
      ['Use Target ROAS if you have a return goal.'],
      ['Wait 1 to 2 conversion cycles after changing values.'],
    ],
  },
  mistakes: [
    { title: 'All conversions worth the same', body: ['Then it acts like Maximize conversions.'] },
    { title: 'Budget much higher than spend', body: ['It will try to spend all of it.'] },
    { title: 'No return goal', body: ['If you need a ROAS floor, set Target ROAS.'] },
  ],
  steps: [
    { title: 'Send values', body: ['See ', { label: 'conversion value', href: '/glossary/conversion-value' }, '.'] },
    { title: 'Set a return goal', body: ['See ', { label: 'target ROAS', href: '/glossary/target-roas' }, '.'] },
    { title: 'Count-based option', body: ['See ', { label: 'Maximize conversions', href: '/glossary/maximize-conversions' }, '.'] },
    { title: 'Full guide', body: ['Read our ', { label: 'Maximize conversion value: which client accounts should use it', href: '/blog/maximize-conversion-value' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'Which campaigns can use Maximize conversion value?', a: 'Google lists Search, Shopping and Demand Gen campaigns for this strategy.' },
    { q: 'What happens if I add a target ROAS?', a: 'It behaves like Target ROAS, and since June 2026 Google labels it Target ROAS.' },
    { q: 'Does it use my bid adjustments?', a: 'No, except device bid adjustments of −100%.' },
  ],
  bottomLine:
    'Maximize conversion value spends your budget to get the most value. It only works with real conversion values; add a target ROAS when you need a return floor.',
  related: ['maximize-conversions', 'target-roas', 'value-based-bidding', 'conversion-value', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: About Maximize conversion value bidding', href: G.mcv },
    { label: 'Google Ads Help: About Maximize conversions bidding', href: G.mc },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
