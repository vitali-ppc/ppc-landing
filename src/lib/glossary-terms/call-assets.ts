import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The pizzeria example is Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/2453991',
  verify: 'https://support.google.com/google-ads/answer/6099637',
};

const term: GlossaryTerm = {
  slug: 'call-assets',
  term: 'Call assets',
  heading: 'What are call assets in Google Ads?',
  aliases: ['call assets', 'call asset', 'call extensions', 'call extension', 'phone number in Google Ads'],
  short: 'An asset that adds your phone number and a call button to Search ads, formerly called call extensions',
  seoTitle: 'Call Assets in Google Ads: How They Work and Cost',
  description:
    'Call assets add a phone number and call button to your Search ads. See how clicks are charged, which level wins, how numbers are verified and why call-only ads are going away.',
  definition:
    'Call assets add your phone number to Google Ads Search ads. On phones, people see a call button; on computers, a "Call us" button shows the number and a QR code. A tap on the call button costs the same as a headline click. You can show the number only during business hours and count calls as conversions with call reporting.',
  takeaways: [
    'Adds a phone number and call button to ads.',
    'A call click costs the same as a headline click.',
    'Call-only ads end in February 2027.',
  ],
  simple:
    'A call asset is a "Call now" button stuck to your ad: people can phone you without visiting the site.',
  rule: {
    title: 'How are call clicks charged?',
    paragraphs: [
      [
        'Clicks on the call asset on mobile and on the "Call us" button on desktop ',
        { label: 'cost the same as headline clicks (a standard CPC)', href: G.about },
        '.',
      ],
    ],
    example: [
      ["Google's example: a Chicago pizzeria adds a call asset. Someone searches \"Chicago pizza\" on a phone and taps the call button to reach the ordering line."],
      ['They could also click the ad to read the menu on the website.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Call assets: a phone number on a Search ad, a call button on mobile and a Call us button with QR code on desktop, charged like a headline click',
  },
  share: 'Call assets: a call button on your ad',
  tables: [
    {
      id: 'call-assets-vs-call-only',
      title: 'Call-only ads vs call assets',
      intro: [["From Google's call assets article."]],
      head: ['Feature', 'Call-only ads', 'Call assets'],
      rows: [
        ['Built on', 'Expanded text ads', 'Responsive search ads'],
        ['Ad text', 'Fixed', 'Dynamic combinations'],
        ['Choice for the user', 'Mainly a call', 'Website or call'],
      ],
    },
    {
      id: 'call-assets-levels',
      title: 'Which call asset shows',
      intro: [['The most specific level is used.']],
      head: ['Level', 'Result'],
      rows: [
        ['Ad group', 'Overrides campaign and account'],
        ['Campaign', 'Overrides account'],
        ['Account', 'Used when nothing more specific exists'],
      ],
    },
  ],
  how: {
    title: 'How it works',
    paragraphs: [
      [
        'Go to Assets in the Campaigns menu, select the plus icon and choose Call. Your number must belong to the business: one way to verify it is to ',
        { label: 'ensure the phone number used in your asset is present on the website', href: G.verify },
        ' featured in your ad, as text, not as an image.',
      ],
      ['Call-only ads will be fully deprecated in February 2027. Google recommends moving to call assets within responsive search ads.'],
    ],
    bullets: [
      ['Set business hours for the number.'],
      ['Turn on call reporting to count calls.'],
      ['Put the number on your site as text.'],
    ],
  },
  mistakes: [
    { title: 'Phone number in ad text', body: ['It may get the ad disapproved.'] },
    { title: 'Number only as an image', body: ['It will not meet the verification policy.'] },
    { title: 'Staying on call-only ads', body: ['They end in February 2027.'] },
  ],
  steps: [
    { title: 'Track the calls', body: ['See ', { label: 'call tracking', href: '/glossary/call-tracking' }, '.'] },
    { title: 'Other assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'Local reach', body: ['Add ', { label: 'location assets', href: '/glossary/location-assets' }, '.'] },
  ],
  faq: [
    { q: 'How much does a call click cost?', a: 'The same as a headline click, a standard CPC, on mobile and on the desktop "Call us" button.' },
    { q: 'Can I show the number only when we are open?', a: 'Yes. You can set the number to appear only when your business can accept calls.' },
    { q: 'What happens to call-only ads?', a: 'They will be fully deprecated in February 2027. Google recommends call assets in responsive search ads instead.' },
  ],
  bottomLine:
    'Call assets turn Search ads into a direct line to your business. Verify the number on your site, set business hours, and move off call-only ads before February 2027.',
  related: ['ad-assets', 'call-tracking', 'location-assets', 'responsive-search-ads', 'cost-per-click'],
  sources: [
    { label: 'Google Ads Help: About call assets', href: G.about },
    { label: 'Google Ads Help: Phone number verification for call and location assets', href: G.verify },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
