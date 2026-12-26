import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  daily: 'https://support.google.com/google-ads/answer/6385083',
  over: 'https://support.google.com/google-ads/answer/1704443',
  report: 'https://support.google.com/google-ads/answer/9962086',
  total: 'https://support.google.com/google-ads/answer/10486938',
};

const term: GlossaryTerm = {
  slug: 'budget-pacing',
  term: 'Budget pacing',
  heading: 'What is budget pacing in Google Ads?',
  aliases: ['budget pacing', 'ad spend pacing', 'google ads budget pacing', 'spend pacing'],
  short: 'How Google spreads your campaign budget across the days of the month: up to 2x on some days, 30.4x per month',
  seoTitle: 'What Is Budget Pacing in Google Ads? The 2x Rule',
  description:
    'Budget pacing is how Google spreads your budget over the month: up to 2x the daily budget on a busy day, never over 30.4x a month. See the rule.',
  definition:
    'Budget pacing is how Google Ads spreads a campaign\'s budget over the month. With an average daily budget, Google spends more on days likely to bring clicks and conversions and less on quiet days. On one day it can spend up to twice the daily budget, but over a month you never pay more than 30.4 times it.',
  takeaways: [
    'Daily limit: 2x the average daily budget on any one day, for most campaigns.',
    'Monthly limit: 30.4x the average daily budget (365 / 12 days).',
    'The budget report shows cost to date and a forecast for the month.',
  ],
  simple:
    'Your daily budget is a monthly budget split into days. Google can spend more on a busy Monday and less on a quiet Sunday, as long as the month adds up.',
  rule: {
    title: 'How much can Google spend in a day?',
    paragraphs: [
      [
        'On a given day a campaign ',
        { label: 'might spend up to twice your average daily budget', href: G.over },
        ' to catch traffic swings. At the end of the month you will have spent no more than 30.4 times it.',
      ],
      [
        'Served costs can sometimes run over these limits, but Google says ',
        { label: 'you never pay more than your spending limits', href: G.over },
        '.',
      ],
    ],
    example: [
      [
        'Google\'s example: an average daily budget of $10. The daily spending limit is $10 x 2 = $20, the monthly limit $10 x 30.4 = $304.',
      ],
      [
        'Going the other way: to spend $304 a month, divide by 30.4 and set $10 a day.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Budget pacing example from Google: $10 average daily budget, up to $20 on one day, never more than $304 in a month',
  },
  share: 'Budget pacing: 2x a day, 30.4x a month',
  tables: [
    {
      id: 'pacing-limits',
      title: 'Spending limits for a $10 daily budget',
      intro: [['Google\'s numbers.']],
      head: ['Limit', 'Formula', 'Amount'],
      rows: [
        ['Average daily budget', 'Set by you', '$10'],
        ['Daily spending limit', '2 x daily budget', '$20'],
        ['Monthly spending limit', '30.4 x daily budget', '$304'],
      ],
      outro: [['Google notes the limits apply to most campaigns; some campaign types differ.']],
    },
    {
      id: 'daily-vs-total',
      title: 'Average daily vs campaign total budget',
      intro: [['From Google\'s campaign total budgets page.']],
      head: ['Point', 'Average daily', 'Campaign total'],
      rows: [
        ['Pacing', '2x day, 30.4x month', 'Spreads total over the dates'],
        ['Daily limit', 'Yes', 'No'],
        ['Fits', 'Ongoing campaigns', 'Fixed event, 3 to 90 days'],
        ['Change type later', 'Not after creation', 'New campaigns only'],
      ],
      outro: [
        [
          'Demand Gen and YouTube total budgets can run ',
          { label: 'up to 1 year', href: G.total },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to check pacing',
    paragraphs: [
      [
        'Open the ',
        { label: 'budget report', href: G.report },
        ' from the Budget column: it shows the monthly spending limit, cost to date and a monthly forecast with a shaded range.',
      ],
      [
        'Budget changes show as arrows on the chart. Google warns that ad schedules are not reflected in the forecast.',
      ],
      [
        'For a fixed event, a ',
        { label: 'campaign total budget', href: G.total },
        ' paces differently: it checks what is spent so far and adjusts daily spend to use the total by the end date.',
      ],
    ],
    bullets: [
      ['Set a monthly amount and divide by 30.4.'],
      ['Open the budget report mid-month.'],
      ['Compare forecast with the monthly limit.'],
      ['Change the budget rarely.'],
      ['For a fixed event, use a campaign total budget.'],
    ],
  },
  mistakes: [
    { title: 'Panic at a 2x day', body: ['It is allowed; the month still caps at 30.4x.'] },
    { title: 'Daily x 30 for the month', body: ['Google uses 30.4, not 30.'] },
    { title: 'Frequent edits', body: ['Google advises against them: they cause uneven spend.'] },
    { title: 'Forgetting ad schedules', body: ['The forecast ignores them.'] },
  ],
  steps: [
    { title: 'Start from the month', body: ['Monthly amount / 30.4.'] },
    { title: 'Watch the report', body: ['Cost to date vs forecast.'] },
    {
      title: 'Pool budgets if needed',
      body: ['See ', { label: 'shared budgets', href: '/glossary/shared-budgets' }, '.'],
    },
    { title: 'Use total budgets for events', body: ['3 to 90 days, no daily limit.'] },
  ],
  faq: [
    { q: 'What is budget pacing in Google Ads?', a: 'How Google spreads your budget over the month, spending more on busy days and less on quiet ones.' },
    { q: 'Can Google spend more than my daily budget?', a: 'Yes, up to twice the average daily budget on one day for most campaigns.' },
    { q: 'What is the monthly limit?', a: '30.4 times your average daily budget. A $10 daily budget means at most $304 a month.' },
    { q: 'Where do I see pacing?', a: 'In the budget report, which shows cost to date, the monthly limit and a forecast.' },
  ],
  bottomLine:
    'Budget pacing lets Google move spend between days, never beyond 30.4 times your daily budget a month. Plan from the monthly amount and check the budget report, not single days.',
  related: ['shared-budgets', 'bid-strategy', 'maximize-conversions', 'impression-share'],
  sources: [
    { label: 'Google Ads Help: About average daily budgets', href: G.daily },
    { label: 'Google Ads Help: About overdelivery and your average daily budget', href: G.over },
    { label: 'Google Ads Help: About your budget report', href: G.report },
    { label: 'Google Ads Help: About campaign total budgets', href: G.total },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
