import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import GiftMarkdown, { inline } from '../../../components/free/GiftMarkdown';
import { giftBySlug } from '../../../lib/free';
import { proScripts, proBySlug, accessMailto, PRO_PUBLISHED } from '../../../lib/paid';
import { AUTHOR } from '../../../lib/author';
import ProRequestForm from '../../../components/pro/ProRequestForm';

// One Pro Google Ads script (owner "давай на сайт" + "да" 31.12.2026, BRIEF-paid-scripts-3112.md R18-R20).
// Like the leaders' paid pages: description, figures, price, no code. No checkout yet: "Get access" opens
// an email to the author. The free scripts it builds on are linked.

export const dynamicParams = false;
export function generateStaticParams() {
  return proScripts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = proBySlug(slug);
  if (!p) return {};
  const title = `${p.name}: Google Ads script`;
  return {
    title,
    description: p.line,
    alternates: { canonical: p.url },
    openGraph: { title, description: p.line, url: p.url, type: 'article' },
    twitter: { card: 'summary', title, description: p.line },
  };
}

const btn = {
  background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', color: 'white', padding: '14px 30px', borderRadius: '10px',
  fontSize: '17px', fontWeight: 600, display: 'inline-block', boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)', textDecoration: 'none',
} as const;

function PriceBox({ id, p }: { id: string; p: ReturnType<typeof proScripts>[number] }) {
  if (p.freeLaunch) {
    return (
      <section id={id} style={{ border: '1px solid #b9dde2', background: '#F3FAFB', borderRadius: '14px', padding: '22px 20px', margin: '24px 0' }}>
        <p style={{ margin: '0 0 6px', fontSize: '28px', fontWeight: 800, color: '#1e293b' }}>
          <s style={{ color: '#94a3b8', fontWeight: 700 }}>{p.price}</s> Free <span style={{ fontSize: '16px', fontWeight: 600, color: '#475569' }}>for the launch</span>
        </p>
        <p style={{ margin: '0 0 16px', fontSize: '16px', color: '#475569' }}>
          Leave your email and get the script with the install steps. Your email goes only to {AUTHOR.name}, no newsletter.
          {p.otherVersion && (<><br /><a href={`/pro/${p.otherVersion.slug}`} style={{ color: '#0A8294', textDecoration: 'underline' }}>{p.otherVersion.text}</a></>)}
        </p>
        <ProRequestForm slug={p.slug} />
      </section>
    );
  }
  return (
    <section id={id} style={{ border: '1px solid #b9dde2', background: '#F3FAFB', borderRadius: '14px', padding: '22px 20px', margin: '24px 0' }}>
      <p style={{ margin: '0 0 6px', fontSize: '28px', fontWeight: 800, color: '#1e293b' }}>
        {p.price} <span style={{ fontSize: '16px', fontWeight: 600, color: '#475569' }}>one-time, one account</span>
      </p>
      <p style={{ margin: '0 0 16px', fontSize: '16px', color: '#475569' }}>
        Updates included.
        {p.otherVersion && (<><br /><a href={`/pro/${p.otherVersion.slug}`} style={{ color: '#0A8294', textDecoration: 'underline' }}>{p.otherVersion.text}</a></>)}
      </p>
      <a className="pro-access" href={accessMailto(p)} style={btn}>Get access</a>
      <p style={{ margin: '12px 0 0', fontSize: '14px', color: '#64748b' }}>Opens an email to {AUTHOR.name}. You get the script and the install help by reply.</p>
    </section>
  );
}

export default async function ProScriptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = proBySlug(slug);
  if (!p) notFound();
  const free = p.basedOn.map((s) => giftBySlug(s)).filter((g): g is NonNullable<typeof g> => !!g);
  const others = proScripts().filter((x) => x.slug !== p.slug);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.line,
    url: p.url,
    brand: { '@type': 'Brand', name: 'Kampaio' },
    offers: { '@type': 'Offer', price: p.freeLaunch ? '0' : p.price.replace('$', ''), priceCurrency: 'USD', url: p.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main id="pro-page" style={{ maxWidth: '820px', margin: '0 auto', padding: '112px 20px 40px' }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: '14px', color: '#64748b', margin: '0 0 18px' }}>
            <a href="/" style={{ color: 'inherit' }}>Home</a> / <a href="/free/google-ads-scripts" style={{ color: 'inherit' }}>Google Ads scripts</a> / <span>{p.name}</span>
          </nav>
          <div style={{ display: 'inline-block', background: '#FFF4E5', color: '#8A4B00', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
            Pro script
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.2vw, 44px)', fontWeight: 800, color: '#1e293b', lineHeight: 1.2, margin: '0 0 18px' }}>{p.title}</h1>
          <div id="pro-intro">
            <GiftMarkdown blocks={p.intro.slice(0, 1)} />
          </div>
          <p id="pro-stats" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '4px 0 10px', padding: 0 }}>
            {p.stats.map((s) => (
              <span key={s} style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', background: '#f1f5f9', borderRadius: '999px', padding: '5px 12px' }}>{s}</span>
            ))}
          </p>
          <PriceBox id="pro-price" p={p} />

          {p.intro.length > 1 && (
            <div id="pro-details">
              <GiftMarkdown blocks={p.intro.slice(1)} />
            </div>
          )}

          <div id="pro-body" style={{ marginTop: '8px' }}>
            <GiftMarkdown blocks={p.body} />
          </div>

          {p.log.length > 0 && (
            <details id="verification-log" style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 18px', margin: '36px 0 0' }}>
              <summary style={{ cursor: 'pointer', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>{inline(p.logTitle, 'log')}</summary>
              <div style={{ marginTop: '16px' }}>
                <GiftMarkdown blocks={p.log} />
              </div>
            </details>
          )}

          <section id="pro-free" style={{ margin: '36px 0 0' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#075E6A', margin: '0 0 12px' }}>Start with the free scripts it builds on</p>
            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '16px', lineHeight: 1.8 }}>
              {free.map((g) => (
                <li key={g.slug}><a href={`/free/${g.slug}`} style={{ color: '#0A8294', textDecoration: 'underline' }}>{g.name}</a>: {g.line}</li>
              ))}
            </ul>
          </section>

          <PriceBox id="pro-price-bottom" p={p} />

          <section id="pro-more" style={{ margin: '36px 0 0' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#075E6A', margin: '0 0 12px' }}>Other Pro scripts</p>
            <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
              {others.map((m) => (
                <a key={m.slug} href={`/pro/${m.slug}`} style={{ display: 'block', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px 18px', textDecoration: 'none' }}>
                  <span style={{ display: 'block', fontSize: '17px', fontWeight: 700, color: '#1e293b', lineHeight: 1.35, marginBottom: '6px' }}>{m.name} · {m.freeLaunch ? `${m.price} → free for the launch` : m.price}</span>
                  <span style={{ display: 'block', fontSize: '15px', color: '#475569', lineHeight: 1.5 }}>{m.line}</span>
                </a>
              ))}
            </div>
          </section>
          <p style={{ margin: '24px 0 0', fontSize: '14px', color: '#64748b' }}>Published {PRO_PUBLISHED} · By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a></p>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}
