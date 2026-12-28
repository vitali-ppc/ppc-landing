import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Google for Nonprofits Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  ads: 'https://support.google.com/google-ads/answer/57772',
  npo: 'https://support.google.com/nonprofits/answer/18865830',
};

const term: GlossaryTerm = {
  slug: 'google-ad-grants',
  term: 'Google Ad Grants',
  heading: 'What is Google Ad Grants?',
  aliases: ['Google Ad Grants', 'Ad Grants', 'Google Grants', 'Google Ads grant for nonprofits', 'Google Ad Grant'],
  short: 'A Google program that gives eligible nonprofits up to $10,000 a month of free Search ads on Google.com',
  seoTitle: 'What Is Google Ad Grants? $10,000 a Month for Nonprofits',
  description:
    'Google Ad Grants gives eligible nonprofits up to $10,000 a month in free Search ads. See how the daily limit works, how to activate it and the website rules.',
  definition:
    'Google Ad Grants is a Google program that gives eligible nonprofit organizations up to $10,000 USD a month of in-kind advertising for text ads on Google Search. Access comes through a Google for Nonprofits account, and Google creates a dedicated Google Ads account with a daily budget of up to $329.',
  takeaways: [
    'Up to $10,000 a month, about $329 a day.',
    'Text ads on Google Search only.',
    'Activate through Google for Nonprofits, not a new Ads account.',
  ],
  simple:
    'Ad Grants is like a free ad slot on a busy street, given to charities, but only on the search street and only up to a daily limit.',
  rule: {
    title: 'How much can a nonprofit spend?',
    paragraphs: [
      [
        'The grant is ',
        { label: 'up to $10,000 USD per month for Search ads shown on Google.com', href: G.ads },
        '. Google pre-credits the account with ',
        { label: 'a daily in-kind budget of up to $329', href: G.npo },
        ', which is how the monthly limit is reached.',
      ],
      ['It is a limit, not a promise: you only use what your ads can spend at that daily cap.'],
    ],
    example: [
      ['Made-up numbers: a food bank spends the full $329 every day for 30 days. That is $329 × 30 = $9,870 of free ads.'],
      ['Google states the $329 daily budget equates to up to $10,000 a month.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad Grants: up to $329 a day becomes up to $10,000 a month of text ads on Google Search, reached through Google for Nonprofits',
  },
  share: 'Ad Grants: up to $10,000 a month of free Search ads',
  tables: [
    {
      id: 'ad-grants-steps',
      title: 'How to activate Ad Grants',
      intro: [["Google's onboarding steps, in order."]],
      head: ['Step', 'What happens'],
      rows: [
        ['Google for Nonprofits', 'Your organization gets an approved account'],
        ['Website review', 'You submit your site URL for review'],
        ['Invitation', 'You get access to the account Google created'],
        ['Setup', 'Add conversion goals and Search campaigns'],
      ],
    },
    {
      id: 'ad-grants-website',
      title: 'Website requirements Google names',
      intro: [['Your site must pass these before activation.']],
      head: ['Requirement', 'What it means'],
      rows: [
        ['SSL', 'The site runs on HTTPS'],
        ['Clear mission', 'Visitors see what you do'],
        ['Substantial content', 'More than a single thin page'],
        ['Working conversion paths', 'Donation or sign-up forms that work'],
      ],
    },
  ],
  how: {
    title: 'How Ad Grants works',
    paragraphs: [
      [
        'When people search for topics related to your programs, your text ads can appear at the top of the results and send them to your site to ',
        { label: 'donate, volunteer, register for an event or sign up for a newsletter', href: G.npo },
        '.',
      ],
      [
        'Google says ',
        { label: 'not to create a Google Ads account yourself during activation', href: G.npo },
        '. If you need help building campaigns, it points to its Certified Professionals Directory.',
      ],
    ],
    bullets: [
      ['Get Google for Nonprofits first.'],
      ['Fix the website before applying.'],
      ['Wait for the invitation.'],
      ['Track donations and sign-ups as conversions.'],
    ],
  },
  mistakes: [
    { title: 'Creating your own Ads account', body: ['Google creates the grant account for you.'] },
    { title: 'Applying with a weak site', body: ['HTTPS, a clear mission and working forms come first.'] },
    { title: 'No conversion tracking', body: ['Without it you cannot see what the free clicks bring.'] },
  ],
  steps: [
    { title: 'Measure actions', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Pick keywords', body: ['See ', { label: 'keyword research', href: '/glossary/keyword-research' }, '.'] },
    { title: 'Write the ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
  ],
  faq: [
    { q: 'How much is the Google Ad Grant?', a: 'Up to $10,000 USD a month of Search ads, with a daily budget of up to $329.' },
    { q: 'Can Ad Grants run YouTube or Display ads?', a: 'No. The grant covers text ads on Google Search.' },
    { q: 'How do I apply?', a: 'Get an approved Google for Nonprofits account, then activate Ad Grants from its dashboard and submit your website for review.' },
  ],
  bottomLine:
    'Ad Grants gives nonprofits up to $10,000 a month of free Search ads. Get Google for Nonprofits, fix the website, wait for the invitation and track donations from day one.',
  related: ['ppc', 'conversion-tracking', 'keyword-research', 'responsive-search-ads', 'search-engine-marketing'],
  sources: [
    { label: 'Google Ads Help: Google Ad Grants', href: G.ads },
    { label: 'Google for Nonprofits Help: Google Ad Grants', href: G.npo },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
