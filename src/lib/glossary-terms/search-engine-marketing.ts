import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  network: 'https://support.google.com/google-ads/answer/1722047',
  def: 'https://support.google.com/google-ads/answer/90956',
  keywords: 'https://support.google.com/google-ads/answer/2453981',
};

const term: GlossaryTerm = {
  slug: 'search-engine-marketing',
  term: 'Search engine marketing',
  full: 'SEM',
  heading: 'What is search engine marketing (SEM)?',
  aliases: ['search engine marketing', 'Search engine marketing', 'SEM', 'paid search', 'search advertising'],
  short: 'Paying to show ads next to search results for the words people type',
  seoTitle: 'What Is Search Engine Marketing (SEM)?',
  description:
    'Search engine marketing (SEM) means paid ads shown next to search results. See how SEM works on the Google Search Network, an example and SEM vs SEO.',
  definition:
    'Search engine marketing (SEM) is paying to show ads next to search results when people search for words related to your business. In Google Ads that means Search campaigns: your ads can appear on Google Search, Maps, Shopping, Images and search partner sites when a search relates to one of your keywords. SEO, by contrast, earns the free results.',
  takeaways: [
    'SEM = paid search ads; SEO = free results.',
    'Ads are triggered by your keywords.',
    'Search partners are included by default.',
  ],
  simple:
    'SEO is getting your shop recommended by word of mouth. SEM is renting the sign right at the entrance of the market.',
  rule: {
    title: 'How does search engine marketing work?',
    paragraphs: [
      [
        'On the Google Search Network your ad ',
        { label: 'can show near search results when someone searches with terms related to one of your keywords', href: G.network },
        '. Ads appear above or below results on Google Search and on the Shopping tab, Images and Maps.',
      ],
      [
        'The Search Network includes ',
        { label: 'Google search sites and search partners', href: G.def },
        '. Paid ads carry an "Ad" or "Sponsored" label.',
      ],
    ],
    example: [
      [
        "Google's example: a face painting business for kids' parties adds the keyword \"children face painting\" and includes search partners, so ",
        { label: 'its ads can appear on partner search pages', href: G.network },
        ' when someone types "face painting".',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: keyword children face painting lets an ad show when someone searches face painting on Google or search partners",
  },
  share: 'SEM: paid ads next to search results',
  tables: [
    {
      id: 'sem-vs-seo',
      title: 'SEM vs SEO',
      intro: [['Two ways to appear for the same search.']],
      head: ['Point', 'SEM (paid)', 'SEO (organic)'],
      rows: [
        ['You pay for', 'Clicks or conversions', 'Content and site work'],
        ['Position', 'Bought in the ad auction', 'Earned by rankings'],
        ['Label', '"Ad" or "Sponsored"', 'None'],
      ],
    },
    {
      id: 'sem-ad-types',
      title: 'Ad types on the Search Network',
      intro: [["From Google's Search Network page."]],
      head: ['Ad type', 'Shows'],
      rows: [
        ['Responsive search ads', 'Text with headlines and descriptions'],
        ['Dynamic search ads', 'Headline built from your site'],
        ['Shopping ads', 'Products with price and image'],
        ['Call-only ads', 'A phone number to call'],
      ],
    },
  ],
  how: {
    title: 'How to start with search engine marketing',
    paragraphs: [
      [
        'Build a keyword list from how customers search: ',
        { label: 'think like a customer', href: G.keywords },
        ', group similar keywords into ad groups, and write ads for each group.',
      ],
      [
        'Search partners are included by default and you can opt out in campaign settings. Their CTR does not affect your Quality Score on Google.',
      ],
    ],
    bullets: [
      ['Pick keywords with buying intent.'],
      ['Group them into tight ad groups.'],
      ['Write ads that match each group.'],
      ['Track conversions from day one.'],
    ],
  },
  mistakes: [
    { title: 'Very general keywords', body: ['They reach people who do not buy.'] },
    { title: 'One ad group for everything', body: ['Ads stop matching the search.'] },
    { title: 'Ignoring search partners', body: ['They are on by default.'] },
  ],
  steps: [
    { title: 'Find searches', body: ['See ', { label: 'keyword research', href: '/glossary/keyword-research' }, '.'] },
    { title: 'Write the ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Decide on partners', body: ['See ', { label: 'search partners', href: '/glossary/search-partners' }, '.'] },
  ],
  faq: [
    { q: 'What is SEM?', a: 'Search engine marketing: paid ads shown next to search results for the keywords you choose.' },
    { q: 'Is SEM the same as PPC?', a: 'Largely: most search ads are paid per click. PPC is the pricing; SEM is the channel.' },
    { q: 'What is the difference between SEM and SEO?', a: 'SEM pays for ad placements; SEO earns free organic results.' },
  ],
  bottomLine:
    'Search engine marketing puts paid ads in front of people at the moment they search. Start from customer search terms, keep ad groups tight and measure conversions.',
  related: ['ppc', 'search-partners', 'responsive-search-ads', 'keyword-match-types', 'quality-score'],
  sources: [
    { label: 'Google Ads Help: About the Google Search Network', href: G.network },
    { label: 'Google Ads Help: Search Network', href: G.def },
    { label: 'Google Ads Help: Basic tips for building a keyword list', href: G.keywords },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
