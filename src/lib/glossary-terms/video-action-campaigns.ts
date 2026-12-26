import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  upgrade: 'https://support.google.com/google-ads/answer/15110871',
  dg: 'https://support.google.com/google-ads/answer/13695777',
};

const term: GlossaryTerm = {
  slug: 'video-action-campaigns',
  term: 'Video action campaigns',
  heading: 'What are video action campaigns in Google Ads?',
  aliases: ['video action campaigns', 'video action campaign', 'VAC', 'video conversion campaigns', 'Drive conversions video campaign'],
  short: 'Google Ads Video campaigns built to drive conversions, now replaced by Demand Gen',
  seoTitle: 'What Are Video Action Campaigns? (Now Demand Gen)',
  description:
    'Video action campaigns were conversion-focused YouTube campaigns. Google replaced them with Demand Gen. See the timeline and what changed in the upgrade.',
  definition:
    'Video action campaigns (VAC), also called video conversion campaigns, were Google Ads Video campaigns with the Drive conversions subtype, built to get actions such as purchases or leads from YouTube. Google replaced them with Demand Gen: new ones could not be created from April 2025, and the last campaigns were upgraded automatically by April 2026.',
  takeaways: [
    'VAC = Video campaign with the Drive conversions subtype.',
    'No new VAC since April 2025; final upgrades by April 2026.',
    'Demand Gen adds Discover, Gmail, the Display Network and image ads.',
  ],
  simple:
    'A video action campaign was a YouTube ad built to make people act, not just watch. Google has folded it into Demand Gen, which does the same job on more Google surfaces.',
  rule: {
    title: 'What happened to video action campaigns?',
    paragraphs: [
      [
        'Google says ',
        { label: 'Demand Gen is replacing Video Action Campaigns', href: G.upgrade },
        '. On average, advertisers running video ads in Demand Gen saw similar conversions at a similar cost per action (Google internal data, July 2024).',
      ],
      [
        'Campaigns that could not upgrade cleanly were handled by Google: the original VAC deleted, compatible settings and assets carried over, and the new Demand Gen campaign paused for your review.',
      ],
    ],
    example: [
      ['Google\'s timeline: April 2025, no new video action campaigns. July 2025, automatic upgrades start.'],
      ['December 2025, end dates past January 31, 2026 blocked. April 2026, the final campaigns upgraded to Demand Gen.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Video action campaigns timeline from Google: no new VAC from April 2025, automatic upgrades from July 2025, final campaigns moved to Demand Gen by April 2026',
  },
  share: 'Video action campaigns: now Demand Gen',
  tables: [
    {
      id: 'vac-vs-dg',
      title: 'Video action campaigns vs Demand Gen',
      intro: [['From Google\'s feature comparison.']],
      head: ['Feature', 'Video action campaigns', 'Demand Gen'],
      rows: [
        ['Inventory', 'YouTube, Google video partners', 'Adds Discover, Gmail, Display Network'],
        ['Ad formats', 'Video', 'Video, image, carousel'],
        ['Maximize clicks', 'No', 'Yes'],
        ['Lookalike segments', 'No', 'Yes'],
        ['Shared budgets', 'Yes', 'No'],
      ],
      outro: [['Demand Gen got channel controls for all its surfaces in March 2025.']],
    },
    {
      id: 'vac-timeline',
      title: 'Upgrade timeline',
      intro: [['Dates from Google\'s upgrade page.']],
      head: ['Date', 'What happened', 'Your action'],
      rows: [
        ['April 2025', 'New VAC creation removed', 'Build in Demand Gen'],
        ['July 2025', 'Automatic upgrades begin', 'Review upgraded campaigns'],
        ['April 2026', 'Final campaigns upgraded', 'Unpause paused campaigns'],
      ],
      outro: [['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, ' for how the new campaigns work.']],
    },
  ],
  how: {
    title: 'How to move from video action campaigns to Demand Gen',
    paragraphs: [
      [
        'Google offered a copy and paste tool and a migration tool. The migration tool ',
        { label: 'disables your previous Video Action Campaigns but they remain visible for reporting', href: G.upgrade },
        '. Copy and paste asks for a logo and business name, which VAC did not have.',
      ],
      [
        'Shared budgets do not exist in Demand Gen, so an upgraded campaign that kept one can show a misconfigured bid strategy.',
      ],
      [
        'Demand Gen now runs on ',
        { label: 'YouTube, Shorts, Discover, Gmail, Maps and the Display Network', href: G.dg },
        '. Google asks to let a new campaign ramp at least 2 weeks or 50 conversions before major changes.',
      ],
    ],
    bullets: [
      ['Find old VAC: Campaign type Video, subtype Drive conversions.'],
      ['Check upgraded campaigns for paused status.'],
      ['Remove shared budgets from Demand Gen campaigns.'],
      ['Add image assets as well as video.'],
      ['Wait 2 weeks or 50 conversions before big edits.'],
    ],
  },
  mistakes: [
    { title: 'Looking for the old type', body: ['New video action campaigns can no longer be created.'] },
    { title: 'Missing paused campaigns', body: ['Some upgraded campaigns were paused for review.'] },
    { title: 'Keeping shared budgets', body: ['Demand Gen does not support them.'] },
    { title: 'Judging too early', body: ['Give Demand Gen 2 weeks or 50 conversions.'] },
  ],
  steps: [
    {
      title: 'Learn Demand Gen',
      body: ['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, '.'],
    },
    {
      title: 'Pick a bid strategy',
      body: ['See ', { label: 'bid strategy', href: '/glossary/bid-strategy' }, '.'],
    },
    {
      title: 'Add audiences',
      body: ['See ', { label: 'custom segments', href: '/glossary/custom-segments' }, '.'],
    },
    {
      title: 'Respect learning',
      body: ['See ', { label: 'learning phase', href: '/glossary/learning-phase' }, '.'],
    },
  ],
  faq: [
    { q: 'What are video action campaigns?', a: 'Google Ads Video campaigns with the Drive conversions subtype, built to get conversions from YouTube.' },
    { q: 'Do video action campaigns still exist?', a: 'No. Google replaced them with Demand Gen: no new ones since April 2025, and the final campaigns were upgraded by April 2026.' },
    { q: 'What replaced video action campaigns?', a: 'Demand Gen campaigns, which add Discover, Gmail, the Display Network and image and carousel ads.' },
    { q: 'What happened to my old video action campaign data?', a: 'With the migration tool, old campaigns are disabled but stay visible in your account for reporting.' },
  ],
  bottomLine:
    'Video action campaigns are gone: Google moved them into Demand Gen. If you still think in VAC terms, build in Demand Gen, drop shared budgets, add images, and give the new campaign time to learn.',
  related: ['demand-gen', 'skippable-in-stream-ads', 'trueview-ads', 'learning-phase'],
  sources: [
    { label: 'Google Ads Help: Video Action Campaigns are being upgraded to Demand Gen', href: G.upgrade },
    { label: 'Google Ads Help: About Demand Gen campaigns', href: G.dg },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
