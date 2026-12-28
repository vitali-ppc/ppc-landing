import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  tips: 'https://support.google.com/google-ads/answer/2453981',
  kp: 'https://support.google.com/google-ads/answer/7337243',
  def: 'https://support.google.com/google-ads/answer/3114286',
};

const term: GlossaryTerm = {
  slug: 'keyword-research',
  term: 'Keyword research',
  heading: 'What is keyword research for Google Ads?',
  aliases: ['keyword research', 'Keyword research', 'PPC keyword research', 'Google Ads keyword research'],
  short: 'Finding the words customers search for, with their volume and cost, before you build a Search campaign',
  seoTitle: 'What Is Keyword Research for Google Ads?',
  description:
    "Keyword research finds the searches your customers make and what they cost. See Google's method, Keyword Planner steps, an example and common mistakes.",
  definition:
    'Keyword research for Google Ads is finding the words and phrases your customers type when they look for what you sell, then checking how often they are searched and what they cost. Google\'s own advice is to think like a customer, mix specific and general keywords, and group similar ones into ad groups. Keyword Planner is Google\'s free tool for it.',
  takeaways: [
    'Start from how customers search, not your jargon.',
    'Specific keywords: fewer but closer searches.',
    'Group similar keywords into ad groups.',
  ],
  simple:
    'Keyword research is listening at the shop door to how people ask for things, then putting those exact words on your signs.',
  rule: {
    title: 'How do you research keywords for Google Ads?',
    paragraphs: [
      [
        'Google advises: ',
        { label: 'think about how your customers search', href: G.tips },
        ', list your main business categories and the phrases under each, and focus on high-intent and long-tail keywords.',
      ],
      [
        'Then use Keyword Planner to ',
        { label: 'discover new keywords and view estimates of the searches they receive and the cost to target them', href: G.kp },
        '.',
      ],
    ],
    example: [
      ["Google's example: a seller of men's athletic footwear starts with \"men's sports shoes\", adds \"men's sneakers\" and \"men's tennis shoes\", then brand and product names."],
      ['A specific keyword like "men\'s basketball shoes" reaches fewer but closer searches; a general one like "shoes" reaches many, including people who do not want your product.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: men's sports shoes expands to sneakers and tennis shoes; specific keywords reach fewer but closer searches, general ones more but looser",
  },
  share: 'Keyword research: search like your customer',
  tables: [
    {
      id: 'specific-vs-general',
      title: 'Specific vs general keywords',
      intro: [["From Google's tips for building a keyword list."]],
      head: ['Point', 'Specific', 'General'],
      rows: [
        ['Example', "men's basketball shoes", 'shoes'],
        ['Reach', 'Fewer people', 'More people'],
        ['Relevance', 'Close to your offer', 'Often unrelated searches'],
        ['Cost', 'Usually lower bids', 'May need higher bids'],
      ],
    },
    {
      id: 'kp-data',
      title: 'What Keyword Planner shows',
      intro: [["From Google's Keyword Planner pages."]],
      head: ['Data', 'Use it for'],
      rows: [
        ['Keyword ideas', 'New terms from words or a website'],
        ['Monthly searches', 'Estimated demand'],
        ['Competition and bids', 'Cost to show at the top'],
        ['Forecasts', 'Clicks and conversions for a budget'],
      ],
      outro: [['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.']],
    },
  ],
  how: {
    title: 'How to turn research into a campaign',
    paragraphs: [
      [
        'Group keywords into ad groups by product or service. If all keywords sit in one ad group, ',
        { label: 'a search for "women\'s evening shoes" may be served your ad about "men\'s tennis shoes"', href: G.tips },
        '.',
      ],
      [
        'Keyword Planner forecasts are refreshed daily from the last 7 to 10 days, adjusted for seasonality. Very low-volume and sensitive keywords may get no data; that is not proof of zero demand.',
      ],
    ],
    bullets: [
      ['List categories and customer phrases.'],
      ['Expand and check them in Keyword Planner.'],
      ['Group them into tight ad groups.'],
      ['Review the search terms report weekly.'],
    ],
  },
  mistakes: [
    { title: 'Only general keywords', body: ['They reach people who will not buy.'] },
    { title: 'Every variant as a keyword', body: ['All match types cover close variations.'] },
    { title: 'Trusting volume blindly', body: ['Forecasts are estimates, not promises.'] },
  ],
  steps: [
    { title: 'Choose match types', body: ['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.'] },
    { title: 'Check real searches', body: ['See ', { label: 'search terms report', href: '/glossary/search-terms-report' }, '.'] },
    { title: 'Block the wrong ones', body: ['See ', { label: 'negative keywords', href: '/glossary/negative-keywords' }, '.'] },
  ],
  check: {
    page: 'check/negatives',
    covers:
      'The free negatives check reads the last 30 days of searches and shows which words spend money without sales, which negatives block your own keywords, and whether your shared lists are applied. It changes nothing in the account.',
  },
  faq: [
    { q: 'What is the best free keyword research tool for Google Ads?', a: "Google's own Keyword Planner, inside Google Ads, shows ideas, monthly searches, bids and forecasts." },
    { q: 'Should I use specific or general keywords?', a: 'Both, tested: specific keywords for relevance, general ones for reach, ideally with Smart Bidding.' },
    { q: 'Do I need to add misspellings and plurals?', a: 'No. All match types can match close variants.' },
  ],
  bottomLine:
    'Research keywords the way customers search, check demand and cost in Keyword Planner, group them tightly, and let the search terms report correct your guesses.',
  related: ['keyword-match-types', 'search-terms-report', 'negative-keywords', 'close-variants', 'quality-score'],
  sources: [
    { label: 'Google Ads Help: Basic tips for building a keyword list', href: G.tips },
    { label: 'Google Ads Help: Use Keyword Planner', href: G.kp },
    { label: 'Google Ads Help: Keyword Planner', href: G.def },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
