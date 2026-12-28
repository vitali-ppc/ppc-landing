import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  about: 'https://support.google.com/google-ads/answer/9230124',
  view: 'https://support.google.com/google-ads/answer/12633931',
};

const term: GlossaryTerm = {
  slug: 'performance-planner',
  term: 'Performance Planner',
  heading: 'What is Performance Planner in Google Ads?',
  aliases: ['Performance Planner', 'performance planner', 'Google Ads Performance Planner', 'budget forecast', 'performance plan'],
  short: 'A Google Ads tool that forecasts how budget and bid changes would affect conversions, without changing live campaigns',
  seoTitle: 'What Is Google Ads Performance Planner? How Forecasts Work',
  description:
    'Performance Planner forecasts how budget and bid changes affect conversions. See how forecasts are made, eligibility rules and how to read Planned vs Existing.',
  definition:
    'Performance Planner is a Google Ads tool that lets you create spend plans and see how changes to budgets and bid targets might affect conversions and other key metrics. Forecasts simulate ad auctions over the last 7 to 10 days, adjusted for seasonality, and refresh daily. Nothing changes in your campaigns until you apply the plan.',
  takeaways: [
    'Forecasts use the last 7 to 10 days.',
    'Planned vs Existing shows the difference.',
    'Applying a plan changes live campaigns at once.',
  ],
  simple:
    'Performance Planner is a flight simulator for your budget: try a bigger spend before you pay for it.',
  rule: {
    title: 'How are forecasts made?',
    paragraphs: [
      [
        'Performance Planner ',
        { label: 'simulates relevant ad auctions over the last 7 to 10 days', href: G.about },
        ', including seasonality, competitor activity and landing page. Forecasts refresh daily and are measured against real results to fine-tune them.',
      ],
    ],
    example: [
      ['Made-up numbers: raising spend from $3,000 to $4,000 shows Planned 130 conversions vs Existing 110. Diff = 20.'],
      ['The extra $1,000 buys 20 conversions: $1,000 / 20 = $50 each, even if the average CPA looks lower.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: spend $3,000 gives 110 conversions, $4,000 gives 130; the extra 20 conversions cost $50 each',
  },
  share: 'Performance Planner: forecast before you spend',
  tables: [
    {
      id: 'planner-columns',
      title: 'How to read the forecast table',
      intro: [["From Google's forecast viewing article."]],
      head: ['Column', 'Meaning'],
      rows: [
        ['Planned', 'Performance with the plan\'s suggested settings'],
        ['Existing', 'Performance if you change nothing'],
        ['Diff.', 'Planned minus Existing'],
      ],
    },
    {
      id: 'planner-eligibility',
      title: 'Eligibility for Search, Shopping and Performance Max',
      intro: [['A campaign must meet all of these.']],
      head: ['Factor', 'Requirement'],
      rows: [
        ['Bid strategy', 'Not changed in the last 7 days'],
        ['Clicks', 'At least 3'],
        ['Impressions', 'At least 10'],
        ['Conversions', 'At least 1 conversion or conversion value'],
        ['Spend', 'Above 0 in the last 17 days'],
      ],
    },
  ],
  how: {
    title: 'What it can and cannot do',
    paragraphs: [
      [
        'A plan can hold up to 10,000 campaigns and works in manager accounts. It may propose $0 for some campaigns that do not help the most efficient spend. With "Apply suggested changes", ',
        { label: 'your live campaigns will be updated immediately', href: G.about },
        '; you can undo in Bulk actions.',
      ],
      [
        'You ',
        { label: "can't adjust conversion rates", href: G.view },
        ', and only forecastable campaigns can be added to a plan.',
      ],
    ],
    bullets: [
      ['Plan monthly or quarterly.'],
      ['Read the Diff column, not totals.'],
      ['Check the cost of the extra conversions.'],
      ['Review before applying changes.'],
    ],
  },
  mistakes: [
    { title: 'Reading only totals', body: ['The extra conversions cost more than the average.'] },
    { title: 'Applying without review', body: ['Changes go live at once.'] },
    { title: 'Planning after a bid strategy change', body: ['Campaigns need 7 days first.'] },
  ],
  steps: [
    { title: 'Cost of the next sale', body: ['See ', { label: 'marginal CPA', href: '/glossary/marginal-cpa' }, '.'] },
    { title: 'Spend pace', body: ['See ', { label: 'budget pacing', href: '/glossary/budget-pacing' }, '.'] },
    { title: 'Demand', body: ['See ', { label: 'Keyword Planner', href: '/glossary/keyword-planner' }, '.'] },
  ],
  faq: [
    { q: 'Is Performance Planner accurate?', a: 'It is a forecast from the last 7 to 10 days of auctions. Market changes after that are not in it.' },
    { q: 'Does Performance Planner change my campaigns?', a: 'Only if you click "Apply suggested changes". Then changes go live immediately.' },
    { q: 'What is the difference from Keyword Planner?', a: 'Keyword Planner researches keywords. Performance Planner forecasts existing campaigns under budget and bid changes.' },
  ],
  bottomLine:
    'Performance Planner shows what more or less budget would bring before you spend it. Read the Diff column and the cost of the extra conversions, then apply with care.',
  related: ['budget-pacing', 'marginal-cpa', 'keyword-planner', 'manager-account', 'seasonality-adjustments'],
  sources: [
    { label: 'Google Ads Help: About Performance Planner', href: G.about },
    { label: 'Google Ads Help: Viewing your Performance Planner forecasts', href: G.view },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
