import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example is made up.
const G = {
  display: 'https://support.google.com/google-ads/answer/13063616',
  pmax: 'https://support.google.com/google-ads/answer/10725056',
};

const term: GlossaryTerm = {
  slug: 'asset-performance-rating',
  term: 'Asset performance rating',
  heading: 'What is the asset performance rating in Google Ads?',
  aliases: ['asset performance rating', 'Asset performance rating', 'asset performance ratings', 'asset performance label'],
  short: 'Best, Good, Low or Learning: how one asset performs against other assets of the same type',
  seoTitle: 'What Is the Asset Performance Rating in Google Ads?',
  description:
    'The asset performance rating labels each headline, image or video Best, Good, Low or Learning against assets of the same type. See what to do with each.',
  definition:
    'The asset performance rating is a label in Google Ads asset reports that compares each asset, such as a headline, description, image or video, with other assets of the same type: Best, Good, Low, Learning or Unrated. It tells you which assets to keep, add more like, or replace, but only relative to their own type.',
  takeaways: [
    'Compare only within one asset type.',
    'Learning: not enough traffic yet.',
    'Replace Low, add more like Best.',
  ],
  simple:
    'It is a class ranking, not an exam grade. A "Low" headline is weaker than your other headlines; it says nothing about your images.',
  rule: {
    title: 'What does each rating mean?',
    paragraphs: [
      [
        '"Best" is one of the best performing assets ',
        { label: 'relative to other assets of its type', href: G.display },
        '. "Good" performs well. "Low" is one of the lowest, and replacing it could help. "Learning" means there is not enough data yet. "Unrated" means there are too few assets to rank.',
      ],
      ['Next to each rating is a percentage: the share of impressions the asset received while it had that rating.'],
    ],
    example: [
      ['A made-up ad has 5 headlines: 2 rated Best, 2 Good and 1 Low.'],
      ['Keep the 4, replace the Low one with a new headline in the style of the Best ones, and wait for the new one to leave Learning before judging it.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 5 headlines, 2 Best, 2 Good and 1 Low; keep four and replace the Low headline with one like the Best',
  },
  share: 'Asset rating: Best, Good, Low, Learning',
  tables: [
    {
      id: 'rating-actions',
      title: 'What to do with each asset performance rating',
      intro: [["Google's guidance for each label."]],
      head: ['Rating', 'Means', 'Do'],
      rows: [
        ['Best', 'Among the best of its type', 'Add more like it'],
        ['Good', 'Performing well', 'Keep it, add more'],
        ['Low', 'Among the lowest of its type', 'Replace it'],
        ['Learning', 'Not enough data yet', 'Wait'],
        ['Unrated', 'Too few assets to rank', 'Add assets'],
      ],
    },
    {
      id: 'rating-vs-strength',
      title: 'Asset rating vs Ad Strength',
      intro: [['Two different signals in the same account.']],
      head: ['Point', 'Asset rating', 'Ad Strength'],
      rows: [
        ['Rates', 'One asset', 'The whole ad or asset group'],
        ['Based on', 'Performance vs same type', 'Variety and best practice'],
        ['When', 'After it gets traffic', 'While you build'],
      ],
      outro: [['See ', { label: 'Ad Strength', href: '/glossary/ad-strength' }, '.']],
    },
  ],
  how: {
    title: 'Where to find asset performance ratings',
    paragraphs: [
      [
        'Open Assets in the Campaigns menu. In the asset report you can filter by ',
        { label: 'performance rating (Best, Good, Low, Learning, Unrated)', href: G.display },
        ', by asset type and by pinned status. Compare by type: a "Low" image is not the same as a "Low" headline.',
      ],
      [
        'Performance Max has an ',
        { label: 'asset report', href: G.pmax },
        ' too, at asset, asset group and campaign level. From October 2026, AI-made text assets in English campaigns targeting the US appear in reporting only after higher impression thresholds.',
      ],
    ],
    bullets: [
      ['Open Campaigns, Assets.'],
      ['Filter by asset type.'],
      ['Replace Low assets once they have traffic.'],
      ['Add assets similar to the Best ones.'],
    ],
  },
  mistakes: [
    { title: 'Comparing across types', body: ['Ratings rank within one type only.'] },
    { title: 'Replacing Learning assets', body: ['They have not had enough traffic yet.'] },
    { title: 'Deleting all Low assets at once', body: ['Too few assets leaves nothing to rank: Unrated.'] },
  ],
  steps: [
    {
      title: 'Write better headlines',
      body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'],
    },
    {
      title: 'Refresh tired creative',
      body: ['See ', { label: 'creative fatigue', href: '/glossary/creative-fatigue' }, '.'],
    },
    {
      title: 'Check groups',
      body: ['See ', { label: 'asset group', href: '/glossary/asset-group' }, ' in Performance Max.'],
    },
  ],
  faq: [
    { q: 'What is the asset performance rating?', a: 'A label in asset reports that compares each asset with other assets of the same type: Best, Good, Low, Learning or Unrated.' },
    { q: 'What does Learning mean?', a: 'The asset has not had enough traffic to be ranked yet.' },
    { q: 'Should I remove every Low asset?', a: 'Replace Low assets once they have traffic, with new ones like your Best assets.' },
  ],
  bottomLine:
    'Read asset ratings within one type at a time. Replace Low assets that have traffic, add more like the Best ones, and leave Learning assets alone until they have data.',
  related: ['ad-strength', 'responsive-search-ads', 'asset-group', 'creative-fatigue', 'ad-assets'],
  sources: [
    { label: 'Google Ads Help: About asset reporting for Display ads and campaigns', href: G.display },
    { label: 'Google Ads Help: About asset reporting in Performance Max', href: G.pmax },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
