import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29.
const G = {
  about: 'https://support.google.com/google-ads/answer/7365594',
  bids: 'https://support.google.com/google-ads/answer/2732132',
};

const term: GlossaryTerm = {
  slug: 'targeting-vs-observation',
  term: 'Targeting vs Observation',
  heading: 'What is the Targeting vs Observation setting in Google Ads?',
  aliases: ['targeting vs observation', 'targeting and observation', 'observation setting', 'targeting setting', 'observation audiences'],
  short: 'The setting that decides whether an audience or placement limits who sees your ads (Targeting) or is only watched and bid on (Observation)',
  seoTitle: 'Targeting vs Observation in Google Ads Explained',
  description:
    'Targeting limits who sees your ads; Observation only watches. See when Google recommends each, what happens to reach, and how Observation lets you adjust bids without narrowing a campaign.',
  definition:
    'Targeting and Observation are two ways to add criteria like audiences, placements or topics to a Google Ads campaign or ad group. Targeting restricts the ads to people or content matching the criteria. Observation does not change who can see the ads; it shows how the criteria perform and lets you set custom bids. Google recommends Observation for all Search campaigns.',
  takeaways: [
    'Targeting narrows reach.',
    'Observation keeps reach and adds data.',
    'Observation is recommended for Search.',
  ],
  simple:
    'Targeting is a guest list: only these people get in. Observation is a name tag: everyone gets in, and you see how the tagged guests behave.',
  rule: {
    title: 'Does Observation change who sees the ads?',
    paragraphs: [
      [
        'No. With Observation ',
        { label: "the reach of your campaign or ad group isn't affected", href: G.about },
        '; you monitor how the selected audiences, placements or topics perform within your existing targeting.',
      ],
    ],
    example: [
      ['Add an in-market audience on Observation to a Search campaign.'],
      ['Everyone can still see the ads, and you see how that audience converts.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Targeting vs Observation: Targeting shows ads only to the selected audience, Observation shows ads to everyone and reports how the audience performs',
  },
  share: 'Targeting narrows, Observation watches',
  tables: [
    {
      id: 'targeting-vs-observation-compare',
      title: 'Targeting vs Observation',
      intro: [["From Google's article on these settings."]],
      head: ['Feature', 'Targeting', 'Observation'],
      rows: [
        ['Reach', 'Restricted to the criteria', 'Not affected'],
        ['Bids', 'Custom bids or adjustments', 'Custom bids or adjustments'],
        ['Recommended for', 'Display campaigns', 'Search campaigns, advanced Display'],
      ],
    },
    {
      id: 'observation-uses',
      title: 'What to do with Observation data',
      intro: [['Same article.']],
      head: ['Action', 'Why'],
      rows: [
        ['Bid adjustments', 'Bid up or down on criteria that differ'],
        ['New ad groups', 'Build targeting from criteria that work'],
        ['Monitor', 'See performance while the campaign runs'],
      ],
    },
  ],
  how: {
    title: 'How to choose',
    paragraphs: [
      ['Use Targeting when you want an ad group to show only to specific audiences or on specific content. In Display, an ad group with no targeting can run anywhere on the Display Network and YouTube within the campaign settings.'],
      [
        'Use Observation when you do not want to narrow reach. You can then use ',
        { label: 'bid adjustments', href: G.bids },
        ' on criteria that perform better or worse.',
      ],
    ],
    bullets: [
      ['Search: add audiences on Observation.'],
      ['Display: use Targeting to focus reach.'],
      ['Review observed audiences before adjusting bids.'],
    ],
  },
  mistakes: [
    { title: 'Targeting on Search by accident', body: ['It cuts reach to the audience only.'] },
    { title: 'No targeting in Display', body: ['Ads can run anywhere in the settings.'] },
    { title: 'Never using the data', body: ['Observation pays off when you act on it.'] },
  ],
  steps: [
    { title: 'Bid on segments', body: ['See ', { label: 'bid adjustments', href: '/glossary/bid-adjustments' }, '.'] },
    { title: 'What to observe', body: ['See ', { label: 'audience segments', href: '/glossary/audience-segments' }, '.'] },
    { title: 'Ready-made audiences', body: ['See ', { label: 'in-market audiences', href: '/glossary/in-market-audiences' }, '.'] },
  ],
  faq: [
    { q: 'Does Observation limit my reach?', a: 'No. It does not change who can see your ads or where they show.' },
    { q: 'Which should I use for Search campaigns?', a: 'Google recommends Observation for all Search campaigns.' },
    { q: 'Can I bid differently on observed audiences?', a: 'Yes. Observation lets you monitor and set custom bids for criteria without restricting reach.' },
  ],
  bottomLine:
    'Targeting decides who can see your ads; Observation only tells you how groups perform. Use Observation on Search, Targeting where you want to focus Display.',
  related: ['bid-adjustments', 'audience-segments', 'in-market-audiences', 'affinity-audiences', 'audience-manager'],
  sources: [
    { label: 'Google Ads Help: About Targeting and Observation settings', href: G.about },
    { label: 'Google Ads Help: About bid adjustments', href: G.bids },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
