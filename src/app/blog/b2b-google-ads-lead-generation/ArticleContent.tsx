'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import MermaidDiagram from '../../../components/blog/MermaidDiagram';

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'B2B Google Ads Lead Generation: How to Build a Campaign That Feeds the Pipeline',
    description: 'A hands-on B2B Google Ads build guide for 2026: conversion actions, enhanced conversions for leads, offline conversion import through Data Manager, conversion windows, campaign settings, keyword match types and bid strategy sequencing for long sales cycles.',
    image: 'https://www.kampaio.com/og/b2b-google-ads-lead-generation.png',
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
    datePublished: '2026-05-28T00:00:00.000Z',
    dateModified: '2026-12-12T00:00:00.000Z',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.kampaio.com/blog/b2b-google-ads-lead-generation',
    },
    keywords: 'B2B Google Ads, lead generation, Google Ads setup, conversion actions, enhanced conversions for leads, offline conversion import, Data Manager, conversion window, Smart Bidding learning status, Target CPA, Target ROAS, lead form assets, AI Overviews ads, keyword match types, Kampaio',
    wordCount: 3340,
    articleSection: 'B2B Marketing',
    inLanguage: 'en',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.kampaio.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'B2B Google Ads Lead Generation', item: 'https://www.kampaio.com/blog/b2b-google-ads-lead-generation' },
    ],
  };

  const faqItems = [
    {
      q: 'Does Google Ads work for B2B lead generation?',
      a: 'Yes, when the account is built around B2B conversion data rather than B2C defaults. That means a CRM-qualified stage as the primary conversion action, enhanced conversions for leads or offline conversion import feeding CRM outcomes back, a click-through conversion window that fits the sales cycle (Google allows up to 90 days, depending on the conversion source), and campaigns split by search intent. Fix that build and the channel has something real to optimize toward.',
    },
    {
      q: 'How much should I spend on B2B Google Ads?',
      a: 'Google does not publish a minimum budget for lead generation. The practical floor is conversion volume: Target ROAS on Search, for example, needs at least 15 conversions in the past 30 days. If your budget cannot produce steady qualified conversions, run fewer, tighter BOFU campaigns instead of spreading spend across every funnel stage.',
    },
    {
      q: 'Should I use lead form assets or website forms for B2B?',
      a: 'Lead form assets work in Search and Performance Max campaigns and let people submit details without leaving the ad. Two rules matter for B2B: CSV downloads only cover the last 30 days and Google stores leads for 60 days, so connect a webhook, Zapier or the Google Ads API to your CRM on day one. The campaign also needs a conversion-focused bid strategy and a Google lead form conversion goal for the form to serve.',
    },
    {
      q: 'How long does it take to see results from B2B Google Ads?',
      a: 'Google says the Learning status lasts at most 7 days and that performance typically converges to a new goal within 1 to 2 conversion cycles. Google recommends judging results over 2 conversion cycles or 2 weeks, whichever is longer. With a B2B conversion cycle measured in weeks, that puts a fair read on a new bid strategy well past the first month.',
    },
    {
      q: 'Should I use Performance Max for B2B lead generation?',
      a: 'Add Performance Max after your Search campaigns import CRM-qualified conversions, and give it the same primary goal. Performance Max optimizes toward the conversion goal you assign, so a form-fill goal invites form-fill volume. Customer Match lists can be added as an audience signal, and lead form assets can run inside Performance Max campaigns.',
    },
    {
      q: 'What landing pages convert best for B2B Google Ads?',
      a: 'B2B Google Ads landing pages convert best when they match the funnel stage of the keyword. BOFU keywords (demo, pricing, vs [competitor]) need pages that directly address comparison intent, no homepage redirects. MOFU keywords convert better with specific offers: free audit, ROI calculator, or a relevant case study. Every BOFU keyword cluster should have its own dedicated landing page.',
    },
    {
      q: 'How do I track offline conversions in Google Ads for B2B?',
      a: 'Turn on auto-tagging so every click carries a GCLID, store the GCLID and the form email in your CRM, create an offline conversion action for each CRM stage you want to count, and upload through Google Ads Data Manager. Google recommends that new setups start with enhanced conversions for leads, which matches hashed email or phone as well as GCLID. Since June 15, 2026, these uploads are blocked in the Google Ads API for developer tokens without legacy access and go through the Data Manager API instead.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };

  const linkStyle = { color: '#0A8294', textDecoration: 'underline' } as const;

  const tableOfContents = [
    { id: 'why-b2b-fails', title: 'Why B2B Google Ads Fails Before Launch', level: 1 },
    { id: 'structural-differences', title: 'The Three Structural Differences', level: 2 },
    { id: 'conversion-tracking', title: 'Setting Up Conversion Tracking First', level: 1 },
    { id: 'campaign-structure', title: 'Campaign Structure: Funnel First', level: 1 },
    { id: 'keyword-strategy', title: 'Keyword Strategy: Intent Over Volume', level: 1 },
    { id: 'bidding-strategy', title: 'Bidding Strategy for Long Sales Cycles', level: 1 },
    { id: 'changes-2026', title: 'What Changed for Lead Gen Accounts in 2026', level: 1 },
    { id: 'audience-targeting', title: 'Audience Targeting: The B2B Multiplier', level: 1 },
    { id: 'weekly-checks', title: 'Weekly Checks Inside Google Ads', level: 1 },
    { id: 'common-mistakes', title: 'Common B2B Google Ads Mistakes', level: 1 },
    { id: 'faq', title: 'FAQ', level: 1 },
    { id: 'scaling', title: 'Building a B2B Google Ads Machine That Scales', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // VISUAL 1: Smart Bidding phase timeline chart (Framer-style animated stat blocks)
  // Three phase cards: explicit 3-column grid, collapses to 1 on mobile
  const BiddingPhaseTimeline = () => (
    <div style={{ margin: '40px 0' }}>
      <p style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A8294', marginBottom: '16px' }}>
        Smart Bidding Sequencing for B2B
      </p>
      <div className="bidding-phases">
        {[
          {
            phase: 'Phase 1',
            weeks: 'Weeks 1-4',
            strategy: 'Maximize Conversions',
            constraint: 'No CPA target',
            goal: 'Data collection',
            goalDetail: 'Build steady qualified-lead volume',
            color: '#0A8294',
            bg: '#f0f4ff',
          },
          {
            phase: 'Phase 2',
            weeks: 'Weeks 5-8',
            strategy: 'Target CPA',
            constraint: 'Start near your actual CPA',
            goal: 'Calibration',
            goalDetail: 'Give algorithm room to operate',
            color: '#0A8294',
            bg: '#f5f0ff',
          },
          {
            phase: 'Phase 3',
            weeks: 'Month 3+',
            strategy: 'Target ROAS',
            constraint: 'Needs conversion values, 15+ conversions in 30 days',
            goal: 'Value optimization',
            goalDetail: 'Optimize toward high-value leads',
            color: '#10b981',
            bg: '#ecfdf5',
          },
        ].map((item) => (
          <div
            key={item.phase}
            style={{
              background: item.bg,
              borderTop: `4px solid ${item.color}`,
              borderRadius: '10px',
              padding: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: item.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.phase}</span>
              <span style={{ fontSize: '12px', color: '#64748b', background: 'white', padding: '3px 8px', borderRadius: '12px', fontWeight: '600' }}>{item.weeks}</span>
            </div>
            <p style={{ fontSize: '18px', fontWeight: '700', color: '#1e293b', marginBottom: '6px' }}>{item.strategy}</p>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '14px' }}>{item.constraint}</p>
            <div style={{ borderTop: `1px solid ${item.color}22`, paddingTop: '14px' }}>
              <p style={{ fontSize: '13px', fontWeight: '700', color: item.color, marginBottom: '4px' }}>{item.goal}</p>
              <p style={{ fontSize: '13px', color: '#475569' }}>{item.goalDetail}</p>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .bidding-phases {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        @media (max-width: 900px) {
          .bidding-phases {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );

  // VISUAL 2: Funnel budget allocation bar chart (HTML/CSS)
  const BudgetAllocationBar = () => (
    <div style={{ margin: '40px 0', background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '28px 28px 20px' }}>
      <p style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A8294', marginBottom: '20px' }}>
        Budget Allocation by Funnel Stage (Starting Proportion)
      </p>
      {[
        { label: 'BOFU', sublabel: 'Demo, pricing, competitor, brand', pct: 55, color: '#0A8294', textColor: '#fff' },
        { label: 'MOFU', sublabel: 'Solution-aware keywords', pct: 35, color: '#0A8294', textColor: '#fff' },
        { label: 'TOFU', sublabel: 'Awareness, audience building', pct: 10, color: '#0A8294', textColor: '#fff' },
      ].map((row) => (
        <div key={row.label} style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b' }}>{row.label}</span>
            <span style={{ fontSize: '14px', color: '#64748b' }}>{row.sublabel}</span>
          </div>
          <div style={{ position: 'relative', height: '36px', background: '#e5e7eb', borderRadius: '6px', overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                width: `${row.pct}%`,
                background: row.color,
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: '12px',
                transition: 'width 0.6s ease',
              }}
            >
              <span style={{ color: row.textColor, fontSize: '14px', fontWeight: '700' }}>{row.pct}%</span>
            </div>
          </div>
        </div>
      ))}
      <p style={{ fontSize: '12px', color: '#64748b', marginTop: '8px' }}>Adjust based on pipeline data after 60 days. Most budget belongs in BOFU where buying intent is highest.</p>
    </div>
  );

  // VISUAL 3: B2B Metrics Framework (2-column callout table)
  const MetricsTable = () => (
    <div style={{ margin: '40px 0', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
        <thead>
          <tr style={{ background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)' }}>
            <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: '700', color: 'white', borderBottom: 'none' }}>Metric</th>
            <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: '700', color: 'white', borderBottom: 'none' }}>What It Tells You</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Conversions vs All conversions', 'Bidding uses primary actions only; secondary form fills show up in All conversions'],
            ['Conversions (by conv. time)', 'When imported CRM stages actually landed, not when the click happened'],
            ['Bid strategy status', 'Learning (never more than 7 days), Limited or Misconfigured, and why'],
            ['Enhanced conversions diagnostics', 'Whether hashed lead data is arriving and matching'],
            ['Data Manager upload history', 'Failed or partial CRM imports before they distort bidding'],
            ['Search terms report', 'Negatives to add; AI Overviews and AI Mode queries appear here in aggregate'],
            ['Time lag report (Attribution)', 'Whether your click-through window covers the real sales cycle'],
            ['Auction insights', 'Competitive pressure on BOFU and competitor terms'],
          ].map(([metric, meaning], idx) => (
            <tr key={metric} style={{ background: idx % 2 === 0 ? 'white' : '#f8fafc' }}>
              <td style={{ padding: '13px 18px', borderBottom: '1px solid #e5e7eb', fontWeight: '600', color: '#1e293b' }}>{metric}</td>
              <td style={{ padding: '13px 18px', borderBottom: '1px solid #e5e7eb', color: '#475569' }}>{meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // VISUAL 4: Mermaid flowchart: offline conversion import process
  const offlineConversionFlow = `flowchart LR
    A[Google Ad Click] -->|GCLID stored| B[Website Form]
    B -->|Form submit| C[CRM Lead Record]
    C -->|Qualification| D{MQL or SQL?}
    D -->|Qualified| E[Export with GCLID]
    D -->|Not qualified| F[Discard]
    E -->|Upload to Google Ads| G[Smart Bidding Signal]
    G -->|Optimizes toward| H[High-value Leads]`;

  // VISUAL 5: Five common mistakes: numbered callout cards (2+2+1 responsive grid)
  const MistakeCards = () => (
    <div style={{ margin: '40px 0' }}>
      <div className="mistake-grid-top">
        {[
          {
            num: '01',
            title: 'Tracking Form Fills as Primary Conversions',
            fix: 'Make a CRM-qualified stage the primary conversion and upload it through Data Manager. Keep form fills secondary.',
            color: '#ef4444',
          },
          {
            num: '02',
            title: 'Starting Target CPA Before Conversions Flow Steadily',
            fix: 'Start with Maximize Conversions. Add a Target CPA near your actual CPA once qualified conversions arrive every week.',
            color: '#f59e0b',
          },
          {
            num: '03',
            title: 'Broad Match Without a Qualified-Lead Goal',
            fix: 'Broad match follows your bidding goal. Pair it with Smart Bidding on a CRM-qualified conversion and review search terms weekly.',
            color: '#f59e0b',
          },
          {
            num: '04',
            title: 'Sending All Traffic to the Homepage',
            fix: 'Every BOFU keyword cluster needs its own landing page: demo, pricing, comparison.',
            color: '#ef4444',
          },
        ].map((card) => (
          <div
            key={card.num}
            style={{
              background: 'white',
              border: `1px solid #e5e7eb`,
              borderLeft: `4px solid ${card.color}`,
              borderRadius: '10px',
              padding: '20px 22px',
            }}
          >
            <div style={{ fontSize: '28px', fontWeight: '800', color: `${card.color}22`, lineHeight: 1, marginBottom: '8px' }}>{card.num}</div>
            <p style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b', marginBottom: '10px', lineHeight: '1.4' }}>{card.title}</p>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.5', margin: 0 }}><strong style={{ color: card.color }}>Fix:</strong> {card.fix}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '16px' }}>
        <div
          style={{
            background: 'white',
            border: '1px solid #e5e7eb',
            borderLeft: '4px solid #0A7C8C',
            borderRadius: '10px',
            padding: '20px 22px',
          }}
        >
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#0A7C8C22', lineHeight: 1, marginBottom: '8px' }}>05</div>
          <p style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b', marginBottom: '10px', lineHeight: '1.4' }}>Launching Performance Max Before Establishing Search Baselines</p>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.5', margin: 0 }}><strong style={{ color: '#0A8294' }}>Fix:</strong> Launch Performance Max only after Search is importing CRM-qualified conversions, and give it the same primary goal. A form-fill goal invites form-fill volume.</p>
        </div>
      </div>
      <style jsx>{`
        .mistake-grid-top {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 640px) {
          .mistake-grid-top {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug="b2b-google-ads-lead-generation" />
        </div>

        {/* Article Header */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              B2B Marketing · Google Ads
            </div>
            <h1 style={{ fontSize: 'clamp(30px, 4vw, 46px)', fontWeight: '800', color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              B2B Google Ads Lead Generation: How to Build a Campaign That Feeds the Pipeline
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: '500' }}>
              B2B Google Ads works when it is built for B2B buying behavior. Most accounts are not. Here is the structural setup that feeds a real sales pipeline.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '16px' }}>VC</div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>May 28, 2026 · Updated December 12, 2026 · 15 min read</span>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', marginBottom: '40px' }}>
              <button
                onClick={() => setIsTableOfContentsOpen(!isTableOfContentsOpen)}
                style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: '600', color: '#1e293b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'space-between' }}
              >
                Table of Contents
                <span style={{ transform: isTableOfContentsOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>&#9660;</span>
              </button>
              {isTableOfContentsOpen && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  {tableOfContents.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      style={{ padding: '8px 0', paddingLeft: `${(item.level - 1) * 20}px`, cursor: 'pointer', color: '#64748b', fontSize: '16px', lineHeight: '1.4', borderBottom: '1px solid transparent', transition: 'all 0.2s ease' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#0A8294'; e.currentTarget.style.borderBottomColor = '#0A8294'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderBottomColor = 'transparent'; }}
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

            {/* Intro */}
            <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
              B2B Google Ads lead generation starts with the build: what to click, in what order, inside the account. This guide covers conversion actions, <a href="/blog/enhanced-conversions-google-ads" style={linkStyle}>enhanced conversions</a> for leads, offline conversion import through Data Manager, conversion windows, campaign settings, keyword match types and bid strategy sequencing, all checked against Google&apos;s help pages as of December 2026. For the strategy side (which levers decide lead quality and how to judge pipeline instead of lead count), read our <a href="/blog/b2b-ppc-lead-generation" style={linkStyle}>B2B PPC lead generation guide</a>.
            </p>

            {/* TL;DR callout */}
            <div style={{ background: '#f0f4ff', border: '1px solid #CFE3E6', borderLeft: '4px solid #0A7C8C', borderRadius: '10px', padding: '24px 28px', marginBottom: '48px' }}>
              <p style={{ fontSize: '15px', fontWeight: '700', color: '#0A8294', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px' }}>TL;DR</p>
              <ul style={{ margin: 0, padding: '0 0 0 20px', color: '#1e293b', fontSize: '16px', lineHeight: '1.7' }}>
                <li style={{ marginBottom: '10px' }}>Make a CRM-qualified stage the primary conversion action. Keep form fills and demo bookings as secondary actions so Smart Bidding does not chase them.</li>
                <li style={{ marginBottom: '10px' }}>Turn on enhanced conversions (one account setting since 2026) and upload CRM stages through Data Manager. Offline import through the Google Ads API is blocked since June 15, 2026 without legacy access.</li>
                <li style={{ marginBottom: '10px' }}>The default click-through conversion window is 30 days. Raise it toward the 90-day maximum when your sales cycle is longer, or later conversions are never recorded.</li>
                <li style={{ marginBottom: '10px' }}>Budget and target edits never trigger the Smart Bidding Learning status; a new strategy or a big goal change does, for up to 7 days.</li>
              </ul>
              <p style={{ fontSize: '15px', color: '#475569', marginTop: '14px', marginBottom: 0, fontStyle: 'italic' }}>Before changing any bids, verify your <a href="/glossary/conversion-tracking" style={{ color: '#0A8294', textDecoration: 'underline' }}>conversion tracking</a> captures lead quality signals, not just form submissions.</p>
            </div>

            {/* H2: Why B2B Fails */}
            <section id="why-b2b-fails">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '48px' }}>
                Why B2B Google Ads Fails Before the Campaign Launches
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '24px' }}>
                B2B Google Ads campaigns usually fail at setup, because the account keeps B2C defaults: a website form fill as the primary conversion, the default 30-day click-through window, and a bid strategy aimed at volume. None of these hold when a sale takes weeks or months and several people must approve it.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '24px' }}>
                <a href="https://www.gartner.com/en/sales/insights/b2b-buying-journey" style={{ color: '#0A8294', textDecoration: 'underline' }} target="_blank" rel="noopener noreferrer">Gartner's B2B buying journey research</a> puts 6-10 stakeholders in the typical B2B purchase decision. For the build, that changes three settings before launch: which conversion action is primary, how long the conversion window is, and which bid strategy you start with. Each one is covered step by step below.
              </p>

              <section id="structural-differences">
                <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b', marginBottom: '20px' }}>
                  The Three Structural Differences (B2B vs. B2C)
                </h3>

                {/* Comparison table */}
                <div style={{ overflowX: 'auto', marginBottom: '32px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
                    <thead>
                      <tr style={{ background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)' }}>
                        <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: '700', color: 'white' }}>Dimension</th>
                        <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: '700', color: 'white' }}>B2C</th>
                        <th style={{ padding: '14px 18px', textAlign: 'left', fontWeight: '700', color: 'white' }}>B2B</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Sales cycle', 'Hours to days', 'Weeks to months'],
                        ['Decision makers', '1-2', '6-10 (Gartner)'],
                        ['Conversion signal', 'Purchase, add-to-cart', 'Form fill, demo booking, MQL/SQL'],
                        ['Click-through conversion window', '30-day default often fits', 'Raise toward the 90-day maximum'],
                        ['Primary conversion action', 'Online purchase', 'CRM stage imported from offline'],
                      ].map(([dim, b2c, b2b], idx) => (
                        <tr key={dim} style={{ background: idx % 2 === 0 ? 'white' : '#f8fafc' }}>
                          <td style={{ padding: '13px 18px', borderBottom: '1px solid #e5e7eb', fontWeight: '600', color: '#1e293b' }}>{dim}</td>
                          <td style={{ padding: '13px 18px', borderBottom: '1px solid #e5e7eb', color: '#475569' }}>{b2c}</td>
                          <td style={{ padding: '13px 18px', borderBottom: '1px solid #e5e7eb', color: '#475569' }}>{b2b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                  Google&apos;s <a href="https://support.google.com/google-ads/answer/3123169" style={linkStyle} target="_blank" rel="noopener noreferrer">conversion window documentation</a> is blunt about the cost: any conversion that happens after the window closes is not recorded and does not appear in reports. Keep the 30-day default on a 60-day sales cycle and Smart Bidding never sees the deals that took longer, so it underbids on the keywords that produce them.
                </p>
              </section>
            </section>

            {/* H2: Conversion Tracking */}
            <section id="conversion-tracking">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Setting Up Conversion Tracking Before You Touch Bidding
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Conversion tracking for B2B requires more than a Google Ads tag on the thank-you page. Smart Bidding optimizes only toward your primary conversion goal, per <a href="https://support.google.com/google-ads/answer/13020501" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s Smart Bidding learning page</a>. If that goal is a form fill, the bidder learns to find people who fill out forms. The four steps below give it a CRM stage to aim at instead.
              </p>

              {/* VISUAL 4: Offline conversion flowchart */}
              <MermaidDiagram
                chart={offlineConversionFlow}
                caption="How offline conversion import connects ad clicks to qualified CRM leads, giving Smart Bidding a revenue signal instead of a form-fill signal."
              />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>Step 1: Define your conversion hierarchy.</strong> Set your primary conversion as the marketing qualified lead (MQL) or sales qualified lead (SQL), depending on where your CRM handoff happens. Form fills and demo bookings stay in the account as secondary conversion actions: they still report in the All conversions column, but bidding ignores them. In Goals &gt; Conversions &gt; Summary, open each action and set it to primary or secondary before the first campaign goes live.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>Step 2: Connect your CRM through Data Manager.</strong> Turn on <a href="/glossary/auto-tagging" style={{ color: '#0A8294', textDecoration: 'underline' }}>auto-tagging</a>, store the GCLID and the form email on each CRM record (HubSpot, Salesforce, or Pipedrive), create one offline conversion action per stage you want to count, and upload through Google Ads Data Manager. <a href="https://support.google.com/google-ads/answer/2998031" style={{ color: '#0A8294', textDecoration: 'underline' }} target="_blank" rel="noopener noreferrer">Google's offline conversion import documentation</a> now recommends that accounts which have not adopted offline import yet start with enhanced conversions for leads instead. Without this import, Smart Bidding is optimizing against a signal with no connection to closed revenue.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>Step 3: Extend the click-through conversion window.</strong> Go to Goals &gt; Conversions &gt; Summary, open the conversion action, select Edit settings and change the Click-through conversion window. Google allows 1 to 90 days depending on the conversion source, and the default is 30. Check the time lag report in Attribution first to see how long your clicks really take to convert. Changes apply only to conversions recorded from that day forward. Our <a href="/blog/google-ads-attribution-models-guide" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google Ads attribution models guide</a> explains how each model affects B2B conversion credit across long buying cycles.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 4: Turn on enhanced conversions.</strong> In Goals &gt; Settings, check Turn on enhanced conversions. Enhanced conversions for leads sends hashed first-party data (the email or phone from your form) and matches it to the same data you upload from the CRM, so a conversion still attributes when the GCLID is missing. Google&apos;s <a href="https://support.google.com/google-ads/answer/15713840" style={linkStyle} target="_blank" rel="noopener noreferrer">enhanced conversions for leads page</a> lists <a href="/glossary/cross-device-conversions" style={{ color: '#0A8294', textDecoration: 'underline' }}>cross-device conversions</a> among the benefits, which suits buyers who research for weeks on several devices. Confirm it works in the enhanced conversions diagnostics report.
              </p>

              <MascotQuote mascot="sage">
                A scenario, not a result: a B2B Search account where most form fills carry no GCLID and offline conversions have never been imported. Smart Bidding in that account has zero signal on lead quality. The fix I am being built to recommend: export the last 90 days of CRM-qualified leads, match each record to its GCLID and hashed email, import the batch through Data Manager, then judge the bid strategy over 2 conversion cycles or 2 weeks, whichever is longer, as Google advises. The Learning label is gone within 7 days; the numbers take longer to mean anything. I am in development and have not audited a live account yet.
              </MascotQuote>
            </section>

            {/* H2: Campaign Structure */}
            <section id="campaign-structure">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Campaign Structure for B2B: Funnel First, Keyword Second
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                B2B Google Ads accounts that generate pipeline are built around funnel stage, not around keyword themes. TOFU (awareness), MOFU (consideration), and BOFU (purchase and demo intent) campaigns need to be completely separate, different budgets, different bid strategies, different landing pages, different success metrics. Mixing them into one campaign is how you end up with Smart Bidding confused about what it is supposed to optimize for.
              </p>

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>1. TOFU campaign:</strong> Broad match keywords around the problem space ("reduce B2B CAC", "B2B demand generation tools"). Bid strategy: Maximize Clicks or Target Impression Share. Goal: build <a href="/blog/google-ads-remarketing" style={{ color: '#0A8294', textDecoration: 'underline' }}>remarketing</a> audiences and fill the top of the funnel. Do not expect direct conversions from TOFU, audience building is the objective.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>2. MOFU campaign:</strong> Phrase and exact match keywords around solution categories ("B2B lead generation software", "Google Ads management platform"). Bid strategy: Maximize Conversions toward the CRM-qualified primary goal. Landing page: solution-specific with a concrete offer (free audit, ROI calculator, case study).
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                <strong>3. BOFU campaign:</strong> Exact match, competitor terms, brand terms, and high-intent modifiers ("pricing", "demo", "free trial", "vs [competitor]"). Bid strategy: <a href="/blog/target-cpa" style={{ color: '#0A8294', textDecoration: 'underline' }}>Target CPA</a> once conversion data is sufficient. Landing page: directly addresses comparison intent, pricing page, comparison page, or a demo-specific page. This is where 50-60% of your budget belongs.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Within each campaign, keep this ad group discipline: one theme per ad group, a short list of tightly related keywords, and at least 2 responsive search ads with Good or Excellent Ad Strength, which is Google&apos;s own recommendation. Google&apos;s learning page also advises consolidating ad groups and campaigns where possible, so conversion data pools instead of fragmenting. For ad copy within those groups, see <a href="/blog/responsive-search-ads-best-practices" style={{ color: '#0A8294', textDecoration: 'underline' }}>responsive search ads best practices</a> on pinning, asset variety, and Ad Strength signals.
              </p>

              {/* VISUAL 2: Budget allocation bar chart */}
              <BudgetAllocationBar />
            </section>

            {/* H2: Keyword Strategy */}
            <section id="keyword-strategy">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Keyword Strategy for B2B: Intent Over Volume
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                In B2B Google Ads, keyword volume is a vanity metric. On paper, a keyword with 100 monthly searches that produces one signed contract beats a keyword with 10,000 searches that produces none. Build the keyword list by buying stage, then assign each stage to its campaign.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>Problem-aware searches:</strong> Queries where the buyer describes their pain ("B2B lead quality problem", "why are our Google Ads leads bad quality"). High intent, low volume. Do not skip them because Keyword Planner shows low estimates, the buyer using this language has already identified the exact problem your product solves.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>Solution-aware searches:</strong> The buyer knows a solution category exists ("B2B lead generation software", "Google Ads management for B2B"). These are your MOFU keywords and should form the core of that campaign.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>Competitor and alternative searches:</strong> The buyer has a vendor in mind and is evaluating options ("Optmyzr alternative", "WordStream pricing", "Madgicx vs"). These are your highest-intent keywords. Competitor terms in exact match belong in your BOFU campaign alongside your own brand terms.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                <strong>Negative intent filter:</strong> Queries that look relevant but signal no purchase intent ("B2B lead generation jobs", "B2B Google Ads certification", "what is B2B marketing"). Build your negative keyword list from these before launch. A disciplined <a href="/blog/google-ads-negative-keywords" style={{ color: '#0A8294', textDecoration: 'underline' }}>B2B negative keyword strategy</a> stops TOFU campaigns from burning budget on research queries and career searches.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Match type strategy for B2B: phrase match is the workhorse for MOFU (captures natural search variation without broad match chaos), exact match locks in BOFU terms, and broad match belongs only where Smart Bidding has a CRM-qualified goal to steer it. Broad match on a form-fill goal serves to anyone searching the topic, including students, competitors, and job seekers. One 2026 detail matters here: per <a href="https://support.google.com/google-ads/answer/18826097" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s page on ads in AI Overviews and AI Mode</a>, exact and phrase keywords can show ads there when the query itself has direct commercial intent, while broad match, AI Max and Performance Max can also match to the wider AI conversation. See our <a href="/blog/google-ads-keyword-match-types-explained" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google Ads keyword match types guide</a> for a full breakdown of how match type behavior differs in practice from the official documentation.
              </p>
            </section>

            {/* H2: Bidding Strategy */}
            <section id="bidding-strategy">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Bidding Strategy for Long Sales Cycles
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Smart Bidding for B2B requires patience and sequencing. The sequence that fits thin B2B data: start with Maximize Conversions, let qualified conversions build up, then add a Target CPA near the average you are actually getting. Starting Target CPA on thin conversion volume produces throttled delivery and data you cannot trust. Since June 2026, Google labels the old &quot;Maximize conversions with a Target CPA&quot; simply as Target CPA; the bidding behavior is unchanged.
              </p>

              {/* VISUAL 1: Bidding phase timeline cards */}
              <BiddingPhaseTimeline />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '24px' }}>
                <strong>Phase 1 (weeks 1-4):</strong> Maximize Conversions, no CPA target. The goal here is purely data collection. A new strategy shows the Learning status for up to 7 days, and ads keep serving during it. If your campaign enters <a href="/blog/google-ads-bid-strategy-status-limited" style={{ color: '#0A8294', textDecoration: 'underline' }}>bid strategy status: limited</a>, conversion volume is the first thing to check before adjusting anything else.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '24px' }}>
                <strong>Phase 2 (weeks 5-8):</strong> Once qualified conversions arrive every week, add a Target CPA near the current average, not your ideal number. Tightening it later is a target change, and Google says target changes never trigger Learning status (more in our note on <a href="/news/smart-bidding-learning-status-budget-changes" style={linkStyle}>Learning status and budget changes</a>). Google still advises against several target changes within one conversion cycle, so step down slowly.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Phase 3 (month 3+):</strong> Once offline conversions are importing consistently, consider Target ROAS if your CRM tracks deal value. <a href="https://support.google.com/google-ads/answer/6268637" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s Target ROAS page</a> requires values on the conversions you track and, for Search, at least 15 conversions in the past 30 days. Value-based bidding lets Smart Bidding favor high-value leads over any lead.
              </p>

              <MascotQuote mascot="buzz">
                A scenario, not a result: a BOFU B2B campaign on Target CPA with only a handful of conversions in the last 30 days. Delivery is erratic, and the Learning label is not the cause: Google caps it at 7 days. A few conversions are simply too little data to model a reliable CPA. The sequence I am being built to recommend: switch to Maximize Conversions with no CPA constraint, expect Learning for up to 7 days because that is a new strategy, collect the data, then set Target CPA near the average CPA that emerges. I am in development, so this sequence is yours to run for now.
              </MascotQuote>
            </section>

            {/* H2: 2026 changes */}
            <section id="changes-2026">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                What Changed for Lead Gen Accounts in 2026
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '24px' }}>
                None of the top-ranking B2B Google Ads guides we checked in December 2026 mention the changes below, yet each one alters how a lead gen account is built. Every point comes from Google&apos;s own help pages.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>1. CRM uploads moved to Data Manager.</strong> Starting June 15, 2026, offline conversion import and enhanced conversions for leads uploads moved to the Data Manager API and are blocked in the Google Ads API. Developer tokens that sent no request between January and June 2026 do not get legacy access. If your CRM sync is a custom script on the Google Ads API, check it now. Source: <a href="https://support.google.com/google-ads/answer/15713840" style={linkStyle} target="_blank" rel="noopener noreferrer">About enhanced conversions for leads</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>2. One enhanced conversions switch.</strong> From April 2026, Google Ads accepts user-provided data from website tags, Data Manager and API connections at the same time, and enhanced conversions for web and for leads became a single on/off setting. You no longer pick one implementation method. Source: <a href="https://support.google.com/google-ads/answer/16884284" style={linkStyle} target="_blank" rel="noopener noreferrer">Updates to your enhanced conversions settings</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>3. Enhanced conversions for leads first, GCLID still included.</strong> Google now recommends that accounts without offline import start with enhanced conversions for leads, and still asks you to include GCLIDs whenever possible (required if no tag collects user data). Google reports a median 10% increase in conversions for advertisers who sent first-party data such as email alongside GCLIDs, compared with standard offline import. Source: <a href="https://support.google.com/google-ads/answer/2998031" style={linkStyle} target="_blank" rel="noopener noreferrer">About offline conversion imports</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>4. Learning status is narrower than most advice assumes.</strong> Budget, Target CPA, Target ROAS and targeting edits never trigger Learning. Only a new or reactivated bid strategy, a composition change (campaigns, ad groups or keywords added or removed), or a significant conversion goal change does, and the status never lasts more than 7 days. Switching the primary conversion from form fill to a CRM stage counts as a goal change, so plan it for a quiet week. Source: <a href="https://support.google.com/google-ads/answer/13020501" style={linkStyle} target="_blank" rel="noopener noreferrer">About Smart Bidding learning</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>5. Budget-limited target campaigns behave differently.</strong> From August 17, 2026, Google changed how campaigns limited by budget are optimized when they use Target CPA or Target ROAS, aiming for more consistent delivery and warning of temporary fluctuations. Lead gen campaigns often sit in Limited by budget with a target set at launch, so review those targets. Source: <a href="https://support.google.com/google-ads/answer/6268637" style={linkStyle} target="_blank" rel="noopener noreferrer">About Target ROAS bidding</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '20px' }}>
                <strong>6. Your Search ads already run in AI Overviews and AI Mode.</strong> Existing Search, Shopping and Performance Max campaigns are eligible automatically, and you cannot target or opt out of these placements separately. Exact and phrase keywords qualify when the query shows direct commercial intent; broad match, AI Max and Performance Max can also match to the AI response. Some 2026 industry coverage says only AI Max and Performance Max serve there, which Google&apos;s page contradicts. Those queries appear in aggregate in your search terms report. Source: <a href="https://support.google.com/google-ads/answer/18826097" style={linkStyle} target="_blank" rel="noopener noreferrer">About ads in AI-powered experiences in Google Search</a>.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>7. Lead form assets need a CRM connection on day one.</strong> Lead forms run in Search and Performance Max campaigns. CSV downloads only cover the last 30 days and Google stores leads for 60 days, so connect a webhook, Zapier or the Google Ads API to your CRM. For a lead form to serve, the campaign needs a conversion-focused bid strategy and a Google lead form conversion goal. Source: <a href="https://support.google.com/google-ads/answer/9423234" style={linkStyle} target="_blank" rel="noopener noreferrer">About lead form assets</a>.
              </p>
            </section>

            {/* H2: Audience Targeting */}
            <section id="audience-targeting">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Audience Targeting: The B2B Multiplier
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Audience layers do not replace keywords in B2B Google Ads, they multiply them. Applying in-market segments and customer match lists to Search campaigns narrows who sees your ads without reducing reach for the right buyers. Most B2B teams skip this layer entirely and wonder why their broad match campaigns are serving students.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>Customer Match:</strong> Upload your CRM's existing customer and lead lists. Apply it to campaigns as an Observation layer. Under Smart Bidding (Target CPA, Target ROAS, Maximize Conversions), manual audience bid adjustments are not used, per <a href="https://support.google.com/google-ads/answer/2732132" style={linkStyle} target="_blank" rel="noopener noreferrer">Google&apos;s bid adjustment page</a>; the list still shows how known accounts perform, and it can serve as an audience signal in Performance Max.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>In-market audiences:</strong> Google&apos;s business-focused in-market segments are limited but functional. Search the audience manager for segments that match your software or service category and apply them as Observation (not Targeting-only, too narrow for most B2B accounts). On manual or Maximize Clicks bidding you can bid up on segments with lower CPA; on Smart Bidding, use them to read performance.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px' }}>
                <strong>Remarketing by funnel stage:</strong> Segment remarketing lists by engagement depth. Website visitors (all traffic) for TOFU retargeting. Pricing page visitors for BOFU retargeting with a stronger CTA (demo, free trial). Form abandoners for MOFU retargeting with a softer offer (case study, whitepaper). Check list size first: Google sets a minimum before a remarketing list can serve on Search.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Google Ads does not natively integrate LinkedIn job title targeting, but a two-channel play works well for B2B teams with the resources to run both: run a TOFU LinkedIn campaign to a content offer, then apply Google Ads Search remarketing to that traffic. The LinkedIn audience carries job title qualification; Google Search remarketing captures those same people when they express active buying intent.
              </p>
            </section>

            {/* H2: Weekly Checks */}
            <section id="weekly-checks">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Weekly Checks Inside Google Ads
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Cost per MQL, SQL and closed deal lives in your CRM. Inside Google Ads, the weekly job is narrower: confirm that imported CRM stages arrive, that bidding sees them, and that no setting quietly broke. The columns and reports below cover that in about fifteen minutes.
              </p>

              {/* VISUAL 3: Metrics table */}
              <MetricsTable />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Imported CRM stages arrive late by design, because a lead becomes an SQL days or weeks after the click. Google&apos;s guidance is to evaluate a bid strategy over 2 conversion cycles or 2 weeks, whichever is longer, and to account for conversion delay. Set that expectation with stakeholders before campaigns launch, not after your first month review produces a number nobody likes.
              </p>

              <MascotQuote mascot="echo">
                Here is the Monday report I am being built to send. I am in development, so build it yourself for now:
                {/* Echo weekly report block */}
                <br /><br />
                <code style={{ display: 'block', background: '#1e293b', color: '#a5f3fc', padding: '16px', borderRadius: '8px', fontSize: '13px', lineHeight: '1.8', overflowX: 'auto', whiteSpace: 'pre' }}>
                  {`Week of [date] | Spend | Clicks | Primary conversions
CRM uploads received | Enhanced conversions diagnostics
Bid strategy status | New negatives added`}
                </code>
                <br />
                If the CRM uploads line reads zero, stop there: nothing else on this report means anything until the import is fixed.
              </MascotQuote>

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Weekly reports worth pulling: Search Terms (to identify and add <a href="/blog/google-ads-negative-keywords" style={{ color: '#0A8294', textDecoration: 'underline' }}>negative keywords</a>), Auction Insights (to track competitive pressure changes), Conversions by campaign (to verify offline conversion import is running correctly).
              </p>
            </section>

            {/* H2: Common Mistakes */}
            <section id="common-mistakes">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Common B2B Google Ads Mistakes and How to Fix Them
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Five build mistakes undo most of the setup above: tracking form fills as the primary conversion, starting Target CPA before conversions flow steadily, running broad match on a form-fill goal, sending all traffic to the homepage, and launching Performance Max before Search imports qualified conversions.
              </p>

              {/* VISUAL 5: Mistake cards */}
              <MistakeCards />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px', marginTop: '28px' }}>
                If you are diagnosing an existing account rather than building from scratch, the <a href="/blog/ppc-audit-checklist" style={{ color: '#0A8294', textDecoration: 'underline' }}>PPC audit checklist</a> covers the structural flags that identify which of these mistakes are present before you start making changes. If your conversion data looks wrong, <a href="/blog/google-ads-conversion-tracking-not-working" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google Ads conversion tracking not working</a> walks through the most common GCLID and tag firing failures.
              </p>
            </section>

            {/* H2: FAQ */}
            <section id="faq">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '56px' }}>
                FAQ
              </h2>

              {faqItems.map(({ q, a }) => (
                <div key={q} style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid #e5e7eb' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '12px' }}>{q}</h3>
                  <p style={{ fontSize: '17px', lineHeight: '1.7', color: '#475569', margin: 0 }}>{a}</p>
                </div>
              ))}
            </section>

            {/* H2: Scaling CTA */}
            <section id="scaling">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '24px', marginTop: '56px' }}>
                Building a B2B Google Ads Machine That Scales
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                B2B Google Ads is not a quick-win channel. It is a compounding system, and the difference between accounts that scale and accounts that stall is structural setup, not budget size.
              </p>

              <div style={{ background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '28px', marginBottom: '32px' }}>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#1e293b', marginBottom: '16px' }}>The five-part system that drives consistent pipeline:</p>
                <ol style={{ margin: 0, padding: '0 0 0 22px', color: '#475569', fontSize: '17px', lineHeight: '1.9' }}>
                  <li>Conversion tracking with offline import (SQLs, not form fills)</li>
                  <li>Funnel-staged campaign structure (TOFU, MOFU, BOFU with separate budgets)</li>
                  <li>Intent-first keyword strategy (low-volume, high-intent over vanity volume)</li>
                  <li>Properly sequenced Smart Bidding (data collection first, CPA targets second)</li>
                  <li>Weekly in-account checks (upload health, primary conversions, bid strategy status, search terms)</li>
                </ol>
              </div>

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' }}>
                Kampaio&apos;s AI <a href="/blog/google-ads-ai-agent" style={{ color: '#0A8294', textDecoration: 'underline' }}>agents</a> for bidding and reporting are in development and do not run on live accounts yet. What works today is the <a href="https://dashboard.kampaio.com/" style={{ color: '#0A8294', textDecoration: 'underline' }}>Kampaio dashboard</a>: all your Google Ads accounts on one screen with 14 automatic checks (spend without conversions, CPA above target, ROAS below target, spend spikes, conversions that stop, campaigns that stop, and a Shopping and Performance Max product audit), search terms with negatives, and budget or target changes you make yourself with a preview first and a rollback after. It is free during early access.
              </p>

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '40px' }}>
                The B2B accounts that generate consistent pipeline from Google Ads are usually not running more campaigns. They are running fewer, better-instrumented campaigns.
              </p>

              {/* CTA block */}
              <div style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', borderRadius: '16px', padding: '40px', textAlign: 'center', marginTop: '24px', marginBottom: '40px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#1e293b', marginBottom: '18px', lineHeight: '1.3' }}>
                  Ready to build a B2B pipeline, not just drive clicks?
                </h3>
                <p style={{ fontSize: '17px', color: '#64748b', marginBottom: '28px', lineHeight: '1.6', fontWeight: '500' }}>
                  Open the Kampaio dashboard and see CPA, spend with no conversions and search terms for every B2B campaign on one screen. Free during early access.
                </p>
                <a
                  href="https://dashboard.kampaio.com/"
                  style={{ background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', color: 'white', border: 'none', padding: '16px 32px', borderRadius: '10px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease', display: 'inline-block', boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)', textDecoration: 'none' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 25px rgba(10, 124, 140, 0.4)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 12px rgba(10, 124, 140, 0.3)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  }}
                >
                  Open the dashboard
                </a>
              </div>
            </section>

          </div>
        </div>

        <KeepReading slug="b2b-google-ads-lead-generation" category="b2b" />
      <Footer compact={true} />
      </div>
    </>
  );
}
