import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29. The URL example is Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/3095550',
  gclid: 'https://support.google.com/google-ads/answer/9744275',
};

const term: GlossaryTerm = {
  slug: 'auto-tagging',
  term: 'Auto-tagging',
  heading: 'What is auto-tagging in Google Ads?',
  aliases: ['auto-tagging', 'auto tagging', 'autotagging', 'Google Ads auto-tagging', 'GCLID auto-tagging'],
  short: 'A Google Ads setting that adds a click ID (GCLID) to your URLs so conversions and Analytics data can be tied to ad clicks',
  seoTitle: 'Auto-Tagging in Google Ads: What It Does and Why',
  description:
    'Auto-tagging adds a GCLID to every ad click URL. See what it is needed for, how it works with Google Analytics, why it is on by default and how it compares with manual UTM tags.',
  definition:
    'Auto-tagging is a Google Ads setting that adds a parameter called GCLID (Google Click Identifier) to the URLs people click through from your ads. It is needed to track conversions on all browsers, import Google Analytics key events and offline conversions, and share cost and engagement data between Google Ads and Analytics. It is on by default for new accounts.',
  takeaways: [
    'Adds a GCLID to every ad click URL.',
    'Needed for conversions and offline imports.',
    'On by default for new accounts.',
  ],
  simple:
    'Auto-tagging puts a ticket number on every ad click, so later Google can say which click led to which sale.',
  rule: {
    title: 'What does it add to the URL?',
    paragraphs: [
      [
        "In Google's example, a click on an ad for www.example.com lands on ",
        { label: 'www.example.com/?gclid=123xyz', href: G.about },
        '. The GCLID is stored in a Google Analytics cookie on your domain if you have the tag.',
      ],
    ],
    example: [
      ['Sometimes the GCLID is created at the impression, not the click.'],
      ['Then repeat clicks on the same ad by the same user reuse the same GCLID.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's auto-tagging example: a click on an ad for example.com lands on example.com/?gclid=123xyz, and the GCLID links the click to conversions",
  },
  share: 'Auto-tagging: a click ID on every ad click',
  tables: [
    {
      id: 'auto-tagging-needed-for',
      title: 'What auto-tagging is needed for',
      intro: [["From Google's About auto-tagging."]],
      head: ['Task', 'Why'],
      rows: [
        ['Conversion tracking', 'Track conversions on all browsers'],
        ['Import key events', 'From Google Analytics or a CRM'],
        ['Offline conversions', 'Tie in-store sales to ad clicks'],
        ['Data sharing', 'Ads cost into Analytics, engagement into Ads'],
      ],
    },
    {
      id: 'auto-vs-manual',
      title: 'Auto-tagging vs manual tagging',
      intro: [['Same article.']],
      head: ['Feature', 'Auto-tagging', 'Manual UTM tags'],
      rows: [
        ['Added by', 'Google Ads automatically', 'You, in each URL'],
        ['In Google Analytics 4', 'Takes priority', 'Overridden by auto-tagging'],
        ['Conversion tracking', 'Required on some browsers', 'Not a replacement'],
      ],
    },
  ],
  how: {
    title: 'How to check it',
    paragraphs: [
      ['Auto-tagging is turned on by default for new accounts. Check the setting in your account settings and turn it on if it is off; manager accounts need it checked in each child account.'],
      [
        'The parameter it adds is the ',
        { label: 'Google Click Identifier', href: G.gclid },
        ', a unique ID for each click.',
      ],
    ],
    bullets: [
      ['Keep it on.'],
      ['Make sure your site keeps the gclid parameter.'],
      ['Use UTMs only for non-Google Ads traffic.'],
    ],
  },
  mistakes: [
    { title: 'Turning it off', body: ['Some browsers need it to track conversions.'] },
    { title: 'Redirects dropping the GCLID', body: ['Lost parameters mean lost conversions.'] },
    { title: 'Relying on UTMs in GA4', body: ['GA4 prioritizes auto-tagging over manual tags.'] },
  ],
  steps: [
    { title: 'The click ID', body: ['See ', { label: 'GCLID', href: '/glossary/gclid' }, '.'] },
    { title: 'Counting results', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Offline sales', body: ['See ', { label: 'offline conversion imports', href: '/glossary/offline-conversion-imports' }, '.'] },
  ],
  faq: [
    { q: 'Is auto-tagging on by default?', a: 'Yes, for new Google Ads accounts.' },
    { q: 'What does auto-tagging add to my URL?', a: 'A gclid parameter, for example www.example.com/?gclid=123xyz.' },
    { q: 'Can I use UTM tags instead?', a: 'You can tag URLs manually, but in Google Analytics 4 auto-tagging takes priority, and some browsers require auto-tagging to track conversions.' },
  ],
  bottomLine:
    'Auto-tagging is what connects an ad click to the sale that follows. Keep it on and make sure your site does not strip the gclid parameter.',
  related: ['gclid', 'conversion-tracking', 'offline-conversion-imports', 'tracking-template', 'final-url'],
  sources: [
    { label: 'Google Ads Help: About auto-tagging', href: G.about },
    { label: 'Google Ads Help: Google Click Identifier (GCLID)', href: G.gclid },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
