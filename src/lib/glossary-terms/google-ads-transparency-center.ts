import type { GlossaryTerm } from '../glossary-types';

// Facts from Advertising Policies Help and My Ad Center Help, pages read in full on 2026-12-28.
const G = {
  policy: 'https://support.google.com/adspolicy/answer/13733850',
  myad: 'https://support.google.com/My-Ad-Center-Help/answer/12155361',
  verify: 'https://support.google.com/adspolicy/answer/9703665',
};

const term: GlossaryTerm = {
  slug: 'google-ads-transparency-center',
  term: 'Ads Transparency Center',
  heading: 'What is the Google Ads Transparency Center?',
  aliases: ['Ads Transparency Center', 'Google Ads Transparency Center', 'ads transparency', 'Google ad library', 'adstransparency.google.com'],
  short: 'A public, searchable library of advertisers and the ads they have run on Google Search, Display, Gmail and YouTube',
  seoTitle: 'What Is the Google Ads Transparency Center?',
  description:
    'The Ads Transparency Center is Google\'s public library of advertisers and their ads. See what it shows, how to search it and how to use it for competitor research.',
  definition:
    'The Google Ads Transparency Center is a public, searchable library of advertisers and the ads they have served on Google platforms like Search, Display, Gmail and YouTube. Anyone can search by advertiser or website name and filter by date and region to see the ads, the advertiser\'s name, location and who pays for the ads.',
  takeaways: [
    'Anyone can search any advertiser.',
    'Filter by date and region.',
    'Verified advertisers get a "verified" badge.',
  ],
  simple:
    'The Transparency Center is a public archive of every shop window an advertiser has put up on Google, with a name tag on each.',
  rule: {
    title: 'What does the Ads Transparency Center show?',
    paragraphs: [
      [
        'It shows ',
        { label: 'the advertiser name, location, the entity that pays for the ads, and the ads they have served', href: G.policy },
        ' over a period of time, for advertisers on Google Search, YouTube and more.',
      ],
      ['Verified advertisers show their legal or trademark name and get a "verified" badge. Advertisers who have not completed verification show their payments profile name and an "unverified" badge.'],
    ],
    example: [
      ['A PPC manager types a competitor\'s website into the Transparency Center and filters by their country and the last 30 days.'],
      ['They see which ads the competitor ran on Search and YouTube, useful for spotting new offers and message tests.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Search a competitor by name or website, filter by region and date, and see their ads on Search, YouTube and Display with who pays for them',
  },
  share: 'Ads Transparency Center: see anyone\'s Google ads',
  tables: [
    {
      id: 'atc-shows',
      title: 'What the Transparency Center shows',
      intro: [["From Google's Ads transparency policy page."]],
      head: ['Information', 'Shown for'],
      rows: [
        ['Advertiser name and location', 'All advertisers'],
        ['Who pays for the ads', 'All advertisers'],
        ['Ads served over time', 'All advertisers'],
        ['Targeting and recipients', 'Ads served in the EEA and Turkiye'],
      ],
    },
    {
      id: 'atc-badges',
      title: 'Verified vs unverified advertisers',
      intro: [["From Google's Ads transparency policy page."]],
      head: ['Point', 'Verified', 'Unverified'],
      rows: [
        ['Name shown', 'Legal or trademark name', 'Payments profile name'],
        ['Badge', '"verified"', '"unverified"'],
        ['Location', 'From verification', 'As provided'],
      ],
    },
  ],
  how: {
    title: 'How to use the Ads Transparency Center',
    paragraphs: [
      [
        'Search ',
        { label: 'by advertiser name or website name', href: G.myad },
        ' and filter by serving region and date. You can also report ads you believe break Google\'s policies.',
      ],
      [
        'Your own information appears there too. After ',
        { label: 'advertiser verification', href: G.verify },
        ', some of your details appear in ad disclosures and the Transparency Center.',
      ],
    ],
    bullets: [
      ['Search a competitor\'s website.'],
      ['Filter by your country and dates.'],
      ['Note their offers and formats.'],
      ['Check how your own ads appear.'],
    ],
  },
  mistakes: [
    { title: 'Expecting performance data', body: ['It shows ads, not results or spend.'] },
    { title: 'Copying ads word for word', body: ['Use it for ideas, not copies.'] },
    { title: 'Ignoring your own listing', body: ['Check the payer name it shows.'] },
  ],
  steps: [
    { title: 'Compare with rivals', body: ['See ', { label: 'auction insights', href: '/glossary/auction-insights' }, '.'] },
    { title: 'Write better ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Spot tired ads', body: ['See ', { label: 'creative fatigue', href: '/glossary/creative-fatigue' }, '.'] },
  ],
  faq: [
    { q: 'Is the Google Ads Transparency Center free?', a: 'Yes. It is a public library anyone can search.' },
    { q: 'Can I see competitors\' Google ads?', a: 'Yes. Search by advertiser or website name and filter by region and date.' },
    { q: 'Does it show how much an advertiser spends?', a: 'No. It shows the advertiser, who pays and the ads, not spend or results.' },
  ],
  bottomLine:
    'The Ads Transparency Center lets anyone see which ads an advertiser runs on Google. Use it for competitor research, and check how your own name and ads appear there.',
  related: ['auction-insights', 'responsive-search-ads', 'creative-fatigue', 'ad-eligibility'],
  sources: [
    { label: 'Advertising Policies Help: Ads transparency', href: G.policy },
    { label: 'My Ad Center Help: About advertiser verification', href: G.myad },
    { label: 'Advertising Policies Help: Advertiser verification', href: G.verify },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
