import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2579754',
  is: 'https://support.google.com/google-ads/answer/2497703',
  top: 'https://support.google.com/google-ads/answer/7501826',
  shop: 'https://support.google.com/google-ads/answer/6165454',
  nav: 'https://support.google.com/google-ads/answer/13326985',
};

const term: GlossaryTerm = {
  slug: 'auction-insights',
  term: 'Auction insights',
  heading: 'What is auction insights in Google Ads?',
  inline: 'auction insights',
  aliases: ['auction insights', 'Auction insights', 'Auction Insights'],
  short: 'A Google Ads report that shows which advertisers you meet in auctions and how often each side wins',
  seoTitle: 'What Is Auction Insights? The 6 Metrics Explained',
  description:
    'Auction insights shows who you compete with in Google Ads auctions. What impression share, overlap rate and outranking share mean, with one worked example.',
  definition:
    'Auction insights is a Google Ads report that compares you with other advertisers who took part in the same auctions. It shows how often their ads appeared together with yours, who stood higher, and who got more of the available impressions, for Search, Shopping and Performance Max campaigns.',
  takeaways: [
    'The report covers only auctions where you also competed. It is not the full market and not the budget of a competitor.',
    'Search campaigns get six metrics. Shopping gets three: impression share, overlap rate and outranking share.',
    'One snapshot says little. The value is in the change: who appeared, who left, and in which week.',
  ],
  simple:
    'Imagine you play tennis every weekend and keep a notebook: who you met, how often, and who won. That is auction insights. The notebook knows nothing about matches you did not play, or about how much your opponent pays the coach.',
  rule: {
    title: 'How do you read overlap rate, position above rate and outranking share?',
    paragraphs: [
      [
        'The three are easy to mix up, because each one divides by something else. Overlap rate counts from ',
        { label: 'the times your ad was shown', href: G.about },
        ': 60% means that in 6 of 10 of your impressions the other advertiser was there too. Position above rate looks only at those shared moments and says how often they stood higher than you.',
      ],
      [
        'Outranking share turns the view around and is about you: how often your ad ranked higher than theirs, or showed when theirs did not. So for you a high outranking share is good, and a high position above rate of a rival is bad.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): in one week you take part in 1,000 auctions, and your ad shows in 400 of them. Your impression share is 400 / 1,000 = 40%. A rival appears in 240 of those 400, so the overlap rate is 240 / 400 = 60%. In 120 of the 240 the rival stands above you: position above rate 120 / 240 = 50%.',
      ],
      [
        'You beat the rival in the other 120, and in 400 - 240 = 160 auctions you showed and they did not. Outranking share = (120 + 160) / 1,000 = 28%. The number looks low, but the main reason is not the rival. In 600 auctions you did not show at all, so the first job is your own impression share.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Auction insights example: 1,000 auctions, you show in 400, the rival overlaps in 240 and is above you in 120; your outranking share is 28%',
  },
  share: 'Who you meet in the auction, and who wins',
  tables: [
    {
      id: 'auction-insights-metrics',
      title: 'What do the auction insights metrics mean?',
      intro: [['Performance Max data is split into Search and Shopping, so you see the set that belongs to each.']],
      head: ['Metric', 'What it says', 'Where'],
      rows: [
        ['Impression share', 'Impressions received out of those available', 'Search, Shopping'],
        ['Overlap rate', 'How often they showed when you did', 'Search, Shopping'],
        ['Outranking share', 'How often you beat them or showed alone', 'Search, Shopping'],
        ['Position above rate', 'How often they were higher than you', 'Search'],
        ['Top of page rate', 'How often above the free results', 'Search'],
        ['Abs. top of page rate', 'How often the very first ad', 'Search'],
      ],
      outro: [
        [
          'The last two are rates of ads that were shown. They are different from ',
          { label: 'top impression share', href: G.top },
          ', which divides by the impressions you could have had.',
        ],
      ],
    },
    {
      id: 'auction-insights-patterns',
      title: 'What do changes in auction insights tell you?',
      intro: [['Put two periods side by side, then match what you see.']],
      head: ['What changed', 'Likely reason', 'First check'],
      rows: [
        ['New name, high overlap', 'A rival entered or raised bids', 'Your cost per click'],
        ['Your share fell, rivals are flat', 'The cause is on your side', 'Budget, targets, ads'],
        ['Everybody fell', 'One big player took more', 'Who grew'],
        ['Rival is above you more often', 'Their Ad Rank grew', 'Your ad and page quality'],
      ],
      outro: [
        [
          'These are leads and not proof. Confirm each one with your own cost per click, conversions and change history before you act.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does the auction insights report work?',
    paragraphs: [
      [
        'You find it under ',
        { label: 'Campaigns > Insights and reports > Auction insights', href: G.nav },
        '. For Search you can narrow it down to campaigns, ad groups or keywords. For Performance Max it works at campaign level. If you select different campaign types together, a menu lets you choose Search or Shopping.',
      ],
      [
        'The report needs enough activity: Google ',
        { label: 'does not show insights when impression share is below 10%', href: G.about },
        '. An empty report therefore often means that you are too small in these auctions, not that you have no rivals. Search partners are not part of the data.',
      ],
      [
        'What it never shows: bids, budgets, keywords, conversions or the quality score of others. If a tool or an agency tells you a competitor spends $20,000 a month, that number is an estimate and did not come from this report.',
      ],
    ],
    bullets: [
      ['Every search starts an auction between ads that may show.'],
      ['Google records who took part, whose ad was shown and in what order.'],
      ['For your selection it takes only the auctions you competed in.'],
      ['It lists the other advertisers by domain, with the rates next to yours.'],
      ['You split it by time or device to see when the picture changed.'],
    ],
  },
  mistakes: [
    {
      title: 'Bidding more because a rival is above you',
      body: [
        'Position alone earns nothing. If your ',
        { label: 'ROAS', href: '/glossary/roas' },
        ' is on target in second place, a higher bid may only make the same orders more expensive.',
      ],
    },
    {
      title: 'Treating every domain as a competitor',
      body: [
        'Marketplaces and price comparison sites meet almost everyone. Follow the two or three shops that sell what you sell.',
      ],
    },
    {
      title: 'Looking at the whole account at once',
      body: [
        'Brand and non-brand campaigns have different rivals. Mixed together, they hide the one company that bids on your name.',
      ],
    },
    {
      title: 'Reading one week as a trend',
      body: ['Sales weeks and holidays change everything for a few days. Compare the same weeks or at least a full month.'],
    },
  ],
  steps: [
    {
      title: 'Open it for one campaign group',
      body: ['Start with your non-brand Search or Shopping campaigns and the last 30 days.'],
    },
    {
      title: 'Compare with the previous 30 days',
      body: ['Write down the main three rivals: impression share, overlap, outranking share, before and after.'],
    },
    {
      title: 'Check your own losses',
      body: [
        'Add the columns for ',
        { label: 'impression share lost to budget and to rank', href: G.is },
        '. Lost to budget means the campaign runs out of money, lost to rank means bid or quality.',
      ],
    },
    {
      title: 'Choose one action',
      body: [
        'Move budget, improve the ad and page, or do nothing. If results dropped at the same time, go through ',
        { label: 'why Google Ads ROAS drops suddenly', href: '/blog/google-ads-roas-dropped-suddenly' },
        ' before you blame a rival.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check does not read auction insights, because the report is about other advertisers. It covers your side: campaigns that lose impressions to budget, bid strategies marked as limited, and weak or disapproved ads.',
  },
  faq: [
    {
      q: 'Can I see how much my competitors spend?',
      a: 'No. Auction insights shows how often you meet and who stands higher. Bids, budgets and conversions of other advertisers are never shown.',
    },
    {
      q: 'Why is my auction insights report empty?',
      a: 'Usually because your impression share is below 10%. Choose a longer period or a wider group of campaigns.',
    },
    {
      q: 'Does auction insights work for Performance Max?',
      a: 'Yes, at campaign level. The data is split into Search and Shopping.',
    },
    {
      q: 'What is a good outranking share?',
      a: 'There is no universal number. Compare it with your last months and look at it together with cost and conversions.',
    },
  ],
  bottomLine:
    'Auction insights tells you who you meet and who wins, only for auctions you took part in. Use it to find when the competition changed, then check your own budget, bids and ads before you pay more for a position.',
  related: ['quality-score', 'bid-strategy', 'smart-bidding', 'shopping-ads', 'performance-max'],
  sources: [
    { label: 'Google Ads Help: Use auction insights to compare performance', href: G.about },
    { label: 'Google Ads Help: About impression share', href: G.is },
    { label: 'Google Ads Help: About top and absolute top metrics', href: G.top },
    { label: 'Google Ads Help: Advanced reports for online sales', href: G.shop },
    { label: 'Google Ads Help: Navigate Insights and Reporting', href: G.nav },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
