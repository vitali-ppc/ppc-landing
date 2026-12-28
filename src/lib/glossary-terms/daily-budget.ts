import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are from Google's articles or made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/6385083',
  overview: 'https://support.google.com/google-ads/answer/10486536',
  changes: 'https://support.google.com/google-ads/answer/10487143',
};

const term: GlossaryTerm = {
  slug: 'daily-budget',
  term: 'Average daily budget',
  heading: 'What is an average daily budget in Google Ads?',
  aliases: ['average daily budget', 'daily budget', 'Google Ads daily budget', 'campaign budget', 'campaign total budget'],
  short: 'The average amount a campaign may spend per day, with a daily limit of 2x and a monthly limit of 30.4x',
  seoTitle: 'Google Ads Average Daily Budget: The 2x and 30.4x Rules',
  description:
    'An average daily budget lets Google spend up to 2x on a single day but no more than 30.4x per month. See how limits work, budget changes and campaign total budgets.',
  definition:
    'An average daily budget is the average amount you set for a campaign to spend per day over a month. Google may spend less on some days and more on others, up to 2 times the budget on one day for most campaigns. Over a month it will not bill more than 30.4 times the budget, the average number of days in a month.',
  takeaways: [
    'One day can cost up to 2x the budget.',
    'A month never costs more than 30.4x.',
    'Monthly budget / 30.4 = daily budget.',
  ],
  simple:
    'An average daily budget is a monthly allowance split into days: some days you spend more, some less, the month stays the same.',
  rule: {
    title: 'How much can a campaign spend?',
    paragraphs: [
      [
        'You will never pay more than ',
        { label: 'two times your average daily budget on a day, or 30.4 times it in a month', href: G.about },
        ', for most campaigns. Google spends more on days when clicks and conversions are more likely.',
      ],
    ],
    example: [
      ["Google's example: a $10 daily budget gives a daily limit of $10 × 2 = $20 and a monthly limit of $10 × 30.4 = $304."],
      ['To spend $608 a month, set $608 / 30.4 = $20 a day.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: a $10 average daily budget, a $20 daily spending limit and a $304 monthly spending limit",
  },
  share: 'Average daily budget: 2x a day, 30.4x a month',
  tables: [
    {
      id: 'budget-limits',
      title: 'Budget and its limits',
      intro: [["From Google's budgets overview, for most campaigns."]],
      head: ['Concept', 'Formula', '$10 budget'],
      rows: [
        ['Average daily budget', 'What you set', '$10'],
        ['Daily spending limit', 'Budget × 2', '$20'],
        ['Monthly spending limit', 'Budget × 30.4', '$304'],
      ],
    },
    {
      id: 'budget-types',
      title: 'Three kinds of budgets',
      intro: [['Other options Google lists.']],
      head: ['Budget', 'Use for'],
      rows: [
        ['Average daily budget', 'Ongoing campaigns'],
        ['Shared budget', 'One amount across several campaigns'],
        ['Campaign total budget', 'Fixed 3 to 90 day flights, hard cap'],
      ],
    },
  ],
  how: {
    title: 'What happens when you change it',
    paragraphs: [
      [
        'On a day with several edits, ',
        { label: 'your daily spending limit will be based on the highest average daily budget that you chose for that day', href: G.changes },
        '. For the rest of the month, spend will not exceed the new budget times the remaining days.',
      ],
      [
        'Served cost can exceed the limit on a busy day, but ',
        { label: 'your billed cost will never exceed your spending limits', href: G.overview },
        '. A campaign total budget has no daily cap, and you cannot switch an existing campaign to it.',
      ],
    ],
    bullets: [
      ['Plan monthly, divide by 30.4.'],
      ['Expect daily swings up to 2x.'],
      ['Avoid many edits in one day.'],
      ['Use total budgets for short sales.'],
    ],
  },
  mistakes: [
    { title: 'Panicking at a 2x day', body: ['The month still stays within 30.4x.'] },
    { title: 'Raising and lowering the same day', body: ['The highest value sets that day\'s limit.'] },
    { title: 'Dividing by 30 or 31', body: ['Google uses 30.4.'] },
  ],
  steps: [
    { title: 'Spend pace', body: ['See ', { label: 'budget pacing', href: '/glossary/budget-pacing' }, '.'] },
    { title: 'Several campaigns', body: ['See ', { label: 'shared budgets', href: '/glossary/shared-budgets' }, '.'] },
    { title: 'Forecasts', body: ['See ', { label: 'Performance Planner', href: '/glossary/performance-planner' }, '.'] },
  ],
  faq: [
    { q: 'Why did Google spend more than my daily budget?', a: 'Google can spend up to 2x the average daily budget on a day for most campaigns, and balances it over the month.' },
    { q: 'How do I turn a monthly budget into a daily one?', a: 'Divide it by 30.4. $304 / 30.4 = $10 a day.' },
    { q: 'Can I pay more than the monthly limit?', a: 'No. Billed cost never exceeds the spending limits; Google covers the difference.' },
  ],
  bottomLine:
    'The average daily budget is a monthly budget in daily form. Expect days up to 2x, a month up to 30.4x, and plan by dividing the month by 30.4.',
  related: ['budget-pacing', 'shared-budgets', 'performance-planner', 'cost-per-click', 'google-ads-billing'],
  sources: [
    { label: 'Google Ads Help: About average daily budgets', href: G.about },
    { label: 'Google Ads Help: Budgets overview', href: G.overview },
    { label: 'Google Ads Help: How budget changes take effect', href: G.changes },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
