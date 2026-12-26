import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  about: 'https://support.google.com/google-ads/answer/6072565',
  rsa: 'https://support.google.com/google-ads/answer/10711524',
};

const term: GlossaryTerm = {
  slug: 'ad-customizers',
  term: 'Ad customizers',
  heading: 'What are ad customizers in Google Ads?',
  aliases: ['ad customizers', 'ad customizer', 'ad customisers', 'customizer attributes'],
  short: 'Placeholders in search ads that Google fills with your data, such as a price or model name, for each search',
  seoTitle: 'What Are Ad Customizers in Google Ads?',
  description:
    'Ad customizers fill placeholders in your search ads with your data, like a price or model, for each search. See attributes, priority order and an example.',
  definition:
    'Ad customizers are placeholders in curly brackets in a responsive search ad that Google replaces with values you store, such as a product name, price or discount. You define attributes once, set values at account, campaign, ad group or keyword level, and one ad can show hundreds of tailored versions. Any part of the ad can be customized except the URL.',
  takeaways: [
    'Write a placeholder in {curly brackets}; Google swaps in the stored value.',
    'Value priority: keyword, ad group, campaign, account, then default value.',
    'An ad with a customizer but no values cannot be reviewed.',
  ],
  simple:
    'An ad customizer is a blank in a sentence: "{Model} on sale for {Price}". Google fills the blanks with the right model and price for each person\'s search.',
  rule: {
    title: 'Which value does a customizer show?',
    paragraphs: [
      [
        'For responsive search ads, customizers ',
        { label: 'use values in this order: keyword, ad group, campaign, account, then default value', href: G.rsa },
        '.',
      ],
      [
        'The default value is used when nothing triggers the customizer or the text exceeds the character limit. Google adds that the text updates ',
        { label: 'do not reset the ad\'s performance data', href: G.about },
        '.',
      ],
    ],
    example: [
      [
        'Google\'s example: Scott sells hundreds of stand mixers. For the keyword "prowhip 300" he stores model ProWhip 300, 5 quarts, tilt-head, $199.',
      ],
      [
        'One ad template becomes "ProWhip 300 Stand Mixer. 5 quart tilt-head stand mixer. $199 USD". Another keyword fills the same ad with another model\'s details.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad customizers example from Google: keyword prowhip 300 fills the template with model ProWhip 300, 5 quart, tilt-head, $199',
  },
  share: 'Ad customizers: one ad, many versions',
  tables: [
    {
      id: 'customizer-data-types',
      title: 'Customizer data types',
      intro: [['From Google\'s setup page.']],
      head: ['Data type', 'Used for', 'Example'],
      rows: [
        ['Text', 'Product name', 'Hiking Shoes'],
        ['Price', 'Cost', '$24.99'],
        ['Number', 'Inventory count', '11'],
        ['Percent', 'Discount or rate', '35%'],
      ],
      outro: [['Google suggests always picking a data type, so the ad is reviewed faster.']],
    },
    {
      id: 'customizer-levels',
      title: 'Where to set values',
      intro: [['Google\'s examples of each level.']],
      head: ['Level', 'Good for', 'Example'],
      rows: [
        ['Keyword', 'Large inventory details', 'Price per model'],
        ['Campaign or ad group', 'Per category or brand', 'Number of models'],
        ['Account', 'One global value', 'Current discount'],
      ],
      outro: [
        [
          'Customizers for old expanded text ads ',
          { label: 'stopped serving on May 31, 2024', href: G.about },
          '; today they are used with responsive search ads.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to set up ad customizers',
    paragraphs: [
      [
        'There are ',
        { label: '4 steps: open business data, create attributes, enter values, insert them in the ad', href: G.rsa },
        '. Attributes live under Tools, Business data, Ad customizer attributes.',
      ],
      [
        'Attribute names should not start with an underscore or contain symbols such as arrows or vertical bars; Google warns these may get ads disapproved.',
      ],
      [
        'Customizers fit ',
        { label: 'responsive search ads', href: '/glossary/responsive-search-ads' },
        ' with many products, changing prices or time-limited sales.',
      ],
    ],
    bullets: [
      ['Create attributes with a data type.'],
      ['Set values per keyword, ad group, campaign or account.'],
      ['Add a default value for each placeholder.'],
      ['Insert {placeholders} in headlines or descriptions.'],
      ['Check the ad passes review.'],
    ],
  },
  mistakes: [
    { title: 'No values', body: ['An ad with an empty customizer cannot be reviewed.'] },
    { title: 'No default', body: ['Nothing sensible shows when no value triggers.'] },
    { title: 'Text too long', body: ['Over the limit, the default value shows instead.'] },
    { title: 'Stale prices', body: ['Update values when prices change.'] },
  ],
  steps: [
    { title: 'Pick what changes', body: ['Price, model, discount, stock.'] },
    { title: 'Choose the level', body: ['Keyword for detail, account for one value.'] },
    { title: 'Write a default', body: ['Short, always true.'] },
    {
      title: 'Watch Ad Strength',
      body: ['See ', { label: 'Ad Strength', href: '/glossary/ad-strength' }, '.'],
    },
  ],
  faq: [
    { q: 'What are ad customizers?', a: 'Placeholders in search ads that Google fills with values you store, such as product names, prices or discounts.' },
    { q: 'What part of an ad can be customized?', a: 'Any part of the ad text except the URL.' },
    { q: 'In what order are customizer values used?', a: 'Keyword, ad group, campaign, account, then the default value.' },
    { q: 'Do customizers reset ad performance data?', a: 'No. Google says the automatic text updates do not reset the ad\'s performance data.' },
  ],
  bottomLine:
    'Ad customizers let one responsive search ad speak to hundreds of products. Store clean values, always set a default, and keep prices current.',
  related: ['responsive-search-ads', 'ad-assets', 'ad-strength', 'text-ad'],
  sources: [
    { label: 'Google Ads Help: About ad customizers', href: G.about },
    { label: 'Google Ads Help: Create ad customizers for responsive search ads', href: G.rsa },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
