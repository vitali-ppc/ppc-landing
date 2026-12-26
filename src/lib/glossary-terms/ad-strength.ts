import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, page read in full on 2026-12-26.
const G = {
  strength: 'https://support.google.com/google-ads/answer/9921843',
  rsa: 'https://support.google.com/google-ads/answer/7684791',
  guide: 'https://support.google.com/google-ads/answer/12159142',
};

const term: GlossaryTerm = {
  slug: 'ad-strength',
  term: 'Ad strength',
  heading: 'What is Ad Strength in Google Ads?',
  aliases: ['Ad Strength', 'ad strength', 'ad strength rating', 'RSA ad strength'],
  short: 'Google\'s rating from Incomplete to Excellent of how well a responsive search ad\'s assets match its keywords',
  seoTitle: 'What Is Ad Strength in Google Ads? What It Measures',
  description:
    'Ad Strength rates a responsive search ad from Incomplete to Excellent. See what it checks, what it does not, and 3 levers: keywords, variety, sitelinks.',
  definition:
    'Ad Strength is Google\'s rating of a responsive search ad, from Incomplete through Poor, Average and Good to Excellent. It checks how well your headlines, descriptions and sitelinks match the keywords in the ad group, and comes with action items. It does not decide whether the ad can show and is not used for Ad Rank or Quality Score.',
  takeaways: [
    'Five levels: Incomplete, Poor, Average, Good, Excellent.',
    'It is feedback, not a ranking factor: not part of Ad Rank, Quality Score or eligibility.',
    'Three levers: keywords in headlines, 15 unique headlines and 4 descriptions, 6+ sitelinks.',
  ],
  simple:
    'Ad Strength is a teacher checking your homework before you hand it in. It says if you wrote enough different answers that fit the question. It does not grade the exam itself.',
  rule: {
    title: 'What does Ad Strength check?',
    paragraphs: [
      [
        'Ad Strength is ',
        { label: 'determined by how well your creative combinations match the keywords in your ad groups', href: G.strength },
        '. It also counts how many unique headlines and descriptions you have and how many sitelinks the ad can use.',
      ],
      [
        'Google is direct about the limit: it ',
        { label: 'is not used to calculate Ad Rank, Quality Score or auction wins', href: G.strength },
        ', and does not judge landing pages or new keywords.',
      ],
    ],
    example: [
      [
        'Example: an ad group with the keyword "trail running shoes" has 6 headlines, none containing that phrase, and 2 sitelinks. Rating: Poor.',
      ],
      [
        'Add "Trail Running Shoes" whole inside one headline, grow to 15 unique headlines and 4 descriptions, add 4 sitelinks to reach 6. These are exactly the levers Google lists.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad Strength example: 6 headlines without the keyword and 2 sitelinks rated Poor; keyword in a headline, 15 headlines, 4 descriptions and 6 sitelinks move toward Excellent',
  },
  share: 'Ad Strength: keywords, variety, 6+ sitelinks',
  tables: [
    {
      id: 'ad-strength-levers',
      title: 'What moves Ad Strength?',
      intro: [['The factors Google lists.']],
      head: ['Factor', 'What Google wants', 'Note'],
      rows: [
        ['Keyword relevance', 'Keywords in headlines', 'Whole, in one headline'],
        ['Quantity', '15 headlines, 4 descriptions', 'As many as you can'],
        ['Variety', 'Unique messages', 'No near-duplicates'],
        ['Sitelinks', '6 or more', 'Account, campaign or group'],
        ['Pinning', 'As little as possible', 'Pinning cuts combinations'],
      ],
      outro: [
        [
          'A keyword longer than 30 characters ',
          { label: 'goes in a 90-character description', href: G.strength },
          ' instead.',
        ],
      ],
    },
    {
      id: 'ad-strength-is-not',
      title: 'What Ad Strength is and is not',
      intro: [['A common mix-up, which Google names itself.']],
      head: ['Question', 'Answer', 'Source'],
      rows: [
        ['Blocks the ad?', 'No', 'Google Ads Help'],
        ['Part of Ad Rank?', 'No', 'Google Ads Help'],
        ['Part of Quality Score?', 'No', 'Google Ads Help'],
        ['Judges landing page?', 'No', 'Google Ads Help'],
      ],
      outro: [
        [
          'Google still links it to results: going from Poor to Excellent ',
          { label: 'brings 15% more conversions on average', href: G.strength },
          ', by its internal data.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to read Ad Strength',
    paragraphs: [
      [
        'You see it ',
        { label: 'while creating or editing the ad, and in the "Ad strength" column', href: G.strength },
        ' of the Ads table. Click the rating to read the action items.',
      ],
      [
        'It is dynamic: it ',
        { label: 'recalculates whenever you change keywords, assets or structure', href: G.strength },
        '. An ad rated Good can drop when you add new keywords to the ad group.',
      ],
      [
        'With text customization on, Ad Strength ',
        { label: 'counts your text and Google\'s generated text together', href: G.strength },
        '. Google also suggests at least 2 Good or Excellent ',
        { label: 'responsive search ads', href: '/glossary/responsive-search-ads' },
        ' per ad group.',
      ],
    ],
    bullets: [
      ['Open the ad and read the rating and action items.'],
      ['Put your main keywords whole inside headlines.'],
      ['Fill 15 unique headlines and 4 descriptions.'],
      ['Make sure 6 or more sitelinks apply.'],
      ['Pin only what you must.'],
    ],
  },
  mistakes: [
    { title: 'Chasing Excellent at any cost', body: ['It is feedback, not an auction factor. Results matter more.'] },
    { title: 'Near-duplicate headlines', body: ['Fifteen versions of one message add little variety.'] },
    { title: 'Splitting a keyword', body: ['A keyword split across two headlines does not count.'] },
    { title: 'Pinning everything', body: ['It blocks combinations and lowers the rating.'] },
  ],
  steps: [
    { title: 'Check the column', body: ['Add "Ad strength" from Columns, Attributes.'] },
    { title: 'Fix Incomplete first', body: ['Usually a missing final URL or missing keywords.'] },
    { title: 'Add keywords to headlines', body: ['Use the popular keywords Google shows during editing.'] },
    { title: 'Reach 6 sitelinks', body: ['Count all levels: account, campaign and ad group.'] },
  ],
  faq: [
    { q: 'What is Ad Strength?', a: 'A rating from Incomplete to Excellent of how well a responsive search ad\'s assets match the ad group\'s keywords, with action items.' },
    { q: 'Does Ad Strength affect Ad Rank?', a: 'No. Google says it is not used to calculate Ad Rank, Quality Score or auction wins.' },
    { q: 'How do I improve Ad Strength?', a: 'Put keywords in headlines, add up to 15 unique headlines and 4 descriptions, and have at least 6 sitelinks.' },
    { q: 'Can an ad with Poor Ad Strength show?', a: 'Yes. Ad Strength does not determine whether an ad is eligible to serve.' },
  ],
  bottomLine:
    'Ad Strength tells you if a responsive search ad has enough relevant, varied assets. Use its action items, but judge the ad by conversions, not by the rating.',
  related: ['responsive-search-ads', 'text-ad', 'quality-score', 'ad-rank', 'asset-group'],
  sources: [
    { label: 'Google Ads Help: About Ad Strength for responsive search ads', href: G.strength },
    { label: 'Google Ads Help: About responsive search ads', href: G.rsa },
    { label: 'Google Ads Help: Your guide to responsive search ads', href: G.guide },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
