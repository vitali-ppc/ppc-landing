import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  about: 'https://support.google.com/google-ads/answer/16669487',
  apply: 'https://support.google.com/google-ads/answer/14505308',
  negatives: 'https://support.google.com/google-ads/answer/15726455',
};

const term: GlossaryTerm = {
  slug: 'brand-exclusions',
  term: 'Brand exclusions',
  heading: 'What are brand exclusions in Google Ads?',
  aliases: ['brand exclusions', 'Brand exclusions', 'brand exclusion', 'PMax brand exclusions', 'brand lists'],
  short: 'A list of brands, often your own, that a Performance Max or Search campaign must not show ads for',
  seoTitle: 'What Are Brand Exclusions in Performance Max?',
  description:
    'Brand exclusions keep Performance Max and Search off searches for a brand. See why PMax ROAS often looks too good and how to split brand traffic out.',
  definition:
    'Brand exclusions are lists of brands that a Performance Max or Search campaign will not show ads for. They block searches for the brand name, common misspellings and related brands automatically. Most advertisers use them to keep Performance Max off searches for their own brand, which a separate brand campaign already covers.',
  takeaways: [
    'Brand exclusions catch misspellings and related brands. Negative keywords block only the words you type.',
    'In Performance Max they apply to Search, Shopping and YouTube search inventory. Shopping ads can be allowed back.',
    'In Search campaigns brand settings moved into AI Max from May 2025.',
  ],
  simple:
    'Imagine paying a salesman for every customer who walks in, including the ones who came in asking for you by name. Brand exclusions stop paying the salesman for those. They would have found you anyway.',
  rule: {
    title: 'Why does Performance Max need brand exclusions?',
    paragraphs: [
      [
        'People who type your brand name already want you. These searches convert well and cost little, so a campaign that gets them looks great. Performance Max is allowed to show on them unless you exclude them, and then its results mix easy brand sales with real new sales.',
      ],
      [
        'Google calls brand exclusions ',
        { label: 'the recommended strategy if you manage brand traffic in a separate campaign', href: G.about },
        ' and want to avoid paying for those clicks twice.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): Performance Max spends $1,000 and brings $8,000 of conversion value, ROAS 800%. $200 of the cost went to searches for your brand, which brought $5,000 of that value.',
      ],
      [
        'Without brand searches it is $800 for $3,000, ROAS 375%. That is the number that shows what Performance Max adds. Your brand campaign would have taken most of the $5,000 for much less money.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Brand exclusions example: Performance Max shows ROAS 800% from $1,000. Brand searches are $200 for $5,000 of value. The rest is $800 for $3,000, ROAS 375%',
  },
  share: 'Brand exclusions: keep PMax off your own name',
  tables: [
    {
      id: 'brand-exclusions-vs-negatives',
      title: 'Brand exclusions vs negative keywords',
      intro: [['Both keep ads off searches. They work very differently.']],
      head: ['Point', 'Brand exclusions', 'Negative keywords'],
      rows: [
        ['You add', 'A brand from a list', 'Words or phrases'],
        ['Misspellings', 'Included', 'Each one by hand'],
        ['Related brands', 'Included', 'Each one by hand'],
        ['Best for', 'Brand names', 'Any unwanted search'],
      ],
      outro: [
        [
          'Google describes brand exclusions as ',
          { label: 'more comprehensive than negative keywords', href: G.about },
          ' for brand searches. For everything else, use ',
          { label: 'negative keywords', href: '/glossary/negative-keywords' },
          '.',
        ],
      ],
    },
    {
      id: 'where-they-work',
      title: 'Where do brand exclusions work?',
      intro: [['Not every place a campaign can show.']],
      head: ['Campaign', 'Applies to', 'Note'],
      rows: [
        ['Performance Max', 'Search, Shopping, YouTube search', 'Shopping can be allowed'],
        ['Search', 'Search ads', 'Set inside AI Max'],
        ['Display, YouTube feeds', 'Not covered', 'Brand words do not apply'],
      ],
      outro: [['Brand exclusions are about searches. A banner on a site is not a search for your brand.']],
    },
  ],
  how: {
    title: 'How do you set up brand exclusions?',
    paragraphs: [
      [
        'In a Performance Max campaign: Settings, Additional settings, ',
        { label: 'Brand exclusions', href: G.apply },
        '. Pick a brand list or make a new one. There is a checkbox "Allow Shopping ads on searches that mention excluded brands" if you still want product ads on brand searches.',
      ],
      [
        'In Search campaigns, ',
        { label: 'brand exclusions began moving into AI Max on May 27, 2025', href: G.apply },
        '. Existing exclusions keep working. To add a new brand list, you turn on AI Max for that campaign.',
      ],
      [
        'You can apply a list to many campaigns at once: select them on the Campaigns page, Edit, Change brands.',
      ],
    ],
    bullets: [
      ['You make a brand list, for example your brand.'],
      ['You add it to the Performance Max campaign.'],
      ['Searches with the brand, misspellings and related brands stop showing its ads.'],
      ['Your brand campaign takes those searches.'],
      ['Performance Max results now show new demand only.'],
    ],
  },
  mistakes: [
    { title: 'Excluding your brand without a brand campaign', body: ['If no other campaign covers brand searches, a competitor can take the top spot on your own name.'] },
    { title: 'Trusting PMax ROAS with brand inside', body: ['Brand sales make any campaign look better. Compare ROAS before and after excluding brand.'] },
    { title: 'Using only negative keywords for brand', body: ['They miss misspellings you never thought of. Brand lists cover them automatically.'] },
    { title: 'Forgetting the Shopping checkbox', body: ['Decide on purpose if product ads may show on brand searches. Many shops allow them, because the product image helps.'] },
  ],
  steps: [
    { title: 'Check how much brand is inside', body: ['Look at the search terms report of Performance Max. Count cost and value from brand searches.'] },
    { title: 'Have a brand campaign ready', body: ['A Search campaign with your brand keywords and a low budget should cover these searches.'] },
    { title: 'Add the brand list to PMax', body: ['Exclude your brand and decide on the Shopping checkbox.'] },
    {
      title: 'Compare two weeks',
      body: ['Total sales from both campaigns should stay close. If they drop a lot, PMax was bringing more than brand. See ', { label: 'incrementality', href: '/glossary/incrementality' }, '.'],
    },
  ],
  faq: [
    { q: 'What are brand exclusions in Performance Max?', a: 'Brand lists that stop Performance Max from showing on searches for those brands, including misspellings and related brands.' },
    { q: 'Should I exclude my own brand from Performance Max?', a: 'If a separate Search campaign covers your brand, yes. That is the setup Google recommends for this case.' },
    { q: 'Do brand exclusions block Shopping ads?', a: 'They apply to Shopping too, but a checkbox lets Shopping ads keep showing on excluded brand searches.' },
    { q: 'Where are brand exclusions in Search campaigns?', a: 'In the AI Max settings since May 2025. Old exclusions keep working without it.' },
  ],
  bottomLine:
    'Brand exclusions stop Performance Max from taking credit for people who already searched for you. Run a cheap brand campaign, exclude your brand from Performance Max, and judge Performance Max by what it brings without your name.',
  related: ['performance-max', 'negative-keywords', 'ai-max', 'search-terms-report', 'incrementality'],
  sources: [
    { label: 'Google Ads Help: About brand exclusions', href: G.about },
    { label: 'Google Ads Help: Apply brand exclusions to Performance Max or Search campaigns', href: G.apply },
    { label: 'Google Ads Help: Negative keywords in Performance Max campaigns', href: G.negatives },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
