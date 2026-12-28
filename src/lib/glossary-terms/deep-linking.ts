import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  guide: 'https://support.google.com/google-ads/answer/16416275',
  setup: 'https://support.google.com/google-ads/answer/10024200',
};

const term: GlossaryTerm = {
  slug: 'deep-linking',
  term: 'Deep linking',
  heading: 'What is deep linking in Google Ads?',
  aliases: ['deep linking', 'Deep linking', 'deep links', 'deep link', 'app deep links'],
  short: 'Sending people who click an ad straight to the right page inside your app, not to your website',
  seoTitle: 'What Is Deep Linking in Google Ads? Types and Setup',
  description:
    'Deep linking sends ad clicks straight into the right page of your app. See the 3 link types Google Ads supports, which campaigns use them and setup mistakes.',
  definition:
    'Deep linking in Google Ads sends people who click an ad directly to a relevant page inside your app instead of your website. Google supports 3 types: App Links on Android, Universal Links on iOS, and custom schemes. Google reports an average of 2.8 times higher conversion rates for ad clicks landing in an app compared to a mobile website.',
  takeaways: [
    '3 types: App Links, Universal Links, custom schemes.',
    'Redirects are not supported.',
    'Needs your app developer.',
  ],
  simple:
    'A normal link drops you at the shop entrance. A deep link takes you to the exact shelf with the product you clicked on.',
  rule: {
    title: 'Which deep links does Google Ads support?',
    paragraphs: [
      [
        'App Links (Android) and Universal Links (iOS) use your normal web URLs and ',
        { label: 'take users who have your app installed to the in-app content you specify', href: G.guide },
        '. Users without the app go to your website. They work in Search, Shopping, Display, Performance Max and App campaigns.',
      ],
      ['Custom schemes are easier to set up but less secure, since anyone can claim them, and work only in App campaigns for engagement and app dynamic remarketing.'],
    ],
    example: [
      ['A shop with an app runs a Shopping ad for www.example.com/product_1234, set up as an App Link.'],
      ['A user with the app installed lands on that product inside the app; a user without it lands on the same product page on the website.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'An ad click on an App Link opens the product inside the app for users who have it, and the same product page on the website for everyone else',
  },
  share: 'Deep link: ad click straight into your app',
  tables: [
    {
      id: 'deep-link-types',
      title: 'Deep link types in Google Ads',
      intro: [["From Google's developer guide to deep linking."]],
      head: ['Type', 'Platform', 'Campaigns'],
      rows: [
        ['App Links', 'Android', 'Search, Shopping, Display, PMax, App'],
        ['Universal Links', 'iOS', 'Search, Shopping, Display, PMax, App'],
        ['Custom schemes', 'Android and iOS', 'App engagement, app remarketing'],
      ],
    },
    {
      id: 'deep-link-setup',
      title: 'What the developer sets up',
      intro: [["From Google's deep link setup page."]],
      head: ['Platform', 'File on your website'],
      rows: [
        ['Android App Links', '.well-known/assetlinks.json'],
        ['iOS Universal Links', 'apple-app-site-association'],
        ['Both', 'robots.txt must allow AdsBot-Google'],
      ],
    },
  ],
  how: {
    title: 'How to set up deep links',
    paragraphs: [
      [
        'Your app developer must add link handling inside the app and host an association file on your website. Then, in the ad group, ',
        { label: 'specify the URL of the app specific page in the "App URL" field', href: G.setup },
        ' under Advanced Options.',
      ],
      ['Google Ads does not support redirects or third-party deep linking solutions that use them. Use the Deep link validator to find broken links.'],
    ],
    bullets: [
      ['Pick App Links or Universal Links.'],
      ['Host the association files.'],
      ['Add the App URL in the ad group.'],
      ['Test with the Deep link validator.'],
    ],
  },
  mistakes: [
    { title: 'Using redirect links', body: ['Google Ads does not support them.'] },
    { title: 'Blocking AdsBot in robots.txt', body: ['Google cannot read the association file.'] },
    { title: 'Custom schemes everywhere', body: ['They work only in App engagement campaigns.'] },
  ],
  steps: [
    { title: 'Measure in-app sales', body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'] },
    { title: 'Check the landing', body: ['See ', { label: 'landing page', href: '/glossary/landing-page' }, '.'] },
    { title: 'Run on all channels', body: ['See ', { label: 'Performance Max', href: '/glossary/performance-max' }, '.'] },
  ],
  faq: [
    { q: 'What is a deep link in Google Ads?', a: 'A link that sends an ad click straight to a specific page inside your app.' },
    { q: 'What happens if the user does not have the app?', a: 'With App Links or Universal Links they go to your website; with custom schemes, to the app store.' },
    { q: 'Do deep links work with redirects?', a: 'No. Google Ads does not support redirects or third-party solutions that use them.' },
  ],
  bottomLine:
    'If you have an app, deep links send ad clicks straight to the right in-app page. Use App Links and Universal Links, avoid redirects, and test them with the Deep link validator.',
  related: ['landing-page', 'conversion-tracking', 'performance-max', 'shopping-ads'],
  sources: [
    { label: 'Google Ads Help: Deep linking, a developer\'s guide', href: G.guide },
    { label: 'Google Ads Help: Set up deep links for your App campaigns', href: G.setup },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
