import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/7684791',
  strength: 'https://support.google.com/google-ads/answer/9921843',
  best: 'https://support.google.com/google-ads/answer/6167122',
  flex: 'https://support.google.com/google-ads/answer/15967262',
  limits: 'https://support.google.com/google-ads/answer/6372658',
  campaign: 'https://support.google.com/google-ads/answer/13548268',
};

const term: GlossaryTerm = {
  slug: 'responsive-search-ads',
  term: 'Responsive search ads',
  heading: 'What are responsive search ads (RSAs)?',
  inline: 'responsive search ads',
  aliases: ['responsive search ads', 'Responsive search ads', 'responsive search ad', 'Responsive Search Ads', 'RSAs', 'RSA'],
  short: 'Search ads where you write up to 15 headlines and 4 descriptions and Google picks the mix for each search',
  seoTitle: 'What Are Responsive Search Ads (RSAs)? Limits, Pinning',
  description:
    'Responsive search ads mix up to 15 headlines and 4 descriptions for each search. Character limits, what pinning really costs, and what Ad Strength means.',
  definition:
    'Responsive search ads (RSAs) are Google Search ads made from a set of texts instead of one fixed message. You write 3 to 15 headlines and 2 to 4 descriptions, and Google Ads chooses which of them to show, and in what order, for each search.',
  takeaways: [
    'Limits: 3 to 15 headlines of 30 characters and 2 to 4 descriptions of 90 characters.',
    'Every headline must make sense alone and next to any other one, because you do not control the order unless you pin.',
    'Pinning keeps a text in its place but removes most combinations. Pin only what must always be visible.',
  ],
  simple:
    'Think of a sandwich bar. You put out 15 fillings and 4 sauces, and the person behind the counter makes a sandwich for each guest from what that guest seems to like. If you nail one filling to the bread, everyone gets it, whether they want it or not. That nail is pinning.',
  rule: {
    title: 'How many versions can one responsive search ad make?',
    paragraphs: [
      [
        'An ad can show ',
        { label: 'up to 3 headlines', href: G.about },
        ' in the headline place, plus descriptions below. The second and third headline and the second description are not guaranteed: on a narrow screen Google may leave them out. So put the thing the shopper must know in more than one headline.',
      ],
      [
        'Pinning fixes a text to one position. Google says a text pinned to Headline 1, Headline 2 or Description 1 always shows, while ',
        { label: 'Headline 3 and Description 2 may not appear in every ad', href: G.about },
        '. The price of a pin is choice: nothing else can use that position any more.',
      ],
    ],
    example: [
      [
        'Example: an ad has 15 headlines and 4 descriptions, and shows 3 headlines and 2 descriptions. Without pins there are 15 x 14 x 13 = 2,730 ways to order the headlines and 4 x 3 = 12 ways to order the descriptions, together 2,730 x 12 = 32,760 versions.',
      ],
      [
        'Now you pin one headline, your brand name, to position 1. Only 14 x 13 = 182 headline orders remain, so 182 x 12 = 2,184 versions. One pin removed 93% of them. That can still be the right decision, for example when the law requires a phrase, but it should be a decision and not a habit.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Responsive search ad: 15 headlines and 4 descriptions go to Google Ads, which shows up to 3 headlines and 2 descriptions; 32,760 versions without pins, 2,184 with one headline pinned',
  },
  share: 'Up to 15 headlines + 4 descriptions, mixed for every search',
  tables: [
    {
      id: 'rsa-limits',
      title: 'What are the limits of a responsive search ad?',
      intro: [['Headlines take up to 30 characters, descriptions up to 90. In Korean, Japanese or Chinese every character counts as 2.']],
      head: ['Part', 'How many', 'Length'],
      rows: [
        ['Headlines', '3 to 15', '30 characters'],
        ['Descriptions', '2 to 4', '90 characters'],
        ['Headlines shown', 'Up to 3', 'Not all guaranteed'],
        ['RSAs in one ad group', 'Up to 3 enabled', '-'],
      ],
      outro: [
        [
          'The limit of three comes from the ',
          { label: 'account limits page', href: G.limits },
          '. You do not have to use it up: Google recommends at least two with Good or Excellent Ad Strength per ad group.',
        ],
      ],
    },
    {
      id: 'rsa-pinning',
      title: 'What does pinning do to the number of versions?',
      intro: [['The same ad with 15 headlines and 4 descriptions, when 3 headlines and 2 descriptions show.']],
      head: ['What you pin', 'Versions left', 'Share'],
      rows: [
        ['Nothing', '32,760', '100%'],
        ['3 headlines, all to position 1', '4,752', '15%'],
        ['1 headline to position 1', '2,184', '7%'],
        ['1 headline to each position', '12', '0.04%'],
      ],
      outro: [
        [
          'If a position must be controlled, pin two or three headlines to it instead of one. They take turns, and Google still has something to choose from.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do responsive search ads work in Google Ads?',
    paragraphs: [
      [
        'When someone searches, Google Ads builds the ad from your texts for that search, device and person, and over time learns which mixes get a better reaction. You see the result in the combinations report: which texts appeared together and how often.',
      ],
      [
        'Your headlines can also leave the headline place. Google may use ',
        { label: 'up to two unused headlines as links under the ad', href: G.flex },
        ', or move a headline to the start of the description. In an update from November 2026 the same page says that one callout, site name or web address may take a headline position. This is one more reason to check how each text reads on its own.',
      ],
      [
        { label: 'Ad Strength', href: G.strength },
        ' is the rating next to the ad: Incomplete, Poor, Average, Good or Excellent. It mainly looks at how well your texts relate to your keywords, then at how many texts you gave, how different they are, and how many sitelinks you have. Google says advertisers who improve an ad from Poor to Excellent see 15% more conversions on average. That is an average over many accounts, not a promise for yours, so judge the ad by conversions.',
      ],
    ],
    bullets: [
      ['You write the headlines and descriptions and add the landing page.'],
      ['Someone searches, and one of your keywords matches.'],
      ['Google Ads picks texts that fit this search and puts them in order, respecting your pins.'],
      ['The ad enters the auction like any other Search ad.'],
      ['The combinations report shows what people really saw.'],
    ],
  },
  mistakes: [
    {
      title: 'Writing 15 versions of one sentence',
      body: [
        'Cheap running shoes, Running shoes cheap, Buy cheap running shoes: Google has nothing to choose from, and two of them can appear side by side. Give each headline its own job: product, price, delivery, proof, call to action.',
      ],
    },
    {
      title: 'Pinning everything to get the old ad back',
      body: [
        'With one text pinned to every headline position only 12 versions remain. Google says pinning is ',
        { label: 'not recommended for most advertisers', href: G.about },
        ' and that it can lower Ad Strength.',
      ],
    },
    {
      title: 'Chasing "Excellent" instead of sales',
      body: [
        'Ad Strength judges the set of texts, not your profit. An ad rated Average that brings orders at a good price should not be paused because of a label. Test a stronger second ad next to it.',
      ],
    },
    {
      title: 'Headlines that need a neighbour',
      body: [
        'If headline 1 says "Save up to" and headline 2 says "40% this week", one day they will appear apart. Each text must be a complete thought.',
      ],
    },
  ],
  steps: [
    {
      title: 'Write headlines by job',
      body: ['Three or four with the product name people search for, three with benefits, two with price or offer, two with proof such as reviews or years in business, two with a call to action.'],
    },
    {
      title: 'Read them in random order',
      body: ['Pick three at a time without looking. If a mix sounds odd or repeats itself, rewrite one of them.'],
    },
    {
      title: 'Pin only what is required',
      body: ['A legal phrase or a brand rule is a good reason. Pin two or three texts to that position so they rotate.'],
    },
    {
      title: 'Compare two ads, then replace texts',
      body: [
        'Keep two ads in the ad group with a different idea in each, and look at conversions, not only clicks. Our guide to ',
        { label: 'responsive search ads best practices', href: '/blog/responsive-search-ads-best-practices' },
        ' shows how to run the test.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check finds ad groups without a strong responsive search ad and shows disapproved ads and missing sitelinks. It does not write or rate your texts for you.',
  },
  faq: [
    {
      q: 'How many responsive search ads should be in an ad group?',
      a: 'Google recommends at least two with Good or Excellent Ad Strength. The limit is three enabled responsive search ads per ad group.',
    },
    {
      q: 'Do I need all 15 headlines?',
      a: 'No, 3 are enough to save the ad. More different headlines give Google more to test, but ten good ones beat fifteen with repeats.',
    },
    {
      q: 'Can I decide which headline shows first?',
      a: 'Yes, pin it to position 1. A text pinned to Headline 1 always shows there, and no other headline can take that place.',
    },
    {
      q: 'Can I see which combinations were shown?',
      a: 'Yes, the combinations report lists the texts that appeared together and their impressions.',
    },
  ],
  bottomLine:
    'A responsive search ad is only as good as the variety you give it. Write headlines that work alone and in any order, pin only what is required, and judge the ad by conversions, not by its Ad Strength label.',
  related: ['quality-score', 'ai-max', 'negative-keywords', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: About responsive search ads', href: G.about },
    { label: 'Google Ads Help: About Ad Strength for responsive search ads', href: G.strength },
    { label: 'Google Ads Help: Best practices for responsive search ads', href: G.best },
    { label: 'Google Ads Help: Increased asset flexibility in Search ads', href: G.flex },
    { label: 'Google Ads Help: Campaign-level headlines and descriptions', href: G.campaign },
    { label: 'Google Ads Help: About your Google Ads account limits', href: G.limits },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
