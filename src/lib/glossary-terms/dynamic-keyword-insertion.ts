import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Examples are Google's.
const G = {
  about: 'https://support.google.com/google-ads/answer/2454041',
  setup: 'https://support.google.com/google-ads/answer/6371157',
};

const term: GlossaryTerm = {
  slug: 'dynamic-keyword-insertion',
  term: 'Dynamic keyword insertion',
  heading: 'What is dynamic keyword insertion (DKI)?',
  aliases: ['dynamic keyword insertion', 'keyword insertion', 'DKI', '{KeyWord:}', 'keyword insertion code'],
  short: 'A code like {KeyWord:Chocolate} that puts the matching keyword into your ad text, with default text when it does not fit',
  seoTitle: 'Dynamic Keyword Insertion (DKI) in Google Ads',
  description:
    'Dynamic keyword insertion puts your matching keyword into the ad text. See the syntax, capitalization options, default text, character limits and when it fails.',
  definition:
    'Dynamic keyword insertion (keyword insertion in Google Ads) automatically puts the ad group keyword that triggered your ad into the ad text. You add a code such as {KeyWord:Chocolate} to a headline, description or display path. If the keyword does not fit, Google shows the default text. It inserts your keyword, not the exact search term.',
  takeaways: [
    'Inserts the keyword, not the search term.',
    'Default text shows when the keyword does not fit.',
    'Capitalization follows how you write "keyword".',
  ],
  simple:
    'Keyword insertion is a blank in your ad that Google fills with the keyword the person matched.',
  rule: {
    title: 'How does it work?',
    paragraphs: [
      [
        "Google's example headline: Buy {KeyWord:Chocolate}. ",
        { label: 'Google Ads tries to replace this code with one of your ad group keywords', href: G.about },
        '; if it cannot, it uses "Chocolate".',
      ],
    ],
    example: [
      ['Search "dark chocolate bar": the headline reads "Buy Dark Chocolate".'],
      ['Keyword "gourmet chocolate truffles" is too long, so the headline reads "Buy Chocolate".'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's keyword insertion example: Buy {KeyWord:Chocolate} becomes Buy Dark Chocolate, or Buy Chocolate when the keyword is too long",
  },
  share: 'Keyword insertion: a blank Google fills with your keyword',
  tables: [
    {
      id: 'dki-case',
      title: 'Capitalization syntax',
      intro: [["From Google's setup article."]],
      head: ['Code', 'Shows'],
      rows: [
        ['keyword', '"dark chocolate"'],
        ['Keyword', '"Dark chocolate"'],
        ['KeyWord', '"Dark Chocolate"'],
        ['KEYWord', '"USA Chocolate"'],
        ['KeyWORD', '"Chocolate Made In USA"'],
      ],
    },
    {
      id: 'dki-fails',
      title: 'When it does not insert',
      intro: [['Reasons Google lists.']],
      head: ['Reason', 'Detail'],
      rows: [
        ['Too long', 'Headline 30, description 90, path 15 characters'],
        ['Healthcare or sexual content', 'Keyword insertion not allowed'],
        ['Dynamic Search Ads', 'No keywords, default text shows'],
        ['Restricted trademarks', 'Not inserted into ad text'],
      ],
    },
  ],
  how: {
    title: 'How to set it up',
    paragraphs: [
      [
        'While writing ad text, type a brace "{" and choose Keyword insertion, or type {keyword:default text} by hand. ',
        { label: 'Customizers cannot be used in the Final URL field', href: G.setup },
        '.',
      ],
      [
        'Keep the default text short enough for the character limits, and check that every keyword reads well in the sentence. Misspelled keywords are corrected or replaced with the default text.',
      ],
    ],
    bullets: [
      ['Group similar keywords per ad group.'],
      ['Write short default text.'],
      ['Read the ad with each keyword.'],
    ],
  },
  mistakes: [
    { title: 'Expecting the search term', body: ['It inserts your keyword.'] },
    { title: 'Mixed ad groups', body: ['Odd keywords produce odd ads.'] },
    { title: 'Long default text', body: ['It breaks the character limit.'] },
  ],
  steps: [
    { title: 'More dynamic text', body: ['See ', { label: 'ad customizers', href: '/glossary/ad-customizers' }, '.'] },
    { title: 'Ads', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Variants', body: ['See ', { label: 'close variants', href: '/glossary/close-variants' }, '.'] },
  ],
  faq: [
    { q: 'Does keyword insertion show the exact search?', a: 'No. It shows the keyword from your ad group, not the search term.' },
    { q: 'What happens if the keyword is too long?', a: 'Google shows your default text instead.' },
    { q: 'Does it work with all match types?', a: 'Yes. Google says keyword insertion works the same on all match types.' },
  ],
  bottomLine:
    'Keyword insertion makes ads echo the keyword that matched. Use it in tight ad groups, with short default text, and read each version before it goes live.',
  related: ['ad-customizers', 'responsive-search-ads', 'close-variants', 'keyword-match-types', 'dynamic-search-ads'],
  sources: [
    { label: 'Google Ads Help: About keyword insertion for your ad text', href: G.about },
    { label: 'Google Ads Help: Set up keyword insertion for your ad text', href: G.setup },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
