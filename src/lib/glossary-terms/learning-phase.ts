import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  learning: 'https://support.google.com/google-ads/answer/13020501',
  statuses: 'https://support.google.com/google-ads/answer/6263057',
  goals: 'https://support.google.com/google-ads/answer/14571185',
};

const term: GlossaryTerm = {
  slug: 'learning-phase',
  term: 'Learning phase',
  heading: 'What is the learning phase in Google Ads?',
  aliases: ['learning phase', 'Learning phase', 'learning status', 'Learning status', 'bid strategy learning'],
  short: 'The "Learning" status Google Ads shows for up to 7 days after a big change to a Smart Bidding strategy',
  seoTitle: 'What Is the Learning Phase in Google Ads? (2026 Rules)',
  description:
    'The learning phase is the "Learning" status after big Smart Bidding changes. See what triggers it, what does not, and when to judge the results.',
  definition:
    'The learning phase is the time after a big change when Smart Bidding adjusts to new conditions. Google Ads shows it as a "Learning" bid strategy status for up to 7 days. Ads keep running as normal. Performance usually settles within 1 to 2 conversion cycles, which can take longer than the status itself.',
  takeaways: [
    'Three things trigger Learning: a new or restarted strategy, adding or removing campaigns or keywords, and a big change of conversion goals.',
    'Budget, target, ad and targeting changes do not trigger Learning, Google says.',
    'The label goes after 7 days at most. Judge results after 1 to 2 conversion cycles, then over 2 cycles or 2 weeks, whichever is longer.',
  ],
  simple:
    'When you move furniture around at home, you bump into things for a few days. You still live there and use the room. The learning phase is Google Ads getting used to the new layout.',
  rule: {
    title: 'How long does the learning phase last?',
    paragraphs: [
      [
        'The "Learning" label ',
        { label: 'never lasts more than 7 days', href: G.learning },
        '. But Google writes that performance typically reaches the new goal within 1 to 2 conversion cycles. A conversion cycle is how long it takes from a click to a conversion.',
      ],
      [
        'After that, Google advises to ',
        { label: 'evaluate over 2 conversion cycles or a 2 week window, whichever is longer', href: G.learning },
        ', because conversions take days to come in.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): you change the conversion goal of a campaign on day 0. Most of your customers buy within 5 days of the click, so one cycle is 5 days. The label goes by day 7, results settle by day 10 (2 cycles).',
      ],
      [
        'Then you judge on 14 days, because 2 weeks is longer than 2 cycles of 5 days. So the fair answer comes around day 24. A business with a 20-day cycle would wait 40 days to settle and then judge on 40 more.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Learning phase example with a 5-day conversion cycle: change on day 0, Learning label gone by day 7, results settle by day 10, judge days 11 to 24',
  },
  share: 'Learning: up to 7 days. Results: 1 to 2 conversion cycles',
  tables: [
    {
      id: 'what-triggers-learning',
      title: 'What triggers the learning phase?',
      intro: [['From Google\'s list. Changes that do not trigger it still take effect in the next auction.']],
      head: ['Change', 'Learning status?', 'Why'],
      rows: [
        ['New or restarted bid strategy', 'Yes', 'New strategy'],
        ['Add or remove campaigns, keywords', 'Yes', 'Composition change'],
        ['Big change of conversion goals', 'Yes', 'Goal change'],
        ['New portfolio strategy', 'Yes', 'Structural change'],
        ['Budget or target change', 'No', 'Works right away'],
        ['New ads or new targeting', 'No', 'History is kept'],
      ],
      outro: [['"No Learning status" does not mean "no effect". A big target change still moves results over your conversion cycle.']],
    },
    {
      id: 'when-to-judge',
      title: 'When can you judge results?',
      intro: [['Settle time is 2 cycles, then judge on 2 cycles or 2 weeks, whichever is longer.']],
      head: ['Conversion cycle', 'Settled by', 'Fair answer by'],
      rows: [
        ['1 day', 'Day 2', 'Day 16'],
        ['5 days', 'Day 10', 'Day 24'],
        ['20 days', 'Day 40', 'Day 80'],
      ],
      outro: [['Use the longer of the two in your plans. Many changes are undone too early, in the middle of settling.']],
    },
  ],
  how: {
    title: 'How does the learning phase work in Google Ads?',
    paragraphs: [
      [
        'You see it in the bid strategy status. Hover over "Learning" and Google tells you which of three reasons applies: ',
        { label: 'new strategy, composition change or goal change', href: G.learning },
        '. ',
        { label: 'Bid strategy statuses', href: G.statuses },
        ' are not available in Hotel campaigns.',
      ],
      [
        'In 2026 Google says clearly that ',
        { label: 'changes to budgets, targets, creatives or targeting never trigger Learning status', href: G.learning },
        ' and never remove historical data. Many older guides still say a budget change restarts learning.',
      ],
      [
        'Smart Bidding never starts from zero if the account has conversion history. It uses data from similar campaigns. During Learning, the campaign ',
        { label: 'runs and enters auctions as normal', href: G.learning },
        '. Secondary metrics like clicks or CPC may move, because bidding follows only your primary goal.',
      ],
    ],
    bullets: [
      ['You make a structural change, like a new goal.'],
      ['The bid strategy shows "Learning" for up to 7 days.'],
      ['Ads keep running, Smart Bidding adjusts with all account data.'],
      ['Results settle within 1 to 2 conversion cycles.'],
      ['You judge on 2 cycles or 2 weeks, whichever is longer.'],
    ],
  },
  mistakes: [
    { title: 'Judging on day 3', body: ['Conversions from the first days are still coming in. A bad first week often fixes itself.'] },
    { title: 'Stacking changes', body: ['A new goal on Monday and new keywords on Thursday mean two learning periods and no way to tell which one helped.'] },
    { title: 'Fearing budget changes', body: ['Google says budget changes do not trigger Learning. You can scale a campaign without waiting.'] },
    { title: 'Many target changes in one cycle', body: ['Google advises against several target changes within one conversion cycle. Each one moves the goal again.'] },
  ],
  steps: [
    { title: 'Know your conversion cycle', body: ['In the "Days to conversion" report, find how many days most conversions take after the click.'] },
    { title: 'Plan the date to judge', body: ['2 cycles to settle, then 2 cycles or 2 weeks to judge. Write the date down before you change anything.'] },
    { title: 'Change one thing', body: ['Make one structural change at a time, so you know what caused the result.'] },
    {
      title: 'Keep enough data',
      body: ['Join small campaigns so bidding learns from more conversions. See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'],
    },
  ],
  faq: [
    { q: 'How long is the learning phase in Google Ads?', a: 'The Learning status lasts up to 7 days. Results usually settle within 1 to 2 conversion cycles.' },
    { q: 'Does changing the budget restart learning?', a: 'No. Google says budget, target, ad and targeting changes never trigger Learning status.' },
    { q: 'Do my ads stop during learning?', a: 'No. The campaign runs and competes in auctions as normal.' },
    { q: 'What triggers the learning phase?', a: 'A new or restarted bid strategy, adding or removing campaigns or keywords, and a big change of conversion goals.' },
  ],
  bottomLine:
    'The learning phase is short, the time to judge is longer. Make one structural change at a time, know your conversion cycle, and do not judge before 2 cycles have passed and then 2 more cycles or 2 weeks of data are in.',
  related: ['smart-bidding', 'bid-strategy', 'target-roas', 'target-cpa'],
  sources: [
    { label: 'Google Ads Help: About Smart Bidding learning', href: G.learning },
    { label: 'Google Ads Help: About bid strategy statuses', href: G.statuses },
    { label: 'Google Ads Help: Changing conversion goals and actions used for Smart Bidding', href: G.goals },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
