import type { GlossaryTerm } from '../glossary-types';

// Facts checked on 2026-12-25 against the Google pages below.
const G = {
  models: 'https://support.google.com/google-ads/answer/6259715',
  dda: 'https://support.google.com/google-ads/answer/6394265',
  reports: 'https://support.google.com/google-ads/answer/1722023',
  windows: 'https://support.google.com/google-ads/answer/3123169',
};

const term: GlossaryTerm = {
  slug: 'attribution-modeling',
  term: 'Attribution modeling',
  inline: 'attribution modeling',
  heading: 'What is attribution modeling?',
  aliases: ['attribution model', 'Attribution model', 'data-driven attribution', 'Data-driven attribution'],
  short: 'The rule that splits credit for one sale between the ads a customer clicked: last click or data-driven',
  seoTitle: 'What Is Attribution Modeling in Google Ads?',
  description:
    'Attribution modeling decides which ad gets credit for a sale. Google Ads keeps two models: data-driven and last click. Example, settings and what to check.',
  definition:
    'Attribution modeling is the rule that decides how much credit each ad interaction gets when a customer clicks several ads before buying. Google Ads offers two models today: data-driven, the default for most conversion actions, which splits credit using your own account data, and last click, which gives all credit to the final ad.',
  takeaways: [
    'Google Ads has two models left: data-driven and last click. First click, linear, time decay and position-based are no longer supported.',
    'The model changes more than the report. Any bid strategy that uses the "Conversions" column bids on the credited numbers.',
    'Data-driven works at any volume, but Google recommends at least 200 conversions and 2,000 ad interactions in 30 days for the best result.',
  ],
  simple:
    'Think of a goal in football. Last click writes only the scorer on the board. Data-driven attribution also looks at the passes, compares attacks that ended in a goal with attacks that did not, and gives part of the credit to the player whose pass made the difference.',
  rule: {
    title: 'Which attribution models does Google Ads have?',
    paragraphs: [
      [
        'Two. ',
        { label: 'Last click', href: G.models },
        ' gives 100% of the credit to the last clicked ad and its keyword. ',
        { label: 'Data-driven', href: G.dda },
        " gives each interaction a share based on your account's own data. The four older models (first click, linear, time decay and position-based) are gone, and conversion actions that used them were moved to data-driven attribution.",
      ],
      [
        'There is no fixed formula to compute data-driven credit by hand. Google compares the paths of customers who converted with the paths of those who did not, and gives more credit to the steps that raise the chance of a conversion. Whatever the split, the shares of one conversion add up to 1, which is why you see decimals such as 0.4 in your reports.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a customer clicks an ad for "standing desk", two days later one for "standing desk oak", and buys a $600 desk after clicking your brand ad.',
      ],
      [
        'Last click reports 1 conversion and $600 for the brand campaign and nothing for the other two. Suppose data-driven attribution gives 0.4 to the first click, 0.35 to the second and 0.25 to the brand ad. The generic campaigns now show 0.4 x $600 = $240 and 0.35 x $600 = $210, the brand campaign $150. The sum is still $600.',
      ],
      [
        'If you had judged by last click, you might have paused "standing desk" as a campaign that never sells, and lost the customers it brings to the brand search later.',
      ],
    ],
  },
  diagram: {
    height: 410,
    alt: 'Attribution models compared on one $600 sale with three ad clicks: last click gives $600 to the brand ad, data-driven splits it into $240, $210 and $150',
  },
  share: 'Which ad gets the credit for a sale?',
  tables: [
    {
      id: 'last-click-vs-data-driven',
      title: 'Data-driven or last click: what is the difference?',
      intro: [
        [
          'These are the only two models left in Google Ads, so the choice comes down to one table.',
        ],
      ],
      head: ['What you compare', 'Data-driven', 'Last click'],
      rows: [
        ['Who gets credit', 'Each click or video view that helped', 'Only the final click'],
        ['How it decides', 'From your own account data', 'Fixed rule'],
        ['Data it needs', 'Works at any volume, best from 200 conversions in 30 days', 'None'],
        ['Status', 'Default for most actions', 'You switch to it yourself'],
        ['Fits when', 'People click several ads before buying', 'Almost everyone buys after one click'],
      ],
      outro: [
        [
          'Not sure which one describes your customers? Open ',
          { label: 'the attribution reports', href: G.reports },
          ' and look at how many interactions come before a conversion.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does attribution work in Google Ads?',
    paragraphs: [
      [
        'You set the model for each conversion action, not for the whole account. It ',
        { label: 'affects the "Conversions" and "All conversions" columns', href: G.models },
        ' and every bid strategy that uses them, such as ',
        { label: 'Target CPA', href: '/glossary/target-cpa' },
        ' or ',
        { label: 'Target ROAS', href: '/glossary/target-roas' },
        '. A change applies only from that day forward and does not rewrite past data.',
      ],
      [
        'Data-driven attribution looks at ',
        { label: 'clicks and video engagements', href: G.dda },
        ' on Search (including Shopping), YouTube, Display and Demand Gen ads. It sees only your Google ads. A newsletter, a post on Instagram or a friend who recommended you is outside its view, so Google Ads numbers will never match a report that counts all channels.',
      ],
      [
        'Before you argue about models, find out whether the question matters for you. The ',
        { label: 'attribution reports', href: G.reports },
        ' include "Path metrics", which shows how many days and interactions pass before a conversion, and "Assisted conversions", which shows which campaigns helped without being the last step. If nearly all your paths have one interaction, both models give almost the same answer. If half of them have three or more, the choice of model changes which campaigns look profitable.',
      ],
    ],
    bullets: [
      ['A person clicks or engages with several of your ads on the way to a purchase.'],
      [
        'The purchase happens inside the ',
        { label: 'conversion window', href: G.windows },
        ', 30 days after a click by default, and is recorded by your ',
        { label: 'conversion tracking', href: '/glossary/conversion-tracking' },
        '.',
      ],
      ['The model of that conversion action splits the credit between the interactions.'],
      ['Reports show the shares per campaign, ad group and keyword.'],
      ['Smart Bidding reads the same shares and bids more where the credit goes.'],
    ],
  },
  mistakes: [
    {
      title: 'Judging early clicks by last click',
      body: [
        'Generic keywords and video usually start the path, brand keywords finish it. Last click makes the start look useless. Before cutting such a campaign, open the ',
        { label: 'Model comparison report', href: G.models },
        ' and see how its cost per conversion changes under data-driven attribution.',
      ],
    },
    {
      title: 'Switching the model and leaving targets untouched',
      body: [
        'After a switch, credit moves between campaigns. A brand campaign may lose conversions on paper while a generic one gains them. Keep the old Target CPA or Target ROAS and bidding reacts to a change that happened only in accounting. Google publishes ',
        { label: 'guidance on adjusting bids after a switch', href: G.models },
        '.',
      ],
    },
    {
      title: 'Expecting it to prove that ads caused the sale',
      body: [
        'Attribution divides credit between ads that were clicked. It does not tell you whether the customer would have bought anyway. For that question you need an experiment, see ',
        { label: 'incrementality testing', href: '/blog/incrementality-testing-google-ads' },
        '.',
      ],
    },
    {
      title: 'Comparing Google Ads with GA4 to the last digit',
      body: [
        'The two tools can give credit to different channels: Google Ads only to its own ads, Analytics also to organic and other paid sources. Different totals are normal, a sudden change in the gap is the signal to look into.',
      ],
    },
  ],
  steps: [
    {
      title: 'See which model you use',
      body: [
        'Open Goals, then Summary, select a conversion action, then Edit settings and Attribution model. Do it for every primary action, because each one has its own setting.',
      ],
    },
    {
      title: 'Compare the two models on your data',
      body: [
        'Go to Goals, then Attribution, then ',
        { label: 'Model comparison', href: G.models },
        '. Put "Last click" next to "Data-driven", choose Campaigns as the dimension and look at Cost / conv. or Conv. value / cost.',
      ],
    },
    {
      title: 'Choose, and write down why',
      body: [
        'Data-driven is the default and fits most accounts. Last click is a fair choice when almost every customer buys after a single click, and Google notes that the two ',
        { label: 'can then give the same result', href: G.dda },
        '.',
      ],
    },
    {
      title: 'Check the effect with the "current model" columns',
      body: [
        'After a change, add columns such as "Conversions (current model)" from the Attribution group. They show how past data would look under the new model, so you can set new targets on comparable numbers. Our ',
        { label: 'guide to Google Ads attribution models', href: '/blog/google-ads-attribution-models-guide' },
        ' walks through the choice.',
      ],
    },
  ],
  check: {
    page: 'check/conversions',
    covers:
      'The free conversion check lists the attribution model of your primary conversion actions and flags models Google no longer supports and actions left on last click.',
  },
  faq: [
    {
      q: 'What is the default attribution model in Google Ads?',
      a: 'Data-driven attribution is the default for most conversion actions. Last click is the only other model you can choose.',
    },
    {
      q: 'How many conversions do you need for data-driven attribution?',
      a: 'There is no minimum. Google recommends at least 200 conversions and 2,000 ad interactions in supported networks within 30 days, because more data makes the split more precise.',
    },
    {
      q: 'What happened to first click, linear, time decay and position-based attribution?',
      a: 'Google no longer supports them. Conversion actions that used them were upgraded to data-driven attribution, and you can switch to last click if you prefer.',
    },
    {
      q: 'Does the attribution model affect bidding?',
      a: 'Yes. Any bid strategy that uses the "Conversions" column, such as Target CPA or Target ROAS, optimizes on the credit the model assigns.',
    },
    {
      q: 'Where do I change the attribution model in Google Ads?',
      a: 'Open Goals, then Summary, select the conversion action, choose Edit settings and then Attribution model. The change applies to new conversions only.',
    },
  ],
  bottomLine:
    'Attribution modeling answers "which ad gets the credit", and in Google Ads the choice is between data-driven and last click. Check the model of each primary action, compare both before pausing campaigns that start the journey, and adjust targets when you switch.',
  related: ['conversion-tracking', 'gclid', 'demand-gen', 'target-roas', 'ga4'],
  sources: [
    { label: 'Google Ads Help: About attribution models', href: G.models },
    { label: 'Google Ads Help: About data-driven attribution', href: G.dda },
    { label: 'Google Ads Help: About attribution reports', href: G.reports },
    { label: 'Google Ads Help: About conversion windows', href: G.windows },
  ],
  published: '2026-12-25',
  updated: '2026-12-25',
};

export default term;
