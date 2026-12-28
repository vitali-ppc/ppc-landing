import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  cpm: 'https://support.google.com/google-ads/answer/6310',
  vcpm: 'https://support.google.com/google-ads/answer/3499086',
  impr: 'https://support.google.com/google-ads/answer/2630842',
  tcpm: 'https://support.google.com/google-ads/answer/9158634',
};

const term: GlossaryTerm = {
  slug: 'cpm',
  term: 'CPM',
  full: 'Cost per thousand impressions',
  heading: 'What is CPM in Google Ads?',
  aliases: ['CPM', 'cost per thousand impressions', 'cost-per-thousand impressions', 'cost per mille', 'vCPM', 'viewable CPM'],
  short: 'The price of 1,000 ad impressions, used for awareness bidding on Display and YouTube',
  seoTitle: 'What Is CPM in Google Ads? Formula and vCPM',
  description:
    'CPM is the cost of 1,000 ad impressions. See the formula, a worked example, how viewable CPM and Target CPM work in Google Ads, and when to use them.',
  definition:
    'CPM, cost per thousand impressions, is what you pay for 1,000 showings of your ad. In Google Ads it is both a metric (cost / impressions x 1,000) and a way to bid. Plain max. CPM is gone: Display uses viewable CPM, where you pay only for impressions that could be seen, and video uses Target CPM.',
  takeaways: [
    'CPM = cost / impressions x 1,000.',
    'Viewable CPM: pay only for viewable impressions.',
    'Not available for Search campaigns.',
  ],
  simple:
    'CPM is the price of a billboard per 1,000 people who drive past. You pay for being seen, not for anyone stopping at your shop.',
  rule: {
    title: 'How do you calculate CPM?',
    paragraphs: [
      ['CPM = total cost / impressions x 1,000. It tells you what reach costs, whichever way you bid.'],
      [
        'In Google Ads, CPM bidding is ',
        { label: 'a way to bid where you pay per one thousand views (impressions)', href: G.cpm },
        ' on the Google Display Network. Existing CPM bids were converted to viewable CPM.',
      ],
    ],
    example: [
      ['Made-up numbers: a Display campaign spends $1,500 and gets 250,000 impressions. CPM = $1,500 / 250,000 x 1,000 = $6.'],
      ["Google's own example of a viewable CPM bid: a flower shop sets an ad group vCPM of US$1.20, so every placement in that ad group bids US$1.20 per 1,000 viewable impressions."],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: $1,500 spend and 250,000 impressions give a CPM of $6, calculated as cost divided by impressions times 1,000',
  },
  share: 'CPM = cost / impressions x 1,000',
  tables: [
    {
      id: 'cpm-types',
      title: 'CPM bidding options in Google Ads',
      intro: [["From Google's pages on viewable CPM and Target CPM."]],
      head: ['Option', 'You pay for', 'Where'],
      rows: [
        ['Viewable CPM (vCPM)', '1,000 viewable impressions', 'Display Network only campaigns'],
        ['Target CPM (tCPM)', 'Average per 1,000 impressions', 'Video campaigns'],
        ['Max. CPM', 'No longer available', 'Converted to vCPM'],
      ],
    },
    {
      id: 'cpm-vs-cpc',
      title: 'Viewable CPM vs CPC bidding',
      intro: [["Google's comparison."]],
      head: ['Point', 'Viewable CPM', 'CPC'],
      rows: [
        ['Use when', 'Being seen matters more', 'Clicks matter more'],
        ['Bid', 'Max for 1,000 viewable impressions', 'Max for 1 click'],
        ['You pay for', 'Viewable impressions', 'Clicks'],
      ],
      outro: [['See ', { label: 'cost per click', href: '/glossary/cost-per-click' }, '.']],
    },
  ],
  how: {
    title: 'How viewable CPM works',
    paragraphs: [
      [
        'An ad counts as viewable when ',
        { label: '50 percent of your ad shows on screen for 1 second or longer', href: G.vcpm },
        ' for Display ads, or plays for 2 seconds or longer for video. To keep spend and traffic at the level of an old CPM campaign, your vCPM bid may need to be higher.',
      ],
      [
        'When CPC and vCPM ads compete for one Display placement, Google ',
        { label: 'compares them apples-to-apples', href: G.impr },
        ' by estimating how many clicks the CPC ad would get in 1,000 impressions. With Target CPM, Google tries to keep the average CPM ',
        { label: 'equal to or lower than the tCPM you set', href: G.tcpm },
        '.',
      ],
    ],
    bullets: [
      ['Use CPM bidding when reach is the goal.'],
      ['Check Viewable impr. and Avg. viewable CPM columns.'],
      ['For sales, prefer conversion bidding.'],
    ],
  },
  mistakes: [
    { title: 'Judging sales campaigns by CPM', body: ['A cheap CPM can bring no buyers.'] },
    { title: 'Copying the old CPM bid', body: ['vCPM bids often need to be higher.'] },
    { title: 'Expecting it on Search', body: ['vCPM is not available for Search campaigns.'] },
  ],
  steps: [
    { title: 'Know what counts as seen', body: ['See ', { label: 'viewability', href: '/glossary/viewability' }, '.'] },
    { title: 'Count real reach', body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'] },
    { title: 'Measure it', body: ['See ', { label: 'Active View', href: '/glossary/active-view' }, '.'] },
  ],
  faq: [
    { q: 'What does CPM stand for?', a: 'Cost per thousand impressions, from "mille", Latin for thousand.' },
    { q: 'How is CPM calculated?', a: 'Total cost divided by impressions, times 1,000.' },
    { q: 'Can I use CPM bidding on Search?', a: 'No. Viewable CPM is for Display Network campaigns and Target CPM for video.' },
  ],
  bottomLine:
    'CPM tells you what 1,000 impressions cost. Use viewable CPM or Target CPM when reach is the goal, and judge sales campaigns by conversions, not by a cheap CPM.',
  related: ['viewability', 'active-view', 'unique-reach', 'cost-per-click', 'bid-strategy'],
  sources: [
    { label: 'Google Ads Help: Cost-per-thousand impressions (CPM)', href: G.cpm },
    { label: 'Google Ads Help: Bid on viewable impressions using viewable CPM', href: G.vcpm },
    { label: 'Google Ads Help: About bidding on impressions', href: G.impr },
    { label: 'Google Ads Help: Target cost-per-thousand impressions (tCPM)', href: G.tcpm },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
