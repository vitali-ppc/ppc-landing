'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ResponsiveTable from '../../../components/blog/ResponsiveTable';
import { KeyTakeaways, SignalStack, CompareGrid, Callout, Steps, Step } from '../../../components/blog/primitives';

const SLUG = 'enhanced-conversions-google-ads';
const TITLE = 'Do You Need Enhanced Conversions in Google Ads? What Changes, When It Pays, How to Verify';
const DESCRIPTION =
  'Enhanced conversions fix measurement gaps and feed Smart Bidding better data. When they pay, when they do not, and how to verify them in 30 days.';
const PUBLISHED = '2026-12-24T00:00:00.000Z';

const H_ABOUT = 'https://support.google.com/google-ads/answer/9888656';
const H_SINGLE = 'https://support.google.com/google-ads/answer/10868881';
const H_UPDATE = 'https://support.google.com/google-ads/answer/16884284';
const H_LEADS = 'https://support.google.com/google-ads/answer/15713840';
const H_SETUP = 'https://support.google.com/google-ads/answer/13258081';
const H_TERMS = 'https://support.google.com/google-ads/answer/11956168';
const H_GTM = 'https://support.google.com/google-ads/answer/13262500';
const H_API = 'https://support.google.com/google-ads/answer/11954870';
const H_ECPC = 'https://support.google.com/google-ads/answer/2390590';
const HUB = 'https://business.google.com/us/privacy/products/enhanced-conversions/';
const SHOPIFY = 'https://www.shopify.com/blog/enhanced-conversions-google-ads';
const COMMUNITY = 'https://support.google.com/google-ads/thread/482583064?hl=en';
const HN_2022 = 'https://news.ycombinator.com/item?id=30707822';
const HN_2026 = 'https://news.ycombinator.com/item?id=50763198';
const DASHBOARD = 'https://dashboard.kampaio.com/';

// An FAQ answer is a run of plain strings and links. The visible answer and the FAQPage schema
// are both built from these parts, so the markup says exactly what the page says.
type Cite = { label: string; href: string };
type Part = string | Cite;
type Faq = { q: string; parts: Part[] };

const FAQS: Faq[] = [
  {
    q: 'Should I use enhanced conversions in Google Ads?',
    parts: [
      'Yes, if you track purchases or leads with a Google tag and collect an email at conversion. Fix a prerequisite first if conversions are imported from Analytics, consent is missing or there is nothing to send (',
      { label: 'Google Ads Help: setup page', href: H_SETUP },
      ').',
    ],
  },
  {
    q: 'What is enhanced conversion in Google Ads?',
    parts: [
      'A supplement to existing conversion tracking that sends hashed first-party data, like an email, so Google can match it to signed-in accounts. It does not replace the tag.',
    ],
  },
  {
    q: 'Why might an advertiser use enhanced conversions?',
    parts: ['To attribute conversions cookies miss and give Smart Bidding more data. A better reported CPA afterward may be a measurement change.'],
  },
  {
    q: 'How to set up enhanced conversions in Google Ads?',
    parts: [
      'Confirm the conversion action, turn it on, accept the terms, choose a capture method, send the required fields, use one data path, then verify.',
    ],
  },
  {
    q: 'What are the different types of conversions in Google Ads?',
    parts: [
      'Website, app, phone call and offline conversions imported from a CRM. Enhanced conversions add user-provided data to one of these.',
    ],
  },
  {
    q: 'What is enhanced CPC in Google Ads?',
    parts: [
      'A different, manual-bidding feature that ended for Search and Display the week of March 31, 2025. Unmigrated campaigns now effectively use Manual CPC (',
      { label: 'Google Ads Help: Enhanced CPC end date', href: H_ECPC },
      ').',
    ],
  },
];

const partText = (p: Part) => (typeof p === 'string' ? p : p.label);
const faqText = (f: Faq) => f.parts.map(partText).join('');

const SOURCES: { label: string; href: string }[] = [
  { label: 'Google Ads Help 9888656: About enhanced conversions', href: H_ABOUT },
  { label: 'Google Ads Help 16884284: Updates', href: H_UPDATE },
  { label: 'Google Ads Help 13258081: Setup', href: H_SETUP },
  { label: 'Google Ads Help 10868881: Impact results', href: H_SINGLE },
  { label: 'Google Ads Help 11956168: Diagnostics', href: H_TERMS },
  { label: 'Google Ads Help 15713840: Leads', href: H_LEADS },
  { label: 'Google Ads Privacy Hub', href: HUB },
  { label: 'Shopify', href: SHOPIFY },
];

// VISUAL 6 data: the three verification checkpoints, rendered as a dated timeline.
const CHECKPOINTS: { when: string; check: string; where: string; not: string }[] = [
  {
    when: 'Day 0',
    check: 'The tag fired and the request carries a hashed email. In DevTools, the em parameter shows tv.1~em plus a long hash; a bare tv.1~em means empty data.',
    where: 'Tag Assistant or GTM Preview, plus DevTools',
    not: 'That an empty field is a Google problem',
  },
  {
    when: 'About day 2',
    check: 'Diagnostics status and flagged issues for the conversion action',
    where: 'Goals, Summary, Details, Diagnostics tab',
    not: 'Anything about CPA',
  },
  {
    when: 'About day 30',
    check: 'Impact results card',
    where: 'Conversion action table',
    not: 'That 30 days is a permanent window',
  },
];

const visualCss = `
.ec-days { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 32px 0 40px; padding: 0; list-style: none; }
.ec-days li { position: relative; }
@media (max-width: 900px) {
  .ec-days { grid-template-columns: 1fr; }
}
`;

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `https://www.kampaio.com/blog/${SLUG}#article`,
    headline: TITLE,
    description: DESCRIPTION,
    image: `https://www.kampaio.com/og/${SLUG}.png`,
    author: {
      '@type': 'Person',
      '@id': 'https://www.kampaio.com/#person-vitalii-chornyi',
      name: 'Vitali Chornyi',
      url: 'https://www.kampaio.com/author/vitalii-chornyi',
      worksFor: { '@id': 'https://www.kampaio.com/#organization' },
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.kampaio.com/#organization',
      name: 'Kampaio',
      url: 'https://www.kampaio.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.kampaio.com/logo.png',
      },
    },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.kampaio.com/blog/${SLUG}`,
    },
    keywords:
      'enhanced conversions, google ads enhanced conversions, enhanced conversions for leads, enhanced conversions for web, user-provided data, smart bidding, conversion tracking, google tag, google tag manager, data manager, consent mode, customer data terms',
    inLanguage: 'en',
    wordCount: 2490,
    articleSection: 'Google Ads',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: faqText(f) },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.kampaio.com/blog' },
      { '@type': 'ListItem', position: 3, name: TITLE, item: `https://www.kampaio.com/blog/${SLUG}` },
    ],
  };

  const tableOfContents = [
    { id: 'quick-answer-do-you-need-enhanced-conversions-in-google-ads', title: 'Quick answer: do you need enhanced conversions in Google Ads?', level: 1 },
    { id: 'what-enhanced-conversions-actually-change-and-what-they-do-not', title: 'What enhanced conversions actually change (and what they do not)', level: 1 },
    { id: 'web-leads-or-both-what-the-2026-single-setting-means', title: 'Web, leads, or both: what the 2026 single setting means', level: 1 },
    { id: 'what-enhanced-conversions-change-for-bidding-and-lead-quality', title: 'What enhanced conversions change for bidding and lead quality', level: 1 },
    { id: 'when-it-pays-and-when-it-will-not-help-the-need-it-test', title: 'When it pays and when it will not help: the need-it test', level: 1 },
    { id: 'how-to-set-up-enhanced-conversions-google-tag-gtm-or-data-manager', title: 'How to set up enhanced conversions (Google tag, GTM or Data Manager)', level: 1 },
    { id: 'how-to-verify-it-worked-day-0-day-2-day-30', title: 'How to verify it worked: day 0, day 2, day 30', level: 1 },
    { id: 'privacy-consent-and-data-terms-what-to-settle-before-you-switch-it-on', title: 'Privacy, consent and data terms: what to settle before you switch it on', level: 1 },
    { id: 'frequently-asked-questions', title: 'Frequently asked questions', level: 1 },
    { id: 'next-step-check-that-your-conversion-signal-is-intact', title: 'Next step: check that your conversion signal is intact', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkStyle: React.CSSProperties = { color: '#0A7C8C', textDecoration: 'underline' };
  const paragraphStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' };
  const h2Style: React.CSSProperties = { fontSize: '30px', fontWeight: 700, color: '#1e293b', marginBottom: '24px', marginTop: '56px', scrollMarginTop: '24px' };
  const mono = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace';

  const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} style={linkStyle} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );

  const Int = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} style={linkStyle}>
      {children}
    </a>
  );

  const renderPart = (p: Part, i: number) => {
    if (typeof p === 'string') return <span key={i}>{p}</span>;
    return p.href.startsWith('http') ? (
      <Ext key={i} href={p.href}>
        {p.label}
      </Ext>
    ) : (
      <Int key={i} href={p.href}>
        {p.label}
      </Int>
    );
  };

  const card: React.CSSProperties = { border: '1px solid #e5e7eb', borderRadius: '10px', padding: '16px 18px', background: 'white', fontSize: '15px', lineHeight: 1.55, color: '#1e293b' };
  const cardLabel: React.CSSProperties = { display: 'block', fontFamily: mono, fontSize: '11px', letterSpacing: '.06em', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, margin: '12px 0 2px' };
  const sourceLine: React.CSSProperties = { fontStyle: 'normal', fontSize: '14px', color: '#64748b', display: 'block', marginTop: '10px' };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: visualCss }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug={SLUG} />
        </div>

        {/* Article Header */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: mono, fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Google Ads · Conversion tracking
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              {TITLE}
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: 500 }}>
              {DESCRIPTION}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>December 24, 2026 · 12 min read</span>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', marginBottom: '40px', marginTop: '28px' }}>
              <button
                onClick={() => setIsTableOfContentsOpen(!isTableOfContentsOpen)}
                style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 600, color: '#1e293b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'space-between' }}
              >
                Table of Contents
                <span style={{ transform: isTableOfContentsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>▼</span>
              </button>
              {isTableOfContentsOpen && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  {tableOfContents.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      style={{ padding: '8px 0', paddingLeft: `${(item.level - 1) * 20}px`, cursor: 'pointer', color: '#64748b', fontSize: '16px', lineHeight: '1.4', borderBottom: '1px solid transparent', transition: 'all 0.2s ease' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#0A8294';
                        e.currentTarget.style.borderBottomColor = '#0A8294';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#64748b';
                        e.currentTarget.style.borderBottomColor = 'transparent';
                      }}
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p style={paragraphStyle}>
              Enhanced conversions in Google Ads are worth turning on if you already track purchases or leads with a <a href="/glossary/google-tag" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google tag</a> and can collect an email at conversion. The feature adds hashed first-party data to a conversion you already measure. It will not repair a tag that does not fire, so if your numbers look wrong today, start there instead.
            </p>

            {/* Quick answer */}
            <section id="quick-answer-do-you-need-enhanced-conversions-in-google-ads">
              <h2 style={{ ...h2Style, marginTop: '16px' }}>Quick answer: do you need enhanced conversions in Google Ads?</h2>

              {/* VISUAL 1: KeyTakeaways, the short version */}
              <KeyTakeaways
                items={[
                  'Turn it on after a five-gate check: data at conversion, a Google tag or GTM action, consent, the action Smart Bidding uses, an offline path for leads.',
                  'It supplements a working conversion. It does not fix a broken tag.',
                  'Verify on a clock: day 0 tag preview, diagnostics in about two days, impact results about 30 days in.',
                  'We found no independent uplift measurement: treat any "+X%" claim as unproven.',
                ]}
              />

              <p style={paragraphStyle}>
                Enhanced conversions send hashed first-party data, such as an email, with a conversion so Google can match it to signed-in Google accounts that engaged with an ad (<Ext href={H_ABOUT}>Google Ads Help: about enhanced conversions</Ext>).
              </p>
              <p style={paragraphStyle}>
                The test further down sorts you into one of three outcomes: turn it on, fix something first, or skip it. If you want the wider system this sits inside, read our <Int href="/blog/google-ads-optimization">Google Ads optimization guide</Int>.
              </p>
            </section>

            {/* What it changes */}
            <section id="what-enhanced-conversions-actually-change-and-what-they-do-not">
              <h2 style={h2Style}>What enhanced conversions actually change (and what they do not)</h2>
              <p style={paragraphStyle}>
                The feature sends SHA256-hashed user-provided data with your existing conversion tag. That improves attribution where cookies miss conversions, such as across devices (<Ext href={HUB}>Google Ads Privacy Hub, 2026</Ext>).
              </p>

              {/* VISUAL 2: SignalStack, the measurement chain with the new layer highlighted */}
              <SignalStack
                layers={[
                  { title: '1. Conversion tag fires', desc: 'Purchase or form submit recorded' },
                  { title: '2. User-provided data captured', desc: 'Email, address or phone read from the page' },
                  { title: '3. Hashed and matched', desc: 'SHA256 hash matched to signed-in Google accounts', highlight: true, badge: 'Match' },
                  { title: '4. Bidding and reporting use it', desc: 'Smart Bidding and reports see more data' },
                ]}
                caption="The measurement chain"
              />

              <p style={paragraphStyle}>Layer 3 is the only new part. Layers 1, 2 and 4 have to be working before it adds anything.</p>
              <p style={paragraphStyle}>
                It does not fix a tag that never fires or a wrong conversion value. If your numbers look broken, <Int href="/blog/google-ads-conversion-tracking-not-working">debug a tag that is not firing</Int> first.
              </p>
              <p style={paragraphStyle}>
                Shopify is fairly candid about the ceiling: match rates depend on data quality and users being signed in to Google, and it &quot;won&apos;t capture every conversion&quot; (<Ext href={SHOPIFY}>Shopify, 2026</Ext>).
              </p>
              <p style={paragraphStyle}>
                Google&apos;s showcase is Tennis Express, where Search conversions rose 114% year over year. Read that with care. It is Google&apos;s own published case, one US retailer, and it was combined with sitewide tagging grown to over 98% of pages, so the feature cannot take all the credit. Google adds &quot;Actual results will vary by advertiser&quot; (<Ext href={HUB}>Google Ads Privacy Hub, 2026</Ext>).
              </p>
            </section>

            {/* Single setting */}
            <section id="web-leads-or-both-what-the-2026-single-setting-means">
              <h2 style={h2Style}>Web, leads, or both: what the 2026 single setting means</h2>
              <p style={paragraphStyle}>
                Google states that, as of April 2026, enhanced conversions for web and leads are one setting, and Google Ads accepts user-provided data from website tags, Data Manager and API connections at once (<Ext href={H_SINGLE}>Google Ads Help: single setting</Ext>). Google&apos;s update page puts the single on/off switch, with no method picker, in June 2026 (<Ext href={H_UPDATE}>Google update page</Ext>). By mid-2026, then, web and leads were one setting.
              </p>
              <p style={paragraphStyle}>
                Existing users who agreed to the data terms need no action, and opt-out stays per conversion action. Some Google pages still show the older labels, which is why a screenshot from a 2025 tutorial may not match your screen.
              </p>
              <p style={paragraphStyle}>One switch, though, still covers two different jobs.</p>

              {/* VISUAL 3 (bold-viz): CompareGrid, web vs leads */}
              <CompareGrid
                columns={[
                  {
                    name: 'Website conversions (web)',
                    bestFor: 'Purchases and form submits recorded on the site',
                    traits: [
                      { label: 'Data sent by the Google tag or GTM', has: true },
                      { label: 'Sent at the moment of conversion', has: true },
                      { label: 'Needs a CRM upload leg', has: false },
                    ],
                  },
                  {
                    name: 'Lead gen with offline sales (leads)',
                    bestFor: 'Leads that qualify or close later in a CRM',
                    traits: [
                      { label: 'Data sent by the Google tag or GTM', has: true },
                      { label: 'Sent at the moment of conversion', has: false },
                      { label: 'Needs a CRM upload leg', has: true },
                    ],
                    highlight: true,
                  },
                ]}
              />

              <p style={paragraphStyle}>
                Agencies with scripts: since June 15, 2026 offline conversion import and lead uploads moved to the Data Manager API and are blocked in the Google Ads API, Google states (<Ext href={H_UPDATE}>Google settings update</Ext>). That scope is offline import and lead uploads, not web tag conversions.
              </p>
            </section>

            {/* Bidding and lead quality */}
            <section id="what-enhanced-conversions-change-for-bidding-and-lead-quality">
              <h2 style={h2Style}>What enhanced conversions change for bidding and lead quality</h2>
              <p style={paragraphStyle}>
                Enhanced conversions feed Smart Bidding more complete signals. That is all they do. They do not change your target, your strategy or your lead quality, and for leads it is the CRM leg that moves quality.
              </p>
              <p style={paragraphStyle}>
                Only the conversion action you optimize on benefits, so check it is the primary one (our reasoning, not a Google statement).
              </p>
              <p style={paragraphStyle}>
                There is a trap if you report to clients. More matched conversions can move reported CPA or ROAS, and that is a measurement change, not a performance change, so say so before the client reads it as a win. See the <Int href="/blog/maximize-conversion-value"><a href="/glossary/maximize-conversion-value" style={{ color: '#0A8294', textDecoration: 'underline' }}>maximize conversion value</a> guide</Int> and <Int href="/blog/google-ads-smart-bidding-strategies">Smart Bidding overview</Int>.
              </p>

              <MascotQuote mascot="buzz">
                Google&apos;s setup doc says impact results appear about 30 days after a successful implementation, and its impact-results page says enhanced conversions need up to 30 days to train. Leave the tCPA or tROAS target alone until then, or you will not know whether the signal or the target moved the number.
                <span style={sourceLine}>
                  Sources: <Ext href={H_SETUP}>Google Ads Help, answer/13258081</Ext> and <Ext href={H_SINGLE}>answer/10868881</Ext>.
                </span>
              </MascotQuote>

              <p style={paragraphStyle}>
                For leads, the upgrade matters when the qualified or closed outcome returns to Google with the same hashed identifier. Otherwise bidding optimizes on raw form fills. GCLIDs are required if no tag collects user-provided data (<Ext href={H_LEADS}>Google Ads Help: enhanced conversions for leads</Ext>). For junk leads, see the <Int href="/blog/google-ads-lead-quality-guide">lead quality guide</Int> and <Int href="/blog/b2b-google-ads-low-quality-leads">B2B low-quality leads</Int>.
              </p>
              <p style={paragraphStyle}>
                On Performance Max, enhanced conversions improve the signal but do not choose which conversion it steers on: see <Int href="/blog/performance-max-single-conversion-signal-steering">single conversion signal steering</Int>.
              </p>
            </section>

            {/* Need-it test */}
            <section id="when-it-pays-and-when-it-will-not-help-the-need-it-test">
              <h2 style={h2Style}>When it pays and when it will not help: the need-it test</h2>
              <p style={paragraphStyle}>
                The need-it test is five gates and one green row. Pass all five and turn it on. Skipping costs you little, while a bad enable risks unprocessed data and compliance trouble, so when a gate is unclear, we would wait.
              </p>

              {/* VISUAL 4: ResponsiveTable, the five-gate need-it test */}
              <ResponsiveTable
                headers={['Gate', 'Situation', 'Will it help?', 'Do this first']}
                rows={[
                  ['1. User-provided data', 'No email or phone at conversion, such as a WhatsApp redirect page', 'Not yet', 'Capture a field legitimately or skip'],
                  ['2. Conversion source', 'The conversion is imported from Google Analytics goals', 'No: unsupported', 'Create a Google tag or GTM conversion action'],
                  ['3. Consent and terms', 'Terms or consent cannot be granted for this site or niche', 'No: data is not processed', 'Get legal sign-off, or skip'],
                  ['4. Bidding target', 'The action with the data is not the one Smart Bidding optimizes on', 'Signal goes unused', 'Fix the primary conversion action first'],
                  ['5. Offline path', 'Leads close offline in a CRM', 'Partly, until the CRM leg exists', 'Plan a Data Manager upload with GCLID'],
                  [
                    <span key="g1" style={{ color: '#16a34a', fontWeight: 600 }}>Green row</span>,
                    'Standard checkout with email, Google tag or GTM, Smart Bidding on purchase',
                    <span key="g2" style={{ color: '#16a34a', fontWeight: 600 }}>Yes: turn it on</span>,
                    'See verification below',
                  ],
                ]}
              />

              <p style={paragraphStyle}>
                Gate 1: a Platinum Product Expert notes that on a page sending people straight to WhatsApp &quot;there is usually nothing to collect&quot; (<Ext href={COMMUNITY}>Viktor Iwan Kristanda / Google Ads Community, 2026</Ext>). Gate 2: Analytics-imported goals are unsupported (<Ext href={H_SETUP}>Google Ads Help: GA-imported goals</Ext>). Gate 3: data sent before the terms are accepted is not processed (<Ext href={H_TERMS}>Google Ads Help: terms and data processing</Ext>). Gate 4 is our logic.
              </p>
              <p style={paragraphStyle}>
                Volume matters too: Google says enhanced conversions help most at 20 or more conversions per week (same page as gate 3). That is a guideline, not an eligibility rule.
              </p>

              <Callout variant="warning" title="Two rows that bite">
                Forms capturing health or other sensitive data need legal sign-off before anything is sent. Analytics-imported conversions show no benefit however you configure the rest.
              </Callout>
            </section>

            {/* Setup */}
            <section id="how-to-set-up-enhanced-conversions-google-tag-gtm-or-data-manager">
              <h2 style={h2Style}>How to set up enhanced conversions (Google tag, GTM or Data Manager)</h2>
              <p style={paragraphStyle}>
                Setup is five steps. Google&apos;s pages show two sets of menu labels, so match the steps to what you see in your own account.
              </p>

              {/* VISUAL 5: Steps, the five-step setup */}
              <Steps>
                <Step title="Confirm the conversion action and where it fires">
                  Note where the tag fires and confirm you can meet Google&apos;s data policies (<Ext href={H_SETUP}>Google Ads Help: setup via Google tag</Ext>).
                </Step>
                <Step title="Turn it on and accept the terms">
                  Google&apos;s update page describes Goals, then Settings, then the &quot;Customer data use&quot; panel, then &quot;Turn on enhanced conversions&quot; and agree (<Ext href={H_UPDATE}>Google update page on Data Manager API</Ext>). The Google tag collects nothing until the terms are accepted.
                </Step>
                <Step title="Choose how the data is captured">
                  Options are automatic detection, CSS selectors or JavaScript variables, or a code snippet, and code snippet data is always prioritized. In GTM, start with automatic collection; a Google Ads User-Provided Data Event tag handles data on an earlier page, and the trigger must be form submission (<Ext href={H_GTM}>Google Ads Help: GTM setup</Ext>).
                </Step>
                <Step title="Send the required fields">
                  Email is preferred. Otherwise send first name, last name, postal code and country, or phone alongside email or full name and address. Send raw values for Google to hash, or pre-hash them. Omit fields you do not collect.
                </Step>
                <Step title="Use one data path">
                  Data sent by a different method than the one selected may not be processed (<Ext href={H_SETUP}>Google Ads Help: data path rule</Ext>).
                </Step>
              </Steps>

              <p style={paragraphStyle}>
                Server-side GTM or the <a href="/glossary/google-tag-gateway" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google tag gateway</a> can encrypt user data before transmission, for Google Ads tags only (<Ext href={H_ABOUT}>Google Ads Help on the Google tag gateway</Ext>). For leads, store the GCLID and a hashed identifier in the CRM and upload outcomes through Data Manager.
              </p>
            </section>

            {/* Verify */}
            <section id="how-to-verify-it-worked-day-0-day-2-day-30">
              <h2 style={h2Style}>How to verify it worked: day 0, day 2, day 30</h2>
              <p style={paragraphStyle}>Verify on three dates, and know what you must not conclude before each one.</p>

              {/* VISUAL 6: dated checkpoint timeline, day 0 / about day 2 / about day 30 */}
              <ol className="ec-days" aria-label="Three verification checkpoints: day 0, about day 2, about day 30">
                {CHECKPOINTS.map((c, i) => (
                  <li key={c.when} style={{ ...card, borderTop: '4px solid #0A7C8C' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0A7C8C', color: 'white', fontFamily: mono, fontSize: '13px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {i + 1}
                      </span>
                      <strong style={{ fontSize: '17px' }}>{c.when}</strong>
                    </div>
                    <span style={cardLabel}>What to check</span>
                    <span style={{ display: 'block', overflowWrap: 'anywhere' }}>{c.check}</span>
                    <span style={cardLabel}>Where</span>
                    <span style={{ display: 'block' }}>{c.where}</span>
                    <span style={{ ...cardLabel, color: '#b91c1c' }}>What not to conclude</span>
                    <span style={{ display: 'block', color: '#475569' }}>{c.not}</span>
                  </li>
                ))}
              </ol>

              <p style={paragraphStyle}>
                Day 2: the GTM doc says diagnostics are visible about 48 hours after implementation (<Ext href={H_GTM}>Google Ads Help: GTM diagnostics timing</Ext>), while the API doc says status can take up to 48 hours after data arrives (<Ext href={H_API}>Google Ads Help: API diagnostics</Ext>). The two docs do not agree to the hour, so call it &quot;about two days&quot;.
              </p>
              <p style={paragraphStyle}>
                Day 30: Google says impact results appear about 30 days after a successful setup (<Ext href={H_SETUP}>Google Ads Help: consent and terms</Ext>) and that training takes up to 30 days (<Ext href={H_SINGLE}>Google Ads Help: impact results</Ext>). In practice that means you should not judge CPA on day 3 and should not change targets mid-window.
              </p>
              <p style={paragraphStyle}>
                A bad result at any checkpoint usually means missing fields, wrong formatting or denied consent. If diagnostics show a failing tag, go back to the <Int href="/blog/google-ads-conversion-tracking-not-working">tracking debug guide</Int>. Agencies should check monthly that conversions have not dropped after a tag, theme or checkout change.
              </p>
            </section>

            {/* Privacy */}
            <section id="privacy-consent-and-data-terms-what-to-settle-before-you-switch-it-on">
              <h2 style={h2Style}>Privacy, consent and data terms: what to settle before you switch it on</h2>
              <p style={paragraphStyle}>
                The Google tag collects user-provided data only if the terms are accepted and, where applicable, the necessary consent parameters are set to granted (<Ext href={H_SETUP}>Google Ads Help: fix a prerequisite first</Ext>).
              </p>

              <MascotQuote mascot="aegis">
                Google&apos;s tag collects nothing until the customer data terms are accepted and, where consent applies, the consent parameters are granted. Record who accepted the terms for each client account, and the date, before you switch it on.
                <span style={sourceLine}>
                  Source: <Ext href={H_SETUP}>Google Ads Help, answer/13258081</Ext>.
                </span>
              </MascotQuote>

              <p style={paragraphStyle}>
                This is not legal advice, so consult counsel for GDPR and CCPA in your markets. Practitioners were already asking &quot;Are Adwords Enhanced Conversions GDPR compliant?&quot; in 2022 (Stack Overflow, not linked); settle it first.
              </p>
              <p style={paragraphStyle}>
                One Hacker News commenter wrote that &quot;Don&apos;t worry, it&apos;s hashed data&quot; is not good enough (<Ext href={HN_2022}>exodust / Hacker News, 2022</Ext>). Another warned that a tag-manager toggle can attach form listeners &quot;without touching a git repo or triggering a security review&quot; (<Ext href={HN_2026}>Kulmin / Hacker News, 2026</Ext>). Both are opinions, and the second is really a governance point. Decide who signs the terms on each client account and check the client&apos;s privacy policy discloses the use.
              </p>

              <Callout variant="tip" title="One page per account">
                Record per client account who accepted the terms, the date and the data fields captured.
              </Callout>
            </section>

            {/* FAQ */}
            <section id="frequently-asked-questions">
              <h2 style={h2Style}>Frequently asked questions</h2>
              {FAQS.map((f) => (
                <div key={f.q} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{f.q}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>{f.parts.map(renderPart)}</p>
                </div>
              ))}
            </section>

            {/* Next step */}
            <section id="next-step-check-that-your-conversion-signal-is-intact">
              <h2 style={h2Style}>Next step: check that your conversion signal is intact</h2>
              <p style={paragraphStyle}>
                Run the need-it test on one account this week. If it passes, turn it on, put day 2 and day 30 in the calendar, and leave targets alone in between. If it fails, you now know which gate to fix first, and that is a better result than a switch flipped on a guess.
              </p>
              <p style={paragraphStyle}>
                The <Ext href={DASHBOARD}>Kampaio Dashboard</Ext> is free during early access and shows all your Google Ads accounts on one screen, with 14 automatic checks, including &quot;conversions disappeared&quot;, CPA above target and ROAS below target. It does not verify enhanced conversions match rates. Agents such as Buzz and Aegis are in development.
              </p>
            </section>

            {/* Sources */}
            <section id="sources">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ fontSize: '15px', lineHeight: '1.8', color: '#64748b', marginBottom: '24px', paddingLeft: '24px', overflowWrap: 'anywhere' }}>
                {SOURCES.map((s) => (
                  <li key={s.href} style={{ marginBottom: '4px' }}>
                    {s.label}: <Ext href={s.href}>{s.href}</Ext>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <KeepReading slug={SLUG} category="google-ads" />
        <Footer compact={true} />
      </div>
    </>
  );
}
