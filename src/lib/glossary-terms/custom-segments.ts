import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  custom: 'https://support.google.com/google-ads/answer/9805516',
  segments: 'https://support.google.com/google-ads/answer/2497941',
};

const term: GlossaryTerm = {
  slug: 'custom-segments',
  term: 'Custom segments',
  heading: 'What are custom segments in Google Ads?',
  aliases: ['custom segments', 'custom segment', 'custom audiences', 'custom intent', 'custom affinity'],
  short: 'Audiences you build yourself from keywords, website URLs and app names that describe your ideal customer',
  seoTitle: 'What Are Custom Segments in Google Ads?',
  description:
    'Custom segments are audiences you build from keywords, URLs and apps that describe your ideal customer. See the three inputs and Google\'s runner example.',
  definition:
    'Custom segments are Google Ads audiences you define yourself by entering keywords, website URLs and app names that describe your ideal customer. Google then reaches people with matching interests, browsing or search behavior. They work in Display, Gmail, Demand Gen and Video campaigns; in Performance Max they are used as audience signals.',
  takeaways: [
    'Three inputs: keywords (interests or searches), URLs, and apps.',
    'URLs and apps describe people; ads do not necessarily show on those sites.',
    'Keywords can mean people who searched those terms on Google and YouTube.',
  ],
  simple:
    'Google\'s ready-made audiences are like off-the-rack clothes. Custom segments are made to measure: you describe your customer in words, sites and apps, and Google finds people who fit.',
  rule: {
    title: 'What can you put in a custom segment?',
    paragraphs: [
      [
        'Keywords reach people ',
        { label: 'with those interests or purchase intentions, or people who searched those terms on Google properties', href: G.custom },
        '. The search option works only on campaigns running on Google properties.',
      ],
      [
        'URLs reach people who browse similar websites, and apps reach people who use similar apps. Google notes ',
        { label: 'this does not mean your ads will show on those URLs or apps', href: G.custom },
        '.',
      ],
    ],
    example: [
      [
        'Google\'s example: instead of the broad Sports Fans affinity segment, a running shoe company wants Avid Marathon Runners.',
      ],
      [
        'It enters interests like "5K runs", "triathlon athlete" and "long distance runner", URLs of marathon training sites, and Health & Fitness apps such as Google Fit.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Custom segments example from Google: a running shoe brand builds Avid Marathon Runners from keywords like 5K runs, marathon training URLs and fitness apps, instead of Sports Fans',
  },
  share: 'Custom segments: describe your customer, Google finds them',
  tables: [
    {
      id: 'custom-inputs',
      title: 'Custom segment inputs',
      intro: [['From Google\'s custom segments page.']],
      head: ['Input', 'Reaches people who', 'Note'],
      rows: [
        ['Keywords: interests', 'Show these interests or intent', 'Default'],
        ['Keywords: searches', 'Searched these on Google, YouTube', 'Google properties only'],
        ['URLs', 'Browse similar sites', 'Ads not on those sites'],
        ['Apps', 'Use similar apps', 'Ads not in those apps'],
      ],
      outro: [['Custom segments cannot be shared from one account to another.']],
    },
    {
      id: 'custom-vs-ready',
      title: 'Custom vs ready-made segments',
      intro: [['How they compare.']],
      head: ['Point', 'Custom segment', 'Affinity or in-market'],
      rows: [
        ['Built by', 'You', 'Google'],
        ['Precision', 'Narrow, your words', 'Broad categories'],
        ['Example', 'Avid Marathon Runners', 'Sports Fans'],
      ],
      outro: [
        [
          'See ',
          { label: 'affinity audiences', href: '/glossary/affinity-audiences' },
          ' and ',
          { label: 'in-market audiences', href: '/glossary/in-market-audiences' },
          '.',
        ],
      ],
    },
  ],
  how: {
    title: 'How to create a custom segment',
    paragraphs: [
      [
        'Go to Tools, ',
        { label: 'Audience manager, Custom segments', href: G.custom },
        ', press plus, name it, and enter keywords, URLs or apps. Then add it to a campaign or ad group under Audiences.',
      ],
      [
        'Based on your goals and bidding, Google chooses an audience focused on reach, consideration or performance from the same inputs.',
      ],
      [
        'Performance Max has no classic audience targeting, so the segment works there as a ',
        { label: 'signal, not a limit', href: G.segments },
        '.',
      ],
    ],
    bullets: [
      ['List the terms your best customers search.'],
      ['Add competitor or niche site URLs.'],
      ['Add apps your customers use.'],
      ['Choose interests or Google searches for keywords.'],
      ['Add the segment to Display, Video or Demand Gen.'],
    ],
  },
  mistakes: [
    { title: 'Expecting ads on the URLs', body: ['URLs describe people, not placements.'] },
    { title: 'Too broad keywords', body: ['"Shoes" is wider than "marathon shoes".'] },
    { title: 'Using it in Search', body: ['Custom segments are for Display, Gmail, Demand Gen and Video.'] },
    { title: 'Mixing unrelated themes', body: ['One customer type per segment.'] },
  ],
  steps: [
    { title: 'Describe one customer', body: ['Words, sites and apps they use.'] },
    { title: 'Pick the keyword mode', body: ['Interests, or searches on Google.'] },
    {
      title: 'Widen carefully',
      body: ['See ', { label: 'audience expansion', href: '/glossary/audience-expansion' }, '.'],
    },
    {
      title: 'Feed Demand Gen',
      body: ['See ', { label: 'Demand Gen', href: '/glossary/demand-gen' }, '.'],
    },
  ],
  faq: [
    { q: 'What are custom segments?', a: 'Audiences you build from keywords, URLs and apps that describe your ideal customer.' },
    { q: 'Where can I use custom segments?', a: 'In Display, Gmail, Demand Gen and Video campaigns; in Performance Max as audience signals.' },
    { q: 'Will my ads show on the URLs I enter?', a: 'Not necessarily. URLs reach people who browse similar sites; they are not placements.' },
    { q: 'Can I share custom segments between accounts?', a: 'No. Custom segments are not shareable from one account to another.' },
  ],
  bottomLine:
    'Custom segments let you describe your exact customer instead of picking a broad category. Use specific keywords, sites and apps, and remember they describe people, not placements.',
  related: ['affinity-audiences', 'in-market-audiences', 'audience-expansion', 'demand-gen', 'customer-match'],
  sources: [
    { label: 'Google Ads Help: About custom segments', href: G.custom },
    { label: 'Google Ads Help: About audience segments', href: G.segments },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
