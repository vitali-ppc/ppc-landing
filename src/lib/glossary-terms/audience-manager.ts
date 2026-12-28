import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/7538811',
  segments: 'https://support.google.com/google-ads/answer/7558048',
};

const term: GlossaryTerm = {
  slug: 'audience-manager',
  term: 'Audience manager',
  heading: 'What is Audience manager in Google Ads?',
  aliases: ['Audience manager', 'Google Ads Audience manager', 'audience manager Google Ads', 'Shared library audiences', 'your data segments'],
  short: 'The place in Google Ads Shared library where you create, manage and study audience segments and your data',
  seoTitle: 'Audience Manager in Google Ads: Where and What',
  description:
    'Audience manager is where you build and manage audience segments in Google Ads. See where to find it, what each section holds and the new names Google uses for remarketing.',
  definition:
    'Audience manager is the section of Google Ads where you create and manage audience segments and see insights about your data. You find it under Tools, then Shared library. It holds your data segments, custom and combined segments, your data insights and settings. Segments built there can be reused across campaigns.',
  takeaways: [
    'Home of audience segments in Google Ads.',
    'Tools, then Shared library.',
    'Segments are reusable across campaigns.',
  ],
  simple:
    'Audience manager is the address book of Google Ads: you save groups of people once and use them in any campaign.',
  rule: {
    title: 'Where is it?',
    paragraphs: [
      [
        'Click the Tools icon, then open ',
        { label: 'Shared Library', href: G.about },
        ', then Audience manager.',
      ],
    ],
    example: [
      ['If it does not load, an ad blocker in your browser may be blocking it.'],
      ['Google says ad blockers block the Audience manager code.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Audience manager: Tools, Shared library, Audience manager, with sections for your data segments, custom and combined segments and your data insights',
  },
  share: 'Audience manager: your saved audiences',
  tables: [
    {
      id: 'audience-manager-sections',
      title: 'What you find in Audience manager',
      intro: [["From Google's About Audience manager."]],
      head: ['Section', 'What it holds'],
      rows: [
        ['Your data segments', 'Lists built from your own data'],
        ['Custom and combined segments', 'Segments you define or combine'],
        ['Your data insights', 'Demographics, interests, locations, devices'],
        ['Audiences', 'Groups you can reuse in campaigns'],
      ],
    },
    {
      id: 'audience-new-terms',
      title: 'New terms Google uses',
      intro: [['Same article.']],
      head: ['Old term', 'New term'],
      rows: [
        ['Audience types (custom, in-market, affinity)', 'Audience segments'],
        ['Remarketing', 'Your data'],
        ['Audience reporting', 'Audiences in the Campaigns menu'],
      ],
    },
  ],
  how: {
    title: 'What it is for',
    paragraphs: [
      [
        'You create new segments from the data sources you set up and learn who makes up your data segments. ',
        { label: 'Audience segments is a section in the Audience manager', href: G.segments },
        ' where you create and manage your data segments.',
      ],
      ['Detailed reporting on audience demographics, segments and exclusions is under Audiences in the Campaigns menu.'],
    ],
    bullets: [
      ['Build segments once, reuse them.'],
      ['Check insights before targeting.'],
      ['Report under Audiences in Campaigns.'],
    ],
  },
  mistakes: [
    { title: 'Looking for "remarketing"', body: ['It is now called "your data".'] },
    { title: 'Ad blocker on', body: ['It can stop Audience manager loading.'] },
    { title: 'Rebuilding per campaign', body: ['Segments can be reused.'] },
  ],
  steps: [
    { title: 'Segment types', body: ['See ', { label: 'audience segments', href: '/glossary/audience-segments' }, '.'] },
    { title: 'Your own lists', body: ['See ', { label: 'Customer Match', href: '/glossary/customer-match' }, '.'] },
    { title: 'How to apply them', body: ['See ', { label: 'Targeting vs Observation', href: '/glossary/targeting-vs-observation' }, '.'] },
  ],
  faq: [
    { q: 'Where is Audience manager in Google Ads?', a: 'Click the Tools icon, open Shared library, then Audience manager.' },
    { q: 'What happened to remarketing lists?', a: 'Google now calls remarketing "your data", and the lists are your data segments in Audience manager.' },
    { q: 'Why is Audience manager not loading?', a: 'An ad blocker extension in your browser may block its code.' },
  ],
  bottomLine:
    'Audience manager is where Google Ads keeps your audiences. Build segments there once, check their insights, and reuse them across campaigns.',
  related: ['audience-segments', 'customer-match', 'remarketing-lists', 'targeting-vs-observation', 'in-market-audiences'],
  sources: [
    { label: 'Google Ads Help: About Audience manager', href: G.about },
    { label: 'Google Ads Help: About audience segments in Audience manager', href: G.segments },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
