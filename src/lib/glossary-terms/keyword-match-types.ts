import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  match: 'https://support.google.com/google-ads/answer/7478529',
  variants: 'https://support.google.com/google-ads/answer/9342105',
  negatives: 'https://support.google.com/google-ads/answer/2453972',
};

const term: GlossaryTerm = {
  slug: 'keyword-match-types',
  term: 'Keyword match types',
  heading: 'What are keyword match types in Google Ads?',
  aliases: ['keyword matching options', 'keyword match types', 'Keyword match types', 'keyword match type'],
  short: 'Broad, phrase and exact: how closely a search must match your keyword for the ad to enter the auction',
  seoTitle: 'What Are Keyword Match Types in Google Ads?',
  description:
    'Keyword match types (broad, phrase, exact) set how closely a search must match your keyword. See the syntax, examples and how Google picks a keyword.',
  definition:
    'Keyword match types, which Google calls keyword matching options, decide how closely a search must match your keyword for your ad to enter the auction. Broad match, the default, reaches related searches. Phrase match, in quotes, needs the meaning of the keyword. Exact match, in square brackets, needs the same meaning or intent.',
  takeaways: [
    'Broad is the default and reaches the most searches.',
    'Exact gives the most control and the fewest searches.',
    'Broader types include every search of narrower ones.',
  ],
  simple:
    'Think of a net. Exact match is a fine net for one kind of fish, phrase match a wider one, broad match the widest. Wider nets catch more, including fish you did not want.',
  rule: {
    title: 'How do the three match types differ?',
    paragraphs: [
      [
        'Broad match: ads may show on ',
        { label: 'searches that are related to your keyword', href: G.match },
        ', even ones without its direct meaning. Google also uses your recent search activity, landing pages and other keywords in the ad group.',
      ],
      ['Phrase match: searches that include the meaning of your keyword, which can be implied or more specific. Exact match: searches with the same meaning or same intent.'],
    ],
    example: [
      [
        "Google's syntax examples: tennis shoes (broad), \"tennis shoes\" (phrase), [red shoe] (exact). With [shoes for men], ",
        { label: 'a search for "men shoes" can match', href: G.variants },
        ' because the function word "for" does not change the intent.',
      ],
      ['A broad keyword covers all searches its phrase and exact versions would, plus more related ones.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's syntax: tennis shoes for broad, \"tennis shoes\" for phrase, [red shoe] for exact, from most searches to most control",
  },
  share: 'Match types: broad, "phrase", [exact]',
  tables: [
    {
      id: 'match-types',
      title: 'Broad vs phrase vs exact match',
      intro: [["From Google's page on keyword matching options."]],
      head: ['Match type', 'Syntax', 'Matches'],
      rows: [
        ['Broad', 'tennis shoes', 'Related searches'],
        ['Phrase', '"tennis shoes"', 'Searches with its meaning'],
        ['Exact', '[red shoe]', 'Same meaning or intent'],
      ],
      outro: [['All three also match close variants. See ', { label: 'close variants', href: '/glossary/close-variants' }, '.']],
    },
    {
      id: 'match-priority',
      title: 'Which keyword wins when several match?',
      intro: [["Google's order when Search keywords and Performance Max compete for one search."]],
      head: ['Priority', 'What wins'],
      rows: [
        ['1', 'Exact keyword identical to the search'],
        ['2', 'Identical phrase, broad or search theme'],
        ['3', 'Most relevant ad group, chosen by AI'],
        ['4', 'Highest Ad Rank'],
      ],
    },
  ],
  how: {
    title: 'How to use match types in Google Ads',
    paragraphs: [
      [
        'Google says it is ',
        { label: 'critical to use Smart Bidding with broad match', href: G.match },
        ', because each search has different signals and bids should reflect them. Smart Bidding works with all match types but best with broad.',
      ],
      [
        'Very similar keywords, like "red car" and "car red", are treated as duplicates: only the one with the higher Ad Rank is used, so you have one bid in the auction. Negative keywords work differently: ',
        { label: 'they do not match close variants', href: G.negatives },
        ', so you add plurals and synonyms yourself.',
      ],
    ],
    bullets: [
      ['Start with phrase or exact if budget is tight.'],
      ['Move to broad with Smart Bidding and conversion data.'],
      ['Read the search terms report every week.'],
      ['Add negatives for searches that do not fit.'],
    ],
  },
  mistakes: [
    { title: 'Broad match with manual bids', body: ['Google calls Smart Bidding critical for broad.'] },
    { title: 'The same keyword in three types', body: ['Broad already covers phrase and exact searches.'] },
    { title: 'Word-order duplicates', body: ['Only one of them enters the auction.'] },
    { title: 'Negatives without plurals', body: ['Negative keywords skip close variants.'] },
  ],
  steps: [
    {
      title: 'Check real searches',
      body: ['See ', { label: 'search terms report', href: '/glossary/search-terms-report' }, '.'],
    },
    {
      title: 'Block what does not fit',
      body: ['See ', { label: 'negative keywords', href: '/glossary/negative-keywords' }, '.'],
    },
    {
      title: 'Know keywordless reach',
      body: ['See ', { label: 'AI Max', href: '/glossary/ai-max' }, '.'],
    },
    { title: 'Full guide', body: ['Read our ', { label: 'Google Ads keyword match types explained', href: '/blog/google-ads-keyword-match-types-explained' }, '.'] },
  ],
  check: {
    page: 'check/negatives',
    covers:
      'The free negatives check reads the last 30 days of searches and shows which words spend money without sales, which negatives block your own keywords, and whether your shared lists are applied. It changes nothing in the account.',
  },
  faq: [
    { q: 'What are the keyword match types in Google Ads?', a: 'Broad match, phrase match in quotes and exact match in square brackets.' },
    { q: 'Which match type is the default?', a: 'Broad match. A keyword without quotes or brackets is broad.' },
    { q: 'Does exact match show only for the exact search?', a: 'No. It also shows for searches with the same meaning or intent, such as close variants.' },
  ],
  bottomLine:
    'Match types trade reach for control. Use broad with Smart Bidding and enough conversions, keep exact for terms you must control, and read the search terms report to see what each one really matched.',
  related: ['close-variants', 'negative-keywords', 'search-terms-report', 'ai-max', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About keyword matching options', href: G.match },
    { label: 'Google Ads Help: Keyword close variants', href: G.variants },
    { label: 'Google Ads Help: About negative keywords', href: G.negatives },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
