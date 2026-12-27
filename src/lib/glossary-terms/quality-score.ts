import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/6167118',
  guide: 'https://support.google.com/google-ads/answer/6167123',
  five: 'https://support.google.com/google-ads/answer/6167130',
  rank: 'https://support.google.com/google-ads/answer/1722122',
};

const term: GlossaryTerm = {
  slug: 'quality-score',
  term: 'Quality Score',
  aliases: ['Quality Score'],
  short: 'A 1 to 10 diagnostic score for a Search keyword: how its ad and landing page compare with other advertisers',
  seoTitle: 'What Is Quality Score in Google Ads?',
  description:
    'Quality Score rates a Google Ads keyword from 1 to 10 on expected CTR, ad relevance and landing page experience. How to read it, find it and act on it.',
  definition:
    'Quality Score is a diagnostic score from 1 to 10 that Google Ads gives a Search keyword to show how your ad and landing page quality compares with other advertisers. It combines three parts: expected clickthrough rate, ad relevance and landing page experience. Google does not use the score itself in the ad auction.',
  takeaways: [
    'Quality Score is a 1 to 10 number on the keyword level, built from three parts that are each rated "Above average", "Average" or "Below average".',
    'The number is not an auction input. Google evaluates ad and landing page quality in real time for every search, and the score only summarizes how that has been going.',
    'Read the three component columns, not the single number: they tell you whether to change the ad, the keyword grouping or the page.',
  ],
  simple:
    'Quality Score is like a warning light on a car dashboard. It does not drive the car, and nobody wins a race by polishing the light. It tells you that something under the hood deserves a look, and the three component ratings tell you where to look.',
  rule: {
    title: 'How is Quality Score calculated?',
    paragraphs: [
      [
        'Google calculates the score from the combined performance of ',
        { label: 'three components', href: G.about },
        '. Expected clickthrough rate is the likelihood that your ad will be clicked when shown. Ad relevance is how closely the ad matches the intent behind the search. Landing page experience is how relevant and useful the page is to people who click.',
      ],
      [
        'Each component gets a status of "Above average", "Average" or "Below average". The status comes from a comparison with other advertisers whose ads showed for the exact same search over the last 90 days. Google does not publish the weight of each component, so any table that turns statuses into exact points is an outside estimate, not a rule from Google.',
      ],
      [
        'Only exact searches of your keyword count. That is why changing the match type does not change the score, and why a keyword without enough exact searches shows a dash instead of a number.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shoe store runs two keywords. "Leather hiking boots" has a Quality Score of 4 with expected CTR "Average", ad relevance "Below average" and landing page experience "Above average". "Waterproof trail shoes" also has a 4, with expected CTR "Average", ad relevance "Above average" and landing page experience "Below average".',
      ],
      [
        'The number is the same, the work is not. The first keyword needs an ad that talks about leather hiking boots, probably in its own ad group. The second one needs a page that shows waterproof trail shoes instead of the full shoe catalog. Looking only at "4 and 4" would hide both answers.',
      ],
    ],
  },
  diagram: {
    height: 522,
    alt: 'Two keywords with Quality Score 4: one has below average ad relevance and needs a better ad, the other has a below average landing page and needs a better page',
  },
  share: 'Expected CTR + ad relevance + landing page',
  tables: [
    {
      id: 'good-quality-score',
      title: 'What is a good Quality Score?',
      intro: [
        [
          'Google sets no official "good" number and calls the score a diagnostic tool. So read it together with the money the keyword brings, as in this table.',
        ],
      ],
      head: ['What you see', 'What it means', 'What to do'],
      rows: [
        ['Low score, high cost, few sales', 'The ad or page may not fit the search', 'Fix the part rated "Below average"'],
        ['Score 5, profitable orders', 'The keyword works', 'Leave it, improve calmly'],
        ['Score 9, no sales', 'People click but do not buy', 'Check the offer and search terms'],
        ['A dash, no number', 'Too few exact searches', 'Judge it by conversions'],
      ],
      outro: [
        [
          'A higher number is a hint that ads and pages fit, not a goal. Google says it is ',
          { label: 'not a key performance indicator', href: G.about },
          '.',
        ],
      ],
    },
    {
      id: 'quality-score-vs-ad-rank',
      title: 'What is the difference between Quality Score and Ad Rank?',
      intro: [
        [
          'People mix these two up because both talk about ad quality. Only one of them takes part in the auction.',
        ],
      ],
      head: ['What you compare', 'Quality Score', 'Ad Rank'],
      rows: [
        ['What it is', 'A diagnostic number, 1 to 10', 'Decides if and where the ad shows'],
        ['Used in the auction', 'No', 'Yes'],
        ['When it is counted', 'From past exact searches', 'Again for every search'],
        ['Includes your bid', 'No', 'Yes'],
        ['Includes your assets', 'May not be captured', 'Yes'],
      ],
      outro: [
        [
          'Google lists all six factors in ',
          { label: 'its Ad Rank guide', href: G.rank },
          '. To move an ad up, work on the bid, the ad, the page and the assets, not on the score.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Quality Score work in Google Ads?',
    paragraphs: [
      [
        'Quality Score and the ad auction are related but separate. In each auction Google calculates ',
        { label: 'Ad Rank', href: G.rank },
        ' from six factors: your bid, the quality of your ads and landing page, the Ad Rank thresholds, the competitiveness of the auction, the context of the search and the expected impact of your assets. Quality is judged live, for that search. Google says the ',
        { label: 'real-time evaluations of the three components', href: G.guide },
        ' are used in the auction, while the Quality Score you see is not.',
      ],
      [
        'So a low score does not lower your position by itself. The weak click rate, ad match or page behind it can. The score also misses part of the picture: Google lists the device, the location of the user, the time of day and your assets among the ',
        { label: 'factors it may not capture', href: G.about },
        '.',
      ],
    ],
    bullets: [
      ['Someone searches with words that exactly match your keyword, and your ad shows.'],
      [
        'Google compares your expected CTR, ad relevance and landing page experience with other advertisers who showed for the same search in the last 90 days (',
        { label: 'About Quality Score', href: G.about },
        ').',
      ],
      ['Each component receives "Above average", "Average" or "Below average".'],
      ['The three together become one number from 1 to 10, shown next to the keyword.'],
      ['If there are not enough exact searches, the column shows a dash until more data arrives.'],
    ],
  },
  mistakes: [
    {
      title: 'Treating the score as a goal',
      body: [
        'Google states that Quality Score ',
        { label: 'is not a key performance indicator', href: G.about },
        ' and should not be optimized or aggregated with the rest of your data. An account average of 7.2 says nothing about sales. A keyword with a 5 that brings profitable orders is healthier than a 9 that brings none.',
      ],
    },
    {
      title: 'Changing match types to raise it',
      body: [
        'The score is based on historical impressions for exact searches of the keyword, so switching from broad to exact leaves it where it was. Broader matching only helps in one case: a keyword with a dash may collect the exact searches it needs to get a score at all.',
      ],
    },
    {
      title: 'Moving keywords to a new campaign for a fresh start',
      body: [
        'Google says that moving an ad group with the same ads and keywords to another campaign or account ',
        { label: 'does not affect ad quality', href: G.five },
        '. The time is better spent on splitting an ad group whose keywords cannot share one ad.',
      ],
    },
    {
      title: 'Repeating the search phrase word for word on the page',
      body: [
        'The exact phrase from the search does not have to appear on the landing page, according to ',
        { label: "Google's tips on improving the score", href: G.five },
        '. What matters is that the visitor finds what the ad promised.',
      ],
    },
  ],
  steps: [
    {
      title: 'Add the four columns',
      body: [
        'Open Campaigns, then Keywords, select the columns icon, choose Modify columns, open the Quality score section and add Quality Score, Exp. CTR, Ad Relevance and Landing Page Exp. (',
        { label: 'Google steps', href: G.about },
        '). The columns marked "(hist.)" show past values, and segmenting by day shows when a rating changed.',
      ],
    },
    {
      title: 'Start with the keywords that already earn or cost the most',
      body: [
        'Sort by cost and look only at the top of the list. Google suggests checking ',
        { label: 'high-performing keywords', href: G.five },
        ' first, to see which of them could do even better with a better ad or page. A poor score on a keyword with three clicks a month can wait.',
      ],
    },
    {
      title: 'Fix the component that is "Below average"',
      body: [
        'Ad relevance: match the ad text to the searches and split ad groups with unrelated keywords. Expected CTR: name a concrete benefit and a clear call to action. Landing page: send people to the exact product or service, keep the message of the ad, and check speed and mobile layout.',
      ],
    },
    {
      title: 'Judge the result by conversions',
      body: [
        'Google warns that a more specific ad can lower CTR and raise the conversion rate. After a change, compare cost per conversion for a full conversion cycle, then look at the score. Our ',
        { label: 'complete guide to Quality Score', href: '/blog/the-complete-guide-to-google-ads-quality-score-in-2025' },
        ' goes deeper into each component.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'Our free account check does not read Quality Score. It looks at what usually sits behind a weak one: search terms that waste money, ad groups without strong responsive search ads, missing sitelinks and disapproved ads.',
  },
  faq: [
    {
      q: 'Does Quality Score affect cost per click?',
      a: 'Not directly. The score is not used in the auction, but the live quality of your ad and landing page is one of the six factors of Ad Rank, so the problems behind a low score can cost you position or money.',
    },
    {
      q: 'Why does my keyword show a dash instead of a Quality Score?',
      a: 'There have not been enough searches that exactly match the keyword. Google suggests higher-volume keywords or broader match types to collect that data.',
    },
    {
      q: 'Does changing match type change Quality Score?',
      a: 'No. The score uses exact searches of the keyword, so the match type does not affect it.',
    },
  ],
  bottomLine:
    'Quality Score is a hint about ad and landing page quality, not a target. Open the three component columns for the keywords that spend the most, fix the one rated "Below average", and measure the change in conversions rather than in the score.',
  related: ['bid-strategy', 'conversion-tracking', 'smart-bidding', 'ai-max'],
  sources: [
    { label: 'Google Ads Help: About Quality Score for Search campaigns', href: G.about },
    { label: 'Google Ads Help: Using Quality Score to guide optimizations', href: G.guide },
    { label: 'Google Ads Help: 5 ways to use Quality Score to improve your performance', href: G.five },
    { label: 'Google Ads Help: About Ad Rank', href: G.rank },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
