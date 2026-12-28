import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28. Example URLs are made up.
const G = {
  setup: 'https://support.google.com/google-ads/answer/6305348',
  about: 'https://support.google.com/google-ads/answer/2375447',
};

const term: GlossaryTerm = {
  slug: 'tracking-template',
  term: 'Tracking template',
  heading: 'What is a tracking template in Google Ads?',
  aliases: ['tracking template', 'tracking templates', 'ValueTrack', 'ValueTrack parameters', 'lpurl'],
  short: 'A URL pattern that adds click details, such as device or match type, to your landing page URL with ValueTrack parameters',
  seoTitle: 'What Is a Tracking Template in Google Ads? With Examples',
  description:
    'A tracking template adds ValueTrack parameters like {device} and {matchtype} to your ad URLs. See how {lpurl} works, which levels you can set and common mistakes.',
  definition:
    'A tracking template is a URL pattern in Google Ads that adds tracking information to your landing page URL when an ad is clicked. It uses ValueTrack parameters in braces, such as {device} or {matchtype}, which Google replaces with real values. At account, campaign and ad group level it must include {lpurl}, which inserts your final URL.',
  takeaways: [
    'Start the template with {lpurl}.',
    'ValueTrack fills in click details like device.',
    'Changes take 24 to 48 hours to apply.',
  ],
  simple:
    'A tracking template is a label stuck on every visitor at the door saying which ad, device and keyword brought them in.',
  rule: {
    title: 'Why must the template include {lpurl}?',
    paragraphs: [
      [
        'Tracking templates at the account, campaign, or ad group level ',
        { label: 'must include a ValueTrack parameter that inserts your final URL, like {lpurl}', href: G.setup },
        '. Without it, the landing page URL breaks.',
      ],
      ['Add more parameters after a question mark, joined with ampersands (&).'],
    ],
    example: [
      ['Made-up URL: final URL example.com/shoes, template {lpurl}?device={device}&matchtype={matchtype}.'],
      ['A phone click on a phrase match keyword lands on example.com/shoes?device=m&matchtype=p.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Made-up example: final URL plus the template {lpurl}?device={device} becomes example.com/shoes?device=m after a phone click',
  },
  share: 'Tracking template: {lpurl} + ValueTrack parameters',
  tables: [
    {
      id: 'valuetrack-common',
      title: 'Common ValueTrack parameters',
      intro: [["Values from Google's parameter list."]],
      head: ['Parameter', 'Returns'],
      rows: [
        ['{matchtype}', 'e exact, p phrase, b broad, a AI Max keywordless'],
        ['{device}', 'm mobile, t tablet, c computer'],
        ['{network}', 'g Search, s partners, d Display, ytv YouTube, x Performance Max'],
        ['{keyword}', 'The matched keyword, blank without keywords'],
        ['{gclid}', 'The Google click identifier'],
      ],
    },
    {
      id: 'template-levels',
      title: 'Where you can set a tracking template',
      intro: [['Levels from Google\'s setup instructions.']],
      head: ['Level', 'Example use'],
      rows: [
        ['Account', 'One template for everything'],
        ['Campaign or ad group', 'Different tracking per campaign'],
        ['Ad, sitelink, keyword', 'Tracking for one element'],
        ['Asset group', 'Performance Max tracking'],
      ],
    },
  ],
  how: {
    title: 'How tracking works after the click',
    paragraphs: [
      [
        'After a click, Google Ads ',
        { label: 'replaces each ValueTrack parameter with a value describing the click', href: G.about },
        ', or with an empty space if it cannot insert one. You then see these values in Google Analytics or another tool.',
      ],
      [
        'Parallel tracking is the only click tracking method: the visitor goes straight to the final URL while measurement runs in the background. Template changes ',
        { label: 'take 24–48 hours to be reflected in your ads', href: G.about },
        '.',
      ],
    ],
    bullets: [
      ['Set the template at account level.'],
      ['Begin with {lpurl}.'],
      ['Click Test before saving.'],
      ['Avoid spaces in URLs.'],
    ],
  },
  mistakes: [
    { title: 'Forgetting {lpurl}', body: ['The landing page breaks.'] },
    { title: 'Spaces in the URL', body: ['They break the URL and the tracking.'] },
    { title: 'Expecting {keyword} everywhere', body: ['It is blank for AI Max, DSA and Performance Max matches.'] },
  ],
  steps: [
    { title: 'Click ID', body: ['See ', { label: 'GCLID', href: '/glossary/gclid' }, '.'] },
    { title: 'Read the data', body: ['See ', { label: 'GA4', href: '/glossary/ga4' }, '.'] },
    { title: 'Keywordless traffic', body: ['See ', { label: 'AI Max', href: '/glossary/ai-max' }, '.'] },
  ],
  faq: [
    { q: 'What is {lpurl} in Google Ads?', a: 'A ValueTrack parameter that inserts your final URL into the tracking template.' },
    { q: 'What is the difference between a final URL and a tracking template?', a: 'The final URL is the landing page. The tracking template wraps it with tracking parameters.' },
    { q: 'How long does a tracking template change take?', a: 'Google says 24 to 48 hours to be reflected in serving ads.' },
  ],
  bottomLine:
    'A tracking template adds click details to your landing page URL. Start with {lpurl}, add the ValueTrack parameters you need, test, and allow 24 to 48 hours.',
  related: ['gclid', 'conversion-tracking', 'ga4', 'ai-max', 'dynamic-search-ads'],
  sources: [
    { label: 'Google Ads Help: Set up tracking with ValueTrack parameters', href: G.setup },
    { label: 'Google Ads Help: About ValueTrack parameters', href: G.about },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
