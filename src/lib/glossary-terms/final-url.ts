import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Advertising Policies Help, pages read in full on 2026-12-29.
// The example.com URLs are made up.
const G = {
  def: 'https://support.google.com/google-ads/answer/6080568',
  dest: 'https://support.google.com/adspolicy/answer/6368661',
};

const term: GlossaryTerm = {
  slug: 'final-url',
  term: 'Final URL',
  heading: 'What is a final URL in Google Ads?',
  aliases: ['final URL', 'final URLs', 'destination URL', 'ad final URL', 'final URL suffix'],
  short: 'The address of the page people land on after clicking your ad, set for each ad',
  seoTitle: 'Final URL in Google Ads: Rules, Mobile URL and Suffix',
  description:
    'The final URL is the landing page your ad sends people to. See how it relates to the display URL, mobile final URLs, tracking templates and the final URL suffix.',
  definition:
    'A final URL is the address of the webpage people reach after they click your Google ad, also known as the landing page. You set a final URL for each ad. It must share the same domain as the display URL shown in the ad, and it cannot contain cross-domain redirects. Tracking goes in a tracking template or the final URL suffix instead.',
  takeaways: [
    'The page people land on after a click.',
    'Must share the domain of the display URL.',
    'No cross-domain redirects in it.',
  ],
  simple:
    'The final URL is the exact door your ad opens: the page people see right after they click.',
  rule: {
    title: 'What must match?',
    paragraphs: [
      [
        "Google's policy is that ",
        { label: 'your landing page and display URL, or the webpage shown in your ad, must share the same domain', href: G.def },
        '.',
      ],
    ],
    example: [
      ['Made-up example: display URL example.com/Shoes, final URL https://example.com/running-shoes. Same domain, fine.'],
      ['A final URL on another domain gets the ad disapproved for Destination mismatch.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Final URL made-up example: the ad shows example.com/Shoes, a click lands on example.com/running-shoes, the same domain, with tracking added by the suffix',
  },
  share: 'Final URL: where the click lands',
  tables: [
    {
      id: 'final-url-fields',
      title: 'URL fields around the final URL',
      intro: [["From Google's Final URL definition."]],
      head: ['Field', 'What it does'],
      rows: [
        ['Final URL', 'The landing page for the ad'],
        ['Final URL for mobile', 'A separate mobile page, such as AMP'],
        ['Tracking template', 'Tracking information'],
        ['Final URL suffix', 'Parameters added to the end of the URL'],
      ],
    },
    {
      id: 'final-vs-display',
      title: 'Final URL vs display URL',
      intro: [['Two addresses, two jobs.']],
      head: ['URL', 'Job'],
      rows: [
        ['Final URL', 'The page people actually land on'],
        ['Display URL', 'The address shown in the ad'],
        ['Domain', 'Must be the same in both'],
      ],
    },
  ],
  how: {
    title: 'How to set it up',
    paragraphs: [
      ['Enter the final URL when you create or edit an ad. Put a separate mobile page in the final URL for mobile field under Ad URL options.'],
      [
        'Destination mismatch applies when ',
        { label: 'the domain or domain extension in the display URL doesn’t match the final and mobile URLs', href: G.dest },
        '.',
      ],
    ],
    bullets: [
      ['Send people to the most relevant page.'],
      ['Keep the domain the same as the display URL.'],
      ['Add tracking with the suffix, not redirects.'],
    ],
  },
  mistakes: [
    { title: 'Cross-domain redirects', body: ['They are not allowed in the final URL.'] },
    { title: 'Homepage for everything', body: ['Send each ad to its most relevant page.'] },
    { title: 'Broken page', body: ['A dead final URL wastes every click.'] },
  ],
  steps: [
    { title: 'The page itself', body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'] },
    { title: 'What people see', body: ['See ', { label: 'display URL', href: '/glossary/display-url' }, '.'] },
    { title: 'Tracking', body: ['See ', { label: 'tracking template', href: '/glossary/tracking-template' }, '.'] },
  ],
  faq: [
    { q: 'Is the final URL the same as the landing page?', a: 'Yes. Google defines the final URL as the address of the page people reach after clicking, also known as the landing page.' },
    { q: 'Can the final URL be on a different domain?', a: 'No. It must share the same domain as the display URL, or the ad is disapproved for Destination mismatch.' },
    { q: 'Where do tracking parameters go?', a: 'In the tracking template or the final URL suffix, not as redirects in the final URL.' },
  ],
  bottomLine:
    'The final URL decides where every paid click lands. Keep it on the same domain as the display URL, point it at the most relevant page, and keep tracking in the suffix.',
  related: ['landing-page', 'display-url', 'tracking-template', 'gclid', 'google-ads-policies'],
  sources: [
    { label: 'Google Ads Help: Final URL definition', href: G.def },
    { label: 'Advertising Policies Help: Destination requirements', href: G.dest },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
