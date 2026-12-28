import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  tag: 'https://support.google.com/google-ads/answer/11994839',
  conv: 'https://support.google.com/google-ads/answer/7548399',
};

const term: GlossaryTerm = {
  slug: 'google-tag',
  term: 'Google tag',
  full: 'gtag.js',
  heading: 'What is the Google tag (gtag.js)?',
  aliases: ['Google tag', 'google tag', 'gtag.js', 'gtag', 'global site tag'],
  short: 'One piece of code on every page that sends data to Google Ads, Google Analytics and other Google products',
  seoTitle: 'What Is the Google Tag (gtag.js) in Google Ads?',
  description:
    'The Google tag is one site-wide tag that sends data to Google Ads and Google Analytics. See how it works with event snippets, setup and common mistakes.',
  definition:
    'The Google tag (gtag.js), formerly the global site tag, is a single tag you add to every page of your website to send data to Google products such as Google Ads and Google Analytics. For Google Ads conversion tracking it works together with an event snippet or a phone snippet that tells it which actions to count.',
  takeaways: [
    'One tag ID for several Google products.',
    'Install it on every page.',
    'Conversions also need an event snippet.',
  ],
  simple:
    'The Google tag is one doorman at the entrance who reports to several bosses, instead of hiring a separate doorman for each.',
  rule: {
    title: 'How does the Google tag track conversions?',
    paragraphs: [
      [
        'The Google tag goes on all pages. It ',
        { label: 'works in unison with another piece of code, an event snippet or a phone snippet', href: G.conv },
        '. The event snippet tells the tag when to count a conversion; the phone snippet swaps your number for a Google forwarding number.',
      ],
      [
        'When someone lands from an ad click, the tag reads the click information and sets cookies on your domain, so later pages can still link the conversion to the click.',
      ],
    ],
    example: [
      ['An online shop puts the Google tag in the <head> of every page and the purchase event snippet on the order confirmation page.'],
      ['A visitor clicks an ad, browses three pages and buys. The tag kept the click on page one; the snippet on the thank-you page records the purchase.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'The Google tag on every page keeps the ad click; the event snippet on the thank-you page records the purchase as a Google Ads conversion',
  },
  share: 'Google tag: one tag, every page, many products',
  tables: [
    {
      id: 'tag-snippets',
      title: 'Google tag and its snippets',
      intro: [["From Google's page on conversion tracking with the Google tag."]],
      head: ['Code', 'Where', 'Does'],
      rows: [
        ['Google tag', 'Every page', 'Reads clicks, sets cookies'],
        ['Event snippet', 'Conversion page', 'Counts the conversion'],
        ['Phone snippet', 'Pages with your number', 'Tracks calls from the site'],
      ],
    },
    {
      id: 'tag-vs-gtm',
      title: 'Google tag vs Google Tag Manager',
      intro: [['They often work together.']],
      head: ['Point', 'Google tag', 'Google Tag Manager'],
      rows: [
        ['What it is', 'A tag for Google products', 'A system to manage many tags'],
        ['Third-party tags', 'No', 'Yes'],
        ['Code changes later', 'Few', 'Few, managed in the interface'],
      ],
      outro: [['See ', { label: 'Google Tag Manager', href: '/glossary/google-tag-manager' }, '.']],
    },
  ],
  how: {
    title: 'How to set up the Google tag',
    paragraphs: [
      [
        'One tag ID can ',
        { label: 'connect to multiple destinations', href: G.tag },
        ', such as a Google Ads account and a Google Analytics property. Settings are then managed from the Google tag screen without more code.',
      ],
      [
        'Old global site tags were converted into Google tags, so they need no update. After setting up or fixing tags, the conversion status in Google Ads can take up to 48 hours to update.',
      ],
    ],
    bullets: [
      ['Copy the tag from Google Ads.'],
      ['Put it in the <head> of every page.'],
      ['Add event snippets on conversion pages.'],
      ['Set up consent where the law requires it.'],
    ],
  },
  mistakes: [
    { title: 'Tag on some pages only', body: ['Clicks get lost between pages.'] },
    { title: 'No event snippet', body: ['The tag fires but counts no conversions.'] },
    { title: 'Two copies of the tag', body: ['Combine tags to avoid double data.'] },
    { title: 'Checking too soon', body: ['Status can take up to 48 hours.'] },
  ],
  steps: [
    { title: 'Set up tracking', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Respect consent', body: ['See ', { label: 'consent mode', href: '/glossary/consent-mode' }, '.'] },
    { title: 'Keep the click ID', body: ['See ', { label: 'GCLID', href: '/glossary/gclid' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What is gtag.js?', a: 'The Google tag, formerly the global site tag: one tag for Google Ads, Google Analytics and other Google products.' },
    { q: 'Do I need to replace my global site tag?', a: 'No. Global site tags were converted into Google tags automatically.' },
    { q: 'Is the Google tag enough to track conversions?', a: 'Not alone. Add an event snippet or phone snippet for the actions you want to count.' },
  ],
  bottomLine:
    'Install one Google tag on every page and add event snippets where conversions happen. Then check the conversion status after up to 48 hours.',
  related: ['google-tag-manager', 'conversion-tracking', 'consent-mode', 'gclid', 'server-side-tagging'],
  sources: [
    { label: 'Google Ads Help: About the Google tag', href: G.tag },
    { label: 'Google Ads Help: Use the Google tag for Google Ads conversion tracking', href: G.conv },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
