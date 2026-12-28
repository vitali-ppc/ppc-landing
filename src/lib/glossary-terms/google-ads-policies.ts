import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Advertising Policies Help, pages read in full on 2026-12-28.
const G = {
  policies: 'https://support.google.com/google-ads/answer/6008942',
  suspend: 'https://support.google.com/google-ads/answer/2375414',
};

const term: GlossaryTerm = {
  slug: 'google-ads-policies',
  term: 'Google Ads policies',
  heading: 'What are Google Ads policies?',
  aliases: ['Google Ads policies', 'Google Ads policy', 'advertising policies', 'ad policies', 'policy violation'],
  short: 'The rules every Google ad, asset and landing page must follow: prohibited content, prohibited practices, restricted content and editorial standards',
  seoTitle: 'Google Ads Policies: The 4 Areas and What Happens',
  description:
    'Google Ads policies decide which ads can run. See the 4 policy areas, how Google enforces them, when accounts get suspended and how to fix or appeal a disapproval.',
  definition:
    'Google Ads policies are the rules that ads, assets, websites and apps must follow to run on the Google Network. They cover 4 areas: prohibited content, prohibited practices, restricted content and features, and editorial and technical requirements. Google enforces them with AI and human review, disapproving ads and suspending accounts for repeat or egregious violations.',
  takeaways: [
    'Four areas: prohibited, practices, restricted, editorial.',
    'Disapproved ads can be fixed or appealed.',
    'Egregious violations mean suspension without warning.',
  ],
  simple:
    'Policies are the house rules of Google Ads: some things are banned, some allowed with limits, and all ads must look clean.',
  rule: {
    title: 'What are the 4 areas?',
    paragraphs: [
      [
        'Google groups its rules into ',
        { label: 'Prohibited content, Prohibited practices, Restricted content and features, and Editorial and technical', href: G.policies },
        '. The English version is the official one used for enforcement.',
      ],
    ],
    example: [
      ['Prohibited: counterfeit goods. Restricted: alcohol, gambling, healthcare, financial services.'],
      ['Editorial: "FREE", "f-r-e-e" and "F₹€€!!" are not allowed as gimmicky text.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google Ads policies: four areas, prohibited content, prohibited practices, restricted content and editorial and technical, enforced by AI and human review',
  },
  share: 'Google Ads policies: the house rules',
  tables: [
    {
      id: 'policy-areas',
      title: 'The 4 policy areas',
      intro: [["From Google's Advertising Policies overview."]],
      head: ['Area', 'Meaning', 'Examples'],
      rows: [
        ['Prohibited content', 'Cannot be advertised', 'Counterfeits, dangerous products'],
        ['Prohibited practices', 'Cannot be done', 'Cloaking, misrepresentation, data misuse'],
        ['Restricted content', 'Allowed with limits', 'Alcohol, gambling, healthcare, finance'],
        ['Editorial and technical', 'Quality standards', 'Gimmicky text, broken destinations'],
      ],
    },
    {
      id: 'policy-enforcement',
      title: 'What can happen',
      intro: [["From Google's policies and suspensions articles."]],
      head: ['Situation', 'Result'],
      rows: [
        ['Ad violates a policy', 'Disapproved; fix it or appeal'],
        ['Repeat violations', 'Strikes; warning at least 7 days before suspension'],
        ['Egregious violation', 'Immediate suspension without warning'],
        ['Restricted content, certified', 'Eligible (limited) in allowed locations'],
      ],
    },
  ],
  how: {
    title: 'How enforcement works',
    paragraphs: [
      [
        'Google uses AI modeled on human reviewers, with experts for complex cases. For repeat violations ',
        { label: 'this notification will be sent at least 7 days before a suspension action', href: G.suspend },
        '. Egregious violations lead to immediate suspension.',
      ],
      [
        'Accounts can also be suspended for billing issues, such as an unpaid balance or a chargeback, or temporarily for unauthorized access.',
      ],
    ],
    bullets: [
      ['Read the policy before launching sensitive ads.'],
      ['Fix or appeal disapprovals quickly.'],
      ['Get certified for restricted categories.'],
    ],
  },
  mistakes: [
    { title: 'Ignoring local law', body: ['You must follow laws where ads show.'] },
    { title: 'Gimmicky text', body: ['Caps and symbols get disapproved.'] },
    { title: 'Repeating violations', body: ['Strikes can lead to suspension.'] },
  ],
  steps: [
    { title: 'Ad status', body: ['See ', { label: 'ad eligibility', href: '/glossary/ad-eligibility' }, '.'] },
    { title: 'Who advertises', body: ['See ', { label: 'Google Ads Transparency Center', href: '/glossary/google-ads-transparency-center' }, '.'] },
    { title: 'Where ads show', body: ['See ', { label: 'brand safety', href: '/glossary/brand-safety' }, '.'] },
  ],
  faq: [
    { q: 'What happens if my ad breaks a policy?', a: 'It is disapproved and does not serve. You can fix the ad or appeal the decision.' },
    { q: 'Can Google suspend my account without warning?', a: 'Yes, for egregious violations. For repeat violations, Google warns at least 7 days before suspension.' },
    { q: 'Can I advertise alcohol or gambling?', a: 'Restricted content can run with limits, and some categories, such as gambling, need Google certification.' },
  ],
  bottomLine:
    'Google Ads policies decide what can run and where. Know the 4 areas, fix disapprovals fast and get certified before advertising restricted categories.',
  related: ['ad-eligibility', 'google-ads-transparency-center', 'brand-safety', 'landing-page', 'google-ads-billing'],
  sources: [
    { label: 'Advertising Policies Help: Google Ads policies', href: G.policies },
    { label: 'Advertising Policies Help: Google Ads account suspensions overview', href: G.suspend },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
