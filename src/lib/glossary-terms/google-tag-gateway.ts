import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help and Tag Manager Help, pages read in full on 2026-12-28.
const G = {
  cf: 'https://support.google.com/google-ads/answer/16061406',
  gcp: 'https://support.google.com/tagmanager/answer/16816376',
};

const term: GlossaryTerm = {
  slug: 'google-tag-gateway',
  term: 'Google tag gateway',
  full: 'Google tag gateway for advertisers',
  heading: 'What is Google tag gateway for advertisers?',
  aliases: ['Google tag gateway', 'Google tag gateway for advertisers', 'tag gateway', 'first-party tag serving'],
  short: 'A setup that loads your Google tag from your own domain and sends measurement through it, instead of directly to Google',
  seoTitle: 'What Is Google Tag Gateway for Advertisers?',
  description:
    'Google tag gateway loads your Google tag from your own domain and forwards measurement to Google. See how it works, the Cloudflare and Google Cloud setups and pitfalls.',
  definition:
    'Google tag gateway for advertisers lets you serve a Google tag or Tag Manager container from your own domain. Instead of requesting the tag from a Google domain, the browser loads it from your site and sends measurement events to your domain, which forwards them to Google. You set it up through your CDN or load balancer, such as Cloudflare or Google Cloud.',
  takeaways: [
    'The tag loads from your domain, not Google\'s.',
    'Set up through your CDN or Google Cloud load balancer.',
    'Guided setup means re-tagging every page.',
  ],
  simple:
    'Tag gateway is like having parcels delivered to your own front desk first, which then sends them on to Google.',
  rule: {
    title: 'What changes with tag gateway?',
    paragraphs: [
      [
        'In a standard setup tags are requested from a Google domain. With tag gateway, the setup ',
        { label: 'loads the tag from your domain and sends measurement events to your domain, where they are forwarded to Google', href: G.cf },
        '.',
      ],
      ['Google says this improves measurement accuracy and signal recovery.'],
    ],
    example: [
      ['Before: the page loads the tag script from googletagmanager.com.'],
      ['After: the same tag loads from a path on your own domain, and its hits go there first.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Google tag gateway: the browser loads the tag from your own domain, sends events to your domain, and your domain forwards them to Google',
  },
  share: 'Tag gateway: your Google tag served from your own domain',
  tables: [
    {
      id: 'gateway-setups',
      title: 'Two setups Google documents',
      intro: [['Pick the one your site already runs on.']],
      head: ['Setup', 'What you need'],
      rows: [
        ['Cloudflare', 'A Cloudflare account; automated or guided setup'],
        ['Google Cloud', 'A Global External Application Load Balancer'],
        ['Other CDNs', 'Shown in the scan under Show all platforms'],
      ],
    },
    {
      id: 'gateway-status',
      title: 'Domain statuses after setup',
      intro: [['Shown on the Google tag gateway screen.']],
      head: ['Status', 'Meaning'],
      rows: [
        ['First-party', 'The gateway is active'],
        ['Not started', 'Not activated yet'],
        ['Paused', 'The gateway is paused'],
        ['Pending', 'Enabled, no diagnostics received yet'],
      ],
    },
  ],
  how: {
    title: 'How to set it up',
    paragraphs: [
      [
        'Open your Google tag settings (from Google Ads, Analytics, Tag Manager or Campaign Manager 360), go to Admin, then Google tag gateway, scan your site and pick the CDN. With the automated option you do not re-tag; with the guided option ',
        { label: 'you must replace every instance of the existing Google tag script source', href: G.cf },
        '.',
      ],
      [
        'On Google Cloud the integration is free, you pay normal load balancer usage, and ',
        { label: "the classic Application Load Balancer doesn't support Google tag gateway", href: G.gcp },
        '.',
      ],
    ],
    bullets: [
      ['Check which CDN your site uses.'],
      ['Use consent mode if consent affects tags.'],
      ['Re-tag pages after a guided setup.'],
      ['Confirm each domain shows Active.'],
    ],
  },
  mistakes: [
    { title: 'Skipping re-tagging', body: ['After a guided setup, old scripts still call Google directly.'] },
    { title: 'Automated scripts with consent mode', body: ['Google says to turn automated script setup off.'] },
    { title: 'Classic load balancer', body: ['It is not supported; migrate first.'] },
  ],
  steps: [
    { title: 'The tag itself', body: ['See ', { label: 'Google tag', href: '/glossary/google-tag' }, '.'] },
    { title: 'Consent', body: ['See ', { label: 'consent mode', href: '/glossary/consent-mode' }, '.'] },
    { title: 'Another option', body: ['See ', { label: 'server-side tagging', href: '/glossary/server-side-tagging' }, '.'] },
  ],
  faq: [
    { q: 'Is Google tag gateway free?', a: 'The integration is free. On Google Cloud you pay your normal load balancer usage.' },
    { q: 'Is tag gateway the same as server-side tagging?', a: 'No. Tag gateway serves the tag and forwards events through your own domain via your CDN or load balancer. Server-side tagging is a separate setup.' },
    { q: 'Do I need to change my website code?', a: 'Not with the automated setup. With the guided setup you replace the tag script source on every page.' },
  ],
  bottomLine:
    'Tag gateway serves your Google tag from your own domain to recover measurement. Set it up through your CDN, re-tag after a guided setup and keep consent mode working.',
  related: ['google-tag', 'server-side-tagging', 'consent-mode', 'cookieless-tracking', 'google-tag-manager'],
  sources: [
    { label: 'Google Ads Help: Set up Google tag gateway with Cloudflare', href: G.cf },
    { label: 'Tag Manager Help: Set up Google tag gateway with Google Cloud Load Balancer', href: G.gcp },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
