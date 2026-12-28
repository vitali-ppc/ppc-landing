import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  cpa: 'https://support.google.com/google-ads/answer/13278730',
  tcpa: 'https://support.google.com/google-ads/answer/6268632',
};

const term: GlossaryTerm = {
  slug: 'cost-per-acquisition',
  term: 'CPA',
  full: 'Cost per acquisition',
  heading: 'What is CPA (cost per acquisition) in Google Ads?',
  aliases: ['CPA', 'cost per acquisition', 'cost per action', 'cost-per-acquisition', 'cost per conversion'],
  short: 'Marketing cost divided by the number of actions, such as purchases or sign-ups',
  seoTitle: 'What Is CPA (Cost Per Acquisition)? Formula and Example',
  description:
    'CPA is marketing cost divided by the number of actions. See the formula, a worked example, how CPA differs from target CPA and from CAC.',
  definition:
    'CPA, cost per acquisition or cost per action, is the total cost spent to get the actions you want from customers, such as a purchase, registration or sign-up. Google gives the formula CPA = marketing cost / number of actions. In Google Ads it is usually shown as cost per conversion.',
  takeaways: [
    'CPA = cost / actions.',
    'It depends on which actions you count.',
    'Target CPA is a bid goal, CPA is the result.',
  ],
  simple:
    'CPA is what you paid, on average, for each customer who walked out with something.',
  rule: {
    title: 'How is CPA calculated?',
    paragraphs: [
      [
        'Google gives the formula ',
        { label: 'CPA = MC / A: marketing cost divided by the number of actions', href: G.cpa },
        '. The action is typically a purchase, registration or sign-up.',
      ],
    ],
    example: [
      ['Made-up numbers: a campaign spends $1,200 and gets 40 purchases. CPA = $1,200 / 40 = $30.'],
      ['If you also count 60 newsletter sign-ups as conversions, CPA = $1,200 / 100 = $12, which hides the real cost of a sale.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $1,200 spend and 40 purchases give a CPA of $30; counting 60 sign-ups too drops it to $12',
  },
  share: 'CPA: cost / actions',
  tables: [
    {
      id: 'cpa-vs-others',
      title: 'CPA and similar metrics',
      intro: [['Different questions, different denominators.']],
      head: ['Metric', 'Divides cost by'],
      rows: [
        ['CPA', 'All counted actions'],
        ['CAC', 'New customers only'],
        ['CPC', 'Clicks'],
      ],
    },
    {
      id: 'cpa-vs-tcpa',
      title: 'CPA vs target CPA',
      intro: [['One is a result, the other a setting.']],
      head: ['Point', 'CPA', 'Target CPA'],
      rows: [
        ['What it is', 'Your actual average cost', 'The average you ask Google to aim for'],
        ['Where', 'Reports', 'Bid strategy settings'],
        ['Per conversion', 'Average of all', 'Some cost more, some less'],
      ],
    },
  ],
  how: {
    title: 'CPA and Target CPA bidding',
    paragraphs: [
      [
        'With Target CPA you set your desired average cost per conversion. Google says ',
        { label: 'some conversions may cost more or less than your target', href: G.tcpa },
        ', and your actual CPA depends on factors outside its control, such as auction competition or site changes.',
      ],
      ['So read CPA over enough conversions, not per day or per click.'],
    ],
    bullets: [
      ['Count only the actions that matter as primary.'],
      ['Compare CPA with what a sale is worth.'],
      ['Read it over weeks, not days.'],
    ],
  },
  mistakes: [
    { title: 'Counting soft actions', body: ['Sign-ups mixed with sales make CPA look cheaper.'] },
    { title: 'CPA without margin', body: ['A $30 CPA can be great or a loss.'] },
    { title: 'Judging one day', body: ['Single conversions swing the average.'] },
  ],
  steps: [
    { title: 'Set a goal', body: ['See ', { label: 'target CPA', href: '/glossary/target-cpa' }, '.'] },
    { title: 'New customers only', body: ['See ', { label: 'CAC', href: '/glossary/customer-acquisition-cost' }, '.'] },
    { title: 'The next sale', body: ['See ', { label: 'marginal CPA', href: '/glossary/marginal-cpa' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What does CPA stand for?', a: 'Cost per acquisition, also called cost per action: what you paid on average for each action.' },
    { q: 'How do I calculate CPA?', a: 'Divide marketing cost by the number of actions. $1,200 / 40 purchases = $30.' },
    { q: 'What is a good CPA?', a: 'One that stays below what each action earns you. Compare it with your margin, not with other businesses.' },
  ],
  bottomLine:
    'CPA is cost divided by actions. Count only the actions that matter, compare it with what a sale earns and read it over enough conversions.',
  related: ['target-cpa', 'customer-acquisition-cost', 'marginal-cpa', 'conversion-rate', 'roas'],
  sources: [
    { label: 'Google Ads Help: Cost per action: Definition', href: G.cpa },
    { label: 'Google Ads Help: About Target CPA bidding', href: G.tcpa },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
