'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ArticleHero from '../../../components/blog/ArticleHero';
import KeepReading from '../../../components/blog/KeepReading';
import MascotQuote from '../../../components/blog/MascotQuote';
import MermaidDiagram from '../../../components/blog/MermaidDiagram';
import ComparisonTable from '../../../components/blog/ComparisonTable';

export default function ArticleContent() {
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Google Ads Without an Agency: When DIY Works, When It Doesn't, and the Third Option",
    "description": "Can you manage Google Ads without paying an agency $2K/month? Yes, if your spend is under $20K and you use the right tools. Here is a realistic framework for SMB owners.",
    "image": "https://kampaio.com/og/google-ads-without-agency.png",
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
    "datePublished": "2026-05-13T00:00:00.000Z",
    "dateModified": "2026-05-13T00:00:00.000Z",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://kampaio.com/blog/google-ads-without-agency"
    },
    "keywords": "google ads, agency, manage, PPC, budget, ad spend, DIY, automation, Smart Bidding, ROAS, bid management, CPC, Performance Max, campaign structure, conversion tracking, negative keywords",
    "wordCount": 2600,
    "articleSection": "Strategy",
    "inLanguage": "en"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is $20 a day enough for Google Ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "$20/day ($600/month) is enough for highly targeted local campaigns or very narrow niches. It is not enough for competitive e-commerce or broad search terms. Google recommends at least 2x your target CPA as daily budget. If your target cost per acquisition is $30, you need minimum $60/day ($1,800/month). Otherwise the algorithm doesn't have enough room to optimize."
        }
      },
      {
        "@type": "Question",
        "name": "How much should a small business spend on Google Ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A functional minimum is $1,500-3,000/month. Below that, you're limited to one or two campaigns with restricted reach. The sweet spot for most SMBs is $3-10K/month, which allows 3-5 campaigns, enough conversion volume for Smart Bidding to work, and room to test. Above $20K/month, the complexity usually justifies hiring help."
        }
      },
      {
        "@type": "Question",
        "name": "Can I run Google Ads myself with no experience?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, but start small. Launch one Brand campaign (your company name as keyword) with a $500-1,000 budget. Learn conversion tracking, search terms review, and basic bid adjustments. Don't launch a $5K/month Performance Max campaign on day one. You'll waste 40-60% of budget before you understand what went wrong. Crawl, then walk, then run."
        }
      },
      {
        "@type": "Question",
        "name": "What is the minimum budget for Google Ads?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Google has no enforced minimum, but practical minimums exist. For Search campaigns, $30-50/day minimum ($900-1,500/month). For Performance Max, $50-100/day minimum ($1,500-3,000/month) because pMax needs 30+ conversions/month to optimize. Below these thresholds, the AI doesn't have enough data to learn. You end up spending money without getting smarter."
        }
      },
      {
        "@type": "Question",
        "name": "How many hours per week does Google Ads management take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Manual DIY: 8-15 hours/week for a $10K account. With automation tools and Smart Bidding: 3-5 hours/week. With an agency: 1 hour/month for review calls. Your time commitment depends entirely on how much you automate. The real question is which hours you're spending: strategic decisions or spreadsheet maintenance."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kampaio.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://www.kampaio.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Google Ads Without an Agency: When DIY Works",
        "item": "https://www.kampaio.com/blog/google-ads-without-agency"
      }
    ]
  };

  const tableOfContents = [
    { id: 'tldr', title: 'TL;DR - Can You Run Google Ads Without an Agency?', level: 1 },
    { id: 'why-ditching-agencies', title: 'Why Business Owners Are Ditching Agencies', level: 1 },
    { id: 'what-agency-does', title: 'What an Agency Actually Does (That You Need to Replace)', level: 1 },
    { id: 'when-diy-works', title: 'When DIY Google Ads Actually Works', level: 1 },
    { id: 'when-keep-agency', title: 'When You Should Keep (or Hire) an Agency', level: 1 },
    { id: 'third-option', title: 'The Third Option: AI Tools That Do Agency Work at Tool Prices', level: 1 },
    { id: 'transition', title: 'How to Transition from Agency to Self-Management', level: 1 },
    { id: 'faq', title: 'Frequently Asked Questions', level: 1 },
    { id: 'cta', title: 'Stop Paying Agency Fees for Checks a Dashboard Can Run', level: 1 },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        {/* Breadcrumbs */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          <Breadcrumbs />
          <ArticleHero slug="google-ads-without-agency" />
        </div>
        {/* Article Header */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Category Badge */}
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Google Ads · Strategy
            </div>
            {/* Title */}
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '800', color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>
              Google Ads Without an Agency: When DIY Works, When It Doesn&apos;t, and the Third Option
            </h1>
            {/* Subtitle */}
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '32px', lineHeight: '1.6', fontWeight: '500' }}>
              A realistic framework for SMB owners spending $3-50K/month on Google Ads who want to stop overpaying for management
            </p>
            {/* Meta Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '0px', paddingBottom: '28px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '16px' }}>
                  VC
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                  <span style={{ color: '#64748b', fontSize: '16px', fontWeight: 600 }}>By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitali Chornyi</a></span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>Kampaio</span>
                  <span style={{ color: '#64748b', fontSize: '15px' }}>May 13, 2026 · 12 min read</span>
                </div>
              </div>
            </div>
            {/* Table of Contents Toggle */}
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

            {/* TL;DR */}
            <section id="tldr">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                TL;DR - Can You Run Google Ads Without an Agency?
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Yes, you can manage Google Ads without an agency if your monthly spend is under $20K and you commit 3-5 hours per week or use an automation tool. Here&apos;s the framework:
              </p>
              <ul style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '16px' }}><strong>Spend under $5K/month</strong>: DIY is viable with basic knowledge and Google Skillshop training, or pair it with a management tool for safer results</li>
                <li style={{ marginBottom: '16px' }}><strong>$5-20K/month</strong>: Tool strongly recommended. Manual DIY at this scale means you&apos;re constantly one mistake away from burning $500-1,000 before you notice</li>
                <li style={{ marginBottom: '16px' }}><strong>$20K+/month</strong>: Consider agency or enterprise tool. The budget justifies dedicated expertise, and the coordination complexity increases fast</li>
              </ul>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                The bigger question isn&apos;t whether you can, but whether the time investment makes economic sense. Most SMB owners discover they need either a tool to automate the heavy lifting or an agency to handle it completely. Set-and-forget doesn&apos;t exist at any scale.
              </p>
            </section>

            {/* Why Business Owners Are Ditching Agencies */}
            <section id="why-ditching-agencies">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                Why Business Owners Are Ditching Agencies
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Cost.</strong> Agencies charge $1-3K/month or 10-20% of ad spend. For an SMB spending $5K/month on ads, a $1.5K agency fee means 30% of your total budget goes to management instead of advertising. You&apos;re spending $6,500 to deploy $5,000. That math stops working fast.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Attention.</strong> Small accounts with $3-10K monthly spend are the agency&apos;s lowest priority. You get assigned to a junior account manager handling 15 other accounts. They apply templated strategies and check in once a month. When your <a href="/blog/google-ads-roas-dropped-suddenly" style={{ color: '#0A8294', textDecoration: 'underline' }}>ROAS drops</a> 40% in week two, you find out in week four via PDF report. By then you&apos;ve burned through a week&apos;s budget on broken campaigns.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Opacity.</strong> Many SMB owners can&apos;t explain what their agency actually does between monthly reports. The deck shows graphs and percentages, but you can&apos;t act on it. You don&apos;t see the search terms report, the bid changes, or the budget allocation decisions. You&apos;re paying for a black box with a dashboard on top.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                This is structural economics, not agency malice. Agency minimums of $2-5K exist to cover labor costs. A skilled PPC specialist billing $75/hour internally needs to generate at least $2K/month to break even after overhead. Small accounts simply don&apos;t get the attention their budgets deserve. The unit economics don&apos;t work.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                If you&apos;re reading this because something feels off but you can&apos;t put a number on it, run the structured audit in <a href="/blog/signs-you-need-to-fire-your-ppc-agency" style={{ color: '#0A8294', textDecoration: 'underline' }}>signs you need to fire your PPC agency</a> first. It scores the relationship across reporting, response time, and search-term hygiene so you decide based on evidence, not vibes.
              </p>
            </section>

            {/* What an Agency Actually Does */}
            <section id="what-agency-does">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                What an Agency Actually Does (That You Need to Replace)
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                If you&apos;re going solo, you need to own all six of these tasks or automate the hard ones.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>1. Keyword research and <a href="/blog/google-ads-negative-keywords" style={{ color: '#0A8294', textDecoration: 'underline' }}>negative keywords</a>.</strong> Initial setup plus ongoing refinement. An agency starts with 200-500 seed keywords, structures them into ad groups, then reviews search terms weekly to add 10-30 negatives per campaign. Difficulty: medium. Time: 2-3 hours/week for a $10K account.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>2. Bid management and budget allocation.</strong> The hardest and most time-consuming task. For a campaign with 8 ad groups and 150 keywords, you&apos;re adjusting bids 2-3 times per week based on CPC changes, conversion rate shifts, and <a href="/glossary/impression-share" style={{ color: '#0A8294', textDecoration: 'underline' }}>impression share</a>. Difficulty: high. Time: 5-8 hours/week manually, or 20 minutes/week if you trust Smart Bidding with proper conversion volume (<a href="https://support.google.com/google-ads/answer/10724817" style={{ color: '#0A8294', textDecoration: 'underline' }}>you need 30+ conversions/month for the algorithm to work</a>).
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>3. Ad copy testing.</strong> RSAs need 10-15 headline and description variants rotating. Agencies test 2-3 new variants monthly, pause underperformers, scale winners. Difficulty: low to medium. Time: 1-2 hours/month.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>4. Search terms review and exclusions.</strong> You download the search terms report weekly and exclude irrelevant queries. Example: you sell running shoes and discover 40% of spend goes to &quot;cheap running shoes under $20&quot; when your product starts at $80. Difficulty: easy but critical. Miss this and you burn budget fast. Time: 1 hour/week.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>5. Campaign structure and audience targeting.</strong> Separating Brand, Competitor, Generic, and Long-tail campaigns. Layering audiences for bid adjustments. Setting up Performance Max with proper audience signals. Difficulty: medium at setup, low maintenance. Time: 4-8 hours initial, 1 hour/month ongoing.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>6. Reporting and performance tracking.</strong> Weekly dashboard updates, monthly deep dives, <a href="/blog/google-ads-conversion-tracking-not-working" style={{ color: '#0A8294', textDecoration: 'underline' }}>conversion tracking</a> audits. Difficulty: easy with tools. Time: 2-3 hours/month.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Add it up: manual DIY at $10K spend takes 8-12 hours per week. That&apos;s 35-50 hours per month. If your time is worth $50/hour, you&apos;re paying yourself $1,750-2,500/month in opportunity cost. Suddenly agencies start to look reasonable. Or you automate the grunt work and keep only the strategic decisions.
              </p>

              <MascotQuote mascot="buzz">
                Reviewing bids across dozens of ad groups is the repetitive work I am being built to take over: I will propose each change with the reason, and you approve or reject it. I am in development and do not touch live accounts yet.
              </MascotQuote>
            </section>

            {/* When DIY Google Ads Actually Works */}
            <section id="when-diy-works">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                When DIY Google Ads Actually Works
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Three scenarios where self-management makes sense. Use the decision tree below to find yours.
              </p>

              <MermaidDiagram
                chart={`
flowchart TD
  Start[Monthly Google Ads spend?] --> Q1{Under $5K?}
  Q1 -->|Yes| Sc1[Scenario 1: DIY pure<br/>3-5h/week learning]
  Q1 -->|No| Q2{$5K - $20K?}
  Q2 -->|Yes| Q3{PPC experience?}
  Q3 -->|Yes| Sc2[Scenario 2: DIY + automation tool<br/>You strategy, tool executes]
  Q3 -->|No| Sc3[Scenario 3: Tool-assisted<br/>Smart Bidding + tool + 3-5h/week review]
  Q2 -->|No - over 20K| Agency[Keep or hire agency<br/>Complexity justifies cost]

  style Sc1 fill:#ECF5F6,stroke:#0A7C8C,stroke-width:2px
  style Sc2 fill:#ECF5F6,stroke:#0A7C8C,stroke-width:2px
  style Sc3 fill:#ECF5F6,stroke:#0A8294,stroke-width:3px
  style Agency fill:#fef3c7,stroke:#f59e0b,stroke-width:2px
                `}
                caption="When DIY works: pick your scenario by monthly spend and PPC experience"
              />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Scenario 1: Low spend, simple structure.</strong> You&apos;re running 1-3 campaigns, spending under $5K/month, targeting local customers or a narrow niche. Campaign structure is straightforward (one Brand campaign, one Generic Search campaign). You can learn the fundamentals in 2-3 weeks using <a href="https://skillshop.withgoogle.com/" style={{ color: '#0A8294', textDecoration: 'underline' }}>Google Skillshop certifications</a> and YouTube tutorials. Maintenance is 3-5 hours/week. At this scale, the agency minimum ($1-1.5K/month) costs 20-30% of your ad budget. DIY saves real money.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Scenario 2: You have PPC experience.</strong> You ran campaigns at a previous company, understand <a href="/blog/the-complete-guide-to-google-ads-quality-score-in-2025" style={{ color: '#0A8294', textDecoration: 'underline' }}>Quality Score</a>, know the difference between Target CPA and Target ROAS, and can read the auction insights report. You don&apos;t need training. You need efficiency. A tool handles bid updates and negative keyword mining while you make strategic decisions: budget allocation, new campaign launches, landing page tests.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Scenario 3: You use automation tools.</strong> Smart Bidding handles bids (if you have 30+ conversions/month), and a management tool handles <a href="/blog/google-ads-not-spending-full-budget" style={{ color: '#0A8294', textDecoration: 'underline' }}>budget pacing</a>, negative keyword suggestions, and <a href="/blog/google-ads-anomaly-detection" style={{ color: '#0A8294', textDecoration: 'underline' }}>anomaly detection</a>. You spend 3-5 hours/week reviewing what the tools flag and deciding on changes. You&apos;re not doing every check manually. You&apos;re reviewing tool output instead of managing a human team.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Be clear on this: DIY does not mean set and forget. Even with automation, you need minimum 3-5 hours/week for review, <a href="/blog/google-ads-strategy" style={{ color: '#0A8294', textDecoration: 'underline' }}>strategy</a> adjustments, and creative testing. If you can&apos;t commit that time consistently, you&apos;ll underperform and waste budget through neglect. Google Ads punishes inattention.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                One concrete skill the agency was probably hiding from you: diagnosing CPC inflation. When your average cost-per-click creeps up 30 percent in a quarter and nobody notices, ROAS erodes silently. The <a href="/blog/google-ads-cost-per-click-too-high" style={{ color: '#0A8294', textDecoration: 'underline' }}>9-cause CPC framework</a> is the first DIY skill worth investing two hours to learn.
              </p>
            </section>

            {/* When You Should Keep (or Hire) an Agency */}
            <section id="when-keep-agency">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                When You Should Keep (or Hire) an Agency
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Three honest cases where an agency genuinely makes sense.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Case 1: High spend with complex structure.</strong> You&apos;re spending $50K+/month across multiple markets, languages, or product lines. You&apos;re running Search, Shopping, Display, YouTube, and Performance Max simultaneously. You have 15-25 campaigns, 200+ ad groups, custom landing pages for each segment. The coordination overhead justifies agency fees. One person cannot manage this structure part-time without breaking things. At this scale you need a team, and agencies provide that.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Case 2: You need creative production.</strong> Custom landing pages, <a href="/glossary/youtube-ads" style={{ color: '#0A8294', textDecoration: 'underline' }}>video ads</a> for YouTube, display creative in six sizes, A/B testing frameworks. Agencies bundle creative production with media buying. <a href="/blog/5-tips-for-working-with-ai-ppc-tools" style={{ color: '#0A8294', textDecoration: 'underline' }}>PPC tools</a> (including Kampaio) work with what you give them, but they don&apos;t make ads for you yet. If you lack design resources, an agency provides the full stack.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Case 3: You have zero time.</strong> Not 5 hours/week, not even 1 hour. You genuinely cannot look at the account for weeks at a time. An agency is better than complete neglect. Unmonitored campaigns with Smart Bidding and no human oversight will burn budget on low-quality traffic and never course-correct. The algorithm optimizes for whatever signal you give it. If you&apos;re not watching, it finds the cheapest conversions, not the best ones.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                If any of these three apply, an agency is worth the fee. If none apply, keep reading.
              </p>
            </section>

            {/* The Third Option */}
            <section id="third-option">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                The Third Option: AI Tools That Do Agency Work at Tool Prices
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                There&apos;s a middle ground between full DIY and full agency that most SMB owners don&apos;t know exists. The PPC tool landscape splits into two categories: recommendation tools and autonomous tools.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Recommendation tools</strong> (Optmyzr, Adalysis, Madgicx) analyze your account and tell you what to do. &quot;Lower bid on Keyword X by 12%.&quot; &quot;Add these 8 negative keywords.&quot; You still execute every change manually in Google Ads. Pricing: from $45/month (Madgicx) and $209/month (Optmyzr, billed annually) for entry plans. Value: saves analysis time, but you still do the work. The cognitive load is lighter but the time commitment isn&apos;t.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Autonomous tools</strong> (a small handful of products) execute changes with your approval or fully autonomously. You connect your account, set guardrails (max CPC, daily budget limits, approval requirements), and the AI handles bid updates, budget pacing, negative keyword additions, and anomaly detection. Kampaio&apos;s AI agents are being built for this category; they are in development and do not run on live accounts yet.
              </p>

              <ComparisonTable
                headers={['Option', 'Monthly cost', 'Time commitment', 'What you actually do']}
                rows={[
                  { cells: ['Full agency', '$1,500–3,000', '0–2 h/week', 'Approve monthly report, sometimes ignored'] },
                  { cells: ['Pure DIY', '$0 (tool cost)', '10–15 h/week', 'Manual bid management in Google Ads UI'] },
                  { cells: ['Recommendation tool (Optmyzr, Madgicx)', 'From $45–209', '5–8 h/week', 'Review AI suggestions, execute manually'] },
                  { cells: ['Kampaio dashboard', 'Free during early access', '3–5 h/week', 'Review 14 automatic checks, make changes with preview and rollback'], highlight: true },
                ]}
                caption="Cost vs time for a $10K/month Google Ads spend. The Kampaio dashboard flags problems; you make the changes."
              />

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Today Kampaio is a dashboard. You connect the Google Ads accounts you manage and see them on one screen, and it runs 14 automatic campaign checks: spend with no conversions, CPA above target, ROAS below target, impressions lost to budget or rank, conversions that stopped, and more. Every change you make from it (budget, target ROAS or CPA, campaign on/off, geo, keywords) shows a preview first and can be rolled back, and the change log records the numbers before each edit. Free during early access.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Seven specialized AI <a href="/blog/google-ads-ai-agent" style={{ color: '#0A8294', textDecoration: 'underline' }}>agents</a> are in development on top of it: Buzz for bid management, Aegis for risk detection, Echo for reporting, Vox for strategy, Maximus for orchestration, Mira for creative analysis, and Sage for competitive research. None of them runs on a live account yet. The dashboard flags problems and lets you make the change; it never changes anything by itself.
              </p>

              <MascotQuote mascot="aegis">
                A campaign running 40% over target CPA shows up in an agency&apos;s monthly report weeks after it started. The check I am being built for runs the same day. Until I ship, the Kampaio dashboard already flags campaigns with CPA above target on every account you connect.
              </MascotQuote>

              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '16px', fontWeight: '600' }}>
                Comparison snapshot:
              </p>
              <ul style={{ fontSize: '18px', color: '#1e293b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '32px' }}>
                <li style={{ marginBottom: '16px' }}><strong>Agency</strong> ($1-3K/month): They do all the work. You spend 1 hour/month reviewing reports. Response time: 1-5 business days for changes. Best for $20K+ budgets or if you need creative production.</li>
                <li style={{ marginBottom: '16px' }}><strong>Freelancer</strong> ($500-2K/month): Mix of done-for-you and collaborative. You spend 2-4 hours/month in calls and reviews. Response time: 1-3 business days. Best if you want more control than agency but less work than DIY.</li>
                <li style={{ marginBottom: '16px' }}><strong>DIY with the Kampaio dashboard</strong> (free during early access): automatic checks flag problems, you handle strategy and make the changes. You spend 3-5 hours/week reviewing and making decisions. Response time: as fast as you act on what the checks flag. Best for $3-20K budgets where agency fees don&apos;t make economic sense.</li>
              </ul>
            </section>

            {/* How to Transition from Agency to Self-Management */}
            <section id="transition">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                How to Transition from Agency to Self-Management
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Practical steps for making the switch without breaking your campaigns.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 1: Get full access to your Google Ads account.</strong> Many agencies manage accounts through their MCC (manager account). You see limited data. Request admin access to your own account or ask them to transfer ownership. If they resist, this is a red flag. It&apos;s your account and your data.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 2: Download the last 6 months of change history and search terms reports.</strong> This is your baseline. <a href="/glossary/change-history" style={{ color: '#0A8294', textDecoration: 'underline' }}>Change history</a> shows what your agency actually did (or didn&apos;t do). Search terms report reveals which queries drive conversions and which ones waste spend. Export everything before making the switch. You&apos;ll need this to understand current performance.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 3: Set up conversion tracking independently.</strong> Some agencies use their own tracking pixels or manager account conversion imports. Make sure your Google Ads account has its own conversion actions properly configured. Test them. If conversion tracking breaks during the transition, Smart Bidding stops working and you&apos;re flying blind. This step is non-negotiable.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 4: Don&apos;t change anything for 2 weeks.</strong> Just observe. Watch daily performance, review search terms, note which campaigns get budget and which don&apos;t. Understand current performance before touching bids or budgets. This waiting period is painful but critical. Most DIY disasters happen because people change too much too fast.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 5: Start with one campaign.</strong> Apply changes to your smallest campaign first (your Brand campaign is usually safest). Adjust one thing (add 5 negative keywords, or lower max CPC by 10%), wait 5-7 days, measure impact. Once you&apos;re comfortable, scale the approach to larger campaigns. Don&apos;t touch Performance Max until you&apos;ve mastered Search.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Step 6: Connect a management tool for ongoing <a href="/blog/google-ads-optimization" style={{ color: '#0A8294', textDecoration: 'underline' }}>optimization</a>.</strong> Whether it&apos;s Kampaio, Optmyzr, or another platform, hand the repetitive checks to a tool (budget pacing, negative keyword mining, anomaly alerts). This keeps your time commitment to 3-5 hours/week instead of 10-15 hours. Tools catch mistakes you&apos;d miss when reviewing manually.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Most transitions take 4-6 weeks. Expect a 10-20% performance dip in weeks 2-3 as campaigns adjust to new management patterns. If you&apos;re using Smart Bidding, the algorithm needs time to recalibrate. Don&apos;t panic and revert to the agency in week three. Give it six weeks minimum before deciding if it&apos;s working.
              </p>
            </section>

            {/* Frequently Asked Questions */}
            <section id="faq">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                Frequently Asked Questions
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Is $20 a day enough for Google Ads?</strong><br />
                $20/day ($600/month) is enough for highly targeted local campaigns or very narrow niches. It is not enough for competitive e-commerce or broad search terms. Google recommends at least 2x your target CPA as daily budget. If your target cost per acquisition is $30, you need minimum $60/day ($1,800/month). Otherwise the algorithm doesn&apos;t have enough room to optimize.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>How much should a small business spend on Google Ads?</strong><br />
                A functional minimum is $1,500-3,000/month. Below that, you&apos;re limited to one or two campaigns with restricted reach. The sweet spot for most SMBs is $3-10K/month, which allows 3-5 campaigns, enough conversion volume for Smart Bidding to work, and room to test. Above $20K/month, the complexity usually justifies hiring help.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>Can I run Google Ads myself with no experience?</strong><br />
                Yes, but start small. Launch one Brand campaign (your company name as keyword) with a $500-1,000 budget. Learn conversion tracking, search terms review, and basic bid adjustments. Don&apos;t launch a $5K/month Performance Max campaign on day one. You&apos;ll waste 40-60% of budget before you understand what went wrong. Crawl, then walk, then run.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>What is the minimum budget for Google Ads?</strong><br />
                Google has no enforced minimum, but practical minimums exist. For Search campaigns, $30-50/day minimum ($900-1,500/month). For Performance Max, $50-100/day minimum ($1,500-3,000/month) because pMax needs 30+ conversions/month to optimize. Below these thresholds, the AI doesn&apos;t have enough data to learn. You end up spending money without getting smarter.
              </p>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                <strong>How many hours per week does Google Ads management take?</strong><br />
                Manual DIY: 8-15 hours/week for a $10K account. With automation tools and Smart Bidding: 3-5 hours/week. With an agency: 1 hour/month for review calls. Your time commitment depends entirely on how much you automate. The real question is which hours you&apos;re spending: strategic decisions or spreadsheet maintenance.
              </p>
            </section>

            {/* CTA */}
            <section id="cta">
              <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#1e293b', marginBottom: '32px', marginTop: '48px' }}>
                Stop Paying Agency Fees for Checks a Dashboard Can Run
              </h2>
              <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '32px' }}>
                Connect your Google Ads account to the Kampaio dashboard. It runs 14 automatic checks on every campaign, shows the search terms report with negatives you can add after a preview, and every change you make can be rolled back. No contracts, no minimums, no $2K/month retainer: free during early access, no card. <a href="/pricing" style={{ color: '#0A8294', textDecoration: 'underline' }}>See what the Free plan includes</a> or <a href="https://dashboard.kampaio.com/" style={{ color: '#0A8294', textDecoration: 'underline' }}>open the dashboard</a>. Buzz, our bidding agent, is in development and will propose bid changes for your approval once it ships.
              </p>

              <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                marginTop: '60px',
                marginBottom: '40px'
              }}>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  color: '#1e293b',
                  marginBottom: '18px',
                  lineHeight: '1.3'
                }}>
                  Ready to manage Google Ads yourself?
                </h3>
                <p style={{
                  fontSize: '17px',
                  color: '#64748b',
                  marginBottom: '28px',
                  lineHeight: '1.6',
                  fontWeight: '500',
                  opacity: 0.9
                }}>
                  Let the Kampaio dashboard run the checks while you make the strategic calls. Free during early access, no card.
                </p>
                <a
                  href="https://dashboard.kampaio.com/"
                  className="btn"
                  style={{
                    background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '16px 32px',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)',
                    textDecoration: 'none',
                  }}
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
        {/* cluster-downlinks:START */}
      <div style={{ maxWidth: '800px', margin: '2.5rem auto 0', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
        <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Related in this cluster</p>
        <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', margin: 0 }}>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/what-ceos-want-google-ads-reports" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>What CEOs Want to See in Google Ads Reports</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/why-google-ads-strategy-fails-at-scale" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Why Google Ads Strategy Fails at Scale: 8 Patterns</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/how-to-scale-google-ads-without-losing-roas" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>How to Scale Google Ads Without Losing ROAS (2026 Playbook)</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/how-to-choose-a-ppc-agency" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>How to Choose a PPC Agency (and How to Know When You Don't Need One)</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/white-label-google-ads" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>White Label Google Ads: When to Outsource, Hire, or Use Software</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-consultant" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Google Ads Consultant: What They Do, Cost, and When to Hire One</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-consultant-cost" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Hire a Google Ads Consultant: Cost, Rates and Salary</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-agency-pricing" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Google Ads Agency Pricing: What Agencies Charge and Which Model Fits You (2026)</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-agency-guide" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Google Ads Agency Guide: Do You Need One, What It Costs, and Your Alternatives</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-agency-account-ownership" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Google Ads Agency Account Ownership: Who Owns What, and How Exposed Are You</a></li>
          <li style={{ marginBottom: '0.4rem' }}><a href="/blog/google-ads-certification-worth-it" style={{ color: 'var(--primary, #0A8294)', textDecoration: 'underline' }}>Is Google Ads Certification Worth It?</a></li>
        </ul>
      </div>
      {/* cluster-downlinks:END */}

      <KeepReading slug="google-ads-without-agency" category="strategy" />
      <Footer compact={true} />
      </div>
    </>
  );
}