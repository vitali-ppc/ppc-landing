import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The threshold example is Google's.
const G = {
  settings: 'https://support.google.com/google-ads/answer/2375432',
  postpay: 'https://support.google.com/google-ads/answer/6311',
  often: 'https://support.google.com/google-ads/answer/1722025',
};

const term: GlossaryTerm = {
  slug: 'google-ads-billing',
  term: 'Google Ads billing',
  heading: 'What is Google Ads billing and the payment threshold?',
  aliases: ['Google Ads billing', 'payment threshold', 'billing threshold', 'postpay', 'prepay', 'monthly invoicing'],
  short: 'How Google Ads charges you: postpay with a payment threshold, prepay, or monthly invoicing',
  seoTitle: 'Google Ads Billing: Postpay, Prepay and Payment Threshold',
  description:
    'Google Ads bills by postpay, prepay or monthly invoicing. See how the payment threshold works, why it rises, why you are charged several times a month and how to change it.',
  definition:
    'Google Ads billing is set by your payment setting. Postpay charges your payment method after ads run, when costs reach a payment threshold or on the 1st of the month. Prepay uses money you add first and stops ads when it runs out. Monthly invoicing gives larger advertisers a line of credit and a monthly invoice.',
  takeaways: [
    'Three settings: postpay, prepay, monthly invoicing.',
    'Postpay charges at the threshold or on the 1st.',
    'The threshold rises without notice.',
  ],
  simple:
    'Postpay is a bar tab: Google lets the bill grow to a limit, charges your card, then raises the limit.',
  rule: {
    title: 'How does the payment threshold work?',
    paragraphs: [
      [
        'On postpay, you are charged ',
        { label: 'on the first day of each month or whenever your account reaches its payment threshold', href: G.settings },
        '. Each time you hit the threshold before month end, it increases, up to the highest threshold.',
      ],
    ],
    example: [
      ["Google's example: an account starts with a $50 threshold on October 1. On October 5 costs reach $50: charge, threshold rises to $200."],
      ['On October 23 costs reach $200: charge, threshold rises to $350. On November 1, Google bills the rest.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's postpay example: a $50 threshold is reached, the card is charged and the threshold rises to $200, then $350",
  },
  share: 'Google Ads billing: threshold, prepay, invoice',
  tables: [
    {
      id: 'payment-settings',
      title: 'Three payment settings',
      intro: [["From Google's payment settings article. Availability depends on country and currency."]],
      head: ['Setting', 'How it works'],
      rows: [
        ['Postpay', 'Costs charged after ads run, at threshold or on the 1st'],
        ['Prepay', 'Pay first; ads stop when the credit runs out'],
        ['Monthly invoicing', 'Line of credit, invoice each month'],
      ],
    },
    {
      id: 'threshold-facts',
      title: 'Threshold facts',
      intro: [['What Google says about postpay thresholds.']],
      head: ['Point', 'Detail'],
      rows: [
        ['Where to see it', 'Billing, Summary, "Next automatic payment"'],
        ['Raised', 'Automatically, without email'],
        ['Edit', 'Billing, Settings, "How you pay", Edit threshold'],
        ['Invoicing', 'Needs, among others, $5,000+ a month in 3 of 12 months'],
      ],
    },
  ],
  how: {
    title: 'Why you are charged several times a month',
    paragraphs: [
      [
        'You ',
        { label: 'can be charged multiple times a month if your account reaches your billing threshold repeatedly', href: G.postpay },
        '. The charge may be slightly above the threshold if costs accrue fast.',
      ],
      [
        'Some accounts can raise the threshold for fewer, larger charges, or opt out of automatic increases. If "Edit threshold" ',
        { label: 'does not appear in your account, you are not currently able to make changes', href: G.often },
        '.',
      ],
    ],
    bullets: [
      ['Check the threshold in Billing Summary.'],
      ['Add a backup payment method.'],
      ['Control spend with budgets, not the threshold.'],
    ],
  },
  mistakes: [
    { title: 'Treating the threshold as a budget', body: ['It sets when you pay, not how much.'] },
    { title: 'No backup card', body: ['A declined charge can stop ads.'] },
    { title: 'Missing threshold increases', body: ['Google does not send an email.'] },
  ],
  steps: [
    { title: 'Spend control', body: ['See ', { label: 'average daily budget', href: '/glossary/daily-budget' }, '.'] },
    { title: 'Agencies', body: ['See ', { label: 'manager account', href: '/glossary/manager-account' }, '.'] },
    { title: 'Credits', body: ['See ', { label: 'invalid clicks', href: '/glossary/invalid-clicks' }, '.'] },
  ],
  faq: [
    { q: 'Why was I charged twice this month?', a: 'On postpay, Google charges each time costs reach the payment threshold, plus on the 1st of the month.' },
    { q: 'Can I turn off threshold billing?', a: 'On postpay you can adjust the threshold, if the option shows, and opt out of automatic increases. Prepay, where available, works differently.' },
    { q: 'Does the threshold limit my spend?', a: 'No. It sets when you are charged. Budgets limit spend.' },
  ],
  bottomLine:
    'Google Ads bills by postpay, prepay or monthly invoicing. On postpay, the threshold decides how often you are charged; your budgets decide how much.',
  related: ['daily-budget', 'manager-account', 'invalid-clicks', 'shared-budgets', 'budget-pacing'],
  sources: [
    { label: 'Google Ads Help: About payment settings in Google Ads', href: G.settings },
    { label: 'Google Ads Help: About the postpay payment setting', href: G.postpay },
    { label: "Google Ads Help: Change how often you're charged", href: G.often },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
