import type { GlossaryTerm } from '../glossary-types';

// Facts from Tag Manager Help and Google Ads Help, pages read in full on 2026-12-28.
const G = {
  intro: 'https://support.google.com/tagmanager/answer/6102821',
  setup: 'https://support.google.com/tagmanager/answer/6103696',
  conv: 'https://support.google.com/google-ads/answer/7548399',
};

const term: GlossaryTerm = {
  slug: 'google-tag-manager',
  term: 'Google Tag Manager',
  full: 'GTM',
  heading: 'What is Google Tag Manager (GTM)?',
  aliases: ['Google Tag Manager', 'google tag manager', 'GTM', 'Tag Manager', 'GTM container'],
  short: 'A free tool to add and manage website tags, including Google Ads tags, without editing site code',
  seoTitle: 'What Is Google Tag Manager (GTM) for Google Ads?',
  description:
    'Google Tag Manager lets you add and manage tags without changing site code. See how containers, tags, triggers and variables work for Google Ads.',
  definition:
    'Google Tag Manager (GTM) is a tag management system that lets you set up and manage tags on your site without changing its code. You add two code snippets once; after that you add Google Ads, Google Analytics and third-party tags in the GTM interface, using triggers to decide when each tag fires.',
  takeaways: [
    'Install 2 snippets once, then manage tags in GTM.',
    'A container holds tags, triggers and variables.',
    'One account per company, one container per site.',
  ],
  simple:
    'GTM is a fuse box for your website. You wire it in once, then switch tracking on and off from the box, not by opening the walls.',
  rule: {
    title: 'How does Google Tag Manager work?',
    paragraphs: [
      [
        'You add ',
        { label: '2 snippets of code to each page of your website', href: G.intro },
        '. Then you set up tags, triggers that make a tag fire when an event happens, and variables that simplify the setup.',
      ],
      ['All tags, triggers, variables and settings for one site or app make up a container. A container can replace manually coded Google Ads, Analytics, Floodlight and third-party tags.'],
    ],
    example: [
      ['A shop wants to count purchases in Google Ads. In GTM it adds a Google Ads conversion tag and a trigger "thank-you page viewed".'],
      ['When a buyer reaches the thank-you page, the trigger fires the tag and Google Ads records the conversion. No developer edits the site.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'A GTM container holds a Google Ads conversion tag and a thank-you page trigger; when the page loads the tag fires and the conversion is recorded',
  },
  share: 'GTM: manage tags without touching site code',
  tables: [
    {
      id: 'gtm-parts',
      title: 'Parts of Google Tag Manager',
      intro: [["From Google's introduction to Tag Manager."]],
      head: ['Part', 'What it is'],
      rows: [
        ['Account', 'Top level, usually one per company'],
        ['Container', 'All tags for one site or app'],
        ['Tag', 'Code that sends data, e.g. Google Ads'],
        ['Trigger', 'When a tag fires'],
        ['Variable', 'A value tags and triggers use'],
      ],
    },
    {
      id: 'gtm-containers',
      title: 'GTM container types',
      intro: [['Chosen when you create a container.']],
      head: ['Type', 'For'],
      rows: [
        ['Web', 'Websites and web apps (most common)'],
        ['iOS, Android', 'Mobile apps'],
        ['AMP', 'Accelerated Mobile Pages'],
        ['Server', 'Server-side Tag Manager'],
      ],
      outro: [['See ', { label: 'server-side tagging', href: '/glossary/server-side-tagging' }, '.']],
    },
  ],
  how: {
    title: 'How to set up Google Tag Manager for Google Ads',
    paragraphs: [
      [
        'Create one account for your company and ',
        { label: "one Tag Manager container for each of your company's websites and apps", href: G.setup },
        ', then install the container snippets.',
      ],
      [
        'If you use GTM for conversion tracking, ',
        { label: 'ensure your Google tag is configured within the GTM container', href: G.conv },
        ' and linked to the correct Google Ads account.',
      ],
    ],
    bullets: [
      ['Create an account and a Web container.'],
      ['Install the two snippets on every page.'],
      ['Add the Google tag and conversion tags.'],
      ['Test in preview mode, then publish.'],
    ],
  },
  mistakes: [
    { title: 'A container per page', body: ['One container per site is enough.'] },
    { title: 'Old hard-coded tags left on', body: ['They fire next to GTM tags and double data.'] },
    { title: 'Publishing without preview', body: ['Broken triggers count nothing.'] },
  ],
  steps: [
    { title: 'Know the base tag', body: ['See ', { label: 'Google tag', href: '/glossary/google-tag' }, '.'] },
    { title: 'Track conversions', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Go server-side', body: ['See ', { label: 'server-side tagging', href: '/glossary/server-side-tagging' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What is GTM?', a: 'Google Tag Manager: a free system to add and manage tags on a site without changing its code.' },
    { q: 'Is Google Tag Manager the same as the Google tag?', a: 'No. The Google tag sends data to Google products; GTM manages many tags, including the Google tag and third-party tags.' },
    { q: 'How many GTM containers do I need?', a: 'One per website or app. You do not need one per page.' },
  ],
  bottomLine:
    'Install GTM once, then manage Google Ads and other tags from its interface. Keep one container per site, remove old hard-coded tags and test before you publish.',
  related: ['google-tag', 'conversion-tracking', 'server-side-tagging', 'consent-mode'],
  sources: [
    { label: 'Tag Manager Help: Introduction to Tag Manager', href: G.intro },
    { label: 'Tag Manager Help: Create an account and container', href: G.setup },
    { label: 'Google Ads Help: Use the Google tag for Google Ads conversion tracking', href: G.conv },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
