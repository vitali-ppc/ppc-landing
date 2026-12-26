import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-26.
const G = {
  def: 'https://support.google.com/google-ads/answer/2616017',
  network: 'https://support.google.com/google-ads/answer/1722047',
  top: 'https://support.google.com/google-ads/answer/7501826',
};

const term: GlossaryTerm = {
  slug: 'search-partners',
  term: 'Search partner network',
  heading: 'What is the Google search partner network?',
  aliases: ['search partners', 'search partner network', 'Google search partners', 'search network partners', 'Search Partner Network'],
  short: 'Non-Google sites and YouTube that show your Search ads, included in Search campaigns by default',
  seoTitle: 'What Is the Google Search Partner Network?',
  description:
    'Search partners are non-Google sites and YouTube that show your Search ads. See where ads appear, what you cannot see in reports and how to turn it off.',
  definition:
    'The search partner network is the group of sites in the Google Search Network that partner with Google to show ads: hundreds of non-Google websites plus YouTube. Search campaigns include search partners by default, and you pay only when someone clicks. You can turn them off in campaign settings or exclude specific partner sites.',
  takeaways: [
    'On by default in Search campaigns; one checkbox turns it off.',
    'Reports do not name the partner sites, except in Performance Max.',
    'Partner CTR does not affect your Quality Score on Google.',
  ],
  simple:
    'Your ad normally sits in Google\'s own shop window. Search partners rent the same ad out to other shop windows too. More people walk past, but you cannot see which windows they were.',
  rule: {
    title: 'Where do search partner ads appear?',
    paragraphs: [
      [
        'On partner sites, ads and listings can appear ',
        { label: 'in search results, site directory pages, product detail pages, YouTube search results and Watch pages', href: G.def },
        '.',
      ],
      [
        'Partners can customize placement, size, format and visual style to fit their site. Google adds that ',
        { label: 'clicks from these sites may not always reflect highly targeted traffic', href: G.network },
        '.',
      ],
    ],
    example: [
      [
        'Google\'s example: a children\'s face painting business adds the keyword "children face painting" and includes search partners.',
      ],
      ['Its ads can then show on a partner\'s search page when someone types "face painting" there.'],
    ],
  },
  diagram: {
    height: 470,
    alt: 'Search campaign with search partners on: ads show on Google Search and also on non-Google partner sites and YouTube, but reports do not name the partner sites',
  },
  share: 'Search partners: more reach, less visibility',
  tables: [
    {
      id: 'google-vs-partners',
      title: 'Google Search vs search partners',
      intro: [['From Google\'s Search Network pages.']],
      head: ['Point', 'Google Search', 'Search partners'],
      rows: [
        ['Where', 'Google Search, Shopping, Images, Maps', 'Non-Google sites and YouTube'],
        ['Site names in reports', 'Not applicable', 'No, except Performance Max'],
        ['CTR affects Quality Score', 'Yes', 'No'],
        ['Top and absolute top metrics', 'Yes', 'No'],
      ],
      outro: [['Search partners are also left out of impression share data.']],
    },
    {
      id: 'partner-controls',
      title: 'What you can control',
      intro: [['Options Google gives you.']],
      head: ['Control', 'How', 'Effect'],
      rows: [
        ['Turn off all partners', 'Campaign settings, Networks', 'Google Search only'],
        ['Exclude one site', 'Site exclusions', 'That partner removed'],
        ['Policy breach', 'Report the partner', 'Google can remove it'],
      ],
      outro: [['All partner sites must follow Google policies; violating sites are removed from the network.']],
    },
  ],
  how: {
    title: 'How to decide on search partners',
    paragraphs: [
      [
        'When you create a Search campaign, ',
        { label: 'search partners are included by default', href: G.network },
        '. You can opt out at any time in the campaign settings, or exclude specific partner sites.',
      ],
      [
        'Google Ads does not show which website your ad appeared on in the Search Network, unless you run Performance Max. Compare partner results by segmenting your report by network.',
      ],
      [
        'Partners do not distinguish top from other positions, so they ',
        { label: 'are not included in impression share data', href: G.top },
        '.',
      ],
    ],
    bullets: [
      ['Segment the Campaigns report by network.'],
      ['Compare cost per conversion: Google vs partners.'],
      ['Keep partners if conversions cost the same or less.'],
      ['Turn them off if partner clicks rarely convert.'],
      ['Recheck after a change in bidding.'],
    ],
  },
  mistakes: [
    { title: 'Not knowing it is on', body: ['It is included by default.'] },
    { title: 'Judging by CTR', body: ['Judge partners by conversions, not CTR.'] },
    { title: 'Assuming tight targeting', body: ['Google says partner clicks may be less targeted.'] },
    { title: 'Mixing in impression share', body: ['Impression share leaves partners out.'] },
  ],
  steps: [
    { title: 'Segment by network', body: ['See where conversions come from.'] },
    {
      title: 'Compare cost per conversion',
      body: ['See ', { label: 'target CPA', href: '/glossary/target-cpa' }, '.'],
    },
    { title: 'Decide per campaign', body: ['Keep or turn off in settings.'] },
    {
      title: 'Track conversions first',
      body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
  ],
  faq: [
    { q: 'What are Google search partners?', a: 'Non-Google websites and YouTube that partner with Google to show Search ads.' },
    { q: 'Are search partners on by default?', a: 'Yes. Search campaigns include search partners by default; you can turn them off in campaign settings.' },
    { q: 'Can I see which partner sites showed my ads?', a: 'No, Google Ads does not provide the website names on the Search Network, except for Performance Max.' },
    { q: 'Does search partner CTR affect Quality Score?', a: 'No. CTR on search partner sites does not impact your Quality Score on Google.' },
  ],
  bottomLine:
    'Search partners extend your Search ads beyond Google, on by default. Segment results by network, keep partners only where conversions cost what they do on Google, and turn them off where they do not.',
  related: ['impression-share', 'quality-score', 'shopping-ads', 'conversion-tracking'],
  sources: [
    { label: 'Google Ads Help: Search partners: Definition', href: G.def },
    { label: 'Google Ads Help: About the Google Search Network', href: G.network },
    { label: 'Google Ads Help: About top and absolute top metrics', href: G.top },
  ],
  published: '2026-12-26',
  updated: '2026-12-26',
};

export default term;
