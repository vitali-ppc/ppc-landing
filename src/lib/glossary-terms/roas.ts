import type { GlossaryTerm } from '../glossary-types';

const G = {
  metrics: 'https://support.google.com/google-ads/answer/6270625',
  convValue: 'https://support.google.com/google-ads/answer/13064207',
  troas: 'https://support.google.com/google-ads/answer/6268637',
  vbb: 'https://support.google.com/google-ads/answer/15099424',
  measuring: 'https://support.google.com/google-ads/answer/6268633',
  delay: 'https://support.google.com/google-ads/answer/6239119',
  valueRules: 'https://support.google.com/google-ads/answer/10518330',
  goals: 'https://support.google.com/google-ads/answer/4677036',
  roi: 'https://support.google.com/google-ads/answer/14090',
  roiCosts: 'https://support.google.com/google-ads/answer/1722066',
};

const term: GlossaryTerm = {
  slug: 'roas',
  term: 'ROAS',
  full: 'Return on ad spend',
  aliases: ['ROAS'],
  short: 'Conversion value divided by ad cost: how much revenue each dollar of Google Ads spend brings back',
  seoTitle: 'What Is ROAS in Google Ads? Formula and Example',
  description:
    'ROAS is conversion value divided by ad cost. See the formula, a worked example, where Google Ads shows it (Conv. value / cost) and how to read it correctly.',
  definition:
    'ROAS (return on ad spend) is the conversion value your ads bring in divided by what the ads cost, so $4,000 in sales from $1,000 of spend is a ROAS of 4, or 400%. Google Ads reports it in the "Conv. value / cost" column and uses it as the goal of the Target ROAS bid strategy.',
  simple:
    'ROAS is like checking a market stall at the end of the day: how many dollars of sales came back for each dollar you paid for the stall. If you paid $1,000 and sold $4,000, each dollar brought back four. Sales are not profit, though, so the stock you sold still has to be paid for.',
  takeaways: [
    'ROAS = conversion value / ad cost. Google Ads shows it as a ratio in the "Conv. value / cost" column; multiply by 100 to get the percent used for targets.',
    'ROAS is only as good as your conversion values: if every conversion carries the same default value, the number says little about real revenue.',
    'A high ROAS is not the same as profit. Compare it with the break-even ROAS your margin allows before you call a campaign good or bad.',
  ],
  rule: {
    title: 'How do you calculate ROAS?',
    paragraphs: [
      [
        'ROAS = conversion value / ad cost. Google Ads calls the result ',
        { label: 'conversion value per cost', href: G.metrics },
        ' and calculates it by dividing your total conversion value by the total cost of all ad interactions. The column shows a ratio such as 4.00. Google\'s own ',
        { label: 'Target ROAS help page', href: G.troas },
        ' tells you to multiply that metric by 100 to get a ROAS percent, which is the format you type into a bid strategy.',
      ],
      [
        'Conversion value is whatever you told Google Ads a conversion is worth: order revenue from your tag, a fixed value per lead, or a value you upload later. Ad cost is your Google Ads spend for the same campaigns and dates. ROAS ignores product cost, shipping and fees, so the number describes revenue efficiency, not profit.',
      ],
    ],
    example: [
      [
        'Example with round numbers: a store spends $1,000 on a Shopping campaign in a month and the campaign records $4,000 in conversion value. ROAS = $4,000 / $1,000 = 4. The "Conv. value / cost" column shows 4.00, and as a percent the ROAS is 400%.',
      ],
      [
        'Now add margin. If the store keeps 25% of every sale as gross profit, $4,000 in sales leaves $1,000 of gross profit, exactly the $1,000 the ads cost. In this example a 400% ROAS only breaks even; anything below it loses money on the ads. To get the break-even figure for your own margin, divide 1 by the margin, or use the ',
        { label: 'break-even ROAS calculator', href: '/tools/roas-calculator' },
        ', which turns your gross margin into break-even and target ROAS.',
      ],
    ],
  },
  diagram: {
    height: 430,
    alt: 'ROAS example: $4,000 in sales divided by $1,000 ad cost is 400%, and with a 25% margin the store only breaks even',
  },
  share: 'ROAS = conversion value / ad cost',
  tables: [
    {
      id: 'good-roas',
      title: 'What is a good ROAS?',
      intro: [
        [
          'A good ROAS is any ROAS above your break-even point, and that point depends on your margin. Break-even ROAS = 1 / gross margin. The table shows what the same 400% ROAS leaves after $1,000 of ad spend and $4,000 in sales.',
        ],
      ],
      head: ['Gross margin', 'Break-even ROAS', 'Left at 400% ROAS'],
      rows: [
        ['20%', '500%', '-$200'],
        ['25%', '400%', '$0'],
        ['30%', '333%', '+$200'],
        ['40%', '250%', '+$600'],
        ['50%', '200%', '+$1,000'],
      ],
      outro: [
        [
          'So 400% loses money for one store and earns well for another. Higher is not always better either: Google says a target that is ',
          { label: 'set too high may limit your traffic', href: G.troas },
          ', so watch total profit next to the ratio.',
        ],
      ],
    },
    {
      id: 'roas-vs-roi-cpa',
      title: 'How is ROAS different from ROI and CPA?',
      intro: [
        [
          'All three describe the same campaign from different sides. Here it spends $1,000, brings 40 orders worth $4,000, and the goods cost the store $3,000, so all costs together are $4,000.',
        ],
      ],
      head: ['Metric', 'What it tells you', 'This campaign'],
      rows: [
        ['ROAS', 'Sales per ad dollar: conversion value / ad cost', '400%'],
        ['ROI', 'Profit after all costs: (revenue - costs) / costs', '0%'],
        ['CPA', 'Price of one order: ad cost / conversions', '$25'],
      ],
      outro: [
        [
          'For physical products Google counts ',
          { label: 'both the goods and the ads as costs', href: G.roiCosts },
          ' in ROI, which is why a 400% ROAS can sit next to a 0% ROI. Use ROAS when orders differ in value, and ',
          { label: 'Target CPA', href: '/glossary/target-cpa' },
          ' when every conversion is worth about the same.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does ROAS work in Google Ads?',
    paragraphs: [
      [
        'Google Ads has no column literally named ROAS. The metric lives in the conversion columns as "Conv. value / cost", which Google\'s ',
        { label: 'conversion columns page', href: G.metrics },
        ' says estimates your return on investment. A second column, "All conv. value / cost", uses every conversion action, including the ones you do not bid on.',
      ],
      [
        'Because conversions are booked to the click date, recent days look weaker until late conversions arrive. Google calls this conversion delay and repeats the warning in its ',
        { label: 'tips on measuring Smart Bidding performance', href: G.measuring },
        '. ROAS is also what ',
        { label: 'value-based bidding', href: G.vbb },
        ' aims at: Maximize conversion value with or without a ',
        { label: 'Target ROAS', href: G.troas },
        '.',
      ],
    ],
    bullets: [
      [
        'Your conversion tracking records each conversion with a value: a different value per conversion from the tag, or the same default value for all of them (',
        { label: 'About conversion values', href: G.convValue },
        ').',
      ],
      [
        'Google Ads books the conversion and its value to the day of the ad click, not the day of the sale, so spend and value line up by click time (',
        { label: 'source', href: G.metrics },
        ').',
      ],
      [
        'Optional ',
        { label: 'conversion value rules', href: G.valueRules },
        ' multiply values for higher value customers, devices or locations before they are reported.',
      ],
      [
        'Google Ads adds up the values of actions counted in "Conversions" (set by your ',
        { label: 'account-default conversion goals', href: G.goals },
        ') into "Conv. value".',
      ],
      [
        'Google Ads divides total conversion value by the total cost of all ad interactions and shows the result as "Conv. value / cost", the ROAS ratio that bid strategies read too (',
        { label: 'source', href: G.metrics },
        ').',
      ],
    ],
  },
  mistakes: [
    {
      title: 'Treating ROAS as profit',
      body: [
        'ROAS counts revenue against ad cost and nothing else. Google defines ',
        { label: 'return on investment (ROI)', href: G.roi },
        ' separately, as the profit your ads made after subtracting your overall costs. A 300% ROAS can lose money for a store with thin margins and make money for one with wide margins, so set your goal from the break-even figure in the example above.',
      ],
    },
    {
      title: 'Reading ROAS from the last few days',
      body: [
        'Conversions are reported back to the click date, and some arrive days or weeks later. Google warns in its ',
        { label: 'measuring tips', href: G.measuring },
        ' that recent performance can look weaker because of conversion delay, so a "drop" in yesterday\'s ROAS is often just missing conversions. For real drops, see ',
        { label: 'why Google Ads ROAS drops suddenly', href: '/blog/google-ads-roas-dropped-suddenly' },
        '.',
      ],
    },
    {
      title: 'Same value for every conversion',
      body: [
        'If values are missing or default to $1.00, Google\'s ',
        { label: 'troubleshooting note', href: G.metrics },
        ' says to check that "Use different values for each conversion" is selected and that the value variable is mapped in your tag. With a flat value, ROAS mirrors conversion count, not revenue.',
      ],
    },
    {
      title: 'Mixing "Conv. value / cost" with "All conv. value / cost"',
      body: [
        'The two columns use different sets of conversion actions. Your bid strategy follows "Conversions", so compare targets with "Conv. value / cost"; the "All" version adds actions you chose not to bid on, so it can read higher than the number your bidding actually reaches.',
      ],
    },
  ],
  steps: [
    {
      title: 'Add the ROAS column',
      body: [
        'In the Campaigns table, open Columns, choose Modify columns, and add "Conv. value / cost" from the Conversions group, as the ',
        { label: 'Target ROAS help page', href: G.troas },
        ' describes. Multiply the figure by 100 to compare it with a percent target.',
      ],
    },
    {
      title: 'Check that real values are flowing',
      body: [
        'Open your purchase conversion action and confirm it uses different values for each conversion. Then compare "Conv. value" for a recent week with your store\'s actual sales for the same week; a large gap means the ROAS column is wrong before any campaign is.',
      ],
    },
    {
      title: 'Pick a date range that excludes conversion delay',
      body: [
        'Google suggests judging bid strategy results over at least 2 full conversion cycles, and a month gives a clearer view (',
        { label: 'source', href: G.measuring },
        '). Check how long your customers take to convert with the ',
        { label: 'conversion delay report', href: G.delay },
        ' and leave those last days out.',
      ],
    },
    {
      title: 'Set your break-even and target ROAS',
      body: [
        'Divide 1 by your gross margin to get break-even ROAS, add the profit you want on top, and write both numbers down per campaign. If you plan to bid to that number, read the ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        ' entry next, and ',
        { label: 'how to scale Google Ads without losing ROAS', href: '/blog/how-to-scale-google-ads-without-losing-roas' },
        ' when the goal is growth.',
      ],
    },
  ],
  faq: [
    {
      q: 'How do you calculate ROAS in Google Ads?',
      a: 'Divide total conversion value by total ad cost; Google Ads shows the result in the "Conv. value / cost" column. Multiply it by 100 for a percent, so 4.00 equals 400%.',
    },
    {
      q: 'What does a ROAS of 4 mean?',
      a: 'Every $1 of ad spend brought $4 in conversion value, the same as 400%. It is revenue, not profit: with a 25% margin a ROAS of 4 only covers the ads.',
    },
    {
      q: 'Is a higher ROAS always better?',
      a: 'No. Google says a target set too high may limit your traffic, so sales and total profit can fall while the ratio looks better.',
    },
  ],
  bottomLine:
    'ROAS tells you how much conversion value each ad dollar brings back, and Google Ads shows it as "Conv. value / cost". Make sure real values flow in, judge it over full conversion cycles, and compare it with the break-even ROAS your margin allows before you cut or scale a campaign.',
  related: ['target-roas', 'smart-bidding', 'target-cpa', 'performance-max', 'attribution-modeling'],
  sources: [
    { label: 'Google Ads Help: Understanding your conversion tracking data (Conv. value / cost)', href: G.metrics },
    { label: 'Google Ads Help: About conversion values', href: G.convValue },
    { label: 'Google Ads Help: About Target ROAS bidding', href: G.troas },
    { label: 'Google Ads Help: About Smart Bidding using value-based bidding', href: G.vbb },
    { label: 'Google Ads Help: Tips on measuring Smart Bidding performance', href: G.measuring },
    { label: 'Google Ads Help: Conversion delay report', href: G.delay },
    { label: 'Google Ads Help: About conversion value rules', href: G.valueRules },
    { label: 'Google Ads Help: About account-default conversion goals', href: G.goals },
    { label: 'Google Ads Help: Return on investment (ROI)', href: G.roi },
    { label: 'Google Ads Help: What counts as cost in ROI', href: G.roiCosts },
    { label: 'Kampaio: Break-even and Target ROAS calculator', href: 'https://www.kampaio.com/tools/roas-calculator' },
  ],
  updated: '2026-12-25',
};

export default term;
