import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  banner: 'https://support.google.com/google-ads/answer/6293542',
  create: 'https://support.google.com/google-ads/answer/2375497',
  formats: 'https://support.google.com/google-ads/answer/2375464',
};

const term: GlossaryTerm = {
  slug: 'companion-banner',
  term: 'Companion banner',
  heading: 'What is a companion banner on YouTube?',
  aliases: ['companion banner', 'companion banners', 'YouTube companion banner', 'companion ad'],
  short: 'A small clickable image shown next to a YouTube video ad on desktop, 300 x 60 pixels',
  seoTitle: 'What Is a YouTube Companion Banner? Size and Rules',
  description:
    'A companion banner is the small image next to a YouTube video ad on desktop. See the 300 x 60 size, which formats use it, and why a click counts as a view.',
  definition:
    'A companion banner is a small clickable image that appears next to your video ad on the YouTube watch page. It shows only on desktop, not on phones or TVs. Skippable, non-skippable and bumper ads support it. You can upload a 300 x 60 image or let Google build one from your YouTube channel banner.',
  takeaways: [
    'Desktop only: not on mobile, connected TV or other devices.',
    'Size 300 x 60 pixels, JPEG, GIF or PNG, up to 150 KB.',
    'A click on the banner counts as a view, even without 30 seconds of watching.',
  ],
  simple:
    'A companion banner is a little sign next to the TV screen. The video plays, and the sign stays there with your link, so people can click it later.',
  rule: {
    title: 'What are the companion banner specs?',
    paragraphs: [
      [
        'An uploaded image must be ',
        { label: '300 x 60 pixels, JPEG, GIF or PNG, at most 150 KB, GIFs under 5 frames per second', href: G.banner },
        '.',
      ],
      [
        'Google recommends the other option: ',
        { label: 'auto-generating the banner from your YouTube channel banner', href: G.banner },
        '. In Performance Max you cannot upload one at all.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a desktop viewer watches 12 seconds of a skippable ad, then clicks the companion banner instead of the video.',
      ],
      [
        'Google counts that click as a view, though the viewer did not watch 30 seconds, and sends them to your website URL.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Companion banner: a desktop YouTube watch page with the video ad and a 300 x 60 banner beside it; a click on the banner counts as a view',
  },
  share: 'Companion banner: 300 x 60, desktop only',
  tables: [
    {
      id: 'companion-banner-specs',
      title: 'Companion banner specs',
      intro: [['From Google Ads Help.']],
      head: ['Spec', 'Value', 'Note'],
      rows: [
        ['Size', '300 x 60 px', 'Exact'],
        ['File type', 'JPEG, GIF, PNG', 'GIF under 5 fps'],
        ['File size', '150 KB max', 'Larger is rejected'],
        ['Devices', 'Desktop only', 'Not mobile or TV'],
      ],
      outro: [['Images that do not meet the specs cannot be uploaded.']],
    },
    {
      id: 'companion-banner-formats',
      title: 'Which ads get a companion banner?',
      intro: [['Formats and campaign types Google lists.']],
      head: ['Ad or campaign', 'Companion banner?', 'How'],
      rows: [
        ['Skippable in-stream', 'Yes', 'Upload or auto'],
        ['Non-skippable in-stream', 'Yes', 'Upload or auto'],
        ['Bumper ads', 'Yes', 'Upload or auto'],
        ['Performance Max', 'No upload', 'Channel banner or gray'],
      ],
      outro: [
        [
          'More on the short format: ',
          { label: 'bumper ads', href: '/glossary/bumper-ads' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to add a companion banner',
    paragraphs: [
      [
        'When you ',
        { label: 'create a Video campaign', href: G.create },
        ' and enter the YouTube URL, a section "Companion banner (computers only)" appears.',
      ],
      [
        'Choose auto-generate from your channel banner, which Google recommends, or upload your own image. A click on it ',
        { label: 'goes to the website URL you set for the campaign', href: G.banner },
        '.',
      ],
      [
        'Because it shows only on desktop, its value depends on how much of your YouTube traffic is desktop. On mobile-heavy campaigns few people will ever see it.',
      ],
    ],
    bullets: [
      ['Create or edit a Video campaign.'],
      ['Enter the YouTube URL of the ad.'],
      ['Open "Companion banner (computers only)".'],
      ['Auto-generate, or upload 300 x 60 under 150 KB.'],
      ['Save: it shows next to the ad on desktop.'],
    ],
  },
  mistakes: [
    { title: 'Wrong size', body: ['Anything but 300 x 60 is rejected.'] },
    { title: 'Expecting it on phones', body: ['It appears on desktop only.'] },
    { title: 'Text too small to read', body: ['60 pixels high leaves room for a few words.'] },
    { title: 'Ignoring the channel banner', body: ['Auto mode uses it, so keep it current.'] },
  ],
  steps: [
    { title: 'Check device split', body: ['How much of your YouTube traffic is desktop?'] },
    { title: 'Update your channel banner', body: ['Auto mode builds from it.'] },
    { title: 'Or design 300 x 60', body: ['Logo plus one short line.'] },
    { title: 'Count banner clicks as views', body: ['Remember this when reading view rates.'] },
  ],
  faq: [
    { q: 'What is a companion banner?', a: 'A small clickable image next to a YouTube video ad on the watch page, shown on desktop only.' },
    { q: 'What size is a YouTube companion banner?', a: '300 x 60 pixels, JPEG, GIF or PNG, up to 150 KB.' },
    { q: 'Does a companion banner show on mobile?', a: 'No. Companion banners only show on desktop.' },
    { q: 'Does a click on the companion banner count as a view?', a: 'Yes, even if the viewer did not watch 30 seconds of the ad.' },
  ],
  bottomLine:
    'A companion banner is a small, free extra for desktop YouTube viewers. Keep your channel banner sharp or upload a clean 300 x 60 image, and remember it never shows on phones.',
  related: ['bumper-ads', 'trueview-ads', 'ad-formats', 'viewability'],
  sources: [
    { label: 'Google Ads Help: Create a companion banner for a video ad', href: G.banner },
    { label: 'Google Ads Help: Create a Video campaign', href: G.create },
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
