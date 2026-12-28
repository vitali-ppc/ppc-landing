import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/6363750',
  guide: 'https://support.google.com/google-ads/answer/9823397',
};

const term: GlossaryTerm = {
  slug: 'responsive-display-ads',
  term: 'Responsive display ads',
  heading: 'What are responsive display ads?',
  aliases: ['responsive display ads', 'responsive display ad', 'RDA', 'RDAs'],
  short: 'Display ads that Google builds from your images, headlines, logos and descriptions to fit any ad space',
  seoTitle: 'Responsive Display Ads: Image Sizes and Best Practices',
  description:
    'Responsive display ads are built by Google from your assets. See image sizes and limits, what Google does with them, and the move of Display campaigns to Demand Gen.',
  definition:
    'Responsive display ads are Display ads built from assets you upload: images, headlines, logos, videos and descriptions. Google AI combines them into ads for websites, apps, YouTube and Gmail, and adjusts size and format to fit almost any ad space. You can upload up to 15 images per aspect ratio. Uploaded image ads are the alternative when you need full control.',
  takeaways: [
    'You give assets; Google builds the ads.',
    'Horizontal and square images are required.',
    'Display campaigns are moving to Demand Gen.',
  ],
  simple:
    'You hand Google a box of pictures and lines of text, and it builds an ad of the right shape for each site.',
  rule: {
    title: 'Which images do you need?',
    paragraphs: [
      [
        'At least one horizontal 1.91:1 image and one square 1:1 image; vertical 9:16 is optional. You can ',
        { label: 'upload up to 15 images in 3 aspect ratios', href: G.guide },
        ', each up to 5,120 KB. Google recommends 5 to 10 images per aspect ratio.',
      ],
    ],
    example: [
      ['Horizontal: recommended 1200 x 628, minimum 600 x 314.'],
      ['Square: recommended 1200 x 1200, minimum 300 x 300. Vertical: recommended 900 x 1600, minimum 600 x 1067.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Responsive display ads: you upload images, headlines, logos and descriptions, and Google AI builds ads for each ad space',
  },
  share: 'Responsive display ads: your assets, Google builds the ad',
  tables: [
    {
      id: 'rda-image-specs',
      title: 'Image specs',
      intro: [["From Google's responsive display ads guide."]],
      head: ['Ratio', 'Recommended', 'Minimum'],
      rows: [
        ['Horizontal 1.91:1', '1200 x 628', '600 x 314'],
        ['Square 1:1', '1200 x 1200', '300 x 300'],
        ['Vertical 9:16', '900 x 1600', '600 x 1067'],
      ],
    },
    {
      id: 'rda-image-rules',
      title: 'Image rules Google gives',
      intro: [['Best practices from the same guide.']],
      head: ['Avoid', 'Why'],
      rows: [
        ['Overlaid logos and text', 'Repetitive or unreadable in some layouts'],
        ['Fake buttons', 'Against Google Ads policy'],
        ['Blank space over 80%', 'The product should be the focus'],
        ['Collages and composite backgrounds', 'Not recommended'],
      ],
    },
  ],
  how: {
    title: 'Where Display is going',
    paragraphs: [
      [
        'Google says ',
        { label: 'Google Display Ads campaigns are moving to Demand Gen', href: G.guide },
        '. Since June 2026 eligible advertisers can move campaigns with a migration tool; later, new campaigns can only be created in Demand Gen.',
      ],
      [
        'Videos can be added too: Google shows them instead of images when it expects better performance. With a feed, ads show in dynamic and static formats.',
      ],
    ],
    bullets: [
      ['Upload several headlines and images.'],
      ['Use clean photos without overlays.'],
      ['Add a video if you have one.'],
    ],
  },
  mistakes: [
    { title: 'Text on images', body: ['It clashes with the headline.'] },
    { title: 'One image only', body: ['Google has nothing to combine.'] },
    { title: 'Ignoring Demand Gen', body: ['New Display campaigns will move there.'] },
  ],
  steps: [
    { title: 'Network', body: ['See ', { label: 'Google Display Network', href: '/glossary/google-display-network' }, '.'] },
    { title: 'Next home', body: ['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, '.'] },
    { title: 'Search version', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
  ],
  faq: [
    { q: 'How many images can a responsive display ad have?', a: 'Up to 15 images per aspect ratio, in horizontal, square and vertical.' },
    { q: 'Can I control exactly how the ad looks?', a: 'Not with responsive display ads. For full control, upload your own image ads.' },
    { q: 'Are Display campaigns going away?', a: 'They are moving to Demand Gen. Google says new campaigns will later be created only in Demand Gen.' },
  ],
  bottomLine:
    'Responsive display ads turn your assets into ads for every slot. Give Google several clean images and headlines, and plan for the move to Demand Gen.',
  related: ['google-display-network', 'demand-gen', 'responsive-search-ads', 'image-assets', 'ad-formats'],
  sources: [
    { label: 'Google Ads Help: About responsive display ads', href: G.about },
    { label: 'Google Ads Help: Best practices guide for responsive display ads', href: G.guide },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
