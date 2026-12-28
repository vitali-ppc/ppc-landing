'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import ResponsiveTable from '../../../components/blog/ResponsiveTable';
import { HubSpokes } from '../../../components/blog/primitives';

const SLUG = 'automated-bidding';
const TITLE = "Automated Bidding in Google Ads: How It Works, When You're Ready, and What It Can't See";
const DESCRIPTION =
  "Automated bidding explained: how bids are set at auction time, the data your account needs first, what it can't see, and the guardrails you keep.";
const PUBLISHED = '2026-12-21T00:00:00.000Z';

const H_ABOUT = 'https://support.google.com/google-ads/answer/2979071';
const H_SIGNALS = 'https://support.google.com/google-ads/answer/10964872';
const H_LEARNING = 'https://support.google.com/google-ads/answer/13020501';
const H_PORTFOLIO = 'https://support.google.com/google-ads/answer/6263058';
const H_NAMING = 'https://support.google.com/google-ads/answer/7065882';
const H_TCPA = 'https://support.google.com/google-ads/answer/6268632';
const H_TROAS = 'https://support.google.com/google-ads/answer/6268637';
const H_SEASON = 'https://support.google.com/google-ads/answer/10369906';
const H_EXCL = 'https://support.google.com/google-ads/answer/10276486';
const H_EXCL2 = 'https://support.google.com/google-ads/answer/10370710';
const H_EXPLORE = 'https://support.google.com/google-ads/answer/15489627';
const MS_BLOG = 'https://about.ads.microsoft.com/en/blog/post/november-2026/building-the-next-generation-of-automated-bidding-at-microsoft-advertising';
const MS_PAGE = 'https://about.ads.microsoft.com/en/tools/performance/automated-bidding';
const DASHBOARD = 'https://dashboard.kampaio.com/';

// An FAQ answer is a run of plain strings and links. The visible answer and the FAQPage schema
// are both built from these parts, so the markup says exactly what the page says.
type Cite = { label: string; href: string };
type Part = string | Cite;
type Faq = { q: string; parts: Part[] };

const FAQS: Faq[] = [
  {
    q: 'What is automated bidding?',
    parts: [
      "Google Ads sets your bids based on each ad's likelihood to produce a click or conversion that serves your goal (",
      { label: 'Google Ads Help', href: H_ABOUT },
      ').',
    ],
  },
  {
    q: 'What is automatic bidding and how does it work?',
    parts: [
      'It is the same thing. At each auction, machine learning reads signals such as device, location, time and query, then sets the bid to fit your goal and target.',
    ],
  },
  {
    q: 'Is automated bidding the same as Smart Bidding?',
    parts: [
      'No. Smart Bidding is the conversion and conversion-value subset. Maximize clicks and Target impression share are automated but not Smart Bidding (',
      { label: 'answer/2979071', href: H_ABOUT },
      ').',
    ],
  },
  {
    q: 'How long does automated bidding take to learn?',
    parts: [
      'Learning status never lasts more than 7 days, but performance settles over your conversion cycle. Google suggests judging over 2 conversion cycles or 2 weeks, whichever is longer (',
      { label: 'answer/13020501', href: H_LEARNING },
      ').',
    ],
  },
  {
    q: 'Which Smart Bidding strategy optimizes for value?',
    parts: [
      'Target ROAS and ',
      { label: 'Maximize conversion value', href: '/blog/maximize-conversion-value' },
      '. The choice between them is in the ',
      { label: 'strategies guide', href: '/blog/google-ads-smart-bidding-strategies' },
      '.',
    ],
  },
  {
    q: 'Is $100 a day good for Google Ads?',
    parts: [
      'It depends on your CPA and volume, so no dollar verdict. Google advises sufficient daily budgets so the system has room to optimize.',
    ],
  },
];

const partText = (p: Part) => (typeof p === 'string' ? p : p.label);
const faqText = (f: Faq) => f.parts.map(partText).join('');

const SOURCES: { label: string; href: string }[] = [
  { label: 'Google Ads Help 2979071: About automated bidding', href: H_ABOUT },
  { label: 'Google Ads Help 10964872: Google Ads automated bidding', href: H_SIGNALS },
  { label: 'Google Ads Help 13020501: About Smart Bidding learning', href: H_LEARNING },
  { label: 'Google Ads Help 6263058: Create a portfolio bid strategy', href: H_PORTFOLIO },
  { label: 'Google Ads Help 7065882: About Smart Bidding', href: H_NAMING },
  { label: 'Google Ads Help 6268632: About Target CPA bidding', href: H_TCPA },
  { label: 'Google Ads Help 6268637: About Target ROAS bidding', href: H_TROAS },
  { label: 'Google Ads Help 10369906: About seasonality adjustments', href: H_SEASON },
  { label: 'Google Ads Help 10276486: Use data exclusions for conversion data outages', href: H_EXCL },
  { label: 'Google Ads Help 10370710: About data exclusions', href: H_EXCL2 },
  { label: 'Google Ads Help 15489627: About Smart Bidding Exploration', href: H_EXPLORE },
  { label: 'Microsoft Advertising blog, Nov 18, 2026: Building the next generation of automated bidding at Microsoft Advertising', href: MS_BLOG },
  { label: 'Microsoft Advertising: Automated bidding overview', href: MS_PAGE },
];

const AUCTION_STEPS: { title: string; body: string }[] = [
  { title: 'Signals in', body: 'Device, location, time, audience, query' },
  { title: 'Prediction', body: 'Conversion likelihood for this auction' },
  { title: 'Bid', body: 'Set to serve your goal and target' },
  { title: 'Auction', body: 'Result feeds back into learning' },
];

const GATE: { title: string; body: string }[] = [
  { title: 'Check 1: Volume.', body: 'Do you clear the floor for your campaign type?' },
  { title: 'Check 2: Tracking.', body: 'One primary goal that matches the business outcome?' },
  { title: 'Check 3: Values.', body: 'Conversion values above 0 that differ by what the conversion is worth?' },
];

const GUARDRAILS: { when: string; what: string; id: string }[] = [
  { when: 'Before launch', what: 'Temporary bid limit', id: 'bid-limits-the-documented-conflict' },
  { when: 'During an event', what: 'Seasonality adjustment', id: 'seasonality-adjustments' },
  { when: 'After an outage', what: 'Data exclusion', id: 'data-exclusions' },
  { when: 'Ongoing', what: 'Target and budget cadence', id: 'target-changes-and-budgets' },
];

const visualCss = `
.ab-flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; margin: 32px 0 40px; padding: 0; list-style: none; counter-reset: none; }
.ab-flow li { position: relative; }
.ab-flow li:not(:last-child)::after { content: '\\2192'; position: absolute; right: -14px; top: 50%; transform: translate(50%, -50%); color: #0A7C8C; font-weight: 700; font-size: 16px; }
.ab-guard { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 32px 0 40px; }
.ab-sees { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 32px 0 40px; }
@media (max-width: 900px) {
  .ab-flow { grid-template-columns: repeat(2, 1fr); row-gap: 16px; column-gap: 24px; }
  .ab-flow li:nth-child(2)::after { display: none; }
  .ab-guard { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .ab-flow, .ab-guard, .ab-sees { grid-template-columns: 1fr; }
  .ab-flow li:not(:last-child)::after { content: '\\2193'; right: auto; left: 50%; top: auto; bottom: -8px; transform: translate(-50%, 100%); display: block; }
  .ab-flow { row-gap: 28px; }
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
      'automated bidding, google ads automated bidding, automatic bidding, smart bidding, target cpa, target roas, learning status, conversion value, data exclusions, seasonality adjustments, bid limits, microsoft advertising automated bidding',
    inLanguage: 'en',
    wordCount: 2246,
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
    { id: 'what-is-automated-bidding-the-short-answer', title: 'What Is Automated Bidding? The Short Answer', level: 1 },
    { id: 'how-automated-bidding-works-at-auction-time', title: 'How Automated Bidding Works at Auction Time', level: 1 },
    { id: 'the-signals-the-bidder-reads', title: 'The signals the bidder reads', level: 2 },
    { id: 'learning-status-and-the-conversion-cycle', title: 'Learning status and the conversion cycle', level: 2 },
    { id: 'standard-vs-portfolio-strategies', title: 'Standard vs portfolio strategies', level: 2 },
    { id: 'google-ads-vs-microsoft-advertising', title: 'Google Ads vs Microsoft Advertising', level: 2 },
    { id: 'are-you-ready-the-readiness-gate', title: 'Are You Ready? The Readiness Gate', level: 1 },
    { id: 'conversion-volume', title: 'Conversion volume', level: 2 },
    { id: 'tracking-quality', title: 'Tracking quality', level: 2 },
    { id: 'value-data', title: 'Value data', level: 2 },
    { id: 'when-the-answer-is-not-yet', title: 'When the answer is not yet', level: 2 },
    { id: 'what-automated-bidding-cannot-see', title: 'What Automated Bidding Cannot See', level: 1 },
    { id: 'margin', title: 'Margin', level: 2 },
    { id: 'offline-value', title: 'Offline value', level: 2 },
    { id: 'lead-quality', title: 'Lead quality', level: 2 },
    { id: 'the-guardrails-a-human-keeps', title: 'The Guardrails a Human Keeps', level: 1 },
    { id: 'bid-limits-the-documented-conflict', title: 'Bid limits: the documented conflict', level: 2 },
    { id: 'seasonality-adjustments', title: 'Seasonality adjustments', level: 2 },
    { id: 'data-exclusions', title: 'Data exclusions', level: 2 },
    { id: 'target-changes-and-budgets', title: 'Target changes and budgets', level: 2 },
    { id: 'your-pre-flight-checklist-and-where-to-go-next', title: 'Your Pre-Flight Checklist and Where to Go Next', level: 1 },
    { id: 'frequently-asked-questions', title: 'Frequently Asked Questions', level: 1 },
    { id: 'check-your-account-before-you-trust-the-bidder', title: 'Check Your Account Before You Trust the Bidder', level: 1 },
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
  const h3Style: React.CSSProperties = { fontSize: '22px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', marginTop: '40px', scrollMarginTop: '24px' };
  const listStyle: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px', paddingLeft: '24px' };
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

  // "Check today" action line, one per section.
  const Check = ({ children }: { children: React.ReactNode }) => (
    <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#1e293b', margin: '0 0 32px', padding: '12px 16px', background: '#ECF5F6', borderLeft: '4px solid #0A7C8C', borderRadius: '0 8px 8px 0' }}>
      <strong style={{ color: '#075E6A' }}>Check today:</strong> {children}
    </p>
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

  const card: React.CSSProperties = { border: '1px solid #e5e7eb', borderRadius: '10px', padding: '14px 16px', background: 'white', fontSize: '15px', lineHeight: 1.55, color: '#1e293b' };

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
              Google Ads · Bidding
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
                  <span style={{ color: '#64748b', fontSize: '15px' }}>December 21, 2026 · 11 min read</span>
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
            {/* Short answer */}
            <section id="what-is-automated-bidding-the-short-answer">
              <h2 style={{ ...h2Style, marginTop: '16px' }}>What Is Automated Bidding? The Short Answer</h2>
              <p style={paragraphStyle}>
                Automated bidding means Google Ads sets your bids for you, based on each ad&apos;s likelihood to result in a click or conversion that helps you reach a specific goal (<Ext href={H_ABOUT}>Google Ads Help, answer/2979071</Ext>). Smart Bidding is the subset that optimizes for conversions or conversion value in every auction.
              </p>
              <p style={paragraphStyle}>
                Maximize clicks and <a href="/glossary/target-impression-share" style={{ color: '#0A8294', textDecoration: 'underline' }}>Target impression share</a> are automated but not Smart Bidding (<Ext href={H_ABOUT}>Google Ads Help, answer/2979071</Ext>). That shifts your job: you set the goal, the budget and the data, and the bidder sets the per-auction bid. Netmark puts it as &quot;setting goals, supplying good data, and checking results.&quot;
              </p>
              <p style={paragraphStyle}>
                That leaves three questions: is your account ready, what can the bidder not see, and what do you still control. The wider system lives in our <Int href="/blog/google-ads-optimization">Google Ads optimization guide</Int>.
              </p>
              <Check>open Campaigns, add the &quot;Bid strategy type&quot; column, and note which of your campaigns are already automated.</Check>
            </section>

            {/* How it works */}
            <section id="how-automated-bidding-works-at-auction-time">
              <h2 style={h2Style}>How Automated Bidding Works at Auction Time</h2>
              <p style={paragraphStyle}>
                The bidder makes a fresh prediction in every auction, using Google&apos;s machine learning. Nothing is carried over as a fixed bid, which is why the inputs matter so much.
              </p>

              {/* VISUAL 1: four-step auction loop */}
              <ol className="ab-flow" aria-label="How automated bidding sets a bid in each auction">
                {AUCTION_STEPS.map((s, i) => (
                  <li key={s.title} style={{ ...card, borderTop: '4px solid #0A7C8C' }}>
                    <div style={{ fontFamily: mono, fontSize: '12px', color: '#0A7C8C', fontWeight: 700, marginBottom: '4px' }}>STEP {i + 1}</div>
                    <strong style={{ display: 'block', marginBottom: '4px' }}>{s.title}</strong>
                    <span style={{ color: '#475569' }}>{s.body}</span>
                  </li>
                ))}
              </ol>

              <h3 id="the-signals-the-bidder-reads" style={h3Style}>The signals the bidder reads</h3>
              <p style={paragraphStyle}>
                Google&apos;s mechanics page lists contextual signals including device, location, time of day and day of week, list-based audiences and the actual search query (<Ext href={H_SIGNALS}>Google Ads Help, answer/10964872</Ext>). It reads combinations of two or more signals at once and learns at the query level, so moving a keyword does not restart learning.
              </p>

              {/* VISUAL 2 (bold-viz): HubSpokes, the auction-time signals */}
              <HubSpokes
                hub="Auction-time bid"
                spokes={['Device', 'Location', 'Time of day', 'Day of week', 'List-based audiences', 'Search query']}
                caption="Source: Google Ads Help 10964872, read 2026-12-21 (partial list of contextual signals)"
              />

              <Check>list any device and location bid adjustments still stacked on an automated strategy.</Check>

              <h3 id="learning-status-and-the-conversion-cycle" style={h3Style}>Learning status and the conversion cycle</h3>
              <p style={paragraphStyle}>
                A new strategy, a change in campaign composition or a change of goal can put the strategy into Learning status. Learning never lasts more than 7 days, and ads keep serving throughout. Budget, target and creative edits do not trigger it, and performance settles &quot;over the course of your conversion cycle&quot; (<Ext href={H_LEARNING}>Google Ads Help, answer/13020501</Ext>).
              </p>
              <p style={paragraphStyle}>
                Google advises evaluating over 2 conversion cycles or 2 weeks, whichever is longer. Microsoft says to judge after about 30 conversions in 30 days, and to move targets in 15% increments (<Ext href={MS_BLOG}>Microsoft Advertising, Nov 18, 2026</Ext>).
              </p>
              <Check>write down your conversion cycle in days. That number tells you when a change can be judged.</Check>

              <h3 id="standard-vs-portfolio-strategies" style={h3Style}>Standard vs portfolio strategies</h3>
              <p style={paragraphStyle}>
                A standard strategy belongs to one campaign. A portfolio strategy is shared across several (<Ext href={H_ABOUT}>Google Ads Help, answer/2979071</Ext>). Portfolios are not available for Performance Max (<Ext href={H_PORTFOLIO}>answer/6263058</Ext>).
              </p>
              <p style={paragraphStyle}>
                Strategies fall into four goal families: clicks, visibility, conversions and conversion value. Matching strategy to goal is the job of our <Int href="/blog/google-ads-smart-bidding-strategies">Smart Bidding strategies guide</Int>.
              </p>
              <p style={paragraphStyle}>
                One naming note, as of December 2026: since June 2026 Google labels &quot;Maximize conversions with a Target CPA&quot; simply &quot;Target CPA&quot;, and &quot;Maximize conversion value with a Target ROAS&quot; as &quot;Target ROAS&quot;. Behavior is unchanged (<Ext href={H_NAMING}>Google Ads Help, answer/7065882</Ext>).
              </p>

              <h3 id="google-ads-vs-microsoft-advertising" style={h3Style}>Google Ads vs Microsoft Advertising</h3>
              <p style={paragraphStyle}>
                If you run both platforms, the rules differ in ways that bite. Read as of December 21, 2026.
              </p>
              <ResponsiveTable
                headers={['', 'Google Ads', 'Microsoft Advertising']}
                rows={[
                  [<strong key="m1">Enhanced CPC</strong>, 'Removed for Search and Display the week of 2025-03-31; unmigrated campaigns effectively run Manual CPC', 'Still listed'],
                  [<strong key="m2">Volume to start</strong>, 'Target CPA: no conversion history needed. Target ROAS Search/Shopping: 15 in 30 days', 'At least 5 conversions'],
                  [<strong key="m3">Volume to evaluate</strong>, 'Target CPA: 30 conversions in the last 30 days', 'Ideally 30 conversions in 30 days'],
                  [<strong key="m4">Newest update</strong>, 'Aug 17, 2026 bidding-system update, affects budget-limited Target CPA/ROAS campaigns', 'Nov 18, 2026: "biggest upgrade to bidding models in a decade", rolling out automatically'],
                ]}
              />
              <p style={{ ...paragraphStyle, fontSize: '15px', color: '#64748b' }}>
                Sources: Google answers <Ext href={H_ABOUT}>2979071</Ext>, <Ext href={H_TCPA}>6268632</Ext>, <Ext href={H_TROAS}>6268637</Ext>; Microsoft&apos;s <Ext href={MS_PAGE}>automated bidding page</Ext>.
              </p>
              <Check>if you run both, set Microsoft targets from Microsoft&apos;s own conversion history, not Google&apos;s.</Check>
            </section>

            {/* Readiness gate */}
            <section id="are-you-ready-the-readiness-gate">
              <h2 style={h2Style}>Are You Ready? The Readiness Gate</h2>
              <p style={paragraphStyle}>
                Automated bidding needs conversion history, tracking you trust and values that mean something. Run three checks, each a plain yes or no.
              </p>

              {/* VISUAL 3: readiness gate, three yes/no checks */}
              <div style={{ margin: '32px 0 40px', maxWidth: '560px' }} aria-label="Readiness gate: three yes or no checks before switching to automated bidding">
                {GATE.map((g) => (
                  <div key={g.title}>
                    <div style={card}>
                      <strong>{g.title}</strong> {g.body}
                    </div>
                    <div style={{ textAlign: 'center', color: '#0A7C8C', fontSize: '14px', fontWeight: 600, padding: '6px 0' }}>&darr; yes</div>
                  </div>
                ))}
                <div style={{ ...card, border: '2px solid #10b981', background: '#ecfdf5' }}>
                  <strong>Ready.</strong> Switch one campaign, not the account.
                </div>
                <div style={{ ...card, marginTop: '10px', border: '2px solid #ef4444', background: '#fef2f2' }}>
                  <strong>Any &quot;no&quot;: Not yet.</strong> Fix that check first (see <Int href="#when-the-answer-is-not-yet">&quot;When the answer is not yet&quot;</Int>).
                </div>
              </div>

              <h3 id="conversion-volume" style={h3Style}>Conversion volume</h3>
              <p style={paragraphStyle}>
                Google&apos;s Target ROAS page publishes floors by campaign type. They are floors, not recommendations (as of December 2026). App, Hotel, Travel and Video Action have their own, listed on the same page.
              </p>
              <ResponsiveTable
                headers={['Campaign type', 'Published floor (Target ROAS)', 'Source']}
                rows={[
                  [<strong key="f1">Search and Shopping</strong>, 'At least 15 conversions in the past 30 days', <Ext key="f1s" href={H_TROAS}>answer/6268637</Ext>],
                  [<strong key="f2">Display</strong>, '15 in 30 days with valid values', <Ext key="f2s" href={H_TROAS}>answer/6268637</Ext>],
                  [<strong key="f3">Demand Gen</strong>, '50 in 35 days (10 in the last 7), or 100 account-wide', <Ext key="f3s" href={H_TROAS}>answer/6268637</Ext>],
                ]}
              />
              <p style={paragraphStyle}>
                Target CPA is different: advertisers &quot;can start using Target CPA with no conversion history&quot;, but Google evaluates it over the last 30 days &quot;including at least 30 conversions&quot; (<Ext href={H_TCPA}>Google Ads Help, answer/6268632</Ext>). Microsoft: at least 5 conversions to start, ideally 30 in 30 days to evaluate. Per-strategy detail is in the <Int href="/blog/google-ads-smart-bidding-strategies">strategies guide</Int>.
              </p>
              <Check>count conversions per campaign for the last 30 days, grouped by the campaign type above.</Check>

              <h3 id="tracking-quality" style={h3Style}>Tracking quality</h3>
              <p style={paragraphStyle}>
                Microsoft states it plainly: conversion tracking is a prerequisite for automated bidding. Google recommends one consistent primary conversion goal and frequent, consistent offline conversion imports (<Ext href={H_LEARNING}>Google Ads Help, answer/13020501</Ext>).
              </p>
              <p style={paragraphStyle}>
                The bidder optimizes whatever you call a conversion, even when that is the wrong thing. One practitioner on X described Smart Bidding &quot;optimizing &apos;page views&apos; rather than &apos;purchases&apos;&quot; (X post, 2026-03-07). A practitioner observation, not Google data: platform-reported conversions can drift from business outcomes, and DTC stores with full purchase-funnel tracking sit closest to reality (Leigh Buttrey, Search Engine Land, 2026).
              </p>
              <Check>
                list your primary conversion actions. If page views, add-to-carts or micro-events are set as primary, that is your first fix. Our <Int href="/blog/google-ads-conversion-tracking-not-working">conversion tracking audit</Int> shows how.
              </Check>

              <h3 id="value-data" style={h3Style}>Value data</h3>
              <p style={paragraphStyle}>
                Value goals need conversions with a value above 0, and Google wants &quot;two or more differentiated values&quot; before you switch (<Ext href={H_ABOUT}>Google Ads Help, answer/2979071</Ext>). If you recently changed value reporting, wait 1-2 conversion cycles (<Ext href={H_TROAS}>answer/6268637</Ext>).
              </p>
              <Check>confirm a purchase conversion passes the real order amount, not a flat number.</Check>

              <h3 id="when-the-answer-is-not-yet" style={h3Style}>When the answer is not yet</h3>
              <p style={paragraphStyle}>
                Manual bidding can still make sense for new accounts, low volume or tight control (Netmark). The evidence on manual versus automated sits in <Int href="/blog/google-ads-ai-vs-manual-bidding">our AI vs manual bidding analysis</Int>, so we leave it there.
              </p>
              <p style={{ ...paragraphStyle, marginBottom: '12px' }}>On a &quot;no&quot;:</p>
              <ul style={listStyle}>
                <li>Fix tracking so one primary goal reflects a real sale or qualified lead.</li>
                <li>Consolidate campaigns. Google: &quot;Performance will generally improve if you run fewer, larger campaigns.&quot;</li>
                <li>Come back when you clear the floor for your campaign type.</li>
              </ul>
            </section>

            {/* Cannot see */}
            <section id="what-automated-bidding-cannot-see">
              <h2 style={h2Style}>What Automated Bidding Cannot See</h2>
              <p style={paragraphStyle}>
                The bidder optimizes the signal you hand it, and some of what matters to your business never reaches it.
              </p>

              {/* VISUAL 4: two-column sees vs cannot see */}
              <div className="ab-sees" aria-label="What the bidder sees and what it cannot see">
                <div style={{ ...card, borderTop: '4px solid #10b981' }}>
                  <strong style={{ display: 'block', marginBottom: '8px' }}>What the bidder sees</strong>
                  <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155' }}>
                    <li>Conversions you track</li>
                    <li>Conversion value you report</li>
                    <li>Auction signals: device, query, location, time, audience</li>
                    <li>Your target and budget</li>
                  </ul>
                </div>
                <div style={{ ...card, borderTop: '4px solid #ef4444' }}>
                  <strong style={{ display: 'block', marginBottom: '8px' }}>What it cannot see</strong>
                  <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155' }}>
                    <li>Profit margin per product</li>
                    <li>Sales that close offline or later</li>
                    <li>Which leads were actually good</li>
                    <li>Anything you never send it</li>
                  </ul>
                </div>
              </div>

              <p style={paragraphStyle}>Netmark&apos;s principle covers all three: automation follows the goal you give it.</p>

              <h3 id="margin" style={h3Style}>Margin</h3>
              <p style={paragraphStyle}>
                The bidder sees revenue or conversion value, not profit. Conversion value rules can apply a multiplication factor to conversion values (<Ext href={H_TROAS}>Google Ads Help, answer/6268637</Ext>). Use a value that reflects margin:
              </p>
              <p style={{ fontFamily: mono, fontSize: '15px', background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '14px 16px', margin: '0 0 24px', color: '#0f172a', overflowWrap: 'anywhere' }}>
                value sent = order revenue x (product margin / average margin)
              </p>
              <p style={paragraphStyle}>Plug in your own figures; the formula only shows the direction of the adjustment.</p>
              <Check>compare your five best sellers&apos; margin to the store average.</Check>

              <h3 id="offline-value" style={h3Style}>Offline value</h3>
              <p style={paragraphStyle}>
                Sales that close later or off-site are invisible unless you import them. Google says to send offline conversion data frequently and consistently (<Ext href={H_LEARNING}>answer/13020501</Ext>).
              </p>
              <Check>list every purchase path that skips your checkout tag.</Check>

              <h3 id="lead-quality" style={h3Style}>Lead quality</h3>
              <p style={paragraphStyle}>
                Form fills count the same unless you value them differently, and that is where &quot;two or more differentiated values&quot; matters (<Ext href={H_ABOUT}>answer/2979071</Ext>). Netmark notes a poorly chosen goal can produce poor results. One practitioner on X said Performance Max auto-bidding &quot;wastes money with no conversions&quot; (2026-08-21): anecdotal, and Performance Max, not Search.
              </p>
              <Check>check whether a spam inquiry and a signed contract carry the same value.</Check>
            </section>

            {/* Guardrails */}
            <section id="the-guardrails-a-human-keeps">
              <h2 style={h2Style}>The Guardrails a Human Keeps</h2>
              <p style={paragraphStyle}>
                You give up the individual bid. What you keep is the inputs and the safety limits, and each one fits a different moment.
              </p>

              {/* VISUAL 5: guardrail strip, which lever fits which moment */}
              <div className="ab-guard" aria-label="Which guardrail fits which moment">
                {GUARDRAILS.map((g) => (
                  <a key={g.id} href={`#${g.id}`} style={{ ...card, display: 'block', textDecoration: 'none', textAlign: 'center', borderTop: '4px solid #0A7C8C' }}>
                    <strong style={{ display: 'block', color: '#1e293b' }}>{g.when}</strong>
                    <span style={{ color: '#0A7C8C' }}>{g.what}</span>
                  </a>
                ))}
              </div>

              <MascotQuote mascot="buzz">
                Learning status never lasts more than 7 days, but the conversion cycle decides when you can judge a change.
                <span style={{ fontStyle: 'normal', fontSize: '14px', color: '#64748b', display: 'block', marginTop: '10px' }}>
                  Source: <Ext href={H_LEARNING}>Google Ads Help, answer/13020501</Ext>.
                </span>
              </MascotQuote>

              <h3 id="bid-limits-the-documented-conflict" style={h3Style}>Bid limits: the documented conflict</h3>
              <p style={paragraphStyle}>
                Google&apos;s own pages disagree. The portfolio page recommends a Maximum CPC bid limit as a &quot;Safety Net&quot; that &quot;prevents sudden CPC spikes and rapid budget exhaustion when transitioning to automated strategies like Maximize Conversions&quot; (<Ext href={H_PORTFOLIO}>answer/6263058</Ext>). The Target CPA page says setting bid limits &quot;isn&apos;t recommended, because it can restrict Google Ads&apos; automatic optimization&quot; (<Ext href={H_TCPA}>answer/6268632</Ext>), and Target ROAS says the same. Microsoft says keeping a Maximum CPC is not recommended (<Ext href={MS_BLOG}>Microsoft Advertising, Nov 2026</Ext>).
              </p>
              <p style={paragraphStyle}>
                Our reading of the three sources (not a vendor statement): use a CPC limit as a temporary safety net when moving a new strategy live, then reassess and rely on budget and target.
              </p>
              <Check>decide whether any leftover max CPC is a safety net or a forgotten brake.</Check>

              <h3 id="seasonality-adjustments" style={h3Style}>Seasonality adjustments</h3>
              <p style={paragraphStyle}>
                Google says to use them only if you expect major conversion-rate changes, because Smart Bidding already handles seasonality. They are &quot;ideal for short events of 1-7 days&quot; and may not work beyond 14 days (<Ext href={H_SEASON}>answer/10369906</Ext>).
              </p>
              <Check>note your next sale&apos;s length. Over 14 days, skip the adjustment.</Check>

              <h3 id="data-exclusions" style={h3Style}>Data exclusions</h3>
              <p style={paragraphStyle}>
                For tagging problems, site outages or import failures, a <a href="/glossary/data-exclusions" style={{ color: '#0A8294', textDecoration: 'underline' }}>data exclusion</a> removes the affected clicks, and their conversions, from Smart Bidding&apos;s learning, but not from reporting. Google says exclude at least 90% of affected clicks, and wait a minimum of 5 days before backfilling (<Ext href={H_EXCL}>answer/10276486</Ext>, <Ext href={H_EXCL2}>answer/10370710</Ext>).
              </p>
              <Check>name who tells you when your tag breaks.</Check>

              <h3 id="target-changes-and-budgets" style={h3Style}>Target changes and budgets</h3>
              <p style={paragraphStyle}>
                Avoid multiple target changes inside one conversion cycle. Budget changes take effect immediately without triggering Learning (<Ext href={H_LEARNING}>answer/13020501</Ext>). Microsoft&apos;s rule is 15% steps.
              </p>
              <p style={paragraphStyle}>
                One opt-in lever: <a href="/glossary/smart-bidding-exploration" style={{ color: '#0A8294', textDecoration: 'underline' }}>Smart Bidding Exploration</a>. Google&apos;s page advises against it with heavy budget constraints or rigid Target ROAS, and says to start at least 6 weeks before major holiday sales (<Ext href={H_EXPLORE}>answer/15489627</Ext>). Its own uplift figures come from Google internal data, so we do not repeat them.
              </p>
              <Check>log every target change with its date, so you can see two changes inside one cycle.</Check>
            </section>

            {/* Checklist */}
            <section id="your-pre-flight-checklist-and-where-to-go-next">
              <h2 style={h2Style}>Your Pre-Flight Checklist and Where to Go Next</h2>
              <p style={{ ...paragraphStyle, marginBottom: '12px' }}>Before you switch a campaign, run these six lines:</p>
              <ol style={listStyle}>
                <li><strong>Volume:</strong> you clear your campaign type&apos;s floor.</li>
                <li><strong>Tracking:</strong> one primary goal matches a real sale or lead.</li>
                <li><strong>Values:</strong> conversion values above 0 that differ by worth.</li>
                <li><strong>Blind spots:</strong> margin, offline sales, lead quality handled.</li>
                <li><strong>Guardrails:</strong> bid limit decided, tag-outage owner named.</li>
                <li><strong>Cadence:</strong> one target change per cycle, logged.</li>
              </ol>
              <p style={paragraphStyle}>
                Next: pick a strategy in the <Int href="/blog/google-ads-smart-bidding-strategies">Smart Bidding strategies guide</Int>, read the evidence in <Int href="/blog/google-ads-ai-vs-manual-bidding">AI vs manual bidding</Int>, and see the wider system in the <Int href="/blog/google-ads-optimization">Google Ads optimization guide</Int>.
              </p>
              <p style={paragraphStyle}>
                <Ext href={DASHBOARD}>Kampaio Dashboard</Ext> has automatic checks such as &quot;ROAS below target&quot;, &quot;CPA above target&quot; and &quot;conversions lost&quot;. It is free during early access. Our agents, Buzz among them, are in development and will watch for these conditions once live.
              </p>
            </section>

            {/* FAQ */}
            <section id="frequently-asked-questions">
              <h2 style={h2Style}>Frequently Asked Questions</h2>
              {FAQS.map((f) => (
                <div key={f.q} style={{ marginBottom: '24px' }}>
                  <p style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px', lineHeight: 1.5 }}>{f.q}</p>
                  <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.75, margin: 0 }}>{f.parts.map(renderPart)}</p>
                </div>
              ))}
            </section>

            {/* CTA */}
            <section id="check-your-account-before-you-trust-the-bidder">
              <h2 style={h2Style}>Check Your Account Before You Trust the Bidder</h2>
              <p style={paragraphStyle}>
                Run the pre-flight list above against your own account this week. Kampaio Dashboard is free during early access and flags conditions like &quot;ROAS below target&quot; and &quot;conversions lost&quot;: <Ext href={DASHBOARD}>open the dashboard</Ext>. For the system around bidding, start with the <Int href="/blog/google-ads-optimization">Google Ads optimization guide</Int>.
              </p>
            </section>

            {/* Sources */}
            <section id="sources">
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ ...listStyle, fontSize: '15px', color: '#64748b', marginBottom: '24px', overflowWrap: 'anywhere' }}>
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
