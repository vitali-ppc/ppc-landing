import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  insights: 'https://support.google.com/google-ads/answer/10256472',
  trends: 'https://support.google.com/google-ads/answer/10261137',
};

const term: GlossaryTerm = {
  slug: 'insights-page',
  term: 'Insights page',
  heading: 'What is the Insights page in Google Ads?',
  aliases: ['Insights page', 'Google Ads insights', 'search trends', 'demand forecasts', 'performance insights'],
  short: 'A Google Ads page with daily-updated insights on search trends, budgets, diagnostics, audiences and performance changes',
  seoTitle: 'What Is the Google Ads Insights Page? All Insight Types',
  description:
    'The Google Ads Insights page shows search trends, demand forecasts, budget pacing, diagnostics and performance changes. See each insight type and how to use it.',
  definition:
    'The Insights page in Google Ads shows trends in your market and explanations of your performance. Insights are built from your account data and from searches across Google for the products and services you advertise, and they update daily. Types include search trends, demand forecasts, budget pacing, diagnostics, audiences and performance changes.',
  takeaways: [
    'Insights update daily.',
    'Switch between the last 7 and 28 days.',
    'Not every account gets every insight.',
  ],
  simple:
    'The Insights page is a weather report for your market: what demand is rising, and why your own numbers moved.',
  rule: {
    title: 'Where do insights come from?',
    paragraphs: [
      [
        'Insights are ',
        { label: 'curated for your business based on your account performance and searches across Google', href: G.insights },
        ' for the products and services you show ads for. Find them under Insights in the Campaigns menu.',
      ],
    ],
    example: [
      ['Made-up example: a toy shop sees a Suggested search trend for "wooden toys" rising, with no ads showing for it.'],
      ['It adds a "wooden toys" ad group and watches the trend in the next weeks.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Insights page: market insights such as search trends and demand forecasts, and account insights such as budget pacing, diagnostics and performance changes',
  },
  share: 'Insights page: market trends and why your numbers moved',
  tables: [
    {
      id: 'insight-types',
      title: 'Insight types',
      intro: [["From Google's Insights page article."]],
      head: ['Type', 'What it tells you'],
      rows: [
        ['Search trends', 'Search volume for things relevant to you'],
        ['Demand forecasts', 'Predicted upcoming search demand'],
        ['Budget pacing', 'Projected monthly spend per campaign'],
        ['Diagnostic', 'Why a campaign is not serving or converting'],
        ['Search terms insights', 'Last 28 days of search terms, grouped by category'],
        ['Audience insights', 'Traits of the people who convert'],
        ['Target pacing', 'Performance against your tCPA or tROAS target'],
        ['Performance insights', 'Big changes and their likely causes'],
      ],
    },
    {
      id: 'search-trend-kinds',
      title: 'Two kinds of search trends',
      intro: [['Account vs Suggested.']],
      head: ['Kind', 'Meaning'],
      rows: [
        ['Account', 'Trends related to your existing ads'],
        ['Suggested', 'New areas where you show no ads yet'],
        ['Search volume', 'Searches people started by typing or speaking'],
      ],
    },
  ],
  how: {
    title: 'How to use the Insights page',
    paragraphs: [
      [
        'Each insight links to recommendations, so you can act from the same page. Search trends are ',
        { label: 'available in the manager account and at account and campaign levels', href: G.trends },
        '.',
      ],
      [
        'Google notes that ',
        { label: "insights won't always be generated for every account and campaign", href: G.insights },
        '. An empty page is not proof that nothing changed.',
      ],
    ],
    bullets: [
      ['Check Suggested trends for new demand.'],
      ['Read performance insights after a drop.'],
      ['Use budget pacing before month end.'],
    ],
  },
  mistakes: [
    { title: 'Acting on every recommendation', body: ['Check each one against your goals first.'] },
    { title: 'Reading only 7 days', body: ['Switch to 28 days for steadier trends.'] },
    { title: 'Trusting an empty page', body: ['Insights are not always generated.'] },
  ],
  steps: [
    { title: 'Spend pace', body: ['See ', { label: 'budget pacing', href: '/glossary/budget-pacing' }, '.'] },
    { title: 'Search terms', body: ['See ', { label: 'search terms report', href: '/glossary/search-terms-report' }, '.'] },
    { title: 'Many accounts', body: ['See ', { label: 'manager account', href: '/glossary/manager-account' }, '.'] },
  ],
  faq: [
    { q: 'Where is the Insights page in Google Ads?', a: 'Under Insights in the Campaigns menu, at account or campaign level.' },
    { q: 'How often do Google Ads insights update?', a: 'Daily. You can switch between the last 7 and 28 days.' },
    { q: 'Why is my Insights page empty?', a: 'Google says insights are not generated for every account and campaign at all times.' },
  ],
  bottomLine:
    'The Insights page shows where demand is moving and why your numbers changed. Check Suggested trends for growth and performance insights after any drop.',
  related: ['budget-pacing', 'search-terms-report', 'manager-account', 'seasonality-adjustments', 'keyword-planner'],
  sources: [
    { label: 'Google Ads Help: About the Insights page', href: G.insights },
    { label: 'Google Ads Help: Search trends on the Insights page', href: G.trends },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
