import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  ctx: 'https://support.google.com/google-ads/answer/1726458',
  combine: 'https://support.google.com/google-ads/answer/2580292',
  topics: 'https://support.google.com/google-ads/answer/2497832',
  dg: 'https://support.google.com/google-ads/answer/17051545',
};

const term: GlossaryTerm = {
  slug: 'contextual-targeting',
  term: 'Contextual targeting',
  heading: 'What is contextual targeting?',
  aliases: ['contextual targeting', 'Contextual targeting', 'content targeting', 'topic targeting', 'display keywords'],
  short: 'Showing ads next to content about your subject, chosen by keywords, topics or placements, not by who the person is',
  seoTitle: 'What Is Contextual Targeting in Google Ads? Examples',
  description:
    'Contextual targeting shows ads on pages and videos about your subject. See how keywords, topics and placements combine, and why adding one widens reach.',
  definition:
    'Contextual targeting shows your ads on websites, apps and videos whose content matches the keywords, topics or placements you choose. Google reads each page to find its main theme and matches it to your choices. It targets the content, not the person, so it works without knowing anything about the visitor.',
  takeaways: [
    'You choose content in three ways: keywords, topics and placements. Exclusions remove content.',
    'Combined types widen reach: the ad can show on content that matches any of them, not all of them.',
    'Video campaigns for conversions no longer accept content targeting. Display and Demand Gen still do.',
  ],
  simple:
    'Audience targeting is like sending a flyer to people who once bought running shoes. Contextual targeting is like putting the flyer in a running magazine. You do not know who will read it, but you know what they are reading about.',
  rule: {
    title: 'What happens when you combine keywords and topics?',
    paragraphs: [
      [
        'Many people expect an "and": show my ad only where the page is about running and also mentions shoes. Google does the opposite. With several content types in one ad group, ',
        { label: 'your ads show on content that matches any of them', href: G.combine },
        '. Google calls it a way to reach a broader audience.',
      ],
      [
        'So every topic, keyword or placement you add makes the ad group bigger, not more exact. To make it smaller you use exclusions, or separate ad groups.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): an ad group targets the keyword "running shoes", which matches about 40,000 pages. You add the topic "Fitness" to be more precise. The topic matches about 900,000 pages.',
      ],
      [
        'Now the ad can show on up to 940,000 pages, more than 20 times as many, and most of them are about yoga, gyms and diets. If you wanted running shoe pages only, put the topic in its own ad group and compare.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Contextual targeting example: the keyword running shoes matches about 40,000 pages, the topic Fitness about 900,000. Together the ad can show on up to 940,000 pages, because content types combine with OR',
  },
  share: 'Keyword OR topic OR placement: types add up',
  tables: [
    {
      id: 'content-types',
      title: 'Keywords vs topics vs placements',
      intro: [['Three ways to choose content, from widest to most exact.']],
      head: ['Type', 'You choose', 'Reach'],
      rows: [
        ['Topics', 'A subject, like Autos', 'Wide, changes with the web'],
        ['Display keywords', 'Words about your theme', 'Medium'],
        ['Placements', 'Exact sites, apps, videos', 'Narrow, only those places'],
      ],
      outro: [
        [
          'A top-level topic includes all its subtopics. Google notes that ',
          { label: 'adding all subtopics is not the same as adding the top topic', href: G.topics },
          ': some pages are only in the top one.',
        ],
      ],
    },
    {
      id: 'contextual-vs-audience',
      title: 'Contextual targeting vs audience targeting',
      intro: [['Two ways to decide where a display or video ad shows.']],
      head: ['Point', 'Contextual', 'Audience'],
      rows: [
        ['Looks at', 'The page or video', 'The person'],
        ['Example', 'Page about marathons', 'People who like running'],
        ['Needs data about people', 'No', 'Yes'],
      ],
      outro: [
        [
          'Demand Gen ',
          { label: 'supports contextual targeting next to audiences', href: G.dg },
          ', so you can test both in one campaign type.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does contextual targeting work in Google Ads?',
    paragraphs: [
      [
        'Google ',
        { label: 'analyzes the content of each page to find its central theme', href: G.ctx },
        ', then matches it to the keywords or topics in your Content settings. Language, location, the visitor\'s recent browsing and other signals also play a part. Google uses it when an ad group has keywords or topics and the campaign shows on the Display Network.',
      ],
      [
        'All content targeting now sits on one page: ',
        { label: 'Content, under "Audiences, keywords, and content"', href: G.ctx },
        '. There you manage topics, placements, display or video keywords and exclusions together, and see impressions for each.',
      ],
      [
        'One limit: ',
        { label: 'video campaigns for conversions no longer accept content targeting', href: G.ctx },
        ', and Google removed it from existing ones. In other video campaigns, topics still work, also for bumper ads on YouTube TV.',
      ],
    ],
    bullets: [
      ['You add keywords, topics or placements to an ad group.'],
      ['Google reads pages, apps and videos to find what they are about.'],
      ['Content that matches any of your choices can show your ad.'],
      ['Exclusions remove topics or sites you do not want.'],
      ['The Content page shows where the ads appeared and what they cost.'],
    ],
  },
  mistakes: [
    { title: 'Adding a topic to narrow down', body: ['Types combine with "or". A topic next to a keyword makes the ad group wider, not more exact.'] },
    { title: 'Never checking where ads show', body: ['Topics follow the web as it changes. Look at the placement report every few weeks and exclude what does not fit.'] },
    { title: 'Only subtopics, no top topic', body: ['Some pages are tagged only with the top topic. If you want the whole subject, add it too.'] },
    { title: 'Expecting it in conversion video campaigns', body: ['Google removed content targeting from video campaigns for conversions. Use another campaign type for contextual tests.'] },
  ],
  steps: [
    { title: 'Start narrow', body: ['Begin with a short list of placements or close keywords in one ad group. Add topics in a separate ad group.'] },
    { title: 'Read the Content page', body: ['After a week, compare cost and results for each topic, keyword and placement.'] },
    { title: 'Exclude, then widen', body: ['Remove sites and topics that spend without results. Only then add more.'] },
    {
      title: 'Watch viewability',
      body: ['Cheap placements are often hard to see. Check ', { label: 'viewability', href: '/glossary/viewability' }, ' next to cost.'],
    },
  ],
  faq: [
    { q: 'What is contextual targeting in Google Ads?', a: 'Showing ads on pages, apps and videos about your chosen keywords, topics or placements. Google reads the content and matches it to your choices.' },
    { q: 'Do keywords and topics together narrow targeting?', a: 'No. Ads show on content that matches any of them, so each addition widens reach.' },
    { q: 'Where do I set contextual targeting?', a: 'On the Content page under "Audiences, keywords, and content" in the Campaigns menu.' },
    { q: 'Can I use it in video conversion campaigns?', a: 'No. Google removed content targeting from video campaigns that drive conversions.' },
  ],
  bottomLine:
    'Contextual targeting puts your ad next to the right content, without data about the person. Remember that keywords, topics and placements add up, keep them in separate ad groups to compare, and use exclusions to cut what does not work.',
  related: ['demand-gen', 'viewability', 'negative-keywords', 'frequency-capping'],
  sources: [
    { label: 'Google Ads Help: Contextual targeting', href: G.ctx },
    { label: 'Google Ads Help: About combining content targeting types', href: G.combine },
    { label: 'Google Ads Help: About topic targeting', href: G.topics },
    { label: 'Google Ads Help: Display campaigns have a new home in Demand Gen', href: G.dg },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
