import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  formats: 'https://support.google.com/google-ads/answer/1722124',
  video: 'https://support.google.com/google-ads/answer/2375464',
  rsa: 'https://support.google.com/google-ads/answer/7684791',
};

const term: GlossaryTerm = {
  slug: 'ad-formats',
  term: 'Ad formats',
  heading: 'What are ad formats in Google Ads?',
  aliases: ['ad formats', 'Ad formats', 'ad format', 'Google Ads ad formats', 'ad types'],
  short: 'The shapes a Google ad can take: text, responsive, image, video, Shopping, app and call-only',
  seoTitle: 'What Are Ad Formats in Google Ads? Full List',
  description:
    'Ad formats are the shapes a Google ad can take, from text to video. See which format each campaign type uses and how to choose the right one for your goal.',
  definition:
    'Ad formats are the different shapes a Google ad can take, such as text, responsive, image, video, Shopping, app promotion and call-only ads. Which formats you can use depends on your campaign type and goal. One account can run many formats, and some campaigns, like Performance Max, use several at once.',
  takeaways: [
    'Google lists seven main formats: text, responsive, image, app promotion, video, Shopping and call-only.',
    'The campaign type decides the format: Search uses text, Display uses image and responsive, Video uses video.',
    'Responsive ads change size and look to fit the space, and can turn into text or image ads.',
  ],
  simple:
    'An ad format is like the type of sign you put up: a small note, a poster, a video screen or a shop window with prices. Google decides which signs fit where, by the type of campaign you run.',
  rule: {
    title: 'Which campaign uses which ad format?',
    paragraphs: [
      [
        'Google writes that the formats you can use ',
        { label: 'depend on your campaign type and campaign goal', href: G.formats },
        '. Campaign types are App, Display, Local, Performance Max, Search, Smart, Shopping and Video.',
      ],
      [
        'So you do not pick a format first. You pick the campaign for your goal, and the format comes with it. Video campaigns have their own set of formats, like skippable, bumper and Shorts ads.',
      ],
    ],
    example: [
      [
        'Example: a shop wants sales from people searching for its products. Search gives text ads (responsive search ads), Shopping gives Shopping ads with photo and price.',
      ],
      [
        'The same shop wants people to know the brand: Video gives video ads, Display gives image and responsive display ads. Two goals, two campaign types, four formats.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad formats example: for sales from searches a shop uses Search with text ads and Shopping with Shopping ads. For brand awareness it uses Video with video ads and Display with image ads',
  },
  share: 'Campaign type decides the ad format',
  tables: [
    {
      id: 'formats-by-campaign',
      title: 'Google Ads formats by campaign type',
      intro: [['From Google\'s list of ad formats.']],
      head: ['Format', 'What it is', 'Campaign type'],
      rows: [
        ['Text', 'Words only', 'Search'],
        ['Responsive', 'Fits any ad space', 'Search, Display'],
        ['Image', 'JPG, PNG or GIF', 'Display'],
        ['Video', 'Video ads online', 'Video'],
        ['Shopping', 'Photo, title, price', 'Shopping'],
        ['App promotion', 'Drives app installs', 'App'],
        ['Call-only', 'Tap to call', 'Search'],
      ],
      outro: [
        [
          'Text ads ',
          { label: 'might look different on the Display Network', href: G.formats },
          '. Your ads can show on mobile, desktop and TV.',
        ],
      ],
    },
    {
      id: 'video-formats',
      title: 'Video ad formats',
      intro: [['Video campaigns have their own formats.']],
      head: ['Format', 'Skip?', 'Length or place'],
      rows: [
        ['Skippable in-stream', 'After 5 seconds', 'Before, during, after videos'],
        ['Non-skippable in-stream', 'No', '7 to 15 s, 30 s on TV'],
        ['Bumper', 'No', 'Up to 6 seconds'],
      ],
      outro: [
        [
          'Google also lists in-feed, masthead and Shorts ads. Details in ',
          { label: 'About video ad formats', href: G.video },
          ' and in our page on ',
          { label: 'bumper ads', href: '/glossary/bumper-ads' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How do you choose an ad format?',
    paragraphs: [
      [
        'Start with the goal. People searching for what you sell: text ads in Search and Shopping ads. People who do not know you yet: video and image ads. App installs: app promotion ads.',
      ],
      [
        'Responsive formats do much of the work. ',
        { label: 'Responsive search ads test combinations of your headlines and descriptions', href: G.rsa },
        ', and responsive display ads build ads from your uploaded images, logos and text.',
      ],
      [
        'Performance Max is different: one campaign uses your assets, feed and landing pages to make ads in several formats across Google channels, including Search.',
      ],
    ],
    bullets: [
      ['Choose your goal: sales, leads, awareness, installs.'],
      ['Choose the campaign type that fits it.'],
      ['The campaign offers its formats.'],
      ['Upload the assets each format needs: text, images, video.'],
      ['Compare results by format in reports.'],
    ],
  },
  mistakes: [
    { title: 'Choosing a format before a goal', body: ['A great video does little for someone ready to buy on Search. Start from the goal.'] },
    { title: 'Missing assets', body: ['Responsive and Performance Max ads need images and videos. Without them Google has less to build ads from.'] },
    { title: 'Judging all formats by clicks', body: ['Video and image ads often work before the click. Judge them by their goal.'] },
    { title: 'Calling every ad a text ad', body: ['On Search, new text ads are responsive search ads. Expanded text ads cannot be created anymore.'] },
  ],
  steps: [
    { title: 'List your goals', body: ['Sales, leads, awareness or installs. One campaign type per goal.'] },
    { title: 'Prepare assets', body: ['Write headlines, prepare product photos and at least one short video.'] },
    { title: 'Check the format rules', body: ['Each format has its own size and length limits. Check them before upload.'] },
    {
      title: 'Compare by format',
      body: ['Segment reports by ad format, for example for ', { label: 'viewability', href: '/glossary/viewability' }, ' in video.'],
    },
  ],
  faq: [
    { q: 'What ad formats does Google Ads have?', a: 'Text, responsive, image, app promotion, video, Shopping and call-only ads.' },
    { q: 'What decides which ad formats I can use?', a: 'Your campaign type and campaign goal.' },
    { q: 'What is a responsive ad?', a: 'An ad that adjusts its size, look and format to fit the available space, and can show as a text or image ad.' },
    { q: 'Can one campaign use several formats?', a: 'Yes, some can. Search can use text and call-only ads, and Performance Max builds ads in many formats.' },
  ],
  bottomLine:
    'Ad formats follow the campaign type, and the campaign type follows your goal. Decide what you want first, prepare the text, images and video that format needs, and judge each format by its own goal.',
  related: ['responsive-search-ads', 'shopping-ads', 'bumper-ads', 'performance-max', 'text-ad'],
  sources: [
    { label: 'Google Ads Help: About ad formats available in different campaign types', href: G.formats },
    { label: 'Google Ads Help: About video ad formats', href: G.video },
    { label: 'Google Ads Help: About responsive search ads', href: G.rsa },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
