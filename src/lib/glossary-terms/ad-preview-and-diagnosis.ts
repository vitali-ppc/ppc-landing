import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/148778',
  check: 'https://support.google.com/google-ads/answer/1704364',
};

const term: GlossaryTerm = {
  slug: 'ad-preview-and-diagnosis',
  term: 'Ad Preview and Diagnosis',
  heading: 'What is the Ad Preview and Diagnosis tool?',
  aliases: ['Ad Preview and Diagnosis', 'ad preview and diagnosis tool', 'Ad preview tool', 'ad preview', 'why is my ad not showing'],
  short: 'A Google Ads tool that shows whether your ad would appear for a search, and why not, without adding impressions',
  seoTitle: 'Ad Preview and Diagnosis Tool: Check Your Google Ad',
  description:
    'The Ad Preview and Diagnosis tool shows whether your ad appears for a search and why not, without adding impressions. See how to use it and what its messages mean.',
  definition:
    'Ad Preview and Diagnosis is a Google Ads tool that previews the search results page for a keyword and shows whether your ad and its assets would appear. If the ad is not showing, it gives diagnostics. Unlike searching on Google yourself, it does not add impressions to your account. Find it under Tools, Troubleshooting.',
  takeaways: [
    'Checks your ad without adding impressions.',
    'Explains why an ad is not showing.',
    'Better than searching Google yourself.',
  ],
  simple:
    'It is a private window onto the search results: you see your ad without Google counting you as a viewer.',
  rule: {
    title: 'Why not just search on Google?',
    paragraphs: [
      [
        'Google warns that by searching for your own ad ',
        { label: "you'll accumulate impressions without clicks, which can lower your clickthrough rate", href: G.check },
        '. And if you never click, Google may stop showing you that ad at all.',
      ],
    ],
    example: [
      ['Made-up case: you search for your keyword ten times a day and never click.'],
      ['Those are ten impressions with no clicks, and soon you may not see the ad yourself.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Ad Preview and Diagnosis: enter a keyword, see the preview and whether the ad shows, and read the reason if it does not',
  },
  share: 'Ad Preview and Diagnosis: check your ad without counting',
  tables: [
    {
      id: 'preview-not-showing',
      title: 'Common reasons it shows "not showing"',
      intro: [["From Google's Ad Preview and Diagnosis article."]],
      head: ['Reason', 'What it means'],
      rows: [
        ['AI prioritization', 'Another candidate is identical or more relevant'],
        ['Inactive ad group', 'Paused groups do not appear in the tool'],
        ['Keywordless ad groups', 'DSA, AI Max or PMax win on Ad Rank'],
        ['Learning period', 'A bid strategy change is calibrating'],
        ['Low search volume', 'Too little history to simulate'],
      ],
    },
    {
      id: 'preview-uses',
      title: 'When to use it',
      intro: [['Uses Google lists.']],
      head: ['Task', 'Why'],
      rows: [
        ['See your ad live', 'No effect on impression data'],
        ['Troubleshoot a keyword', 'Diagnostics explain the gap'],
        ['Check assets', 'Shows which assets appear'],
      ],
    },
  ],
  how: {
    title: 'How to use it',
    paragraphs: [
      [
        'Open Tools, Troubleshooting, Ad preview and diagnosis. Set the location, language and device, enter a search term and read the result. The tool ',
        { label: 'may not reflect all campaign activity', href: G.about },
        ', and your ad may disappear from it once the campaign hits its daily budget.',
      ],
      [
        'If ads are not showing, check account status first: billing verification or a security suspension stops all ads.',
      ],
    ],
    bullets: [
      ['Match location and device to your targeting.'],
      ['Use "Share this search" to send the view.'],
      ['Check account status first.'],
    ],
  },
  mistakes: [
    { title: 'Googling your own ad', body: ['It adds impressions and lowers CTR.'] },
    { title: 'Wrong location setting', body: ['The preview must match your targeting.'] },
    { title: 'Ignoring the budget', body: ['A spent budget hides the ad.'] },
  ],
  steps: [
    { title: 'Status', body: ['See ', { label: 'ad eligibility', href: '/glossary/ad-eligibility' }, '.'] },
    { title: 'Auction', body: ['See ', { label: 'Ad Rank', href: '/glossary/ad-rank' }, '.'] },
    { title: 'Keywordless', body: ['See ', { label: 'Dynamic Search Ads', href: '/glossary/dynamic-search-ads' }, '.'] },
  ],
  faq: [
    { q: 'Does the preview tool count impressions?', a: 'No. Google says it avoids accumulating ad impressions.' },
    { q: 'Why does my ad not show in the preview?', a: 'Common reasons: another ad group is preferred, the ad group is paused, a keywordless ad group won, the budget is spent or the account has a status issue.' },
    { q: 'Where is the tool?', a: 'Under Tools, Troubleshooting, Ad preview and diagnosis.' },
  ],
  bottomLine:
    'Use Ad Preview and Diagnosis instead of searching for your own ad. It shows whether the ad would appear and why not, without touching your stats.',
  related: ['ad-eligibility', 'ad-rank', 'dynamic-search-ads', 'click-through-rate', 'learning-phase'],
  sources: [
    { label: 'Google Ads Help: About the Ad preview and diagnosis tool', href: G.about },
    { label: 'Google Ads Help: Check where your ad appears on Google search results', href: G.check },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
