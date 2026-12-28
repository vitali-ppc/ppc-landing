import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/9427120',
  views: 'https://support.google.com/google-ads/answer/2375431',
};

const term: GlossaryTerm = {
  slug: 'reach-planner',
  term: 'Reach Planner',
  heading: 'What is Reach Planner in Google Ads?',
  aliases: ['Reach Planner', 'Google Ads Reach Planner', 'YouTube Media Planner', 'YouTube reach planner', 'video reach forecast'],
  short: 'A Google Ads planning tool that forecasts reach, views and conversions for YouTube and video campaigns before you buy them',
  seoTitle: 'Reach Planner in Google Ads: Forecast YouTube Campaigns',
  description:
    'Reach Planner forecasts reach, frequency, views and conversions for YouTube campaigns. See what it forecasts, where its data comes from, and its rename to YouTube Media Planner in 2027.',
  definition:
    'Reach Planner is a Google Ads campaign planning tool for video campaigns across YouTube and Google video partners. It forecasts unique reach, frequency, TrueView views, conversions and impressions for a media plan, using Google\'s Unique Reach methodology and data updated weekly. Google is renaming it YouTube Media Planner in early 2027; saved plans stay unchanged.',
  takeaways: [
    'Forecasts video campaigns before you buy.',
    'Based on Unique Reach data, updated weekly.',
    'Becomes YouTube Media Planner in early 2027.',
  ],
  simple:
    'Reach Planner is a calculator for YouTube ads: enter a budget and audience, it tells you how many people you are likely to reach.',
  rule: {
    title: 'What changes in 2027?',
    paragraphs: [
      [
        'Only the name. Reach Planner ',
        { label: 'will be renamed to YouTube Media Planner in early 2027', href: G.about },
        '; saved plans, workflows and how forecasts are calculated stay the same.',
      ],
    ],
    example: [
      ['No action is required from advertisers.'],
      ['The new name reflects reach, views, conversions and cross-media plans.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Reach Planner: budget, audience and formats go in, forecasts of reach, frequency, views and conversions come out, renamed YouTube Media Planner in 2027',
  },
  share: 'Reach Planner: forecast YouTube reach',
  tables: [
    {
      id: 'reach-planner-forecasts',
      title: 'What it forecasts',
      intro: [["From Google's About Reach Planner."]],
      head: ['Forecast', 'Meaning'],
      rows: [
        ['Reach', 'Unique people reached'],
        ['Frequency and average weekly frequency', 'How often they see the ads'],
        ['TrueView views', 'Views of the video ads'],
        ['Conversions and impressions', 'Actions and ad showings'],
      ],
    },
    {
      id: 'reach-planner-uses',
      title: 'What you can do with it',
      intro: [['Same article.']],
      head: ['Use', 'How'],
      rows: [
        ['Plan spend and performance', 'Let it pick formats or build your own plan'],
        ['Compare mixes', 'Different combinations of campaign types'],
        ['Read insights', 'Reach, demographics and devices per plan'],
      ],
    },
  ],
  how: {
    title: 'Good to know',
    paragraphs: [
      [
        'Reach Planner is not available in all regions yet. To include a customer list in a forecast, ',
        { label: 'the list should be at least 10 days old', href: G.about },
        ', with a membership lifespan of 30 days or more.',
      ],
      [
        'Each video format counts views differently; for skippable in-stream ads, a view counts when someone ',
        { label: 'watches 30 seconds or until the end of the video', href: G.views },
        ', or clicks the ad.',
      ],
    ],
    bullets: [
      ['Plan before launching YouTube campaigns.'],
      ['Compare format mixes side by side.'],
      ['Check if it is available for your account.'],
    ],
  },
  mistakes: [
    { title: 'Treating forecasts as promises', body: ['They are estimates from recent data.'] },
    { title: 'Using a fresh customer list', body: ['Lists under 10 days old are excluded.'] },
    { title: 'Looking for the old name', body: ['From 2027 it is YouTube Media Planner.'] },
  ],
  steps: [
    { title: 'Reach itself', body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'] },
    { title: 'Video formats', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
    { title: 'Search planning', body: ['See ', { label: 'Keyword Planner', href: '/glossary/keyword-planner' }, '.'] },
  ],
  faq: [
    { q: 'Is Reach Planner available everywhere?', a: 'No. Google is gradually expanding access to qualified accounts; your Google Ads representative can tell you if you have it.' },
    { q: 'How often is its data updated?', a: 'Weekly, based on Google\'s Unique Reach methodology.' },
    { q: 'Is Reach Planner being renamed?', a: 'Yes, to YouTube Media Planner in early 2027. Saved plans and forecasts stay unchanged.' },
  ],
  bottomLine:
    'Reach Planner forecasts what a YouTube budget will buy in reach, views and conversions. Use it before launch, and look for its new name, YouTube Media Planner, from 2027.',
  related: ['unique-reach', 'youtube-ads', 'frequency-capping', 'target-cpm', 'keyword-planner'],
  sources: [
    { label: 'Google Ads Help: About Reach Planner', href: G.about },
    { label: 'Google Ads Help: About YouTube ads and view metrics', href: G.views },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
