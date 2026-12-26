import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  demo: 'https://support.google.com/google-ads/answer/2580383',
  add: 'https://support.google.com/google-ads/answer/2580282',
  adj: 'https://support.google.com/google-ads/answer/2732132',
};

const term: GlossaryTerm = {
  slug: 'demographic-targeting',
  term: 'Demographic targeting',
  heading: 'What is demographic targeting in Google Ads?',
  aliases: ['demographic targeting', 'demographics targeting', 'age targeting', 'gender targeting', 'household income targeting'],
  short: 'Narrowing who sees your ads by age, gender, parental status or household income',
  seoTitle: 'What Is Demographic Targeting in Google Ads?',
  description:
    'Demographic targeting narrows your ads by age, gender, parental status or household income. See the options by campaign type and why "Unknown" matters.',
  definition:
    'Demographic targeting in Google Ads lets you reach people likely to be in a chosen age range, gender, parental status or household income group. It narrows your audience: people outside the chosen groups do not see your ads. Google estimates these groups, so some people are "Unknown", and that group is selected by default.',
  takeaways: [
    'Four options: age, gender, parental status and household income (in some countries).',
    'It narrows, it does not expand. Each group you remove makes the audience smaller.',
    '"Unknown" is on by default. Excluding it can hide your ads from many people you want.',
  ],
  simple:
    'Demographic targeting is a door with a guest list by age and other groups. Google does not know everyone\'s age, so it keeps an "Unknown" door open unless you close it.',
  rule: {
    title: 'What is the "Unknown" group?',
    paragraphs: [
      [
        '"Unknown" means ',
        { label: 'people whose age, gender, parental status or income Google has not identified', href: G.demo },
        '. It is selected by default because it reaches a much wider audience.',
      ],
      [
        'Some Display Network sites ',
        { label: 'opt out of demographic targeting', href: G.demo },
        '. Ads only show there if "Unknown" stays selected.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a fitness studio for women targets "Female". It also excludes "Unknown" and reach drops sharply.',
      ],
      [
        'Better: keep "Unknown" on and exclude only "Male". Women Google could not identify still see the ad. This is the case Google itself gives as an example.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Demographic targeting example: a women\'s fitness studio excludes Male and keeps Female and Unknown, instead of excluding Unknown and losing reach',
  },
  share: 'Demographic targeting: age, gender, parent, income',
  tables: [
    {
      id: 'demographic-options',
      title: 'Which demographic groups can you pick?',
      intro: [['From Google\'s demographic targeting page.']],
      head: ['Group', 'Options', 'Note'],
      rows: [
        ['Age', '18-24 to 65+', 'Plus Unknown'],
        ['Gender', 'Female, Male', 'Plus Unknown'],
        ['Parental status', 'Parent, Not a parent', 'Not in Search, PMax'],
        ['Household income', 'Top 10% to Lower 50%', 'In some countries only'],
      ],
      outro: [
        [
          'Advertisers ',
          { label: 'cannot target ads only to children under 13 or only to teens under 18', href: G.demo },
          '.',
        ],
      ],
    },
    {
      id: 'demographic-three-ways',
      title: 'Three ways to use demographics',
      intro: [['Google lists target, exclude and bid.']],
      head: ['Way', 'Effect', 'Best for'],
      rows: [
        ['Target', 'Only chosen groups', 'Clear audience'],
        ['Exclude', 'Remove a group', 'One group never buys'],
        ['Bid adjustment', 'Pay more or less', 'Keep reach, shift money'],
      ],
      outro: [
        [
          'Smart Bidding ignores most ',
          { label: 'bid adjustments', href: '/glossary/bid-adjustments' },
          ', so on those campaigns excluding is the lever that still works.',
        ],
      ],
    },
  ],
  how: {
    title: 'How does Google know demographics?',
    paragraphs: [
      [
        'For signed-in people, Google ',
        { label: 'may use demographics from their Google Account settings', href: G.demo },
        '. People can edit this in My Ad Center.',
      ],
      [
        'Otherwise Google ',
        { label: 'estimates it from activity', href: G.demo },
        ' on Google properties and Display Network sites, for example using a cookie. On non-Google sites the estimate rests mainly on activity on third-party sites and apps.',
      ],
      [
        'Google cannot estimate demographics for everyone, so ',
        { label: 'each extra narrow group you pick means a smaller audience', href: G.demo },
        '.',
      ],
    ],
    bullets: [
      ['Open the campaign or ad group audience settings.'],
      ['Pick the age, gender, parental or income groups.'],
      ['Leave "Unknown" on unless you are sure.'],
      ['Or keep all groups and exclude only the wrong one.'],
      ['Check the demographics report after a few weeks.'],
    ],
  },
  mistakes: [
    { title: 'Excluding "Unknown"', body: ['It can block a large share of people you want to reach.'] },
    { title: 'Stacking narrow groups', body: ['Every extra group shrinks the audience further.'] },
    { title: 'Guessing instead of looking', body: ['Read the demographics report before you exclude anyone.'] },
    { title: 'Treating it as exact', body: ['Groups are estimates, not verified facts about each person.'] },
  ],
  steps: [
    { title: 'Read the report first', body: ['See which groups convert before you change anything.'] },
    { title: 'Exclude, do not narrow', body: ['Removing one bad group keeps more reach than picking one good one.'] },
    { title: 'Keep "Unknown"', body: ['Unless your offer is legally limited to a group.'] },
    { title: 'Recheck monthly', body: ['Audiences change, and so does what Google can estimate.'] },
  ],
  faq: [
    { q: 'What is demographic targeting?', a: 'Reaching people likely to be in a chosen age range, gender, parental status or household income group.' },
    { q: 'What does "Unknown" mean in demographics?', a: 'People whose demographics Google has not identified. It is selected by default because it reaches a much wider audience.' },
    { q: 'Is household income available everywhere?', a: 'No. Google lists it for a set of countries, including the United States, Canada, Australia and Japan.' },
    { q: 'Can I target only teenagers?', a: 'No. Advertisers cannot target ads only to children under 13 or only to teens under 18.' },
  ],
  bottomLine:
    'Demographic targeting is a filter, and every filter costs reach. Look at the demographics report first, exclude only groups that clearly do not buy, and keep "Unknown" switched on.',
  related: ['in-market-audiences', 'customer-match', 'bid-adjustments', 'contextual-targeting'],
  sources: [
    { label: 'Google Ads Help: About demographic targeting', href: G.demo },
    { label: 'Google Ads Help: Add demographic targeting to an ad group', href: G.add },
    { label: 'Google Ads Help: About bid adjustments', href: G.adj },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
