import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2472708',
  def: 'https://support.google.com/google-ads/answer/2684537',
  pmax: 'https://support.google.com/google-ads/answer/16327396',
  insights: 'https://support.google.com/google-ads/answer/11386930',
  aimax: 'https://support.google.com/google-ads/answer/16470459',
  neg: 'https://support.google.com/google-ads/answer/7102466',
};

const term: GlossaryTerm = {
  slug: 'search-terms-report',
  term: 'Search terms report',
  heading: 'What is the search terms report in Google Ads?',
  inline: 'search terms report',
  aliases: ['search terms report', 'Search terms report', 'Search Terms Report', 'search term report'],
  short: 'The list of real searches that made your ads show, with clicks, cost and conversions',
  seoTitle: 'What Is the Search Terms Report in Google Ads?',
  description:
    'The search terms report lists the real searches that triggered your ads. Where to find it, how it differs from keywords, what is hidden and how to use it.',
  definition:
    'The search terms report is a list in Google Ads of the real searches people typed before they saw your ad, with impressions, clicks, cost and conversions for each one. You choose keywords, but people type what they want, and this report shows the difference.',
  takeaways: [
    'A keyword is what you bid on. A search term is what a person really typed. One keyword can match hundreds of search terms.',
    'The report is not complete: searches made by very few people are left out, but you still pay for their clicks.',
    'Every row leads to one of three decisions: add it as a keyword, block it as a negative, or leave it alone.',
  ],
  simple:
    'You put a sign on your door that says "Shoes". All day people come in and ask for things: running shoes, shoe repair, horse shoes. The keyword is your sign. The search terms report is the notebook where somebody wrote down what each visitor really asked for.',
  rule: {
    title: 'How do you read the search terms report?',
    paragraphs: [
      [
        'Google defines it as ',
        { label: 'a list of searches that a significant number of people have used and that led to your ad', href: G.about },
        '. Read it by cost, not by alphabet. The first twenty rows usually tell you more than the next two thousand.',
      ],
      [
        'Two columns help. "Match type" shows how closely the search fits the keyword. "Keyword" shows which of your keywords caught it. ',
        { label: 'The Keyword column is hidden at first', href: G.about },
        ', so turn it on under Columns, Attributes.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shoe shop spent $500 in a month. The search terms in the report add up to $420. The missing $80, or 16%, belongs to searches that Google does not list. Of the visible $420, searches with orders took $260, clearly wrong ones such as "shoe repair" and "horse shoes" $110, and $50 went to searches with one or two clicks.',
      ],
      [
        'So the work is clear. The $110 can be stopped today with a few negatives, which is 22% of all spend. The $260 gets a closer look: is each of these a keyword already? The $50 is too early to judge. And about the $80 you can only act indirectly, with tighter keywords.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Search terms report example: $500 spend splits into $260 on searches with orders, $110 on wrong searches to block, $50 to wait and $80 on searches Google does not show',
  },
  share: 'Keyword = your sign. Search term = what people ask',
  tables: [
    {
      id: 'search-term-vs-keyword',
      title: 'What is the difference between a search term and a keyword?',
      intro: [['The keyword here is the phrase match "running shoes".']],
      head: ['What you compare', 'Keyword', 'Search term'],
      rows: [
        ['Who writes it', 'You', 'The person who searches'],
        ['Example', '"running shoes"', 'best running shoes for wide feet'],
        ['Where you see it', 'Keywords page', 'Search terms report'],
        ['How many', 'As many as you add', 'New ones every day'],
        ['Can you change it?', 'Yes', 'No, only add or block it'],
      ],
      outro: [
        [
          'Google explains the two words ',
          { label: 'on its definition page', href: G.def },
          ' in the same way: the term is typed by a person, the keyword is chosen by an advertiser.',
        ],
      ],
    },
    {
      id: 'what-to-do',
      title: 'What should you do with each search term?',
      intro: [['Take at least 30 days, better 60, so that single clicks do not decide.']],
      head: ['What you see', 'Decision', 'How'],
      rows: [
        ['Orders, good ROAS', 'Add as a keyword', 'Exact match, own ad group'],
        ['Many clicks, no orders, wrong topic', 'Block', 'Phrase negative with the wrong word'],
        ['Many clicks, no orders, right topic', 'Check price and page', 'Do not block yet'],
        ['One or two clicks', 'Wait', 'Look again next month'],
        ['Your own brand', 'Keep apart', 'Own brand campaign'],
      ],
      outro: [
        [
          'Row three is where most money is lost by mistake. If "leather boots" does not sell in a boot shop, the problem is the page or the price, not the search.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does the search terms report work in Google Ads?',
    paragraphs: [
      [
        'You find it under ',
        { label: 'Campaigns > Insights and reports > Search terms', href: G.about },
        '. It works for Search and Shopping campaigns. A search can appear several times, once for each ad group it reached.',
      ],
      [
        'Performance Max has ',
        { label: 'its own search terms report', href: G.pmax },
        ' with data since March 2023. Next to it you find ',
        { label: 'search terms insights', href: G.insights },
        ', where similar searches are collected into themes. There, rare searches are put together in a group called "other search terms".',
      ],
      [
        'If you use ',
        { label: 'AI Max', href: '/glossary/ai-max' },
        ', the report gets a match type of the same name and ',
        { label: 'a view with the search, the headline and the landing page', href: G.aimax },
        ' together. Use it to see not only what people typed but also what Google answered in your name.',
      ],
    ],
    bullets: [
      ['A person types a search.'],
      ['Google matches it with your keyword, product or page.'],
      ['Your ad shows, and the search is saved with its numbers.'],
      ['If enough people used the same search, it appears in the report.'],
      ['You add it, block it or leave it.'],
    ],
  },
  mistakes: [
    {
      title: 'Blocking searches one by one',
      body: [
        'Fifty exact negatives stop fifty searches, and tomorrow there are new ones. Find the word they share and add it once as a phrase ',
        { label: 'negative keyword', href: '/glossary/negative-keywords' },
        '.',
      ],
    },
    {
      title: 'Deciding after one week',
      body: ['Orders come with a delay, and one order can be luck. Compare at least 30 days and leave out the last few.'],
    },
    {
      title: 'Believing the list is complete',
      body: ['Add up the cost of the rows and compare it with the campaign. The gap is what you cannot see. If it grows, your matching has become too wide.'],
    },
    {
      title: 'Adding every good search as a keyword',
      body: ['If an existing keyword already catches it at a good price, a copy brings nothing. Add it when it needs its own ad, page or bid.'],
    },
  ],
  steps: [
    {
      title: 'Open the report and sort by cost',
      body: ['Last 30 to 60 days, one campaign type at a time, with the Keyword and Match type columns on.'],
    },
    {
      title: 'Filter: conversions less than 1',
      body: ['Go down the list until you have covered most of the spend. Mark wrong topics and write down the word that makes them wrong.'],
    },
    {
      title: 'Check the word and add negatives',
      body: [
        'Search the report for the word alone. If a sale used it, do not block it. Google shows how to ',
        { label: 'turn the report into negative keyword ideas', href: G.neg },
        '.',
      ],
    },
    {
      title: 'Repeat every week at first, then monthly',
      body: [
        'A new campaign needs a look each week, a stable one once a month. Our ',
        { label: 'guide to the search terms report', href: '/blog/google-ads-search-terms-report' },
        ' has the full routine.',
      ],
    },
  ],
  check: {
    page: 'check/negatives',
    covers:
      'The free negatives check reads your search terms for the last 30 days and shows which words spend money without sales, and which negatives block your own keywords. It changes nothing in the account.',
  },
  faq: [
    {
      q: 'Where is the search terms report in Google Ads?',
      a: 'In the left menu under Campaigns, then Insights and reports, then Search terms.',
    },
    {
      q: 'Why does the report not show all searches?',
      a: 'Google lists only searches used by a significant number of people. You pay for clicks from the hidden ones too, so the rows add up to less than the campaign cost.',
    },
    {
      q: 'Is there a search terms report for Performance Max?',
      a: 'Yes, with data since March 2023. Shop visits and shop sales are not included in it.',
    },
    {
      q: 'How often should I check search terms?',
      a: 'Weekly for a new campaign or after you change match types, monthly for a stable one.',
    },
  ],
  bottomLine:
    'The search terms report shows what people really asked for before you paid for the click. Sort it by cost, block wrong words instead of single searches, promote the few that sell, and remember that a part of the list is always hidden.',
  related: ['negative-keywords', 'ai-max', 'performance-max', 'dynamic-search-ads', 'quality-score'],
  sources: [
    { label: 'Google Ads Help: About the search terms report', href: G.about },
    { label: 'Google Ads Help: Search terms report, definition', href: G.def },
    { label: 'Google Ads Help: About the search terms report in Performance Max', href: G.pmax },
    { label: 'Google Ads Help: About search terms insights', href: G.insights },
    { label: 'Google Ads Help: About reporting in AI Max for Search campaigns', href: G.aimax },
    { label: 'Google Ads Help: Get negative keyword ideas using the search terms report', href: G.neg },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
