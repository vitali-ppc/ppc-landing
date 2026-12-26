import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  text: 'https://support.google.com/google-ads/answer/1704389',
  eta: 'https://support.google.com/google-ads/answer/7056544',
  rsa: 'https://support.google.com/google-ads/answer/7684791',
};

const term: GlossaryTerm = {
  slug: 'text-ad',
  term: 'Text ad',
  heading: 'What is a text ad?',
  aliases: ['text ad', 'Text ad', 'text ads', 'expanded text ad', 'expanded text ads', 'ETA'],
  short: 'A words-only search ad: headlines, a display URL and descriptions. New ones are now responsive search ads',
  seoTitle: 'What Is a Text Ad in Google Ads? Text Ads vs RSAs',
  description:
    'A text ad is a words-only ad on Google Search. See its character limits, why expanded text ads can no longer be created, and what replaced them.',
  definition:
    'A text ad is a words-only ad that shows above or below Google search results. It has three parts: headlines, a display URL and descriptions. Since June 30, 2022 you cannot create or edit expanded text ads. New text ads on Search are responsive search ads, which mix up to 15 headlines and 4 descriptions.',
  takeaways: [
    'A text ad has up to 3 headlines of 30 characters, 2 descriptions of 90 characters and 2 path fields of 15.',
    'Old expanded text ads still run and can be paused, but cannot be created or edited.',
    'Responsive search ads are today\'s text ads: you give up to 15 headlines and 4 descriptions, Google combines them.',
  ],
  simple:
    'A text ad is a small classified ad in the search results: a title, a web address and two lines of text. In the old version you wrote one fixed ad. Now you write many lines and Google puts them together.',
  rule: {
    title: 'What are the character limits of a text ad?',
    paragraphs: [
      [
        'The limits are ',
        { label: 'the same in every language', href: G.text },
        ', but each character in Korean, Japanese or Chinese counts as two.',
      ],
      [
        'Responsive search ads use the same lengths per line. The difference is how many lines you give: ',
        { label: 'at least 3 and up to 15 headlines, at least 2 and up to 4 descriptions', href: G.rsa },
        '.',
      ],
    ],
    example: [
      [
        'Example: an expanded text ad could hold 3 x 30 + 2 x 90 = 270 characters of headlines and descriptions, and you wrote exactly the ad people saw.',
      ],
      [
        'A full responsive search ad holds 15 x 30 + 4 x 90 = 810 characters, three times as much. Google shows only a few lines at a time, so each line has to work on its own.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Text ad example: an expanded text ad holds 3 x 30 + 2 x 90 = 270 characters. A responsive search ad holds 15 x 30 + 4 x 90 = 810 characters, and Google picks which lines to show',
  },
  share: 'Text ad: headlines, display URL, descriptions',
  tables: [
    {
      id: 'text-ad-limits',
      title: 'Text ad character limits',
      intro: [['From Google\'s text ad page.']],
      head: ['Field', 'Max length', 'How many'],
      rows: [
        ['Headline', '30 characters', '3 (ETA), up to 15 (RSA)'],
        ['Description', '90 characters', '2 (ETA), up to 4 (RSA)'],
        ['Path', '15 characters', '2, optional'],
      ],
      outro: [
        [
          'The domain in the display URL ',
          { label: 'comes from your final URL', href: G.eta },
          '. The path fields only add words after it.',
        ],
      ],
    },
    {
      id: 'eta-vs-rsa',
      title: 'Expanded text ads vs responsive search ads',
      intro: [['The old and the new text ad on Search.']],
      head: ['Point', 'Expanded text ad', 'Responsive search ad'],
      rows: [
        ['Create new', 'No, since June 2022', 'Yes'],
        ['Headlines', '2 required, 1 optional', '3 to 15'],
        ['Who builds the ad', 'You, one fixed ad', 'Google, from your lines'],
      ],
      outro: [['Old expanded text ads keep running and reporting. If they still work, you can leave them, but you cannot change a word.']],
    },
  ],
  how: {
    title: 'How does a text ad show on Google?',
    paragraphs: [
      [
        'Text ads on the Search Network ',
        { label: 'show above and below Google search results', href: G.text },
        '. Headlines are separated by a vertical bar and may look different on phones. The third headline and second description show only when there is space.',
      ],
      [
        'Low-quality ads ',
        { label: 'may hardly show at all, even with high bids', href: G.text },
        '. Ad assets, like a phone number or extra links, can be added to a text ad and make it bigger.',
      ],
    ],
    bullets: [
      ['You write headlines, descriptions and the final URL.'],
      ['Someone searches for one of your keywords.'],
      ['Google runs the auction and decides if your ad shows.'],
      ['With a responsive search ad, Google picks the best lines for this search.'],
      ['The ad shows with your display URL and any assets.'],
    ],
  },
  mistakes: [
    { title: 'Waiting to edit an old ad', body: ['Expanded text ads cannot be edited. A change means a new responsive search ad.'] },
    { title: '15 versions of one headline', body: ['Lines that say the same thing give Google nothing to test. Write different benefits, prices and calls to action.'] },
    { title: 'Lines that need each other', body: ['In a responsive search ad any headline can show next to any other. Each one must make sense alone.'] },
    { title: 'Ignoring the search words', body: ['People notice headlines that repeat what they searched for. Put your main keyword in some headlines.'] },
  ],
  steps: [
    { title: 'Find old text ads', body: ['Filter ads by type "Expanded text ad" and see which ones still get traffic.'] },
    { title: 'Write a responsive search ad', body: ['Use the best lines from the old ad, then add new headlines up to 15.'] },
    { title: 'Run both for a while', body: ['Keep the old ad until the new one has enough data to compare.'] },
    {
      title: 'Read asset performance',
      body: ['See which headlines work. More in ', { label: 'responsive search ads', href: '/glossary/responsive-search-ads' }, '.'],
    },
  ],
  faq: [
    { q: 'Can I still create text ads in Google Ads?', a: 'Not expanded text ads: since June 30, 2022 they cannot be created or edited. On Search you create responsive search ads.' },
    { q: 'How long can a text ad headline be?', a: '30 characters per headline. Descriptions can be 90 characters and path fields 15.' },
    { q: 'Do old expanded text ads still run?', a: 'Yes. They keep serving and reporting, and you can pause, resume or remove them.' },
    { q: 'What replaced expanded text ads?', a: 'Responsive search ads, where you give up to 15 headlines and 4 descriptions and Google combines them.' },
  ],
  bottomLine:
    'A text ad is the classic words-only search ad, and today you make it as a responsive search ad. Keep each line short and able to stand alone, write different messages, and leave working old ads running until the new ones beat them.',
  related: ['responsive-search-ads', 'quality-score', 'click-through-rate', 'ad-rank'],
  sources: [
    { label: 'Google Ads Help: About text ads', href: G.text },
    { label: 'Google Ads Help: About expanded text ads', href: G.eta },
    { label: 'Google Ads Help: About responsive search ads', href: G.rsa },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
