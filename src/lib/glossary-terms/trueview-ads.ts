import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  upgrade: 'https://support.google.com/google-ads/answer/14906689',
  views: 'https://support.google.com/google-ads/answer/13982458',
  formats: 'https://support.google.com/google-ads/answer/2375464',
};

const term: GlossaryTerm = {
  slug: 'trueview-ads',
  term: 'TrueView ads',
  heading: 'What are TrueView ads on YouTube?',
  aliases: ['TrueView', 'TrueView ads', 'TrueView in-stream', 'TrueView view', 'trueview ads'],
  short: 'YouTube video ads you pay for only when a person watches 30 seconds, the whole ad or interacts',
  seoTitle: 'What Are TrueView Ads? YouTube Views Explained',
  description:
    'TrueView is Google\'s name for a paid YouTube view: 30 seconds, the full ad or a click. See what counts by format and the 2026 move to Video view campaigns.',
  definition:
    'TrueView ads are YouTube video ads where you pay for a view, not an impression. A skippable in-stream ad counts as a TrueView view after 30 seconds of watching, the full ad if shorter, or an interaction. In 2026 Google is moving TrueView in-stream and in-feed campaigns into Video view campaigns, which bid on target CPV.',
  takeaways: [
    'TrueView view = 30 seconds watched (or the whole ad if shorter) or an interaction.',
    'In-feed and Shorts ads count a view after 10 seconds or a click.',
    'From August 2026 Google upgrades TrueView campaigns to Video view campaigns automatically.',
  ],
  simple:
    'With TrueView you pay only if someone really watched. Skip after 5 seconds and you pay nothing for that person.',
  rule: {
    title: 'What counts as a TrueView view?',
    paragraphs: [
      [
        'For skippable in-stream ads, a view counts when people ',
        { label: 'watch at least 30 seconds, or to the end if the ad is shorter, or engage with it', href: G.views },
        '. They can skip after 5 seconds.',
      ],
      [
        'In-feed ads count a view on a ',
        { label: 'thumbnail click or 10 seconds of autoplay', href: G.views },
        '. Shorts ads count after 10 seconds, a click on the call to action, or a like, comment or share.',
      ],
    ],
    example: [
      [
        'Example (made-up numbers): a 45-second skippable ad gets 10,000 impressions. 7,000 people skip before 30 seconds, 2,600 watch past 30 seconds, 400 click.',
      ],
      [
        'TrueView views: 2,600 + 400 = 3,000. At a $0.05 cost per view you pay about $150, not for 10,000 impressions.',
      ],
    ],
  },
  diagram: {
    height: 470,
    alt: 'TrueView example: 10,000 impressions of a 45-second ad, 7,000 skip, 2,600 watch past 30 seconds and 400 click, so 3,000 paid views at $0.05 is $150',
  },
  share: 'TrueView view: 30 seconds, full ad or a click',
  tables: [
    {
      id: 'trueview-view-rules',
      title: 'When does a view count?',
      intro: [['From Google\'s Video views page.']],
      head: ['Format', 'View counts after', 'Or'],
      rows: [
        ['Skippable in-stream', '30 seconds', 'End of ad, or interaction'],
        ['In-feed', '10 s of autoplay', 'Thumbnail click'],
        ['Shorts', '10 seconds', 'CTA click, like, share'],
      ],
      outro: [
        [
          'Bidding ',
          { label: 'bills only on TrueView views, which exclude TV co-viewing', href: G.views },
          '.',
        ],
      ],
    },
    {
      id: 'trueview-vs-video-view',
      title: 'Old TrueView campaign vs Video view campaign',
      intro: [['From Google\'s upgrade page, 2026.']],
      head: ['Point', 'TrueView in-stream', 'Video view campaign'],
      rows: [
        ['Formats', 'Skippable in-stream only', 'In-stream, in-feed, Shorts'],
        ['Bidding', 'Maximum CPV', 'Target CPV'],
        ['Assets', 'Video', 'Video, headlines, descriptions'],
      ],
      outro: [['Campaigns on a shared budget are not upgraded: they keep serving but can no longer be edited.']],
    },
  ],
  how: {
    title: 'What is changing with TrueView in 2026?',
    paragraphs: [
      [
        'Google is ',
        { label: 'evolving TrueView in-stream and in-feed for consideration into Video view campaigns', href: G.upgrade },
        '. Starting August 2026, it upgrades them automatically, rolling out through the rest of the year.',
      ],
      [
        'In the upgrade, ',
        { label: 'Maximum CPV becomes Target CPV', href: G.upgrade },
        '. Campaign history stays, while ad group and ad data reset. The old ad group pauses for 7 days and is then deleted.',
      ],
      [
        'The word TrueView stays as the name of the paid view. In ',
        { label: 'Video view campaigns', href: G.views },
        ' you set the average amount you are willing to pay per TrueView view.',
      ],
    ],
    bullets: [
      ['Find campaigns on Manual CPV in your account.'],
      ['Copy and paste them as multi-format (responsive) ads.'],
      ['Add long headlines and descriptions.'],
      ['Turn on in-feed and Shorts if they fit.'],
      ['Pause the old campaigns to avoid double delivery.'],
    ],
  },
  mistakes: [
    { title: 'Counting impressions as views', body: ['Only watched or clicked ads are TrueView views.'] },
    { title: 'Ignoring the upgrade', body: ['Ad group data resets; plan reporting around the change.'] },
    { title: 'Keeping a shared budget', body: ['Those campaigns are not upgraded and lock for edits.'] },
    { title: 'Weak first 5 seconds', body: ['People skip before 30 seconds; the opening decides views.'] },
  ],
  steps: [
    { title: 'List Manual CPV campaigns', body: ['These are the TrueView ones Google upgrades.'] },
    { title: 'Upgrade before Google does', body: ['So you choose formats, headlines and timing.'] },
    { title: 'Write headlines', body: ['Video view campaigns need long headlines and descriptions.'] },
    {
      title: 'Plan reach separately',
      body: ['For short reach messages see ', { label: 'bumper ads', href: '/glossary/bumper-ads' }, '.'],
    },
  ],
  faq: [
    { q: 'What is a TrueView ad?', a: 'A YouTube video ad you pay for per view: 30 seconds watched, the whole ad if shorter, or an interaction.' },
    { q: 'What counts as a TrueView view on Shorts?', a: '10 seconds of watching, or a click on the call to action, like, comment or share.' },
    { q: 'Is TrueView going away?', a: 'TrueView in-stream and in-feed campaigns are being upgraded to Video view campaigns from August 2026; TrueView stays as the name of the paid view.' },
    { q: 'How do I pay in Video view campaigns?', a: 'With target CPV: the average amount you are willing to pay for each TrueView view.' },
  ],
  bottomLine:
    'TrueView means you pay for watched ads, not shown ones. The old TrueView campaigns are moving to Video view campaigns in 2026, so upgrade on your terms and add headlines.',
  related: ['bumper-ads', 'ad-formats', 'demand-gen', 'viewability', 'frequency-capping'],
  sources: [
    { label: 'Google Ads Help: TrueView in-stream and in-feed for consideration campaigns are being upgraded to multi-format ads', href: G.upgrade },
    { label: 'Google Ads Help: About Video views', href: G.views },
    { label: 'Google Ads Help: About video ad formats', href: G.formats },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
