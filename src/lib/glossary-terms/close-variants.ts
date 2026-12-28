import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  variants: 'https://support.google.com/google-ads/answer/9342105',
  negatives: 'https://support.google.com/google-ads/answer/2453972',
  match: 'https://support.google.com/google-ads/answer/7478529',
};

const term: GlossaryTerm = {
  slug: 'close-variants',
  term: 'Close variants',
  heading: 'What are close variants in Google Ads?',
  aliases: ['close variants', 'close variant', 'Close variants', 'keyword close variants'],
  short: 'Searches that are similar but not identical to your keyword, which every match type can match',
  seoTitle: 'What Are Close Variants in Google Ads?',
  description:
    'Close variants let keywords match similar searches: misspellings, plurals, reordered words, synonyms, same intent. See examples and why you cannot opt out.',
  definition:
    'Close variants are searches that are similar, but not identical, to your keyword, such as misspellings, plural forms, reordered words, synonyms or searches with the same intent. Every keyword match type, exact match included, can match close variants, and Google gives no way to opt out. Negative keywords are the exception: they do not match close variants.',
  takeaways: [
    'All match types match close variants.',
    'There is no setting to turn them off.',
    'Negatives do not: add plurals and synonyms yourself.',
  ],
  simple:
    'If you ask a shop for "trainers", a good assistant also shows "sneakers". Close variants are Google being that assistant for your keywords, whether you like it or not.',
  rule: {
    title: 'What counts as a close variant?',
    paragraphs: [
      [
        'Close variants let keywords ',
        { label: 'match to searches that are similar, but not identical', href: G.variants },
        '. For exact match they include closely related spelling, reordered words with the same meaning, added or removed function words, implied words, synonyms and paraphrases, and the same search intent.',
      ],
      ['Spelling variants work in all languages; some other types work only in a listed set of languages that includes English.'],
    ],
    example: [
      [
        "Google's examples for exact match: [bathing suits] can show for \"swimming suits\", [daydream vr headset] for \"daydream headset\" because \"vr\" is implied, and [images royalty free] for ",
        { label: '"free copyright images"', href: G.variants },
        '.',
      ],
      ['For phrase match, "red shoes" can show for "running shoes red".'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's examples: exact keyword [bathing suits] matches swimming suits, [daydream vr headset] matches daydream headset, [images royalty free] matches free copyright images",
  },
  share: 'Close variants: similar searches, every match type',
  tables: [
    {
      id: 'variant-types',
      title: 'Types of close variants for exact match',
      intro: [["Each with Google's own example."]],
      head: ['Type', 'Keyword', 'Can match'],
      rows: [
        ['Spelling and word form', 'floor', 'flooring'],
        ['Reordered words', '[shoes mens]', 'mens shoes'],
        ['Function words', '[men shoes]', 'shoes for men'],
        ['Implied words', '[daydream vr headset]', 'daydream headset'],
        ['Synonyms', '[bathing suits]', 'swimming suits'],
        ['Same intent', '[images royalty free]', 'free copyright images'],
      ],
    },
    {
      id: 'variants-keywords-negatives',
      title: 'Close variants: keywords vs negative keywords',
      intro: [["From Google's pages on close variants and negative keywords."]],
      head: ['Point', 'Keywords', 'Negative keywords'],
      rows: [
        ['Match close variants', 'Yes, always', 'No'],
        ['Misspellings and casing', 'Matched', 'Covered automatically'],
        ['Plurals and synonyms', 'Matched', 'Add them yourself'],
      ],
    },
  ],
  how: {
    title: 'How close variants affect your account',
    paragraphs: [
      [
        'By default ',
        { label: 'all keyword match types are eligible to match to close variants', href: G.variants },
        ', and there is no way to opt out. The goal is to reach people despite small differences in how they search, without long keyword lists.',
      ],
      [
        'Negative keywords do not match close variants: if you exclude broad "flowers", ',
        { label: 'ads can still show for "red flower"', href: G.negatives },
        '. Casing and misspellings are handled for negatives, but plurals and synonyms are not.',
      ],
    ],
    bullets: [
      ['Open the search terms report.'],
      ['Look for searches that differ from your keyword.'],
      ['Keep the ones that convert.'],
      ['Add the wrong ones, with plurals, as negatives.'],
    ],
  },
  mistakes: [
    { title: 'Thinking exact means exact', body: ['Exact match also matches same-meaning searches.'] },
    { title: 'Long misspelling lists', body: ['Close variants already cover misspellings.'] },
    { title: 'Singular negatives only', body: ['Negatives skip plurals: add both forms.'] },
  ],
  steps: [
    {
      title: 'Know your match types',
      body: ['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.'],
    },
    {
      title: 'Review searches weekly',
      body: ['See ', { label: 'search terms report', href: '/glossary/search-terms-report' }, '.'],
    },
    {
      title: 'Block the wrong ones',
      body: ['See ', { label: 'negative keywords', href: '/glossary/negative-keywords' }, '.'],
    },
  ],
  check: {
    page: 'check/negatives',
    covers:
      'The free negatives check reads the last 30 days of searches and shows which words spend money without sales, which negatives block your own keywords, and whether your shared lists are applied. It changes nothing in the account.',
  },
  faq: [
    { q: 'What are close variants?', a: 'Searches similar but not identical to your keyword, such as misspellings, plurals, reordered words, synonyms or the same intent.' },
    { q: 'Can I turn off close variants?', a: 'No. All match types are eligible to match close variants and there is no way to opt out.' },
    { q: 'Do negative keywords match close variants?', a: 'No. Add plurals and synonyms of a negative keyword yourself; casing and misspellings are covered.' },
  ],
  bottomLine:
    'Every keyword, even exact match, reaches close variants. You cannot switch them off, so read the search terms report and add negatives in every form you need.',
  related: ['keyword-match-types', 'negative-keywords', 'search-terms-report', 'ai-max'],
  sources: [
    { label: 'Google Ads Help: Keyword close variants', href: G.variants },
    { label: 'Google Ads Help: About negative keywords', href: G.negatives },
    { label: 'Google Ads Help: About keyword matching options', href: G.match },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
