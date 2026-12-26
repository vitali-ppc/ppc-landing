import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  themes: 'https://support.google.com/google-ads/answer/14767319',
  brand: 'https://support.google.com/google-ads/answer/16669487',
  pmax: 'https://support.google.com/google-ads/answer/15726455',
};

const term: GlossaryTerm = {
  slug: 'search-themes',
  term: 'Search themes',
  heading: 'What are search themes in Performance Max?',
  aliases: ['search themes', 'Search themes', 'search theme', 'PMax search themes', 'Performance Max search themes'],
  short: 'Words and phrases you give Performance Max to tell it what your customers search for, up to 50 per asset group',
  seoTitle: 'What Are Search Themes in Performance Max?',
  description:
    'Search themes tell Performance Max what your customers search for. See the limit of 50 per asset group, how they rank against keywords, and how to pick them.',
  definition:
    'Search themes are words and phrases you add to a Performance Max asset group to tell Google what your customers search for. They are optional and add to the searches Performance Max already finds from your assets, feed and landing pages. You can add up to 50 per asset group, and they compete like phrase and broad match keywords.',
  takeaways: [
    'Search themes add reach. They do not limit Performance Max to those searches.',
    'Up to 50 per asset group. Close synonyms like "car" and "automobile" waste places.',
    'An exact match keyword in a Search campaign that is identical to the search wins over a search theme.',
  ],
  simple:
    'Performance Max guesses what people search for from your website and products. Search themes are you telling it: "and also these words, my customers really use them". It is a hint, not a fence.',
  rule: {
    title: 'How do search themes compete with your keywords?',
    paragraphs: [
      [
        'Google says search themes ',
        { label: 'have the same priority as phrase match and broad match keywords', href: G.themes },
        ' in your Search campaigns. An exact match keyword identical to the search goes first.',
      ],
      [
        'So if a Search campaign has the same words as a phrase or broad keyword, Google picks between them by its usual rules. If you want a search to go to Search for sure, use exact match there.',
      ],
    ],
    example: [
      [
        'Example: you sell running shoes. Your Search campaign has [trail running shoes] in exact match. Performance Max has the search theme "trail running shoes".',
      ],
      [
        'Someone searches exactly "trail running shoes": the Search campaign takes it. Someone searches "best shoes for trail running": both can compete, and Google chooses by its priority rules.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Search themes example: the search trail running shoes goes to the exact match keyword in Search. The search best shoes for trail running can go to either, like phrase or broad match',
  },
  share: 'Search themes: a hint to Performance Max, not a fence',
  tables: [
    {
      id: 'themes-vs-keywords',
      title: 'Search themes vs keywords',
      intro: [['They look alike but work differently.']],
      head: ['Point', 'Search themes', 'Keywords'],
      rows: [
        ['Campaign', 'Performance Max', 'Search'],
        ['Limit searches?', 'No, they add reach', 'Yes, match decides'],
        ['How many', 'Up to 50 per asset group', 'Many per ad group'],
        ['Priority', 'Like phrase and broad', 'Exact goes first'],
      ],
      outro: [['If you need to keep Performance Max away from searches, use negative keywords or brand exclusions, not search themes.']],
    },
    {
      id: 'good-search-themes',
      title: 'What makes a good search theme?',
      intro: [['Based on Google\'s guidance on the search themes page.']],
      head: ['Do', 'Avoid', 'Why'],
      rows: [
        ['Phrases customers use', 'Your internal names', 'They are real searches'],
        ['Distinct ideas', '"car" and "automobile"', 'Same audience'],
        ['Searches your site misses', 'Words already on the site', 'Those are found anyway'],
      ],
      outro: [['Search themes are most useful for searches Performance Max would not guess from your pages, like new products or niche words.']],
    },
  ],
  how: {
    title: 'How do you add search themes?',
    paragraphs: [
      [
        'Go to Asset groups, switch to Summary view, and select the pencil next to Signals. On the Signals card choose Search themes, type each one and press Enter. You can add ',
        { label: 'up to 50 unique search themes', href: G.themes },
        '.',
      ],
      [
        'Search themes ',
        { label: 'respect brand exclusions and negative keywords', href: G.themes },
        '. So a theme cannot bring back a search you excluded with ',
        { label: 'brand exclusions', href: G.brand },
        ' or ',
        { label: 'Performance Max negative keywords', href: G.pmax },
        '.',
      ],
    ],
    bullets: [
      ['You add phrases to an asset group as search themes.'],
      ['Performance Max adds them to the searches it predicts itself.'],
      ['Exclusions and negatives still filter searches.'],
      ['Exact match keywords in Search win identical searches.'],
      ['The search terms report shows what Performance Max matched.'],
    ],
  },
  mistakes: [
    { title: 'Using themes to narrow Performance Max', body: ['Themes only add reach. To stop searches, use negatives or brand exclusions.'] },
    { title: 'Filling 50 slots with synonyms', body: ['Close synonyms reach the same people. Use the slots for different ideas.'] },
    { title: 'Copying all Search keywords', body: ['Phrase and broad keywords then compete with the same themes. Keep clear roles for each campaign.'] },
    { title: 'Never checking search terms', body: ['Look at what Performance Max actually matched. Themes are a signal, results show if it worked.'] },
  ],
  steps: [
    { title: 'Find missing searches', body: ['In the search terms report, see which searches Performance Max does not reach yet.'] },
    { title: 'Add distinct themes', body: ['Pick different ideas per asset group, up to 50.'] },
    { title: 'Protect key searches', body: ['Put the searches you want in Search as exact match.'] },
    {
      title: 'Exclude what you do not want',
      body: ['Use ', { label: 'brand exclusions', href: '/glossary/brand-exclusions' }, ' and negative keywords to keep Performance Max off unwanted searches.'],
    },
  ],
  faq: [
    { q: 'What are search themes in Performance Max?', a: 'Words and phrases you add to an asset group to tell Google what your customers search for. They add to the searches Performance Max finds itself.' },
    { q: 'How many search themes can I add?', a: 'Up to 50 per asset group.' },
    { q: 'Do search themes beat my keywords?', a: 'They have the same priority as phrase and broad match keywords. An exact match keyword identical to the search goes first.' },
    { q: 'Can search themes override negative keywords?', a: 'No. Search themes respect negative keywords and brand exclusions.' },
  ],
  bottomLine:
    'Search themes are hints that widen Performance Max, not filters that narrow it. Use them for searches your pages do not cover, keep your must-have searches as exact match in Search, and use negatives to keep out the rest.',
  related: ['performance-max', 'brand-exclusions', 'negative-keywords', 'search-terms-report', 'ai-max'],
  sources: [
    { label: 'Google Ads Help: Use search themes with your Performance Max campaign', href: G.themes },
    { label: 'Google Ads Help: About brand exclusions', href: G.brand },
    { label: 'Google Ads Help: Negative keywords in Performance Max campaigns', href: G.pmax },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
