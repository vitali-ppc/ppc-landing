import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, 2026-12-25. "Understand your conversion tracking data", counting options,
// goals and Quality Score pages were read in full, the definition page only as a search excerpt.
const G = {
  def: 'https://support.google.com/google-ads/answer/2684489',
  metrics: 'https://support.google.com/google-ads/answer/6270625',
  counting: 'https://support.google.com/google-ads/answer/3438531',
  primary: 'https://support.google.com/google-ads/answer/11461796',
  qs: 'https://support.google.com/google-ads/answer/6167130',
};

const term: GlossaryTerm = {
  slug: 'conversion-rate',
  term: 'Conversion rate',
  heading: 'What is conversion rate?',
  inline: 'conversion rate',
  aliases: ['conversion rate', 'Conversion rate', 'conversion rates', 'Conversion rates', 'Conv. rate'],
  short: 'The share of ad clicks that end in an order or a lead',
  seoTitle: 'What Is Conversion Rate? Formula and Examples',
  description:
    'Conversion rate is conversions divided by clicks. See the formula, what rate your click price needs, and why the same clicks can show 3% or 20%.',
  definition:
    'Conversion rate is the share of ad clicks that lead to an action you want, such as an order, a call or a form. The formula is conversions divided by clicks: 30 orders from 1,000 clicks is a conversion rate of 3%. In Google Ads the column is called "Conv. rate".',
  takeaways: [
    'Conversion rate = conversions / clicks. It depends on what you count as a conversion.',
    'A good rate is one that makes an order cheap enough for your margin at your click price.',
    'Before you redesign the page, check that conversions are measured correctly and split the number by device.',
  ],
  simple:
    'A thousand people enter your shop and thirty leave with a bag. That is 3%. If you also count everyone who touched a jacket, the number looks much better, but the till has the same money in it.',
  rule: {
    title: 'How do you calculate conversion rate?',
    paragraphs: [
      [
        'Google divides ',
        { label: '"Conversions" by the eligible interactions, for example ad clicks or video ad views', href: G.metrics },
        '. For Search and Shopping that means clicks.',
      ],
      [
        'The rate connects two other numbers: cost per order = CPC / conversion rate. If the rate doubles, an order costs half as much at the same click price.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a shop gets 1,000 clicks and 30 orders, so the conversion rate is 30 / 1,000 = 3%. On computers it is 20 orders from 400 clicks, 5%. On phones it is 10 orders from 600 clicks, 1.7%.',
      ],
      [
        'The average of 3% describes nobody. Phones bring more than half of the clicks and a third of the orders. If the phone rate rose to 3%, the shop would get 18 orders there instead of 10, for the same ad money. So the first job is the phone checkout, not the ads.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Conversion rate example: 1,000 clicks and 30 orders make 3%. Computers have 400 clicks, 20 orders and 5%, phones 600 clicks, 10 orders and 1.7%',
  },
  share: 'Conversion rate = conversions / clicks',
  tables: [
    {
      id: 'good-conversion-rate',
      title: 'What is a good conversion rate?',
      intro: [['It depends on your click price and margin, not on an average from another industry. This table shows what one order costs when a click costs $1.']],
      head: ['Conversion rate', 'Clicks per order', 'Cost per order'],
      rows: [
        ['1%', '100', '$100'],
        ['2%', '50', '$50'],
        ['3%', '33', '$33'],
        ['5%', '20', '$20'],
        ['10%', '10', '$10'],
      ],
      outro: [['If you keep $40 per order before ads, 2% loses money here and 3% earns it. With a click at $2, all costs in the last column double.']],
    },
    {
      id: 'what-you-count',
      title: 'Why can the same clicks show 3% or 20%?',
      intro: [['Same shop, same 1,000 clicks. Only the list of counted actions changes.']],
      head: ['You count', 'Conversions', 'Conversion rate'],
      rows: [
        ['Orders only', '30', '3%'],
        ['+ 120 add to cart', '150', '15%'],
        ['+ 50 newsletter signups', '200', '20%'],
      ],
      outro: [
        [
          'This is why you cannot compare your rate with somebody else\'s. The "Conversions" column contains only ',
          { label: 'your primary conversion actions', href: G.primary },
          ', and every account chooses its own. More about the small steps: ',
          { label: 'micro conversions', href: '/glossary/micro-conversions' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does conversion rate work in Google Ads?',
    paragraphs: [
      [
        'The column needs working ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        '. Without it the rate is zero, no matter how much you sell. "Conv. rate" uses the "Conversions" column. "All conv. rate" also includes secondary actions, so it is usually higher.',
      ],
      [
        'The rate can even be above 100%. Google explains that this happens when ',
        { label: 'you track more than one action or count "Every" conversion', href: G.def },
        ', because one click can then bring several. Google recommends ',
        { label: '"Every" for sales and "One" for leads', href: G.metrics },
        '.',
      ],
      [
        'Google also suggests using conversion rate ',
        { label: 'as a sign of how good your landing page is', href: G.qs },
        '. It does not change your Quality Score status, but it shows whether people find what the ad promised.',
      ],
    ],
    bullets: [
      ['A person clicks your ad.'],
      ['The page opens and your tag waits for an action.'],
      ['The person orders, now or days later.'],
      ['Google adds the conversion to the day of the click.'],
      ['The report divides conversions by clicks for the days you chose.'],
    ],
  },
  mistakes: [
    {
      title: 'Judging yesterday',
      body: ['Clicks are there at once, orders can come days later and are added to the day of the click. The last few days always look worse than they are.'],
    },
    {
      title: 'Redesigning the page when the tag is broken',
      body: [
        'A sudden drop to almost zero is more often a tracking problem than a page problem. Compare orders in your shop with Google Ads first. Help: ',
        { label: 'Google Ads conversion tracking not working', href: '/blog/google-ads-conversion-tracking-not-working' },
        '.',
      ],
    },
    {
      title: 'Raising the rate by losing buyers',
      body: ['If you show ads only to people who know your brand, the rate goes up and total orders go down. Watch the number of orders next to the percent.'],
    },
    {
      title: 'Trusting small numbers',
      body: ['2 orders from 40 clicks is 5%, and 1 order is 2.5%. With so few clicks one person changes everything. Wait for a few hundred clicks per group.'],
    },
  ],
  steps: [
    { title: 'Check what is counted', body: ['Open Goals, then Conversions. Only real results, orders or leads, should be primary.'] },
    { title: 'Compare with your shop', body: ['Take one full month that ended at least two weeks ago. If Google Ads and your shop differ a lot, repair tracking first.'] },
    {
      title: 'Split the number',
      body: ['Look at device, campaign and landing page one after another. Find the group with many clicks and a low rate: this is where a change brings most.'],
    },
    {
      title: 'Change one thing on that page',
      body: [
        'Speed, price, delivery cost or a shorter form. Ideas: ',
        { label: 'landing page optimization for Google Ads', href: '/blog/landing-page-optimization-for-google-ads' },
        '.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check looks at what your conversion rate is built on: whether purchases record, whether they send real values, which actions are primary and how they are counted. It does not rate your landing page.',
  },
  faq: [
    { q: 'What is the conversion rate formula?', a: 'Conversion rate = conversions / clicks x 100%. 30 orders from 1,000 clicks is 3%.' },
    { q: 'Can a conversion rate be higher than 100%?', a: 'Yes. If you count several actions or every repeat of an action, one click can bring more than one conversion.' },
    {
      q: 'Why is my conversion rate in Google Ads different from my shop?',
      a: 'Your shop usually divides orders by all visits from all sources. Google Ads divides only its own conversions by ad clicks.',
    },
    {
      q: 'Does conversion rate change my Quality Score?',
      a: 'Not directly. Google calls it a useful sign of a good landing page, but says it does not change the status.',
    },
  ],
  bottomLine:
    'Conversion rate is only as honest as the list of actions behind it. Count real results, split the number by device and page, and judge it by what an order costs you, not by an industry average.',
  related: ['conversion-tracking', 'landing-page', 'cost-per-click', 'click-through-rate', 'micro-conversions'],
  sources: [
    { label: 'Google Ads Help: Conversion rate', href: G.def },
    { label: 'Google Ads Help: Understand your conversion tracking data', href: G.metrics },
    { label: 'Google Ads Help: About conversion counting options', href: G.counting },
    { label: 'Google Ads Help: About primary and secondary conversion actions', href: G.primary },
    { label: 'Google Ads Help: 5 ways to use Quality Score', href: G.qs },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
