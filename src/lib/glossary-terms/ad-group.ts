import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  how: 'https://support.google.com/google-ads/answer/2375404',
  org: 'https://support.google.com/google-ads/answer/6372655',
};

const term: GlossaryTerm = {
  slug: 'ad-group',
  term: 'Ad group',
  heading: 'What is an ad group in Google Ads?',
  aliases: ['ad group', 'ad groups', 'Ad group', 'adgroup', 'ad group structure'],
  short: 'A set of ads and keywords inside a campaign that share one theme and one default bid',
  seoTitle: 'What Is an Ad Group in Google Ads? Structure and Example',
  description:
    'An ad group holds ads and keywords that share a theme inside a campaign. See how ad groups fit the account structure, how bids work and how to organize them.',
  definition:
    'An ad group in Google Ads contains one or more ads that share similar targets, usually a set of related keywords. You set a default bid for the ad group and can set bids for individual keywords. Campaigns hold budgets and locations; ad groups split a campaign into narrow themes, such as product types or website sections.',
  takeaways: [
    'Account, then campaigns, then ad groups.',
    'One narrow theme per ad group.',
    'At least 3 ads per ad group, Google suggests.',
  ],
  simple:
    'If the campaign is a shop, ad groups are its shelves: one for cameras, one for TVs, each with its own signs.',
  rule: {
    title: 'What goes into an ad group?',
    paragraphs: [
      [
        'An ad group ',
        { label: 'contains one or more ads that share similar targets', href: G.how },
        '. You set a CPC bid used when its keywords trigger an ad, and you can also price individual keywords.',
      ],
      ['Different budgets or locations need a separate campaign, not a separate ad group.'],
    ],
    example: [
      ['Made-up example: an electronics store has a "Cameras" campaign with two ad groups, "Digital cameras" and "Compact cameras".'],
      ['Each has its own keywords and ads that mention them.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Account structure: one account, campaigns with budgets and locations, ad groups with themed keywords and ads',
  },
  share: 'Ad group: one theme, its keywords and ads',
  tables: [
    {
      id: 'account-levels',
      title: 'What each level controls',
      intro: [["Based on Google's account organization article."]],
      head: ['Level', 'Controls'],
      rows: [
        ['Account', 'Access, payment, billing'],
        ['Campaign', 'Budget, networks, locations'],
        ['Ad group', 'Keywords, ads, default bid'],
      ],
    },
    {
      id: 'ad-group-example',
      title: 'Ad groups by theme',
      intro: [["Google's example: one ad group per website section."]],
      head: ['Ad group', 'Keywords'],
      rows: [
        ['Desserts', 'cupcakes, apple pie'],
        ['Beverages', 'iced coffee, sparkling water'],
        ['Snacks', 'potato chips, mixed nuts'],
      ],
    },
  ],
  how: {
    title: 'How to organize ad groups',
    paragraphs: [
      [
        'Google suggests you ',
        { label: 'pick a narrow theme for each ad group and use keywords related to that theme', href: G.org },
        '. Your website structure is a good starting point.',
      ],
      [
        'Organize as you build: reorganizing later wipes out the data you collected. Google recommends at least 3 ads per ad group with optimized ad rotation.',
      ],
    ],
    bullets: [
      ['Mirror your website sections.'],
      ['Keep one theme per ad group.'],
      ['Mention a keyword in the headline.'],
      ['Run at least 3 ads.'],
    ],
  },
  mistakes: [
    { title: 'One ad group for everything', body: ['Ads stop matching the searches.'] },
    { title: 'Ad groups for budgets', body: ['Budgets live at campaign level.'] },
    { title: 'Reshuffling often', body: ['Moving things resets the data you built.'] },
  ],
  steps: [
    { title: 'Keywords', body: ['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.'] },
    { title: 'Ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Rotation', body: ['See ', { label: 'ad rotation', href: '/glossary/ad-rotation' }, '.'] },
  ],
  faq: [
    { q: 'What is the difference between a campaign and an ad group?', a: 'A campaign sets budget, networks and locations. Ad groups inside it hold themed keywords and ads.' },
    { q: 'How many ads should an ad group have?', a: 'Google recommends at least 3, with optimized ad rotation.' },
    { q: 'Can I set bids per keyword?', a: 'Yes. The ad group bid is the default, and you can set prices for individual keywords.' },
  ],
  bottomLine:
    'An ad group is one theme with its keywords and ads. Build them around your site sections, keep them narrow and set them up right the first time.',
  related: ['keyword-match-types', 'responsive-search-ads', 'ad-rotation', 'negative-keywords', 'cost-per-click'],
  sources: [
    { label: 'Google Ads Help: How ad groups work', href: G.how },
    { label: 'Google Ads Help: Organize your account with ad groups', href: G.org },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
