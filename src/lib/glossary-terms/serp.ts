import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Search Central and Google Ads Help, pages read in full on 2026-12-28.
const G = {
  gallery: 'https://developers.google.com/search/docs/appearance/visual-elements-gallery',
  network: 'https://support.google.com/google-ads/answer/1722047',
};

const term: GlossaryTerm = {
  slug: 'serp',
  term: 'SERP',
  full: 'Search engine results page',
  heading: 'What is a SERP (search engine results page)?',
  aliases: ['SERP', 'SERPs', 'search engine results page', 'search results page', 'Google search results page'],
  short: 'The page Google shows after a search: paid ads, text results, rich results, images, videos and more',
  seoTitle: 'What Is a SERP? Google Search Results Page Explained',
  description:
    'A SERP is the page of results Google shows for a search. See its parts, where paid ads appear, how ads are labeled and what changes the layout.',
  definition:
    'A SERP, search engine results page, is the page Google shows after someone searches. It mixes paid ads, labeled "Ad" or "Sponsored", with free results: text results, rich results, image and video results, and exploration features. The layout changes with the device, country, query language and other factors.',
  takeaways: [
    'Ads appear above or below free results.',
    'Paid results carry an "Ad" or "Sponsored" label.',
    'No two SERPs look exactly the same.',
  ],
  simple:
    'A SERP is a shop window that Google rebuilds for every question. Some spots are rented by advertisers, the rest are earned.',
  rule: {
    title: 'What is on a Google results page?',
    paragraphs: [
      [
        'Google lists the common result types as ',
        { label: 'text result, rich result, image result, video result, and exploration features', href: G.gallery },
        '. A text result has a title link, a snippet and attribution such as the site name and favicon.',
      ],
      [
        'Search ads ',
        { label: 'can appear above or below search results on Google Search', href: G.network },
        ', and also on the Shopping tab, Images and Maps.',
      ],
    ],
    example: [
      ['Someone searches "running shoes". Above the free results they may see text ads labeled "Ad" and Shopping ads labeled "Sponsored".'],
      ['Below come text results from shoe stores, some with review stars (rich results), and image or video results for visual queries.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'A Google results page: paid ads labeled Ad or Sponsored above or below free results; free results include text, rich, image and video results',
  },
  share: 'SERP: paid ads + free results on one page',
  tables: [
    {
      id: 'serp-parts',
      title: 'Parts of a Google results page',
      intro: [["From Google's Visual Elements gallery and Search Network page."]],
      head: ['Part', 'Paid or free', 'What it is'],
      rows: [
        ['Search and Shopping ads', 'Paid', 'Labeled Ad or Sponsored'],
        ['Text result', 'Free', 'Title link, snippet, attribution'],
        ['Rich result', 'Free', 'Extras from structured data'],
        ['Image and video results', 'Free', 'For visual queries'],
      ],
    },
    {
      id: 'serp-paid-free',
      title: 'Paid vs free spots on the SERP',
      intro: [['Two ways to appear for the same search.']],
      head: ['Point', 'Paid (ads)', 'Free (organic)'],
      rows: [
        ['How you get there', 'Ad auction', 'Rankings'],
        ['Label', 'Ad or Sponsored', 'None'],
        ['You pay', 'Usually per click', 'Nothing per click'],
      ],
      outro: [['See ', { label: 'search engine marketing', href: '/glossary/search-engine-marketing' }, '.']],
    },
  ],
  how: {
    title: 'Why the SERP looks different every time',
    paragraphs: [
      [
        'Google says a result ',
        { label: 'can be displayed differently', href: G.gallery },
        ' depending on desktop or phone, country, query language and many other factors.',
      ],
      ['For advertisers this means a top position is not the same on every device. Check results on mobile and desktop, in the countries you target.'],
    ],
    bullets: [
      ['Search your main keywords yourself.'],
      ['Check mobile and desktop.'],
      ['Note which ad types appear.'],
    ],
  },
  mistakes: [
    { title: 'Assuming one fixed layout', body: ['It changes by device and country.'] },
    { title: 'Ignoring Shopping, Images and Maps', body: ['Search ads can show there too.'] },
    { title: 'Treating ads as organic', body: ['Paid spots carry an Ad or Sponsored label.'] },
  ],
  steps: [
    { title: 'Understand the paid side', body: ['See ', { label: 'search engine marketing', href: '/glossary/search-engine-marketing' }, '.'] },
    { title: 'Win the top spots', body: ['See ', { label: 'ad rank', href: '/glossary/ad-rank' }, '.'] },
    { title: 'Measure the top', body: ['See ', { label: 'top-of-page rate', href: '/glossary/top-of-page-rate' }, '.'] },
  ],
  faq: [
    { q: 'What does SERP stand for?', a: 'Search engine results page: the page a search engine shows after a search.' },
    { q: 'Where do ads appear on Google\'s SERP?', a: 'Above or below search results on Google Search, and on the Shopping tab, Images and Maps.' },
    { q: 'How do I know a result is an ad?', a: 'Ads carry an "Ad" or "Ads" label; Shopping ads can be labeled "Sponsored".' },
  ],
  bottomLine:
    'The SERP mixes paid ads with free results, and its layout changes with device, country and query. Check your keywords on real devices before judging your position.',
  related: ['search-engine-marketing', 'ad-rank', 'top-of-page-rate', 'shopping-ads', 'search-partners'],
  sources: [
    { label: 'Google Search Central: Visual Elements gallery of Google Search', href: G.gallery },
    { label: 'Google Ads Help: About the Google Search Network', href: G.network },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
