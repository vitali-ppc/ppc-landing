import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Merchant Center Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  pricing: 'https://support.google.com/merchants/answer/13798101',
  unified: 'https://support.google.com/merchants/answer/19029296',
};

const term: GlossaryTerm = {
  slug: 'price-competitiveness',
  term: 'Price competitiveness',
  heading: 'What is price competitiveness in Merchant Center?',
  aliases: ['price competitiveness', 'price competitiveness report', 'price benchmark', 'benchmark price', 'price gap'],
  short: 'How your product prices compare with the benchmark price for the same GTIN, shown in Merchant Center Analytics',
  seoTitle: 'What Is Price Competitiveness in Merchant Center?',
  description:
    'Price competitiveness compares your prices with a benchmark built from other sellers of the same GTIN. See what benchmark and price gap mean and how to read them.',
  definition:
    'Price competitiveness in Google Merchant Center shows how your product prices compare with a benchmark price. The benchmark is the average price that typically leads to more successful auctions, impressions, clicks or conversions, built from all retailers selling the same GTIN in Shopping ads and organic listings. It sits in the Pricing tab of Analytics.',
  takeaways: [
    'Benchmark = price that typically wins for the same GTIN.',
    'Price gap = how far your price is from it, in %.',
    'No valid GTIN, no benchmark.',
  ],
  simple:
    'It is like checking the price tags of the same item in other shops on the same street, then seeing whether yours is higher or lower.',
  rule: {
    title: 'What is the benchmark price?',
    paragraphs: [
      [
        'The benchmark is ',
        { label: 'the average price that typically leads to more successful ad auctions, impressions, clicks, or conversions', href: G.pricing },
        '. It uses prices from all retailers selling a product with the same GTIN in Shopping ads and organic listings.',
      ],
      ['Price gap is the percentage difference between your price and the benchmark.'],
    ],
    example: [
      ['Made-up numbers: your price is $55, the benchmark is $50. Price gap = ($55 − $50) / $50 = 10% above the benchmark.'],
      ['A similar product at $45 against a $50 benchmark is 10% below it.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: your price $55 against a $50 benchmark for the same GTIN gives a price gap of 10% above the benchmark',
  },
  share: 'Price competitiveness: your price vs the benchmark',
  tables: [
    {
      id: 'price-terms',
      title: 'What the Pricing tab shows',
      intro: [["Definitions from Google's Pricing article."]],
      head: ['Metric', 'Meaning'],
      rows: [
        ['Your price', 'The current price shoppers see on Google'],
        ['Benchmark', 'Average price that typically wins for the same GTIN'],
        ['Price gap', '% difference between your price and the benchmark'],
        ['Price distribution', 'How many products are higher, similar or lower'],
        ['Clicks', 'Clicks to your product pages in the last 28 days'],
      ],
    },
    {
      id: 'price-suggestions',
      title: 'Benchmarks vs sale price suggestions',
      intro: [['Two different tools on the same page.']],
      head: ['Point', 'Benchmarks', 'Sale price suggestions'],
      rows: [
        ['Needs a GTIN', 'Yes, a valid one', 'No, but it helps'],
        ['Needs purchase conversions', 'No', 'Yes, any channel'],
        ['Based on', 'Other sellers of the same GTIN', 'Your last 7 days and similar businesses'],
      ],
    },
  ],
  how: {
    title: 'How to read the report',
    paragraphs: [
      [
        'Go to Analytics, then Pricing. Since December 2026 the top of the page is ',
        { label: 'a scorecard titled "How prices affect clicks to your online store"', href: G.unified },
        '; the price competitiveness cards stay below it.',
      ],
      [
        'Cards show your prices against the benchmark, the split across brands and ',
        { label: 'your products with the highest price gap', href: G.pricing },
        '. Pricing data is for your own use: it cannot be resold or displayed publicly.',
      ],
    ],
    bullets: [
      ['Check that products have valid GTINs.'],
      ['Start with the highest price gaps.'],
      ['Compare the gap with clicks.'],
      ['Decide on margin, not on the gap alone.'],
    ],
  },
  mistakes: [
    { title: 'Matching every benchmark', body: ['A lower price can cost more margin than it brings in clicks.'] },
    { title: 'Missing GTINs', body: ['Products without a valid GTIN get no benchmark.'] },
    { title: 'Publishing the data', body: ['Google forbids showing pricing data publicly.'] },
  ],
  steps: [
    { title: 'Fix identifiers', body: ['See ', { label: 'GTIN', href: '/glossary/gtin' }, '.'] },
    { title: 'Know your floor', body: ['See ', { label: 'break-even ROAS', href: '/glossary/break-even-roas' }, '.'] },
    { title: 'Check the feed', body: ['See ', { label: 'Merchant Center diagnostics', href: '/glossary/merchant-center-diagnostics' }, '.'] },
  ],
  check: {
    page: 'check/merchant',
    covers:
      'The free Merchant Center check shows gaps in custom labels, titles and identifiers, and disapproved or limited products. It does not know your margins and does not change your feed.',
  },
  faq: [
    { q: 'Where is the price competitiveness report?', a: 'In Merchant Center, under Analytics, then the Pricing tab.' },
    { q: 'Why do some products have no benchmark?', a: 'A benchmark needs a valid GTIN, so products without one get no comparison.' },
    { q: 'Should I always price below the benchmark?', a: 'No. The benchmark is a guide; your margin decides how low you can go.' },
  ],
  bottomLine:
    'Price competitiveness shows where your prices sit against the benchmark for the same GTIN. Fix GTINs, start with the biggest gaps and decide price changes on margin.',
  related: ['merchant-center', 'gtin', 'shopping-ads', 'merchant-center-diagnostics', 'contribution-margin'],
  sources: [
    { label: 'Merchant Center Help: About Pricing in Merchant Center Analytics', href: G.pricing },
    { label: 'Merchant Center Help: Introducing the Unified Pricing View', href: G.unified },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
