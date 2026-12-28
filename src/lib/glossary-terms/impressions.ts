import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example numbers are made up and calculated here.
const G = {
  impr: 'https://support.google.com/google-ads/answer/6320',
  vcpm: 'https://support.google.com/google-ads/answer/3499086',
  cpm: 'https://support.google.com/google-ads/answer/6310',
};

const term: GlossaryTerm = {
  slug: 'impressions',
  term: 'Impressions',
  heading: 'What are impressions in Google Ads?',
  aliases: ['impressions', 'Impressions', 'impression', 'Impr.', 'ad impressions'],
  short: 'How many times your ad was shown, counted each time it appears on Google or the Google Network',
  seoTitle: 'What Are Impressions in Google Ads?',
  description:
    'An impression is counted each time your ad is shown. See how Google counts them, how impressions relate to CTR and CPM, and what viewable impressions are.',
  definition:
    'An impression is counted each time your ad is shown on a Google search result page or another site on the Google Network. Impressions, shown as "Impr." in your account, measure how often your ad appears, not whether anyone saw or clicked it. They are the base for clickthrough rate and CPM.',
  takeaways: [
    'One showing of the ad = one impression.',
    'Shown is not the same as seen.',
    'CTR = clicks / impressions.',
  ],
  simple:
    'An impression is your ad walking onto the stage once. Whether anyone in the audience looked up is a different number.',
  rule: {
    title: 'How does Google count impressions?',
    paragraphs: [
      [
        'Each time your ad appears on Google or the Google Network, ',
        { label: "it's counted as one impression", href: G.impr },
        '. Sometimes only part of the ad shows, for example only your business name and location on Google Maps.',
      ],
      [
        'A viewable impression is stricter: 50% of a Display ad on screen for at least 1 second, or 2 seconds of continuous play for video. ',
        { label: 'Viewable impr.', href: G.vcpm },
        ' is a separate column.',
      ],
    ],
    example: [
      ['Made-up numbers: an ad gets 2,000 impressions and 40 clicks. CTR = 40 / 2,000 = 2%.'],
      ['If those 2,000 impressions cost $12, CPM = $12 / 2,000 x 1,000 = $6.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: 2,000 impressions with 40 clicks give a 2% CTR; at $12 cost the CPM is $6',
  },
  share: 'Impression: one showing of your ad',
  tables: [
    {
      id: 'impression-metrics',
      title: 'Metrics built on impressions',
      intro: [['Each divides by impressions.']],
      head: ['Metric', 'Formula', 'Example above'],
      rows: [
        ['CTR', 'Clicks / impressions', '2%'],
        ['CPM', 'Cost / impressions x 1,000', '$6'],
        ['Impression share', 'Impressions / eligible impressions', 'Not in example'],
      ],
    },
    {
      id: 'impression-types',
      title: 'Impressions vs viewable impressions',
      intro: [["From Google's pages."]],
      head: ['Point', 'Impressions', 'Viewable impressions'],
      rows: [
        ['Counted when', 'Ad is shown', '50% on screen 1 second (Display)'],
        ['Column', 'Impr.', 'Viewable impr.'],
        ['Billing', 'For CPM-type bidding', 'For viewable CPM'],
      ],
      outro: [['See ', { label: 'viewability', href: '/glossary/viewability' }, '.']],
    },
  ],
  how: {
    title: 'How to read impressions',
    paragraphs: [
      [
        'Impressions show reach, not results. If they swing, Google points to ',
        { label: 'issues with fluctuating impressions', href: G.impr },
        ' such as budget, bids and targeting. Compare them with impression share to see how many you missed.',
      ],
      [
        'With CPM bidding you pay per 1,000 impressions on the Display Network; ',
        { label: 'existing CPM bids were converted to viewable CPM', href: G.cpm },
        '.',
      ],
    ],
    bullets: [
      ['Watch impressions with impression share.'],
      ['Read CTR to see if people care.'],
      ['Check viewable impressions on Display.'],
    ],
  },
  mistakes: [
    { title: 'Counting impressions as views', body: ['Shown does not mean seen.'] },
    { title: 'Chasing impressions for sales', body: ['Reach without clicks earns nothing.'] },
    { title: 'Ignoring missed impressions', body: ['Impression share shows what you lost.'] },
  ],
  steps: [
    { title: 'See what you missed', body: ['See ', { label: 'impression share', href: '/glossary/impression-share' }, '.'] },
    { title: 'Check interest', body: ['See ', { label: 'click-through rate', href: '/glossary/click-through-rate' }, '.'] },
    { title: 'Price reach', body: ['See ', { label: 'CPM', href: '/glossary/cpm' }, '.'] },
  ],
  faq: [
    { q: 'What is an impression in Google Ads?', a: 'One showing of your ad on Google or the Google Network.' },
    { q: 'Does an impression mean someone saw my ad?', a: 'No. Viewable impressions are a separate, stricter count.' },
    { q: 'What does Impr. mean?', a: 'It is the abbreviation for impressions in your Google Ads account.' },
  ],
  bottomLine:
    'Impressions count how often your ad was shown. Read them with impression share for reach, CTR for interest and viewable impressions for whether anyone could see the ad.',
  related: ['impression-share', 'click-through-rate', 'viewability', 'cpm'],
  sources: [
    { label: 'Google Ads Help: Impressions', href: G.impr },
    { label: 'Google Ads Help: Bid on viewable impressions using viewable CPM', href: G.vcpm },
    { label: 'Google Ads Help: Cost-per-thousand impressions (CPM)', href: G.cpm },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
