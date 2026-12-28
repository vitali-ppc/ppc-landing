import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-29. The $8 example is made up.
const G = {
  tcpm: 'https://support.google.com/google-ads/answer/9158634',
  vcpm: 'https://support.google.com/google-ads/answer/6026409',
};

const term: GlossaryTerm = {
  slug: 'target-cpm',
  term: 'Target CPM',
  heading: 'What is Target CPM (tCPM) bidding?',
  aliases: ['Target CPM', 'tCPM', 'target cost-per-thousand impressions', 'target CPM bidding', 'viewable CPM'],
  short: 'A video bid strategy where you set the average you want to pay per 1,000 impressions and Google optimizes for unique reach',
  seoTitle: 'Target CPM (tCPM) in Google Ads: How It Works',
  description:
    'Target CPM sets the average you want to pay per thousand video impressions. See how Google keeps the average at or below it, how it differs from viewable CPM, and a worked example.',
  definition:
    'Target CPM (tCPM) is a Google Ads bid strategy where you set how much on average you are willing to pay every thousand times your ad is shown. Google optimizes bids to reach more unique users and tries to keep the average CPM equal to or lower than your target, even though single impressions may cost more or less. It is available for video campaigns.',
  takeaways: [
    'You set an average price per 1,000 impressions.',
    'Google aims for more unique users.',
    'Available for video campaigns.',
  ],
  simple:
    'Target CPM is telling Google "show my video to as many different people as you can, at about $8 per thousand views of the ad."',
  rule: {
    title: 'Is the target a hard cap?',
    paragraphs: [
      [
        'No. Some impressions cost more and some less, but Google Ads ',
        { label: "will try to keep your campaign's average CPM equal to or lower than the tCPM", href: G.tcpm },
        ' you set.',
      ],
    ],
    example: [
      ['Made-up example: tCPM $8 and 500,000 impressions.'],
      ['500,000 / 1,000 x $8 = about $4,000 on average.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Target CPM made-up example: target $8 per thousand impressions, 500,000 impressions, about $4,000 on average, optimized for unique reach',
  },
  share: 'Target CPM: average price per 1,000 impressions',
  tables: [
    {
      id: 'tcpm-vs-vcpm',
      title: 'Target CPM vs viewable CPM',
      intro: [['From Google Ads Help definitions.']],
      head: ['Feature', 'Target CPM', 'Viewable CPM'],
      rows: [
        ['You set', 'Average per 1,000 impressions', 'Bid per 1,000 viewable impressions'],
        ['You pay for', 'Impressions', 'Impressions measured as viewable'],
        ['Where', 'Video campaigns', 'Display Network'],
      ],
    },
    {
      id: 'tcpm-goals',
      title: 'What tCPM optimizes for',
      intro: [["From Google's tCPM definition."]],
      head: ['Campaign', 'Optimizes for'],
      rows: [
        ['Video campaigns', 'More unique users'],
        ['Video ad sequence', 'Sequence completions'],
        ['Average cost', 'At or below your target'],
      ],
    },
  ],
  how: {
    title: 'How viewability fits in',
    paragraphs: [
      [
        'Viewable CPM is a related bid type. An ad counts as viewable when ',
        { label: '50 percent of your ad shows on screen for one second or longer', href: G.vcpm },
        ' for display ads, and two seconds or longer for video ads.',
      ],
      ['For video ad sequence campaigns, tCPM optimizes for people who see the entire sequence rather than for unique reach.'],
    ],
    bullets: [
      ['Use tCPM for reach goals in video.'],
      ['Read results as average CPM, not per impression.'],
      ['Check unique reach and frequency.'],
    ],
  },
  mistakes: [
    { title: 'Treating it as a cap', body: ['Single impressions can cost more than the target.'] },
    { title: 'Using it for conversions', body: ['It optimizes for reach, not sales.'] },
    { title: 'Mixing with vCPM', body: ['vCPM pays only for viewable impressions.'] },
  ],
  steps: [
    { title: 'The basic metric', body: ['See ', { label: 'CPM', href: '/glossary/cpm' }, '.'] },
    { title: 'Who you reach', body: ['See ', { label: 'unique reach', href: '/glossary/unique-reach' }, '.'] },
    { title: 'How often', body: ['See ', { label: 'frequency capping', href: '/glossary/frequency-capping' }, '.'] },
  ],
  faq: [
    { q: 'What does tCPM stand for?', a: 'Target cost-per-thousand impressions: the average amount you want to pay each time your ad is shown 1,000 times.' },
    { q: 'Can I pay more than my target CPM?', a: 'Some impressions may cost more, but Google tries to keep the campaign average at or below your target.' },
    { q: 'Where can I use Target CPM?', a: 'In video campaigns in Google Ads.' },
  ],
  bottomLine:
    'Target CPM buys reach in video campaigns at an average price you choose. Judge it by unique reach and average CPM, not by single impressions.',
  related: ['cpm', 'unique-reach', 'frequency-capping', 'youtube-ads', 'smart-bidding'],
  sources: [
    { label: 'Google Ads Help: Target cost-per-thousand impressions (tCPM)', href: G.tcpm },
    { label: 'Google Ads Help: Cost-per-thousand viewable impressions (vCPM)', href: G.vcpm },
  ],
  published: '2026-12-29',
  updated: '2026-12-29',
};

export default term;
