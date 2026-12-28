import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/11182074',
  def: 'https://support.google.com/google-ads/answer/42995',
};

const term: GlossaryTerm = {
  slug: 'invalid-clicks',
  term: 'Invalid clicks',
  heading: 'What are invalid clicks (click fraud) in Google Ads?',
  aliases: ['invalid clicks', 'invalid traffic', 'click fraud', 'invalid click', 'invalid activity credit'],
  short: 'Clicks without genuine interest, such as bots, accidental or competitor clicks, which Google filters and does not charge',
  seoTitle: 'Invalid Clicks in Google Ads: Click Fraud and Credits',
  description:
    'Invalid clicks are bot, accidental or fraudulent clicks. See how Google filters them, how credits work, where to see them and how to request an investigation.',
  definition:
    'Invalid clicks are clicks on your ads that do not represent genuine interest in your business: bots, accidental clicks, fraudulent placements or people clicking to drive up your costs. Google filters them with automated systems and manual reviews. Filtered clicks are not charged; those found after billing come back as credits.',
  takeaways: [
    'You are not charged for filtered invalid clicks.',
    'Late detections come back as credits.',
    'Investigations cover the last 60 days.',
  ],
  simple:
    'Invalid clicks are fake knocks on the shop door. Google turns most of them away before you are billed.',
  rule: {
    title: 'Do you pay for them?',
    paragraphs: [
      [
        'No. ',
        { label: "You aren't charged for invalid traffic detected before billing", href: G.about },
        '; it is removed from billing and reports. Traffic found after you were billed is returned as an invalid activity credit in the next billing cycle, when appropriate and possible.',
      ],
    ],
    example: [
      ['Made-up numbers: a campaign gets 1,050 clicks, 50 are filtered as invalid. You pay for 1,000, and Clicks shows 1,000.'],
      ['Invalid clicks rate = 50 / 1,050 = 4.8%.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 1,050 clicks, 50 filtered as invalid before billing, you pay for 1,000; later finds come back as credits',
  },
  share: 'Invalid clicks: filtered and not charged',
  tables: [
    {
      id: 'invalid-types',
      title: 'Types of invalid traffic',
      intro: [["Examples from Google's invalid traffic article."]],
      head: ['Type', 'Example'],
      rows: [
        ['Non-human traffic', 'Bots and automated software'],
        ['Accidental clicks', 'Ads too close to navigation buttons'],
        ['Fraudulent placements', 'Clickjacking, ad stacking'],
        ['Other invalid activity', 'Competitors clicking to raise your spend'],
      ],
    },
    {
      id: 'invalid-where',
      title: 'Where to see it',
      intro: [['Reports Google points to.']],
      head: ['Place', 'Shows'],
      rows: [
        ['Invalid clicks column', 'Clicks filtered before billing'],
        ['Billing Summary, Adjustments', 'Credits for later finds'],
        ['Invalid Activity Credit Report', 'Metrics adjusted for credits'],
      ],
    },
  ],
  how: {
    title: 'When to ask for an investigation',
    paragraphs: [
      [
        'If you suspect invalid traffic was missed, you can request an investigation for ',
        { label: 'activity within the last 60 days', href: G.about },
        '. Prepare the customer ID, dates, campaigns, keywords, IP addresses and GCLIDs. Review takes several business days.',
      ],
      [
        'Google filters clicks, not visits: invalid traffic can still reach your site and forms. Protect forms with reCAPTCHA and server-side checks.',
      ],
    ],
    bullets: [
      ['Add the Invalid clicks column.'],
      ['Check credits in Billing.'],
      ['Secure lead forms.'],
      ['Send GCLIDs with any request.'],
    ],
  },
  mistakes: [
    { title: 'Trusting third-party flags alone', body: ['Google may already have filtered those clicks.'] },
    { title: 'Waiting too long', body: ['Investigations cover 60 days.'] },
    { title: 'Unprotected forms', body: ['Spam leads still arrive.'] },
  ],
  steps: [
    { title: 'Billing', body: ['See ', { label: 'Google Ads billing', href: '/glossary/google-ads-billing' }, '.'] },
    { title: 'Click IDs', body: ['See ', { label: 'GCLID', href: '/glossary/gclid' }, '.'] },
    { title: 'Lead quality', body: ['See ', { label: 'offline conversion imports', href: '/glossary/offline-conversion-imports' }, '.'] },
  ],
  faq: [
    { q: 'Does Google refund click fraud?', a: 'Invalid clicks caught before billing are never charged. Those found later are returned as credits, not refunds.' },
    { q: 'Why do I see more conversions than clicks?', a: 'Rarely, Google removes an invalid click but the valid conversion stays.' },
    { q: 'Can Google tell me which clicks were invalid?', a: 'No. Google keeps that confidential so bad actors cannot learn its defenses.' },
  ],
  bottomLine:
    'Google filters invalid clicks and does not charge for them. Watch the Invalid clicks column and credits, protect your forms and request an investigation within 60 days.',
  related: ['google-ads-billing', 'gclid', 'offline-conversion-imports', 'click-through-rate', 'search-partners'],
  sources: [
    { label: 'Google Ads Help: About invalid traffic', href: G.about },
    { label: 'Google Ads Help: Invalid clicks: Definition', href: G.def },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
