import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  specs: 'https://support.google.com/google-ads/answer/16041697',
  faq: 'https://support.google.com/google-ads/answer/16041383',
  view: 'https://support.google.com/google-ads/answer/16041302',
};

const term: GlossaryTerm = {
  slug: 'youtube-shorts-ads',
  term: 'YouTube Shorts ads',
  heading: 'What are YouTube Shorts ads?',
  aliases: ['YouTube Shorts ads', 'Shorts ads', 'youtube shorts ads', 'shorts advertising', 'ads on YouTube Shorts'],
  short: 'Vertical video ads that show between Shorts in the YouTube Shorts feed',
  seoTitle: 'What Are YouTube Shorts Ads? Specs and How They Work',
  description:
    'YouTube Shorts ads play between Shorts in the vertical feed. See the specs, which campaigns can run them, how views and clicks count and best practices.',
  definition:
    'YouTube Shorts ads are video ads that appear between Shorts as viewers swipe through the Shorts feed. They run from Video view, Video reach, Demand Gen, Performance Max and App campaigns. The video must be uploaded to YouTube; vertical 9:16 videos under 60 seconds are recommended, because only the first 60 seconds play in the feed.',
  takeaways: [
    'Vertical, sound-on, under 60 seconds.',
    'A click means a click on the CTA button.',
    'Lead forms do not work with Shorts ads.',
  ],
  simple:
    'A Shorts ad is a short clip that slides in between the videos people are already swiping through.',
  rule: {
    title: 'What length and format?',
    paragraphs: [
      [
        'Video ads can be up to 3 minutes, but ',
        { label: 'only the first 60 seconds will play on the Shorts feed', href: G.specs },
        '. Google recommends vertical 9:16 videos; horizontal ones serve with blurred top and bottom.',
      ],
      [
        'Shorts ads use your channel name and a description of up to 90 characters. Google also recommends a 40-character headline for the CTA overlay card.',
      ],
    ],
    example: [
      ['Made-up example: a sneaker brand cuts a 30-second landscape ad into a 20-second vertical clip with music and a creator trying the shoes on.'],
      ['It adds a 40-character headline so the mobile CTA card can show it.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'YouTube Shorts ads: a vertical video under 60 seconds, a CTA button after 3 or 10 seconds, and a TrueView view counted on a CTA, Like, Comment or Share click',
  },
  share: 'YouTube Shorts ads: vertical ads in the Shorts feed',
  tables: [
    {
      id: 'shorts-cta-timing',
      title: 'When the CTA button appears',
      intro: [["From Google's Shorts ads specs."]],
      head: ['Campaign', 'CTA appears after'],
      rows: [
        ['Performance Max, App, Demand Gen', '3 seconds'],
        ['Video view, Video reach', '10 seconds'],
        ['Connected TV', 'No click; QR code instead'],
      ],
    },
    {
      id: 'shorts-counting',
      title: 'How Shorts ads are counted',
      intro: [["From Google's Shorts ads FAQ."]],
      head: ['Metric', 'Counted when'],
      rows: [
        ['TrueView view', 'CTA click, or Like, Comment or Share click'],
        ['Engaged view', '5 seconds watched or a CTA click'],
        ['Impression on swipe back', 'Not counted again'],
      ],
    },
  ],
  how: {
    title: 'What does not work yet',
    paragraphs: [
      [
        'Google lists a few limits: ',
        { label: "lead forms aren't currently compatible with YouTube Shorts ads", href: G.faq },
        ', store sales and store visit reporting are not available for Shorts, and likes, comments and shares are reported in YouTube channel metrics, not in Google Ads.',
      ],
      [
        'In Video view campaigns, ',
        { label: 'the "Views" metric is now called "TrueView views"', href: G.view },
        '. Remarketing lists of Shorts viewers are supported.',
      ],
    ],
    bullets: [
      ['Upload vertical videos.'],
      ['Keep them under 60 seconds.'],
      ['Use sound and a creator style.'],
      ['Add a headline for the CTA card.'],
    ],
  },
  mistakes: [
    { title: 'Landscape only', body: ['Serves with blurred top and bottom.'] },
    { title: 'Expecting lead forms', body: ['They do not work on Shorts.'] },
    { title: 'Looking for likes in Google Ads', body: ['They are in YouTube channel metrics.'] },
  ],
  steps: [
    { title: 'All YouTube formats', body: ['See ', { label: 'YouTube ads', href: '/glossary/youtube-ads' }, '.'] },
    { title: 'Views', body: ['See ', { label: 'engaged-view conversions', href: '/glossary/engaged-view-conversions' }, '.'] },
    { title: 'Conversions', body: ['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, '.'] },
  ],
  faq: [
    { q: 'How long can a YouTube Shorts ad be?', a: 'Up to 3 minutes, but only the first 60 seconds play in the Shorts feed. Google recommends under 60 seconds.' },
    { q: 'Which campaigns can run Shorts ads?', a: 'Video view, Video reach, Demand Gen, Performance Max and App campaigns.' },
    { q: 'Can I run lead forms on Shorts?', a: 'No. Google says lead forms are not currently compatible with Shorts ads.' },
  ],
  bottomLine:
    'Shorts ads play between Shorts. Use vertical, sound-on videos under 60 seconds that look like the content around them.',
  related: ['youtube-ads', 'demand-gen', 'bumper-ads', 'engaged-view-conversions', 'brand-lift'],
  sources: [
    { label: 'Google Ads Help: YouTube Shorts ads: Asset specs and best practices', href: G.specs },
    { label: 'Google Ads Help: YouTube Shorts ads frequently asked questions', href: G.faq },
    { label: 'Google Ads Help: How to buy YouTube Shorts ads with Video view campaigns', href: G.view },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
