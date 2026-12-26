import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  rotation: 'https://support.google.com/google-ads/answer/112876',
  uneven: 'https://support.google.com/google-ads/answer/9383195',
};

const term: GlossaryTerm = {
  slug: 'ad-rotation',
  term: 'Ad rotation',
  heading: 'What is ad rotation in Google Ads?',
  aliases: ['ad rotation', 'ad rotation settings', 'rotate ads indefinitely', 'rotate evenly', 'optimize ad rotation', 'do not optimize'],
  short: 'The setting that decides how often each ad in an ad group is shown compared with the others',
  seoTitle: 'What Is Ad Rotation in Google Ads?',
  description:
    'Ad rotation decides how often each ad in an ad group is shown. See Optimize vs Do not optimize, the Smart Bidding rule and why even rotation is uneven.',
  definition:
    'Ad rotation is the Google Ads setting that decides how often the ads in one ad group are served relative to each other. Only one ad from your account can show at a time, so ads take turns. There are two options: Optimize, which favors ads expected to perform better, and Do not optimize, which enters ads into the auction more evenly.',
  takeaways: [
    'Two settings: Optimize and Do not optimize.',
    'With Smart Bidding, Google always uses Optimize.',
    'Even rotation means even entry to auctions, not even impressions.',
  ],
  simple:
    'You have three window displays and room for one. Optimize shows the one that attracts most shoppers more often. Do not optimize gives each its turn, but a weak display still draws fewer people.',
  rule: {
    title: 'What do the two settings do?',
    paragraphs: [
      [
        'Optimize ',
        { label: 'optimizes your ads for clicks in each individual auction', href: G.rotation },
        ' using signals such as keywords, search terms, devices and locations. With Smart Bidding it also weighs conversions.',
      ],
      [
        'Do not optimize means your ads enter the auction more evenly for an indefinite time. It was formerly called Rotate Evenly, and Google says it ',
        { label: 'isn\'t recommended for most advertisers', href: G.rotation },
        '.',
      ],
    ],
    example: [
      ['Example (made-up case): an ad group has ads A and B on Do not optimize, both entering auctions evenly.'],
      ['Ad A has higher quality, so it wins more auctions and gets more impressions than ad B, even with even rotation.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad rotation: Optimize serves the ad expected to perform better more often, Do not optimize enters ads into the auction evenly but ad quality still makes impressions uneven',
  },
  share: 'Ad rotation: Optimize vs Do not optimize',
  tables: [
    {
      id: 'rotation-settings',
      title: 'Ad rotation settings',
      intro: [['From Google\'s ad rotation page.']],
      head: ['Point', 'Optimize', 'Do not optimize'],
      rows: [
        ['How ads serve', 'Favors better expected performance', 'Enters auction more evenly'],
        ['Optimizes for', 'Clicks; conversions with Smart Bidding', 'Nothing'],
        ['Google recommends', 'Yes, for most', 'No, for most'],
        ['With Smart Bidding', 'Used automatically', 'Not applied'],
      ],
      outro: [['Available in Search, Display and Shopping campaigns.']],
    },
    {
      id: 'rotation-when',
      title: 'When each setting fits',
      intro: [['Practical use.']],
      head: ['Goal', 'Setting', 'Why'],
      rows: [
        ['Best results', 'Optimize', 'Better ads serve more often'],
        ['Smart Bidding', 'Optimize', 'Applied automatically'],
        ['Manual ad test', 'Do not optimize', 'More even entry to auctions'],
      ],
      outro: [['Even entry still gives uneven impressions, because ad quality affects which ad wins.']],
    },
  ],
  how: {
    title: 'How to set ad rotation',
    paragraphs: [
      [
        'Go to Campaigns, Ad groups, hover over the ad group or campaign, open settings, then ',
        { label: 'Additional settings, Ad rotation', href: G.rotation },
        '. Choose Optimize or Do not optimize and save. You can also change several at once.',
      ],
      [
        'If ads serve unevenly on Do not optimize, that is expected: ',
        { label: 'the setting delivers ads more evenly into the auction but doesn\'t optimize them', href: G.uneven },
        '. A high-quality ad can win more often than a weaker one.',
      ],
      ['Ad Rank considers ad relevance and landing page experience, so a more relevant ad can perform better overall.'],
    ],
    bullets: [
      ['Leave Optimize on for most ad groups.'],
      ['Know Smart Bidding overrides the setting.'],
      ['Use Do not optimize only for a deliberate test.'],
      ['Compare ads by conversions, not impressions.'],
      ['Switch back to Optimize after the test.'],
    ],
  },
  mistakes: [
    { title: 'Expecting equal impressions', body: ['Even entry is not even serving.'] },
    { title: 'Setting it with Smart Bidding', body: ['Google uses Optimize automatically.'] },
    { title: 'Forgetting to switch back', body: ['Do not optimize keeps weak ads in rotation.'] },
    { title: 'Comparing by impressions', body: ['Compare ads by conversions instead.'] },
  ],
  steps: [
    {
      title: 'Write strong ads',
      body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'],
    },
    {
      title: 'Check ad relevance',
      body: ['See ', { label: 'ad relevance', href: '/glossary/ad-relevance' }, '.'],
    },
    {
      title: 'Choose bidding',
      body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, '.'],
    },
    {
      title: 'Read Ad Rank',
      body: ['See ', { label: 'Ad Rank', href: '/glossary/ad-rank' }, '.'],
    },
  ],
  faq: [
    { q: 'What is ad rotation?', a: 'The setting that decides how often each ad in an ad group is served relative to the others.' },
    { q: 'What is the difference between Optimize and Do not optimize?', a: 'Optimize favors ads expected to perform better; Do not optimize enters ads into the auction more evenly without optimizing.' },
    { q: 'Why are my ads not rotating evenly?', a: 'Even rotation means even entry to auctions. Ad quality still decides which ad wins, so impressions differ.' },
    { q: 'Does Smart Bidding use ad rotation?', a: 'With Smart Bidding, Google Ads automatically uses the Optimize setting.' },
  ],
  bottomLine:
    'Ad rotation decides which ad in an ad group gets shown. Leave it on Optimize for most cases, remember Smart Bidding forces it anyway, and use Do not optimize only for short, deliberate tests.',
  related: ['responsive-search-ads', 'ad-relevance', 'smart-bidding', 'ad-rank'],
  sources: [
    { label: 'Google Ads Help: Use ad rotation', href: G.rotation },
    { label: 'Google Ads Help: Fix unevenly serving ads', href: G.uneven },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
