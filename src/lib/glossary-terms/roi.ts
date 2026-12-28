import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  roi: 'https://support.google.com/google-ads/answer/1722066',
  conv: 'https://support.google.com/google-ads/answer/1722022',
};

const term: GlossaryTerm = {
  slug: 'roi',
  term: 'ROI',
  full: 'Return on investment',
  heading: 'What is ROI in Google Ads?',
  aliases: ['ROI', 'return on investment', 'Return on investment', 'advertising ROI'],
  short: 'Profit from advertising divided by what it cost, after product costs, not just ad spend',
  seoTitle: 'What Is ROI in Google Ads? Formula and Example',
  description:
    "ROI is profit divided by cost. See Google's formula and worked example, how ROI differs from ROAS, and how to measure ROI for sales and for leads.",
  definition:
    'ROI, return on investment, is the ratio of your net profit to your costs. Google calls it typically the most important measurement for an advertiser. Unlike ROAS, which divides revenue by ad spend only, ROI subtracts all costs, including the cost of the goods you sold, so it shows whether advertising really makes money.',
  takeaways: [
    'ROI = (revenue - costs) / costs.',
    'Costs include goods sold and ad spend.',
    'You need conversion tracking to measure it.',
  ],
  simple:
    'ROAS asks how much came back for each dollar of ads. ROI asks how much you kept after paying for the ads and the goods. Only ROI pays your rent.',
  rule: {
    title: 'How do you calculate ROI?',
    paragraphs: [
      [
        "Google's formula: ",
        { label: '(Revenue - Cost of goods sold) / Cost of goods sold', href: G.roi },
        ', where for physical products the cost of goods sold includes the manufacturing cost and your advertising costs.',
      ],
      ['For leads, the cost is just your advertising cost, and revenue is what a typical lead brings in.'],
    ],
    example: [
      ["Google's example: a product costs $100 to make and sells for $200. You sell 6: costs $600, sales $1,200. Google Ads costs $200, so total cost is $800."],
      ['ROI = ($1,200 - $800) / $800 = $400 / $800 = 50%. For every $1 spent you get $1.50 back.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: $1,200 sales minus $800 total cost ($600 goods plus $200 ads) is $400 profit, an ROI of 50%",
  },
  share: 'ROI = (revenue - all costs) / all costs',
  tables: [
    {
      id: 'roi-vs-roas',
      title: 'ROI vs ROAS',
      intro: [["Using Google's example: $1,200 sales, $600 goods, $200 ads."]],
      head: ['Point', 'ROI', 'ROAS'],
      rows: [
        ['Formula', '(Revenue - all costs) / all costs', 'Revenue / ad spend'],
        ['Example result', '50%', '$1,200 / $200 = 600%'],
        ['Includes product costs', 'Yes', 'No'],
      ],
      outro: [['See ', { label: 'ROAS', href: '/glossary/roas' }, '.']],
    },
    {
      id: 'roi-leads',
      title: 'ROI for a lead business',
      intro: [["Google's lead example: 1 sale in 10 leads, $20 typical sale."]],
      head: ['Step', 'Value'],
      rows: [
        ['Revenue per lead', '$20 / 10 = $2'],
        ['Cost per lead (CPA)', 'From Google Ads'],
        ['Profitable if', 'CPA is below $2'],
      ],
    },
  ],
  how: {
    title: 'How to measure ROI with Google Ads',
    paragraphs: [
      [
        'First measure conversions: purchases, signups, leads. Google Ads conversion tracking ',
        { label: 'helps track how many clicks lead to conversions', href: G.roi },
        ' and can show the profitability of a keyword or ad. Google lists ',
        { label: 'understanding your return on investment (ROI)', href: G.conv },
        ' as a reason to measure conversions.',
      ],
      [
        'The value of each conversion should be greater than what you spent to get it. Google\'s example: $10 on clicks for a sale worth $15 leaves $5. Use ROI to move budget toward campaigns that earn more.',
      ],
    ],
    bullets: [
      ['Track conversions and their values.'],
      ['Add product cost to get real profit.'],
      ['Compare ROI by campaign.'],
      ['Shift budget to higher-ROI campaigns.'],
    ],
  },
  mistakes: [
    { title: 'Treating ROAS as ROI', body: ['A 600% ROAS was only a 50% ROI here.'] },
    { title: 'Leaving out product costs', body: ['Profit looks bigger than it is.'] },
    { title: 'No conversion tracking', body: ['Without it ROI cannot be measured.'] },
  ],
  steps: [
    { title: 'Know your margin', body: ['See ', { label: 'contribution margin', href: '/glossary/contribution-margin' }, '.'] },
    { title: 'Bid on profit', body: ['See ', { label: 'POAS', href: '/glossary/poas' }, '.'] },
    { title: 'Find break-even', body: ['See ', { label: 'break-even ROAS', href: '/glossary/break-even-roas' }, '.'] },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check goes through your conversion actions: which ones are primary, whether they record, the counting setting, purchase values, enhanced conversions, the attribution model and auto-tagging.',
  },
  faq: [
    { q: 'What is a good ROI in Google Ads?', a: 'Any ROI above 0% means the ads earn more than they cost after product costs. Google calls it the most important measurement because it depends on your goals.' },
    { q: 'Is ROI the same as ROAS?', a: 'No. ROAS divides revenue by ad spend. ROI subtracts all costs, including goods sold.' },
    { q: 'How do I calculate ROI for leads?', a: 'Revenue per lead is the typical sale times the share of leads that buy. Compare it with what a lead costs.' },
  ],
  bottomLine:
    'ROI shows whether advertising really makes money after every cost. Track conversion values, add product costs, and move budget to the campaigns with the highest ROI.',
  related: ['roas', 'poas', 'contribution-margin', 'break-even-roas', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: About return on investment (ROI)', href: G.roi },
    { label: 'Google Ads Help: About conversion measurement', href: G.conv },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
