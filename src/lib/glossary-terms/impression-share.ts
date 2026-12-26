import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  about: 'https://support.google.com/google-ads/answer/2497703',
  data: 'https://support.google.com/google-ads/answer/7103314',
  top: 'https://support.google.com/google-ads/answer/7501826',
  tis: 'https://support.google.com/google-ads/answer/9121108',
  rank: 'https://support.google.com/google-ads/answer/1722122',
  api: 'https://developers.google.com/google-ads/api/fields/v26/metrics',
};

const term: GlossaryTerm = {
  slug: 'impression-share',
  term: 'Impression share',
  heading: 'What is impression share in Google Ads?',
  inline: 'impression share',
  aliases: ['impression share', 'Impression share', 'Impression Share'],
  short: 'How many of the impressions you could have had your ads really got, in percent',
  seoTitle: 'What Is Impression Share in Google Ads? Formula',
  description:
    'Impression share is your impressions divided by the impressions you could have had. The formula, lost to budget vs. rank, and what a good number looks like.',
  definition:
    'Impression share is the percentage of impressions your ads received out of all the impressions they could have received. If your ads showed 400 times and could have shown 1,000 times, the impression share is 40%. The other 60% was lost either because of budget or because of Ad Rank.',
  takeaways: [
    'Impression share = impressions / eligible impressions. "Eligible" is Google\'s estimate, not a count of all searches in the world.',
    'The two "lost" columns are the useful part: lost to budget means money ran out, lost to rank means bid or quality was too low.',
    '100% is a sensible goal for your own brand name. For other searches it is usually too expensive.',
  ],
  simple:
    'You sell ice cream at a festival where 1,000 people walk past your corner. If your stand was open for 400 of them, your impression share is 40%. Some people came after you had sold out: that is the budget. Others saw only the stand in front of yours: that is the rank.',
  rule: {
    title: 'How do you calculate impression share?',
    paragraphs: [
      [
        'The formula is ',
        { label: 'impressions / total eligible impressions', href: G.about },
        '. Google estimates the second number from your targeting, approval status and quality. A search you do not target is not eligible, so a narrow campaign can have 90% and still be tiny.',
      ],
      [
        'What is missing up to 100% is split in two columns for Search. ',
        { label: 'Search lost IS (budget)', href: G.data },
        ' is the part you missed because the budget was too small. Search lost IS (rank) is the part you missed because of ',
        { label: 'Ad Rank', href: G.rank },
        ', which includes your bid and the quality of ad and page.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a campaign could have had 1,000 impressions and got 400. Impression share is 40%. Lost to budget is 25%, so 250 impressions. Lost to rank is 35%, so 350 impressions. Together 40% + 25% + 35% = 100%.',
      ],
      [
        'Is more budget worth it? Your ads get a click in 5% of impressions, so 250 more impressions mean about 12 more clicks. If one click in 25 brings an order, that is half an order. The other 350 impressions need a better ad, page or bid, and no budget will bring them.',
      ],
    ],
  },
  diagram: {
    height: 450,
    alt: 'Impression share example: of 1,000 eligible impressions 400 were received (40%), 250 were lost to budget (25%) and 350 lost to rank (35%)',
  },
  share: 'Impression share = impressions / possible impressions',
  tables: [
    {
      id: 'good-impression-share',
      title: 'What is a good impression share?',
      intro: [['Google gives no general benchmark, because the right number depends on what the search is worth to you.']],
      head: ['Type of search', 'Aim for', 'Why'],
      rows: [
        ['Your brand name', 'Close to 100%', 'Cheap clicks, people look for you'],
        ['Best products', 'As high as ROAS allows', 'Each lost view may be a sale'],
        ['General words', 'No fixed goal', 'Wide, expensive, many bidders'],
        ['Test campaign', 'Ignore it at first', 'You are still learning what sells'],
      ],
      outro: [
        [
          'Google uses the same logic for its ',
          { label: 'Target impression share strategy', href: G.tis },
          ': its example of a 100% target is a campaign with brand terms.',
        ],
      ],
    },
    {
      id: 'lost-impression-share',
      title: 'Lost to budget or lost to rank: what should you do?',
      intro: [['First check if the campaign earns money. More of a bad campaign is not a goal.']],
      head: ['What you see', 'Campaign is profitable', 'Campaign loses money'],
      rows: [
        ['Lost to budget is high', 'Raise the budget step by step', 'Cut bad searches first'],
        ['Lost to rank is high', 'Better ad and page, looser target', 'Leave it, fix the offer'],
        ['Both are high', 'Start with rank', 'Narrow the targeting'],
        ['Both are low', 'Look for new searches', 'Check if you need it at all'],
      ],
      outro: [
        [
          'With both high, more budget first means buying the same weak positions more often. A better ad makes every later dollar work harder.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does impression share work in Google Ads?',
    paragraphs: [
      [
        'You add it as a column: Columns, Modify columns, Competitive metrics. The numbers are ',
        { label: 'updated within one to two days', href: G.data },
        ', so yesterday may still be incomplete. They cover the Google Search Network without search partners, and Display has its own columns.',
      ],
      [
        'There are also stricter versions. ',
        { label: 'Top impression share', href: G.top },
        ' looks only at places above or among the top results, and absolute top at the very first ad. Exact match impression share looks only at searches that match your keywords exactly or as a close variant. If it is high while the normal one is low, your core is fine and the loss is in the wide searches.',
      ],
      [
        'Very low values are hidden. Google reports nothing exact ',
        { label: 'below 10%, and nothing exact above 90% for the lost columns', href: G.api },
        '. So "< 10%" may be 9% or 1%, and you should not calculate with it.',
      ],
    ],
    bullets: [
      ['Someone makes a search that your targeting allows.'],
      ['Google counts one eligible impression for you.'],
      ['If the daily budget is used up, it goes to "lost to budget".'],
      ['If Ad Rank is too low, it goes to "lost to rank".'],
      ['Otherwise your ad shows, and your share grows.'],
    ],
  },
  mistakes: [
    {
      title: 'Chasing 100% everywhere',
      body: ['The last impressions are the most expensive ones. A campaign with 45% and a good profit is better than one with 90% and a loss.'],
    },
    {
      title: 'Raising the budget for a rank problem',
      body: ['If lost to budget is 0%, the campaign has enough money. More budget will change nothing at all.'],
    },
    {
      title: 'Averaging the percentages of campaigns',
      body: ['20% of a million impressions and 80% of a hundred are not 50%. Google does not add impression share up across the account. Compare campaigns one by one, or weight each share by its eligible impressions.'],
    },
    {
      title: 'Taking a drop for a competitor',
      body: [
        'Your share also falls when you add broad keywords, because there are suddenly more eligible searches. Look at ',
        { label: 'auction insights', href: '/glossary/auction-insights' },
        ' and your own change history first.',
      ],
    },
  ],
  steps: [
    {
      title: 'Add three columns',
      body: ['Search impr. share, Search lost IS (budget) and Search lost IS (rank). Take the last 30 days.'],
    },
    {
      title: 'Put ROAS or cost per conversion next to them',
      body: ['Sort by profit, not by share. Only the campaigns that earn money are candidates for more.'],
    },
    {
      title: 'Fix rank where it pays',
      body: [
        'Check ad relevance, landing page and the target of the bid strategy. ',
        { label: 'Quality Score', href: '/glossary/quality-score' },
        ' shows which part is weak.',
      ],
    },
    {
      title: 'Raise budgets in small steps',
      body: [
        'Go up by a fifth, wait two weeks, compare conversions and ROAS. How to do it safely is in our article on ',
        { label: 'scaling Google Ads without losing ROAS', href: '/blog/how-to-scale-google-ads-without-losing-roas' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check',
    covers:
      'The free account check shows campaigns that lose impressions because of budget, bid strategies marked as limited, and weak or disapproved ads. It changes nothing in the account.',
  },
  faq: [
    {
      q: 'What does "Search lost IS (budget)" mean?',
      a: 'It is the share of impressions you missed because the campaign budget was too small. At 25%, a quarter of the possible impressions were lost for this reason.',
    },
    {
      q: 'Why does it say "< 10%"?',
      a: 'Google does not report exact values below 10%. The real number can be anything from almost zero to just under ten.',
    },
    {
      q: 'Can impression share be 100%?',
      a: 'Yes, mostly for your own brand name or a very narrow campaign. For general searches it is rarely worth the price.',
    },
    {
      q: 'Is impression share the same as market share?',
      a: 'No. It counts only searches your own targeting allows, so it says nothing about the whole market.',
    },
  ],
  bottomLine:
    'Impression share tells you how much room is left, and the two lost columns tell you why. Decide by profit first, solve rank with quality and targets, solve budget with money, and do not chase 100% outside your brand.',
  related: ['auction-insights', 'quality-score', 'bid-strategy', 'roas'],
  sources: [
    { label: 'Google Ads Help: About impression share', href: G.about },
    { label: 'Google Ads Help: Get impression share data', href: G.data },
    { label: 'Google Ads Help: About top and absolute top metrics', href: G.top },
    { label: 'Google Ads Help: About Target impression share bidding', href: G.tis },
    { label: 'Google Ads Help: About Ad Rank', href: G.rank },
    { label: 'Google for Developers: Google Ads API metrics', href: G.api },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
