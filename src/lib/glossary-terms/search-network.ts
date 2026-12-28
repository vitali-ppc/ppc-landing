import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/1722047',
  def: 'https://support.google.com/google-ads/answer/90956',
};

const term: GlossaryTerm = {
  slug: 'search-network',
  term: 'Google Search Network',
  heading: 'What is the Google Search Network?',
  aliases: ['Google Search Network', 'Search Network', 'search network', 'Google search network ads', 'search network vs display network'],
  short: 'Google search sites plus search partner sites where Search campaign ads can show',
  seoTitle: 'What Is the Google Search Network? Google vs Partners',
  description:
    'The Google Search Network is Google Search, Maps, Images, Shopping and search partner sites. See where Search ads show, which ad types run and how to remove partners.',
  definition:
    'The Google Search Network is a group of search-related websites and apps where your ads can appear when people search with terms related to your keywords. It includes Google search sites, such as Google Search, the Shopping tab, Google Images and Maps, and the sites of Google search partners. It is part of the wider Google Network.',
  takeaways: [
    'Google sites plus search partners.',
    'Partners are included by default.',
    'You can show ads on Google Search only.',
  ],
  simple:
    'The Search Network is every search box where your ad can answer a question: Google itself and partner sites that use Google search ads.',
  rule: {
    title: 'Where do Search ads appear?',
    paragraphs: [
      [
        'On Google search sites, ads appear ',
        { label: 'above or below search results on Google Search', href: G.about },
        ', and beside, above or below results on the Shopping tab, Google Images, Google Maps and the Maps app.',
      ],
      [
        'On search partners, ads can show in search results, site directories, product detail pages, and YouTube search results and Watch pages.',
      ],
    ],
    example: [
      ["Google's example: a face painting business adds the keyword \"children face painting\" and includes search partners."],
      ['Its ads can then show on partner search pages when someone types "face painting".'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Search Network: Google search sites (Search, Shopping, Images, Maps) and search partner sites, triggered by your keywords',
  },
  share: 'Search Network: Google and its search partners',
  tables: [
    {
      id: 'search-network-parts',
      title: 'Two parts of the Search Network',
      intro: [["From Google's Search Network article."]],
      head: ['Part', 'Includes'],
      rows: [
        ['Google search sites', 'Search, Shopping tab, Images, Maps'],
        ['Search partners', 'Partner sites, YouTube search and Watch pages'],
        ['Default', 'Both on; partners can be turned off'],
      ],
    },
    {
      id: 'search-network-ads',
      title: 'Ad types on the Search Network',
      intro: [['As listed by Google.']],
      head: ['Ad type', 'Note'],
      rows: [
        ['Responsive search, dynamic search, call-only', 'The most common'],
        ['Shopping ads', 'Products for sale'],
        ['Image and video ads', 'On search partners'],
      ],
    },
  ],
  how: {
    title: 'Should you keep search partners?',
    paragraphs: [
      [
        'Google notes that clicks from partner sites that list products ',
        { label: 'may not always reflect highly targeted traffic', href: G.about },
        '. Google Ads does not show which partner site served your ad, except for Performance Max.',
      ],
      [
        'To show ads only on Google Search, open the campaign settings, then Networks, and uncheck "Include Google search partners".',
      ],
    ],
    bullets: [
      ['Segment results by network.'],
      ['Compare partner CPA with Google.'],
      ['Turn partners off if they waste budget.'],
    ],
  },
  mistakes: [
    { title: 'Never checking partners', body: ['They are on by default.'] },
    { title: 'Mixing up networks', body: ['Search Network is not the Display Network.'] },
    { title: 'Expecting a site list', body: ['Google does not report partner sites.'] },
  ],
  steps: [
    { title: 'Partners', body: ['See ', { label: 'search partners', href: '/glossary/search-partners' }, '.'] },
    { title: 'Display', body: ['See ', { label: 'Google Display Network', href: '/glossary/google-display-network' }, '.'] },
    { title: 'The ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
  ],
  faq: [
    { q: 'What is the difference between the Search Network and search partners?', a: 'Search partners are one part of the Search Network; the other part is Google\'s own search sites.' },
    { q: 'Are search partners on by default?', a: 'Yes. You can opt out in campaign settings at any time.' },
    { q: 'Is the Search Network the same as the Display Network?', a: 'No. Search ads answer searches; the Display Network shows ads on sites and apps people browse.' },
  ],
  bottomLine:
    'The Search Network is Google search plus search partners. Partners are on by default, so check their results by network and turn them off if they do not pay.',
  related: ['search-partners', 'google-display-network', 'responsive-search-ads', 'dynamic-search-ads', 'search-terms-report'],
  sources: [
    { label: 'Google Ads Help: About the Google Search Network', href: G.about },
    { label: 'Google Ads Help: Search Network: Definition', href: G.def },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
