import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2453972',
  broad: 'https://support.google.com/google-ads/answer/7302703',
  fix: 'https://support.google.com/google-ads/answer/9701952',
  account: 'https://support.google.com/google-ads/answer/11396330',
  lists: 'https://support.google.com/google-ads/answer/2453983',
  limits: 'https://support.google.com/google-ads/answer/6372658',
  pmax: 'https://support.google.com/google-ads/answer/15726455',
  pmaxUse: 'https://support.google.com/google-ads/answer/16668865',
  terms: 'https://support.google.com/google-ads/answer/7102466',
};

const term: GlossaryTerm = {
  slug: 'negative-keywords',
  term: 'Negative keywords',
  heading: 'What are negative keywords in Google Ads?',
  inline: 'negative keywords',
  aliases: ['negative keywords', 'Negative keywords', 'negative keyword', 'Negative keyword'],
  short: 'Words that stop your ad from showing when they appear in a search',
  seoTitle: 'What Are Negative Keywords? Match Types and Examples',
  description:
    'Negative keywords stop your ads from showing on searches you do not want to pay for. How broad, phrase and exact negatives work, with limits and examples.',
  definition:
    'Negative keywords are words or phrases that stop your ad from showing when someone searches for them. A store that sells new laptops can add "repair" and "used" as negatives, so it does not pay for clicks from people who want to fix an old laptop or buy a second-hand one.',
  takeaways: [
    'Negatives are stricter than normal keywords: they do not cover synonyms, and singular and plural are different words.',
    'You do not need to add misspellings or capital letters. Google Ads handles both for negatives.',
    'Before you add a negative, check that no search with that word has ever brought you a sale.',
  ],
  simple:
    'A negative keyword is a bouncer with a short list. He turns away exactly the names on the list. If the list says "shoes", a guest called "shoe" walks right in, because nobody told him they are related. You have to write both names.',
  rule: {
    title: 'How do negative keyword match types work?',
    paragraphs: [
      [
        'There are three types. Broad is the default and blocks a search that contains ',
        { label: 'all the words of the negative, in any order', href: G.broad },
        '. Phrase blocks the words in the same order, with anything before or after. Exact blocks only that search and nothing more.',
      ],
      [
        'The names are the same as for normal keywords, but the behaviour is not. A normal broad keyword reaches related searches. A negative broad keyword does not: ',
        { label: 'synonyms, singular and plural', href: G.about },
        ' have to be added separately. Misspellings and capital letters are covered for you.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop sells new leather boots. In 30 days the word "repair" appears in 14 different searches with 150 clicks at $0.80 and no orders. That is 150 x $0.80 = $120 a month. The phrase negative "repair" stops all 14 at once, while 14 exact negatives would miss the next new one.',
      ],
      [
        'The word "cheap" looks just as bad: $90 spent. But 3 orders for $210 came from searches with that word. Blocking it would save $90 and lose $210 in sales. That is why you look at the word across all searches, not at one search that did not sell.',
      ],
    ],
  },
  diagram: {
    height: 450,
    alt: 'Negative keyword "repair": the search "leather boots" shows the ad, "boot repair near me" is blocked, and "fix my boots" still shows because synonyms are not covered',
  },
  share: 'A negative keyword = a word you refuse to pay for',
  tables: [
    {
      id: 'negative-match-types',
      title: 'What do broad, phrase and exact negatives block?',
      intro: [['One negative, "running shoes", in three match types.']],
      head: ['Type', 'Blocks', 'Still shows'],
      rows: [
        ['Broad: running shoes', 'shoes running, blue running shoes', 'running shoe, blue tennis shoes'],
        ['Phrase: "running shoes"', 'blue running shoes', 'shoes running'],
        ['Exact: [running shoes]', 'running shoes', 'blue running shoes'],
      ],
      outro: [
        [
          'Phrase is the safest first choice for most accounts: it catches new longer searches with the same words but does not react to words scattered around a sentence.',
        ],
      ],
    },
    {
      id: 'negative-levels',
      title: 'Where can you add negative keywords?',
      intro: [['Add each word at the widest level where it is always wrong, and no wider.']],
      head: ['Level', 'Use it for', 'Limit'],
      rows: [
        ['Ad group', 'Sending a search to the right ad group', '-'],
        ['Campaign', 'Words wrong for one campaign', '10,000'],
        ['Shared list', 'One theme for several campaigns', '5,000 a list, 20 lists'],
        ['Account', 'Words you never want', '1,000'],
      ],
      outro: [
        [
          'The figures come from the Google pages about ',
          { label: 'account limits', href: G.limits },
          ', ',
          { label: 'negative keyword lists', href: G.lists },
          ' and ',
          { label: 'account-level negatives', href: G.account },
          '. A shared list does nothing until you apply it to campaigns.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do negative keywords work in Google Ads?',
    paragraphs: [
      [
        'A negative is checked before the auction. If the search contains it, your ad does not take part, so there is no impression and no cost. This also protects your click-through rate, because people who would never click no longer see the ad.',
      ],
      [
        'In ',
        { label: 'Performance Max', href: '/glossary/performance-max' },
        ' negatives work for ',
        { label: 'Search and Shopping inventory only', href: G.pmax },
        ', not for YouTube, Display or Gmail. Google also advises to use them there only for brand safety or completely irrelevant terms, and to use ',
        { label: 'brand exclusions for your own brand', href: G.pmaxUse },
        ' instead, because exclusions catch misspellings and variants of the brand.',
      ],
      [
        'One technical limit is worth knowing. In a very long search, a negative that comes ',
        { label: 'after the 16th word may not block the ad', href: G.fix },
        '. This is rare, so do not worry when you see one such search in the report.',
      ],
    ],
    bullets: [
      ['Someone types a search that matches one of your keywords or products.'],
      ['Google Ads compares it with your negatives at ad group, campaign, list and account level.'],
      ['If one of them matches, your ad stays out of the auction.'],
      ['If none matches, the ad competes as usual and the search lands in the search terms report.'],
      ['You read the report and add the next negatives.'],
    ],
  },
  mistakes: [
    {
      title: 'Blocking a word that also sells',
      body: [
        'Ten searches with "cheap" without an order prove little if the eleventh brought three. Sum up all searches that contain the word, over 60 to 90 days, before you block it.',
      ],
    },
    {
      title: 'Expecting synonyms to be covered',
      body: [
        'The negative "free" does not stop "no cost", and "job" does not stop "jobs". Write the pairs yourself.',
      ],
    },
    {
      title: 'Adding hundreds of misspellings',
      body: [
        'Old guides tell you to list every typo. Google Ads now ',
        { label: 'accounts for misspellings and casing in negatives', href: G.about },
        ', so those rows only make the list harder to read.',
      ],
    },
    {
      title: 'Negatives that fight your own keywords',
      body: [
        'If you bid on "kids running shoes" and a shared list contains "kids", the keyword silently stops. Check new negatives against active keywords every time.',
      ],
    },
  ],
  steps: [
    {
      title: 'Open the search terms report',
      body: [
        'Take the last 30 days and sort by cost. Google describes how to ',
        { label: 'get negative keyword ideas from it', href: G.terms },
        '. Our ',
        { label: 'guide to the search terms report', href: '/blog/google-ads-search-terms-report' },
        ' shows what to look at first.',
      ],
    },
    {
      title: 'Look for words, not for searches',
      body: ['Group the searches by a repeated word: repair, jobs, free, DIY, used. One phrase negative then replaces dozens of exact ones.'],
    },
    {
      title: 'Check the word against sales',
      body: ['Filter all searches with that word for a longer period. Any order means you stop and think.'],
    },
    {
      title: 'Add it at the right level and note the date',
      body: [
        'Then compare cost and conversions two weeks later. The full routine is in our article on ',
        { label: 'Google Ads negative keywords', href: '/blog/google-ads-negative-keywords' },
        ', and for PMax in ',
        { label: 'Performance Max negative keywords', href: '/blog/performance-max-negative-keywords' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check/negatives',
    covers:
      'The free negatives check reads the last 30 days of searches and shows which words spend money without sales, which negatives block your own keywords, and whether your shared lists are applied. It changes nothing in the account.',
  },
  faq: [
    {
      q: 'Do negative keywords include plurals?',
      a: 'No. The negative "running shoes" does not block "running shoe". Add singular and plural separately.',
    },
    {
      q: 'Do I need to add misspellings as negatives?',
      a: 'No. Google Ads accounts for misspellings and capital letters in negative keywords automatically.',
    },
    {
      q: 'How many negative keywords can I add?',
      a: 'Up to 10,000 per campaign, 5,000 in a shared list with 20 lists per account, and 1,000 at account level.',
    },
    {
      q: 'Can negative keywords hurt a campaign?',
      a: 'Yes, if a word also appears in searches that sell, or if it blocks your own keyword. Check both before you add it.',
    },
  ],
  bottomLine:
    'Negative keywords are the cheapest way to stop paying for the wrong visitors, as long as you treat them literally. Work with repeated words, add singular, plural and synonyms yourself, and never block a word before you have checked its sales.',
  related: ['performance-max', 'responsive-search-ads', 'shopping-ads', 'quality-score', 'ai-max'],
  sources: [
    { label: 'Google Ads Help: About negative keywords', href: G.about },
    { label: 'Google Ads Help: Negative broad match', href: G.broad },
    { label: 'Google Ads Help: Fix issues with negative keywords', href: G.fix },
    { label: 'Google Ads Help: About account-level negative keywords', href: G.account },
    { label: 'Google Ads Help: About negative keyword lists', href: G.lists },
    { label: 'Google Ads Help: Negative keywords in Performance Max campaigns', href: G.pmax },
    { label: 'Google Ads Help: Get negative keyword ideas using the search terms report', href: G.terms },
    { label: 'Google Ads Help: About your Google Ads account limits', href: G.limits },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
