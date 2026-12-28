import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  use: 'https://support.google.com/google-ads/answer/7337243',
  def: 'https://support.google.com/google-ads/answer/3114286',
};

const term: GlossaryTerm = {
  slug: 'keyword-planner',
  term: 'Keyword Planner',
  heading: 'What is Google Keyword Planner?',
  aliases: ['Keyword Planner', 'keyword planner', 'Google Keyword Planner', 'Google Ads Keyword Planner', 'KWP'],
  short: 'The free tool inside Google Ads that suggests keywords and shows their search volume, competition and forecasts',
  seoTitle: 'What Is Google Keyword Planner? How It Works',
  description:
    'Keyword Planner is the tool inside Google Ads for keyword ideas, search volume and forecasts. See its two modes, limits, how forecasts work and mistakes.',
  definition:
    'Google Keyword Planner is a tool inside Google Ads that gives keyword ideas and traffic estimates to help you build a Search campaign. It has two modes: "Discover new keywords" from words or a website, and "Get search volume and forecasts" for a list you already have. You must enter billing information to use it.',
  takeaways: [
    'Two modes: discover ideas, or check volume.',
    'Forecasts refresh daily from the last 7 to 10 days.',
    'Very low-volume keywords get no data.',
  ],
  simple:
    'Keyword Planner is Google telling you how many people asked for something last year, and guessing how many will click your ad next month.',
  rule: {
    title: 'What does Keyword Planner show?',
    paragraphs: [
      [
        'Historical statistics, such as ',
        { label: 'the number of times people have searched for a keyword or how competitive that keyword is', href: G.def },
        ', and traffic estimates: clicks and impressions for a given bid and budget.',
      ],
      [
        'Forecasts are ',
        { label: 'refreshed daily and based on the last 7–10 days, adjusted for seasonality', href: G.use },
        '. Keywords with very low volume or sensitive keywords are not discoverable or forecastable.',
      ],
    ],
    example: [
      ['A bakery types "fresh bread" and its website into "Discover new keywords" and gets related ideas with monthly searches.'],
      ['It saves the best ideas to a plan, sets a budget, and the Forecasts page shows expected clicks and impressions.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Keyword Planner has two modes: discover new keywords from words or a site, or get search volume and forecasts for your list; both lead to a plan with forecasts',
  },
  share: 'Keyword Planner: ideas, volume, forecasts',
  tables: [
    {
      id: 'kp-modes',
      title: 'Keyword Planner modes',
      intro: [["From Google's Keyword Planner guide."]],
      head: ['Mode', 'You enter', 'You get'],
      rows: [
        ['Discover new keywords', 'Words or a website', 'Keyword ideas'],
        ['Get search volume and forecasts', 'Your keyword list', 'Volume and forecasts'],
        ['Multiply keyword lists', 'Two or more lists', 'One combined list'],
      ],
    },
    {
      id: 'kp-limits',
      title: 'Keyword Planner limits',
      intro: [["From Google's help page."]],
      head: ['Limit', 'Value'],
      rows: [
        ['Keyword length', '80 characters or fewer'],
        ['Words per keyword', '10 at most'],
        ['Access', 'Billing information required'],
        ['Forecast data', 'Last 7 to 10 days'],
      ],
    },
  ],
  how: {
    title: 'How to use Keyword Planner',
    paragraphs: [
      [
        'Choose a mode, review the ideas, then add keywords to your plan. The plan forecast shows ',
        { label: 'how many conversions, clicks, or impressions you\'re likely to get', href: G.use },
        ' for your spend; conversions appear when conversion tracking is on.',
      ],
      ['You can also multiply two or more keyword lists to combine them into one new list.'],
    ],
    bullets: [
      ['Enter billing info to unlock it.'],
      ['Discover ideas or upload a list.'],
      ['Save keywords to a plan.'],
      ['Read the forecast for your budget.'],
    ],
  },
  mistakes: [
    { title: 'No data = no demand', body: ['Low-volume keywords are hidden, not empty.'] },
    { title: 'Forecast as a promise', body: ['It is an estimate from recent days.'] },
    { title: 'Keywords too long', body: ['Keep to 80 characters and 10 words.'] },
  ],
  steps: [
    { title: 'Plan the research', body: ['See ', { label: 'keyword research', href: '/glossary/keyword-research' }, '.'] },
    { title: 'Choose match types', body: ['See ', { label: 'keyword match types', href: '/glossary/keyword-match-types' }, '.'] },
    { title: 'Check what really ran', body: ['See ', { label: 'search terms report', href: '/glossary/search-terms-report' }, '.'] },
  ],
  faq: [
    { q: 'Is Google Keyword Planner free?', a: 'It is part of Google Ads; you must enter billing information and complete account setup to use it.' },
    { q: 'How often is Keyword Planner data updated?', a: 'Forecasts refresh daily and use data from the last 7 to 10 days, adjusted for seasonality.' },
    { q: 'Why does a keyword show no data?', a: 'Very low-volume or sensitive keywords are not discoverable or forecastable.' },
  ],
  bottomLine:
    'Keyword Planner is Google\'s own source of keyword ideas, volume and forecasts. Use it to plan, then let real search terms correct the estimates.',
  related: ['keyword-research', 'keyword-match-types', 'search-terms-report', 'negative-keywords'],
  sources: [
    { label: 'Google Ads Help: Use Keyword Planner', href: G.use },
    { label: 'Google Ads Help: Keyword Planner', href: G.def },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
