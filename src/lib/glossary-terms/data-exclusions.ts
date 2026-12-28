import type { GlossaryTerm } from '../glossary-types';

// Facts from Google Ads Help, pages read in full on 2026-12-28.
const G = {
  about: 'https://support.google.com/google-ads/answer/10370710',
  outages: 'https://support.google.com/google-ads/answer/10276486',
};

const term: GlossaryTerm = {
  slug: 'data-exclusions',
  term: 'Data exclusions',
  heading: 'What are data exclusions in Google Ads?',
  aliases: ['data exclusions', 'data exclusion', 'Data exclusions', 'Data exclusion'],
  short: 'Telling Smart Bidding to ignore clicks from days when conversion tracking was broken',
  seoTitle: 'What Are Data Exclusions in Google Ads?',
  description:
    'Data exclusions tell Smart Bidding to ignore clicks from days when conversion data was wrong. See how to pick the dates, an example and what not to do.',
  definition:
    'A data exclusion is a Google Ads tool that tells Smart Bidding to ignore the clicks, and the conversions tied to them, from a period when conversion data was wrong, for example because a tag was removed or an upload failed. It changes only what Smart Bidding learns from; the conversions still show in reports.',
  takeaways: [
    'It excludes clicks, so cover your conversion delay.',
    'Reporting does not change, only bidding data.',
    'Never remove an exclusion once applied.',
  ],
  simple:
    'Imagine a scale that broke for three days and showed zero. You would not let a dietitian plan your meals from those days. A data exclusion tells Smart Bidding to skip those days.',
  rule: {
    title: 'How do you pick the dates for a data exclusion?',
    paragraphs: [
      [
        'Data exclusions ',
        { label: 'apply to clicks', href: G.about },
        ': when the clicks are excluded, the conversions attributed to them are excluded too. So the window must start early enough to cover clicks that would have converted during the broken days.',
      ],
      ['Google advises excluding at least 90% of the clicks linked to the affected conversion data.'],
    ],
    example: [
      [
        "Google's example: uploads failed from ",
        { label: 'October 15 to October 18 and the conversion delay is 5 days', href: G.outages },
        '.',
      ],
      ['Start the window 5 days before October 15, so you exclude October 10 to October 18: 9 days of clicks, not 4.'],
    ],
  },
  diagram: {
    height: 470,
    alt: "Google's example: uploads broken October 15 to 18, conversion delay 5 days, so the exclusion covers clicks from October 10 to 18",
  },
  share: 'Data exclusions: skip clicks from broken tracking days',
  tables: [
    {
      id: 'exclusion-when',
      title: 'When should you use a data exclusion?',
      intro: [["Based on Google's examples of conversion data outages."]],
      head: ['Situation', 'Use a data exclusion?'],
      rows: [
        ['Conversion tag removed by mistake', 'Yes'],
        ['Tag on the wrong page, wrong counts', 'Yes'],
        ['Offline conversions could not upload', 'Yes'],
        ['Planned site maintenance', 'Yes, set it ahead'],
        ['A sale that lifts conversions', 'No, use a seasonality adjustment'],
      ],
      outro: [['See ', { label: 'seasonality adjustments', href: '/glossary/seasonality-adjustments' }, ' for planned events.']],
    },
    {
      id: 'exclusion-dos',
      title: "Data exclusions: do's and don'ts",
      intro: [["From Google's best practices."]],
      head: ['Do', "Don't"],
      rows: [
        ['Apply it as soon as you spot the issue', 'Use it often or for long periods'],
        ['Cover the conversion delay', 'Remove it after it is applied'],
        ['Adjust CPA or ROAS targets for a while', 'Backfill data within 5 days of it'],
      ],
    },
  ],
  how: {
    title: 'How do data exclusions work in Google Ads?',
    paragraphs: [
      [
        'Data exclusions work only with Smart Bidding strategies based on conversions or conversion value. They are available for ',
        { label: 'Search, Display, Shopping and Performance Max', href: G.about },
        ' campaigns and not supported in Hotel and Travel campaigns.',
      ],
      [
        'For past dates, performance should start to settle after a few days. If a week or more of clicks is affected, fluctuations may last 1 to 2 conversion cycles. Bids and spend may drop for a short time; Google suggests lowering the ROAS target, then setting it back once the exclusion takes full effect.',
      ],
      ['An exclusion set for future dates usually takes effect within a day. Start and end times use the account time zone.'],
    ],
    bullets: [
      ['Spot the tracking problem and its dates.'],
      ['Add your conversion delay before the start date.'],
      ['Open Adjustments in the Tools menu, Exclusions tab.'],
      ['Pick campaigns and devices, then save.'],
      ['Leave it in place, even after the data is fixed.'],
    ],
  },
  mistakes: [
    { title: 'Excluding only the broken days', body: ['Clicks before them converted into those days too.'] },
    { title: 'Removing it later', body: ['Google says this can cause more issues.'] },
    { title: 'Using it as a habit', body: ['Frequent or long exclusions can hurt Smart Bidding.'] },
    { title: 'Expecting no turbulence', body: ['An exclusion reduces swings, it does not remove them.'] },
  ],
  steps: [
    {
      title: 'Find the delay',
      body: ['See ', { label: 'conversion window', href: '/glossary/conversion-window' }, ' and your days to conversion.'],
    },
    {
      title: 'Fix the tracking',
      body: ['See ', { label: 'conversion tracking', href: '/glossary/conversion-tracking' }, '.'],
    },
    { title: 'Hold budgets near normal', body: ['Keep budgets close to past spend for a few conversion cycles.'] },
  ],
  faq: [
    { q: 'What is a data exclusion in Google Ads?', a: 'A tool that tells Smart Bidding to ignore clicks and their conversions from a period when conversion data was wrong.' },
    { q: 'Does a data exclusion change my reports?', a: 'No. It only changes the data Smart Bidding uses; the conversions still appear in reporting.' },
    { q: 'Can I remove a data exclusion after fixing the data?', a: 'Google advises against it, because removing an applied exclusion can cause more issues.' },
  ],
  bottomLine:
    'When conversion tracking breaks, add a data exclusion fast and start it early enough to cover your conversion delay. Then leave it alone and expect a few days of uneven performance.',
  related: ['smart-bidding', 'conversion-tracking', 'seasonality-adjustments', 'offline-conversion-imports'],
  sources: [
    { label: 'Google Ads Help: About data exclusions', href: G.about },
    { label: 'Google Ads Help: Use data exclusions for conversion data outages', href: G.outages },
  ],
  published: '2026-12-28',
  updated: '2026-12-28',
};

export default term;
