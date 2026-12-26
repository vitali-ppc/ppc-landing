import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, 2026-12-25. Quality Score pages were read in full, the CTR definition and
// expected CTR pages only as search excerpts (Help was blocked): read them in full when it opens.
const G = {
  ctr: 'https://support.google.com/google-ads/answer/2615875',
  expected: 'https://support.google.com/sa360/answer/9351019',
  qs: 'https://support.google.com/google-ads/answer/6167118',
  improve: 'https://support.google.com/google-ads/answer/6167130',
};

const term: GlossaryTerm = {
  slug: 'click-through-rate',
  term: 'CTR',
  full: 'Click-through rate',
  aliases: ['click-through rate', 'Click-through rate', 'clickthrough rate', 'Clickthrough rate', 'CTR'],
  short: 'The share of ad views that end in a click: clicks divided by impressions',
  seoTitle: 'What Is CTR (Click-Through Rate)? Formula and Examples',
  description:
    'CTR is clicks divided by impressions. See the formula, how to tell if your CTR is good without industry averages, and why a higher CTR can sell less.',
  definition:
    'CTR (click-through rate) shows how often people who see your ad click it. The formula is clicks divided by impressions: 250 clicks from 5,000 impressions is a CTR of 5%. It tells you if the ad fits the search. It does not tell you if the visitors buy.',
  takeaways: [
    'CTR = clicks / impressions, shown as a percent.',
    'There is no single good CTR. Compare the same keyword, network and position over time, or two ads in one ad group.',
    'The ad with the higher CTR is not always the better one. Check what an order costs before you pick a winner.',
  ],
  simple:
    'A hundred people walk past your shop window and five come in. That is a CTR of 5%. A big "free gift" sign brings in more people, but many of them want only the gift. The window did its job, and still the till may stay empty.',
  rule: {
    title: 'How do you calculate CTR?',
    paragraphs: [
      [
        'Google defines CTR as ',
        { label: 'the number of clicks your ad gets divided by the number of times it is shown', href: G.ctr },
        '. Ads, keywords and product listings each have their own CTR.',
      ],
      ['Google counts an impression each time your ad is shown, so one person who searches three times can give you three impressions.'],
    ],
    example: [
      [
        'Example (made-up numbers): a shoe shop tests two ads. Each is shown 5,000 times and each click costs $1. Ad A says "Leather shoes, made in Italy" and gets 200 clicks: 200 / 5,000 = 4%. Ad B says "Shoes from $9" and gets 400 clicks: 8%.',
      ],
      [
        'B looks twice as good. But A brings 10 orders for $200, so an order costs $20. B brings 8 orders for $400, so an order costs $50. The ad with half the CTR sells more and costs half as much.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'CTR example with 5,000 impressions each: ad A has a CTR of 4%, 200 clicks and 10 orders at $20. Ad B has a CTR of 8%, 400 clicks and 8 orders at $50',
  },
  share: 'CTR = clicks / impressions',
  tables: [
    {
      id: 'good-ctr',
      title: 'What is a good CTR?',
      intro: [
        [
          'Google gives no number. It says a good CTR ',
          { label: 'depends on what you advertise and on which network', href: G.ctr },
          '. So compare like with like:',
        ],
      ],
      head: ['Compare', 'With', 'It tells you'],
      rows: [
        ['A keyword', 'Itself last month', 'If something changed'],
        ['An ad', 'Another ad in the group', 'Which text fits better'],
        ['A keyword', 'Its Exp. CTR status', 'How you do against others'],
        ['Brand searches', 'Brand searches only', 'If rivals take clicks'],
      ],
      outro: [['Do not compare Search with Display, or your brand name with general words. People there are in a very different mood to click, so the gap says nothing about your ad.']],
    },
    {
      id: 'ctr-vs-conversion-rate',
      title: 'CTR vs conversion rate',
      intro: [['One is about the ad, the other about what happens after the click.']],
      head: ['Question', 'CTR', 'Conversion rate'],
      rows: [
        ['Formula', 'Clicks / impressions', 'Conversions / clicks'],
        ['It measures', 'The ad', 'The page and the offer'],
        ['Low? Check', 'Ad text, keywords', 'Page, price, tracking'],
      ],
    },
  ],
  how: {
    title: 'How does CTR work in Google Ads?',
    paragraphs: [
      [
        'You see CTR as a column for campaigns, ad groups, keywords and ads. Google also uses a relative of it: ',
        { label: 'expected clickthrough rate', href: G.qs },
        ', the likelihood that your ad will be clicked when shown. It is one of the three parts of ',
        { label: 'Quality Score', href: '/glossary/quality-score' },
        '.',
      ],
      [
        'The two are not the same number. Expected CTR is ',
        { label: 'a forecast with three levels: above average, average, below average', href: G.expected },
        '. Google takes out the effect of position and ad assets and compares you with other advertisers. So a CTR of 6% can still be "Below average" when others do better on that keyword.',
      ],
      [
        'Google itself warns about ads that only collect clicks. A more specific ad may ',
        { label: 'lower CTR but raise the conversion rate', href: G.improve },
        '. Its example is a shop for luxury shoes: "free bow tie with order" brings bargain hunters, "fine craftsmanship" brings people who look for quality.',
      ],
    ],
    bullets: [
      ['Your ad is shown: one impression.'],
      ['The person clicks or scrolls on.'],
      ['Google divides clicks by impressions for the period you chose.'],
      ['For Search keywords it also forecasts how likely the next click is.'],
      ['That forecast goes into your ad quality, together with relevance and the page.'],
    ],
  },
  mistakes: [
    {
      title: 'Choosing ads by CTR alone',
      body: ['As in the example, the louder ad can bring the wrong people. Put cost per order next to CTR and decide by that.'],
    },
    {
      title: 'Judging after a few clicks',
      body: ['3 clicks from 50 impressions is 6%, and with 1 click less it is 4%. Wait until each ad has at least a few hundred impressions and tens of clicks.'],
    },
    {
      title: 'Reading a drop as a bad ad',
      body: ['When a campaign reaches new searches or shows lower on the page, CTR falls although the ad is the same. Look at one keyword before you rewrite the text.'],
    },
    {
      title: 'Ignoring searches that never fit',
      body: [
        'Impressions on the wrong searches push CTR down. ',
        { label: 'Negative keywords', href: '/glossary/negative-keywords' },
        ' remove them, and CTR goes up without a new ad.',
      ],
    },
  ],
  steps: [
    {
      title: 'Start with the biggest keywords',
      body: ['Sort by impressions and add the columns "CTR" and "Exp. CTR". Look for a lot of impressions and "Below average".'],
    },
    {
      title: 'Read the real searches',
      body: [
        'Open the ',
        { label: 'search terms report', href: '/glossary/search-terms-report' },
        ' for these keywords. Exclude what you do not sell. If the rest are two different wishes, split the ad group.',
      ],
    },
    {
      title: 'Rewrite the first headlines',
      body: [
        'Say what the person searched for, add one real advantage and a clear next step. See ',
        { label: 'responsive search ads best practices', href: '/blog/responsive-search-ads-best-practices' },
        '.',
      ],
    },
    {
      title: 'Check orders, not only clicks',
      body: ['After two to four weeks compare CTR and cost per order before and after. Keep the change only if the second one is not worse.'],
    },
  ],
  faq: [
    { q: 'What is the CTR formula?', a: 'CTR = clicks / impressions x 100%. 250 clicks from 5,000 impressions is 5%.' },
    {
      q: 'Does a higher CTR lower my cost per click?',
      a: 'It can. Expected CTR is part of ad quality, and with better quality you may hold the same place with a lower bid. It is not a guarantee, because competitors also change.',
    },
    {
      q: 'Why did my CTR drop when I changed nothing?',
      a: 'Often the searches changed: more impressions on broader words, a lower position or a new competitor. Compare one keyword before and after.',
    },
    { q: 'Is CTR the same as expected CTR?', a: 'No. CTR is what already happened in your account. Expected CTR is a forecast in three levels, compared with other advertisers.' },
  ],
  bottomLine:
    'CTR shows whether your ad fits the search. Compare it only with similar searches, use it to find weak ads and wrong keywords, and let cost per order choose the winner.',
  related: ['conversion-rate', 'cost-per-click', 'quality-score', 'responsive-search-ads', 'search-terms-report'],
  sources: [
    { label: 'Google Ads Help: Clickthrough rate (CTR)', href: G.ctr },
    { label: 'Google Ads Help: About Quality Score for Search campaigns', href: G.qs },
    { label: 'Google Ads Help: 5 ways to use Quality Score', href: G.improve },
    { label: 'Search Ads 360 Help: Expected clickthrough rate', href: G.expected },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
