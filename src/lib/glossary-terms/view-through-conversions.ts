import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  vtc: 'https://support.google.com/google-ads/answer/16542520',
  dg: 'https://support.google.com/google-ads/answer/16399666',
};

const term: GlossaryTerm = {
  slug: 'view-through-conversions',
  term: 'View-through conversions',
  heading: 'What are view-through conversions?',
  aliases: ['view-through conversions', 'View-through conversions', 'view-through conversion', 'VTC', 'view through conversions'],
  short: 'Conversions from people who saw your display or video ad, did not click it, and converted later',
  seoTitle: 'What Are View-Through Conversions in Google Ads?',
  description:
    'View-through conversions count people who saw your ad, did not click, and converted later. See where Google reports them and why bidding skips them.',
  definition:
    'View-through conversions count people who saw your display or video ad without interacting with it and then converted on your site later. Google Ads reports them in their own column. For most campaigns they are for reporting only and are not added to the Conversions column, so bidding does not use them.',
  takeaways: [
    'A view-through conversion means an impression, no click, then a conversion within the view-through window you set.',
    'Most campaigns report them only in "View-through conversions" and "All conversions", not in "Conversions".',
    'People who also clicked any of your ads are excluded, so a conversion is not counted twice.',
  ],
  simple:
    'Someone drives past your billboard, does not stop, and comes to your shop a week later. A view-through conversion is that visit. The billboard may have helped, but nobody can prove it did.',
  rule: {
    title: 'Which column are view-through conversions in?',
    paragraphs: [
      [
        'Google keeps them apart from click conversions. ',
        { label: 'Except for Performance Max for store goals, App and Demand Gen campaigns', href: G.vtc },
        ', view-through conversions appear only in the "View-through conversions" and "All conversions" columns, not in "Conversions".',
      ],
      [
        'So a Display campaign can look weak in "Conversions" and much better in "All conversions". Both numbers are true. The question is how much of the second one the ad really caused.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a Display campaign costs $600 and shows 4 conversions after clicks, $150 each. It also shows 20 view-through conversions.',
      ],
      [
        'Counting all 24, the cost is $25 each. Counting only clicks, $150. The truth is in between, and only a test with and without the ads tells you where. That test is called ',
        { label: 'incrementality', href: '/glossary/incrementality' },
        '.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'View-through conversions example: $600 Display campaign with 4 click conversions at $150 each and 20 view-through conversions. Counting all 24 gives $25 each',
  },
  share: 'Saw the ad, no click, converted later',
  tables: [
    {
      id: 'vtc-vs-click',
      title: 'View-through vs click-through conversions',
      intro: [['Both are conversions after an ad. The difference is what the person did with the ad.']],
      head: ['Point', 'View-through', 'Click-through'],
      rows: [
        ['Person', 'Saw, did not click', 'Clicked the ad'],
        ['Column', 'View-through, All conv.', 'Conversions'],
        ['Used by bidding', 'Mostly no', 'Yes'],
        ['Ads', 'Display and video', 'All ad types'],
      ],
      outro: [
        [
          'A video "view" is not an impression. Google counts a view when someone ',
          { label: 'watches the whole ad, at least 30 seconds, or clicks it', href: G.vtc },
          ', and a conversion after a view goes into "Conversions".',
        ],
      ],
    },
    {
      id: 'vtc-exceptions',
      title: 'Where can bidding use view-through conversions?',
      intro: [['Google lists a few exceptions to "reporting only".']],
      head: ['Campaign', 'Bidding uses VTC', 'Note'],
      rows: [
        ['Display, most Video', 'No', 'Reporting only'],
        ['Demand Gen', 'If VTC optimization is on', 'Check the campaign setting'],
        ['App, Android installs', 'With VTC optimization', '24 hour window'],
        ['PMax for store goals', 'Yes', 'Store visits'],
      ],
      outro: [['If a campaign optimizes for view-through conversions, check Segments, Ad event type: those conversions are listed as "Impression".']],
    },
  ],
  how: {
    title: 'How does Google count view-through conversions?',
    paragraphs: [
      [
        'For Display and video ads, ',
        { label: 'the last impression before the conversion gets the credit', href: G.vtc },
        '. The conversion has to happen inside the view-through window of the conversion action. A 30-day window counts conversions up to 30 days after the impression, and a longer window usually means more of them.',
      ],
      [
        'They take the settings of the conversion action into account, like how conversions are counted. And ',
        { label: 'browsers that block cross-site cookies cannot report them', href: G.vtc },
        ', so part of them is always missing.',
      ],
    ],
    bullets: [
      ['Your display or video ad shows to someone.'],
      ['They do not click or interact with it.'],
      ['Within the view-through window, they convert on your site.'],
      ['If they never clicked any of your ads, it counts as a view-through conversion.'],
      ['It shows in "View-through conversions" and "All conversions".'],
    ],
  },
  mistakes: [
    { title: 'Adding them to Conversions in your head', body: ['Many of these people would have bought anyway. Treat view-through conversions as a hint, not as sales the ad made.'] },
    { title: 'A very long window', body: ['The longer the window, the more conversions get credited to an impression someone barely noticed.'] },
    { title: 'Judging Display only by clicks', body: ['The opposite mistake: ignoring them can make Display look useless when it helps. Test it.'] },
    { title: 'Mixing them up with video views', body: ['A conversion after a 30-second video view is a normal conversion, not a view-through one.'] },
  ],
  steps: [
    { title: 'Add the column', body: ['In Columns, Conversions, add "View-through conversions" next to "Conversions".'] },
    { title: 'Check the window', body: ['In Goals, open the conversion action and look at the view-through window. Shorter windows give more careful numbers.'] },
    { title: 'Compare two views', body: ['Look at cost per conversion with and without view-through conversions. The real number is between them.'] },
    {
      title: 'Test if it matters',
      body: ['Pause Display in one region for a few weeks and compare total sales. See ', { label: 'incrementality', href: '/glossary/incrementality' }, '.'],
    },
  ],
  check: {
    page: 'check/conversions',
    covers: 'The free conversion check shows which conversion actions your account counts and how, the settings view-through conversions depend on.',
  },
  faq: [
    { q: 'What is a view-through conversion?', a: 'A conversion from someone who saw your display or video ad, did not interact with it, and converted later within the view-through window.' },
    { q: 'Are view-through conversions in the Conversions column?', a: 'For most campaigns, no. They are in "View-through conversions" and "All conversions". App, Demand Gen and Performance Max for store goals are exceptions.' },
    { q: 'How long is the view-through window?', a: 'You set it in the conversion action. A longer window usually records more view-through conversions.' },
    { q: 'Why are some view-through conversions missing?', a: 'Google cannot report them from browsers that do not allow cross-site cookies.' },
  ],
  bottomLine:
    'View-through conversions show that people who saw your ad converted, not that the ad made them convert. Keep them in a separate column, use a short window, and test with and without the ads before you count them as real results.',
  related: ['conversion-tracking', 'attribution-modeling', 'demand-gen', 'incrementality', 'viewability'],
  sources: [
    { label: 'Google Ads Help: About view-through conversions', href: G.vtc },
    { label: 'Google Ads Help: View-through conversion optimized bidding for Demand Gen', href: G.dg },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
