import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/2470108',
  add: 'https://support.google.com/google-ads/answer/2471182',
};

const term: GlossaryTerm = {
  slug: 'placement-targeting',
  term: 'Placement targeting',
  heading: 'What is placement targeting in Google Ads?',
  aliases: ['placement targeting', 'Placement targeting'],
  short: 'Choosing the exact websites, apps, YouTube channels or videos where your ads can show',
  seoTitle: 'What Is Placement Targeting in Google Ads?',
  description:
    'Placement targeting lets you pick the sites, apps, YouTube channels and videos where your Display and Video ads show. See how it works and its limits.',
  definition:
    'Placement targeting is a Google Ads setting that lets you choose the exact places where your Display and Video ads can appear: a website or one page of it, a mobile app, a YouTube channel or video, or even a single ad unit. You still compete in the auction there, and you can set a separate bid for each placement.',
  takeaways: [
    'Only YouTube and the Google Display Network.',
    'Popular placements may need higher bids.',
    'YouTube channels and videos: add at least 10.',
  ],
  simple:
    'Instead of asking Google to find readers for your poster, you name the exact magazines you want it in. You still pay the going rate in each one.',
  rule: {
    title: 'How does placement targeting work?',
    paragraphs: [
      [
        'A placement ',
        { label: 'has to be part of YouTube or the Display Network', href: G.about },
        ' for your ads to show there. If a site you target has an equivalent app, your ads can show in the app too.',
      ],
      ['You compete with other advertisers on every placement, and popular sites or videos may need higher bids to get impressions.'],
    ],
    example: [
      [
        "Google's example: you sell travel packages, so you ",
        { label: 'add a website or page about travel', href: G.about },
        ' as a placement.',
      ],
      ['If that site brings conversions, raise the bid for just that site; lower it on a placement that brings fewer.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: a travel package seller adds a travel website as a placement and raises the bid on the site that converts",
  },
  share: 'Placement targeting: name the sites, apps and channels',
  tables: [
    {
      id: 'placement-types',
      title: 'What can be a placement?',
      intro: [["From Google's pages on placements."]],
      head: ['Placement', 'Where', 'Note'],
      rows: [
        ['Website or page', 'Display Network', 'Its app can be included'],
        ['Mobile app', 'Display Network', 'Ads inside the app'],
        ['YouTube channel', 'YouTube', 'At least 10 channels or videos'],
        ['YouTube video', 'YouTube', 'At least 10 channels or videos'],
      ],
    },
    {
      id: 'placement-vs-contextual',
      title: 'Placement targeting vs contextual targeting',
      intro: [['Both are content targeting and are managed on the same Content page.']],
      head: ['Point', 'Placements', 'Topics and keywords'],
      rows: [
        ['You choose', 'Exact sites and channels', 'Themes of pages'],
        ['Reach', 'Narrow', 'Wider'],
        ['Managed on', 'Content page', 'Content page'],
      ],
      outro: [['See ', { label: 'contextual targeting', href: '/glossary/contextual-targeting' }, '.']],
    },
  ],
  how: {
    title: 'How to add placements in Google Ads',
    paragraphs: [
      [
        'You add placements to ad groups in Video and Display campaigns, in the ',
        { label: 'Content section', href: G.about },
        ' when you build a campaign or on the Content page later. Topics, placements, keywords and exclusions are all managed there.',
      ],
      [
        'For YouTube channels or videos you need to ',
        { label: 'add or select at least 10', href: G.add },
        ', or the campaign will not save. When you use several content targeting methods, the ad group can show on any of the selected content.',
      ],
      ['Video campaigns that drive conversions can no longer use content targeting; Google removed those settings from them.'],
    ],
    bullets: [
      ['Open the Content page under Audiences, keywords, and content.'],
      ['Search for sites, apps, channels or videos.'],
      ['Add them to the ad group.'],
      ['Set bids for the placements that matter most.'],
    ],
  },
  mistakes: [
    { title: 'Only famous sites', body: ['They are popular with everyone and may need higher bids.'] },
    { title: 'Mixing in topics without thinking', body: ['Several methods can widen where ads show.'] },
    { title: 'Fewer than 10 YouTube items', body: ['The campaign will not save.'] },
    { title: 'Expecting it in conversion video', body: ['Content targeting was removed there.'] },
  ],
  steps: [
    {
      title: 'Start from audience',
      body: ['See ', { label: 'custom segments', href: '/glossary/custom-segments' }, '.'],
    },
    {
      title: 'Check viewability',
      body: ['See ', { label: 'viewability', href: '/glossary/viewability' }, ' on Display.'],
    },
    { title: 'Bid per placement', body: ['Raise bids where conversions come from.'] },
  ],
  faq: [
    { q: 'What is placement targeting?', a: 'Choosing the exact websites, pages, apps, YouTube channels or videos where your Display and Video ads can show.' },
    { q: 'Does placement targeting work on Google Search?', a: 'No. A placement has to be part of YouTube or the Google Display Network.' },
    { q: 'How many YouTube placements do I need?', a: 'At least 10 YouTube channels or videos, or the campaign cannot be saved.' },
  ],
  bottomLine:
    'Use placement targeting when you know where your buyers spend time. Name the sites and channels, bid more where conversions come from, and remember popular places cost more.',
  related: ['contextual-targeting', 'custom-segments', 'demand-gen', 'viewability'],
  sources: [
    { label: 'Google Ads Help: About placement targeting', href: G.about },
    { label: 'Google Ads Help: Add, edit, and copy placements', href: G.add },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
