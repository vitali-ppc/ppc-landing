import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. The example is made up.
const G = {
  about: 'https://support.google.com/google-ads/answer/9566341',
  assets: 'https://support.google.com/google-ads/answer/7331111',
};

const term: GlossaryTerm = {
  slug: 'image-assets',
  term: 'Image assets',
  heading: 'What are image assets in Google Search ads?',
  aliases: ['image assets', 'image asset', 'image extensions', 'Search image assets', 'images in search ads'],
  short: 'Images you upload to show next to your Search text ads',
  seoTitle: 'What Are Image Assets in Google Ads? Specs and Rules',
  description:
    'Image assets add pictures to your Search text ads. See eligibility, image sizes, the 20-image limit, how clicks are charged and how to set them up well.',
  definition:
    'Image assets let you add your own images to Search text ads, so the ad shows headlines, descriptions, URL and an image. A square 1:1 image is required, a landscape 1.91:1 image is recommended. Clicks on the image cost the same CPC as a click on the headline. The account must meet eligibility rules first.',
  takeaways: [
    'Square image required, landscape recommended.',
    'Up to 20 images per campaign.',
    'No added text, logos or overlays.',
  ],
  simple:
    'An image asset is the photo in a shop window next to the price tag: the text says what it is, the picture shows it.',
  rule: {
    title: 'Who can use them?',
    paragraphs: [
      [
        'Your account must be ',
        { label: 'open for at least 60 days', href: G.about },
        ', have a good policy history, active campaigns and text ads, Search spend above 0 in the last 30 days and an eligible vertical. The option to create image assets appears only when you meet all of these.',
      ],
    ],
    example: [
      ['Made-up example: a garden furniture shop adds 4 images to its "teak tables" ad group: 3 square, 1 landscape, all real product photos.'],
      ['None has a logo or price text on top, so they pass review.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Image assets: square 1:1 required, landscape 1.91:1 recommended, at least 4 images per ad group, same CPC as a headline click',
  },
  share: 'Image assets: pictures in your Search ads',
  tables: [
    {
      id: 'image-asset-specs',
      title: 'Image specs',
      intro: [["From Google's image assets article."]],
      head: ['Aspect ratio', 'Minimum', 'Recommended'],
      rows: [
        ['Square 1:1 (required)', '300 x 300', '1200 x 1200'],
        ['Landscape 1.91:1 (optional)', '600 x 314', '1200 x 628'],
        ['Files', 'PNG or JPG', 'Up to 5120 KB'],
      ],
    },
    {
      id: 'image-asset-level',
      title: 'Where to add them',
      intro: [["Google's advice on account structure."]],
      head: ['Level', 'Why'],
      rows: [
        ['Ad group', 'Strictest relevance'],
        ['Campaign', 'Faster setup when images fit all ads'],
        ['Either', 'At least 4 unique images'],
      ],
    },
  ],
  how: {
    title: 'How to get them shown',
    paragraphs: [
      [
        'You cannot pick the layout: ',
        { label: "you can't control which format will serve as the determination is auction-dependent", href: G.about },
        '. Google recommends 4 unique images with at least one square and one landscape, and opting in to dynamic image assets too.',
      ],
      [
        'If an image shows, description position 2 may be cut. Pin legally required text to headline 1, headline 2 or description 1.',
      ],
    ],
    bullets: [
      ['Use real product or service photos.'],
      ['Keep key content in the center 80%.'],
      ['Match images to keywords and landing page.'],
      ['Add both aspect ratios.'],
    ],
  },
  mistakes: [
    { title: 'Text or logos on the image', body: ['Such images are disapproved.'] },
    { title: 'Only one image', body: ['Fewer formats can serve.'] },
    { title: 'Legal text in description 2', body: ['It may be cut when an image shows.'] },
  ],
  steps: [
    { title: 'Other assets', body: ['See ', { label: 'ad assets', href: '/glossary/ad-assets' }, '.'] },
    { title: 'The ad', body: ['See ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'] },
    { title: 'Clicks', body: ['See ', { label: 'CTR', href: '/glossary/click-through-rate' }, '.'] },
  ],
  faq: [
    { q: 'How much do image asset clicks cost?', a: 'The same CPC as a click on the text headline.' },
    { q: 'How many images can I upload?', a: 'Up to 20, and that is a total limit across the whole campaign.' },
    { q: 'Why can I not add image assets?', a: 'The option appears only when the account meets all requirements: 60+ days old, good policy history, Search spend in the last 30 days, eligible vertical.' },
  ],
  bottomLine:
    'Image assets add pictures to Search ads. Upload at least 4 clean, relevant images in both aspect ratios and keep text and logos off them.',
  related: ['ad-assets', 'responsive-search-ads', 'click-through-rate', 'price-assets', 'location-assets'],
  sources: [
    { label: 'Google Ads Help: About image assets for Search campaigns', href: G.about },
    { label: 'Google Ads Help: About assets', href: G.assets },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
