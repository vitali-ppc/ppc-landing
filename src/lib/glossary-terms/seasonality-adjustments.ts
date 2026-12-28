import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  season: 'https://support.google.com/google-ads/answer/10369906',
  exclusions: 'https://support.google.com/google-ads/answer/10370710',
};

const term: GlossaryTerm = {
  slug: 'seasonality-adjustments',
  term: 'Seasonality adjustments',
  heading: 'What are seasonality adjustments in Google Ads?',
  aliases: ['seasonality adjustments', 'seasonality adjustment', 'Seasonality adjustments', 'Seasonality adjustment'],
  short: 'A way to tell Smart Bidding that a short sale or promotion will change your conversion rate',
  seoTitle: 'What Are Seasonality Adjustments in Google Ads?',
  description:
    'Seasonality adjustments tell Smart Bidding to expect a short change in conversion rate, like a 3-day sale. See when to use them, an example and limits.',
  definition:
    'A seasonality adjustment is an advanced Google Ads tool that tells Smart Bidding to expect a change in conversion rate during a future event, such as a sale. You schedule the expected change for those dates, bids follow it during the event, and the campaign returns to normal afterwards without a second adjustment.',
  takeaways: [
    'Built for short events of 1 to 7 days.',
    'Only for big expected changes in conversion rate.',
    'No reverse adjustment is needed after the event.',
  ],
  simple:
    'Smart Bidding learns from the past, so it cannot know about your sale next week. A seasonality adjustment is a note you leave for it: "for these three days, expect many more buyers".',
  rule: {
    title: 'How does a seasonality adjustment work?',
    paragraphs: [
      [
        'When you create one, ',
        { label: "you're scheduling a conversion rate adjustment", href: G.season },
        ', an increase or a decrease, for the dates of an upcoming event. Smart Bidding uses it to set bids during those dates.',
      ],
      ['After the event ends, campaigns return to their usual performance on their own.'],
    ],
    example: [
      [
        "Google's example: you expect conversion rates to rise by 50% during a ",
        { label: '3-day sale', href: G.season },
        ', so you create an adjustment that raises the conversion rate by up to 50% for those 3 days.',
      ],
      ['On day 4 the adjustment stops and bids go back to normal. You do not add a negative adjustment.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: a 3-day sale with conversion rates expected 50% higher, an adjustment of up to 50% for 3 days, then bids return to normal",
  },
  share: 'Seasonality adjustments: a short event, a known change',
  tables: [
    {
      id: 'season-vs-exclusion',
      title: 'Seasonality adjustment vs data exclusion',
      intro: [['Both are advanced tools for Smart Bidding, but they fix different problems.']],
      head: ['Point', 'Seasonality adjustment', 'Data exclusion'],
      rows: [
        ['Use for', 'Expected change in conversion rate', 'Broken conversion data'],
        ['Typical case', 'A 1 to 7 day sale', 'A removed tag or failed upload'],
        ['Dates', 'Future events', 'Past or future outages'],
        ['After it ends', 'Bids return to normal', 'Data stays excluded'],
      ],
      outro: [['See ', { label: 'data exclusions', href: '/glossary/data-exclusions' }, ' for the second tool.']],
    },
    {
      id: 'season-campaigns',
      title: 'Which campaigns support seasonality adjustments?',
      intro: [['From Google\'s page on seasonality adjustments.']],
      head: ['Campaign type', 'Bid strategies', 'Supported?'],
      rows: [
        ['Search, Shopping, Display', 'Target CPA, Target ROAS', 'Yes'],
        ['Demand Gen', 'Target CPA, Target ROAS', 'Yes'],
        ['Performance Max', 'All', 'Yes'],
        ['App (beta)', 'All', 'Yes'],
        ['Travel', 'Any', 'No'],
      ],
    },
  ],
  how: {
    title: 'When should you use a seasonality adjustment?',
    paragraphs: [
      [
        'Google says to use them ',
        { label: 'only if you expect major changes to conversion rates', href: G.season },
        ', because Smart Bidding already handles normal seasonal events. They work best for events of 1 to 7 days and may not work as well for more than 14 days at a time.',
      ],
      [
        'From a manager account you can create one adjustment and apply it to a campaign type in all linked accounts or to chosen campaigns. New client accounts added later do not inherit it.',
      ],
    ],
    bullets: [
      ['Estimate the change in conversion rate for the event.'],
      ['Create the adjustment for those dates and campaigns.'],
      ['Set the size of the change.'],
      ['Let it end on its own after the event.'],
    ],
  },
  mistakes: [
    { title: 'Using it for every holiday', body: ['Smart Bidding already learns regular seasons.'] },
    { title: 'Long windows', body: ['Over 14 days at a time it may not work as well.'] },
    { title: 'Adding a reverse adjustment', body: ['Not needed: bids return to normal after the event.'] },
    { title: 'Using it for broken tracking', body: ['That is a job for a data exclusion.'] },
  ],
  steps: [
    { title: 'Check the bid strategy', body: ['Target CPA or Target ROAS outside Performance Max and App.'] },
    { title: 'Size the change', body: ['Base it on past sales of the same kind.'] },
    {
      title: 'Watch the learning',
      body: ['See ', { label: 'Smart Bidding', href: '/glossary/smart-bidding' }, ' for how bids react.'],
    },
  ],
  faq: [
    { q: 'What is a seasonality adjustment?', a: 'A scheduled change in expected conversion rate that tells Smart Bidding about a future event such as a sale.' },
    { q: 'How long should one last?', a: 'Google calls 1 to 7 days ideal and says they may not work as well for more than 14 days at a time.' },
    { q: 'Do I need to undo it after the sale?', a: 'No. Campaigns return to their usual performance after the event without a negative adjustment.' },
  ],
  bottomLine:
    'Use a seasonality adjustment only for a short event that will change conversion rates a lot, like a flash sale. For broken conversion data use a data exclusion instead.',
  related: ['smart-bidding', 'data-exclusions', 'target-cpa', 'target-roas'],
  sources: [
    { label: 'Google Ads Help: About seasonality adjustments', href: G.season },
    { label: 'Google Ads Help: About data exclusions', href: G.exclusions },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
