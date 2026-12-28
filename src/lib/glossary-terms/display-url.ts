import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Advertising Policies Help, pages read in full on 2026-12-28.
// The shoe store example is made up.
const G = {
  rsa: 'https://support.google.com/google-ads/answer/7684791',
  dest: 'https://support.google.com/adspolicy/answer/6368661',
};

const term: GlossaryTerm = {
  slug: 'display-url',
  term: 'Display URL',
  heading: 'What is a display URL in Google Ads?',
  aliases: ['display URL', 'display path', 'URL path', 'path fields', 'visible URL in ads'],
  short: 'The web address shown in a Search ad: your domain plus optional path fields of up to 15 characters each',
  seoTitle: 'Display URL in Google Ads: Path Fields and Rules',
  description:
    'The display URL is the address people see in your ad. See how path fields work, the 15-character limit, and why a domain that does not match your final URL gets the ad disapproved.',
  definition:
    "The display URL is the web address shown in a Google Search ad. It shows your website's domain and can add path fields, short text after the domain, of up to 15 characters each. The display URL tells people where the ad leads, so its domain must match the final URL where they actually land, or the ad is disapproved.",
  takeaways: [
    'The address people see in your ad.',
    'Path fields: up to 15 characters each.',
    'The domain must match the final URL.',
  ],
  simple:
    'The display URL is the street sign on your ad: it shows where the click will take you.',
  rule: {
    title: 'When is it disapproved?',
    paragraphs: [
      [
        'Under the Destination mismatch policy, an ad is disapproved when ',
        { label: 'the domain or domain extension in the display URL doesn’t match the final and mobile URLs', href: G.dest },
        '.',
      ],
    ],
    example: [
      ['Made-up example: a shoe store at example.com adds the paths "Shoes" and "Running".'],
      ['The ad shows example.com/Shoes/Running and the final URL stays on example.com.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Display URL made-up example: example.com plus path fields Shoes and Running, each up to 15 characters, with the domain matching the final URL',
  },
  share: 'Display URL: the address people see',
  tables: [
    {
      id: 'display-url-parts',
      title: 'Parts of a display URL (made-up example)',
      intro: [['Path field limit from Google Ads Help.']],
      head: ['Part', 'Example', 'Rule'],
      rows: [
        ['Domain', 'example.com', 'Must match the final URL'],
        ['Path field', 'Shoes', 'Up to 15 characters'],
        ['Path field', 'Running', 'Up to 15 characters'],
      ],
    },
    {
      id: 'display-vs-final',
      title: 'Display URL vs final URL',
      intro: [['Two addresses, two jobs.']],
      head: ['URL', 'Job'],
      rows: [
        ['Display URL', 'Shown in the ad, tells people where they go'],
        ['Final URL', 'The page people actually land on'],
        ['Mismatch in domain', 'Ad disapproved for Destination mismatch'],
      ],
    },
  ],
  how: {
    title: 'How to use path fields',
    paragraphs: [
      [
        'In responsive search ads, ',
        { label: 'the path fields support up to 15 characters each', href: G.rsa },
        '. Characters in double-width languages like Korean, Japanese or Chinese count as 2.',
      ],
      ['Use the paths to show what the page is about, such as a category, so the ad looks relevant before the click.'],
    ],
    bullets: [
      ['Keep the domain the same as the final URL.'],
      ['Use paths to show the page topic.'],
      ['Stay within 15 characters per path.'],
    ],
  },
  mistakes: [
    { title: 'Different domain', body: ['A mismatch gets the ad disapproved.'] },
    { title: 'Empty paths', body: ['A missed chance to show the topic.'] },
    { title: 'Misleading paths', body: ['Paths should reflect the landing page.'] },
  ],
  steps: [
    { title: 'Where it appears', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Where people land', body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'] },
    { title: 'Ad rules', body: ['See ', { label: 'Google Ads policies', href: '/glossary/google-ads-policies' }, '.'] },
  ],
  faq: [
    { q: 'How long can the display path be?', a: 'In responsive search ads, each path field supports up to 15 characters.' },
    { q: 'Can the display URL show a different domain?', a: 'No. If the domain in the display URL does not match the final URL, the ad is disapproved for Destination mismatch.' },
    { q: 'What is the difference from the final URL?', a: 'The display URL is shown in the ad. The final URL is the page people land on. Their domains must match.' },
  ],
  bottomLine:
    'The display URL is the address people read before they click. Keep the domain identical to the final URL and use the path fields to show what the page is about.',
  related: ['responsive-search-ads', 'landing-page', 'google-ads-policies', 'text-ad', 'click-through-rate'],
  sources: [
    { label: 'Google Ads Help: About responsive search ads', href: G.rsa },
    { label: 'Advertising Policies Help: Destination requirements', href: G.dest },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
