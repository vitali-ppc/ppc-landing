import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import GiftMarkdown, { inline } from '../../../components/free/GiftMarkdown';
import GiftActions from '../../../components/free/GiftActions';
import FreeEmailForm from '../../../components/free/FreeEmailForm';
import { gifts, giftBySlug, startFreeUrl, FREE_URL, FREE_PUBLISHED, FREE_CHECKED } from '../../../lib/free';
import { AUTHOR } from '../../../lib/author';
import { PRO_SCRIPTS } from '../../../lib/paid';

// One free gift: checklist, script or prompt (task Кока/adriaan-dekker/подарки/ZADANIE-chat-saita-1312.md,
// owner "давай" 13.12.2026). The whole gift is open on the page, no form. Order: kind, H1, who it is for,
// figures, checked date, Copy / Download / Print, the gift, the verification log (collapsed), the email
// form (switched off), the author, one Start free button with the giveaway UTM, two other gifts.

export const dynamicParams = false;
export function generateStaticParams() {
  return gifts().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = giftBySlug(slug);
  if (!g) return {};
  const og = `/free/${g.slug}/opengraph-image`;
  return {
    title: g.seoTitle,
    description: g.description,
    alternates: { canonical: g.url },
    openGraph: { title: g.title, description: g.description, url: g.url, type: 'article', images: [{ url: og, width: 1200, height: 630, alt: `${g.name}, free at kampaio.com` }] },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [og] },
  };
}

const PRINT_CSS = `
@media print {
  header, footer, nav, .no-print, #free-more, #free-cta { display: none !important; }
  body { background: #fff !important; }
  #free-page { padding-top: 0 !important; }
  .free-check { break-inside: avoid; }
  a { color: #000 !important; }
  .free-code pre { white-space: pre-wrap !important; }
}`;

export default async function FreeGiftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = giftBySlug(slug);
  if (!g) notFound();
  const others = gifts().filter((x) => x.slug !== g.slug);
  // Two other gifts: the same kind first, then the rest, in catalog order.
  const more = [...others.filter((x) => x.kind === g.kind), ...others.filter((x) => x.kind !== g.kind)].slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    url: g.url,
    mainEntityOfPage: g.url,
    inLanguage: 'en',
    datePublished: FREE_PUBLISHED,
    dateModified: FREE_PUBLISHED,
    isAccessibleForFree: true,
    image: `${g.url}/opengraph-image`,
    wordCount: g.markdown.split(/\s+/).filter(Boolean).length,
    author: { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url, sameAs: [AUTHOR.linkedin] },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Free', item: FREE_URL },
      ...(g.kind === 'Script' ? [{ '@type': 'ListItem', position: 3, name: 'Google Ads scripts', item: `${FREE_URL}/google-ads-scripts` }] : []),
      { '@type': 'ListItem', position: g.kind === 'Script' ? 4 : 3, name: g.name, item: g.url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main id="free-page" style={{ maxWidth: '820px', margin: '0 auto', padding: '112px 20px 40px' }}>
          <nav aria-label="Breadcrumb" className="no-print" style={{ fontSize: '14px', color: '#64748b', margin: '0 0 18px' }}>
            <a href="/" style={{ color: 'inherit' }}>Home</a> / <a href="/free" style={{ color: 'inherit' }}>Free</a> / {g.kind === 'Script' && (<><a href="/free/google-ads-scripts" style={{ color: 'inherit' }}>Google Ads scripts</a> / </>)}<span>{g.name}</span>
          </nav>
          <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '16px' }}>
            Free {g.kind}
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.2vw, 44px)', fontWeight: 800, color: '#1e293b', lineHeight: 1.2, margin: '0 0 18px' }}>{g.title}</h1>
          {/* First screen: the first paragraph (who it is for and why), figures, checked date, buttons. The
              rest of the intro (how to use it) follows the buttons. */}
          <div id="free-intro">
            <GiftMarkdown blocks={g.intro.slice(0, 1)} />
          </div>
          <p id="free-stats" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '4px 0 10px', padding: 0 }}>
            {g.stats.map((s) => (
              <span key={s} style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', background: '#f1f5f9', borderRadius: '999px', padding: '5px 12px' }}>{s}</span>
            ))}
          </p>
          <p id="free-checked" style={{ fontSize: '15px', color: '#64748b', margin: '0 0 20px' }}>
            Checked against Google Ads Help: {FREE_CHECKED} · By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a> · Open, no email needed
          </p>
          <GiftActions copy={g.copyText} copyLabel={g.copyLabel} markdown={g.markdown} filename={`${g.slug}.md`} />

          {g.intro.length > 1 && (
            <div id="free-how-to-use" style={{ marginTop: '24px' }}>
              <GiftMarkdown blocks={g.intro.slice(1)} />
            </div>
          )}

          <div id="free-body" style={{ marginTop: '8px' }}>
            <GiftMarkdown blocks={g.body} copyLabel={g.copyLabel} />
          </div>

          {g.log.length > 0 && (
            <details id="verification-log" style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 18px', margin: '36px 0 0' }}>
              <summary style={{ cursor: 'pointer', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>{inline(g.logTitle, 'log')}</summary>
              <div style={{ marginTop: '16px' }}>
                <GiftMarkdown blocks={g.log} />
              </div>
            </details>
          )}

          {PRO_SCRIPTS.filter((p) => p.basedOn.includes(g.slug)).filter((p, i, all) => !all.slice(0, i).some((q) => q.slug === p.otherVersion?.slug)).map((p) => (
            <section key={p.slug} className="free-pro no-print" style={{ border: '1px solid #f3d9b1', background: '#FFFAF2', borderRadius: '12px', padding: '16px 18px', margin: '32px 0 0' }}>
              <p style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>Want it to do the work too? <a href={`/pro/${p.slug}`} style={{ color: '#0A8294', textDecoration: 'underline' }}>{p.name}</a> · {p.freeLaunch ? `${p.price} → free for the launch` : p.price}</p>
              <p style={{ margin: 0, fontSize: '15px', color: '#475569', lineHeight: 1.5 }}>{p.line}</p>
            </section>
          ))}

          <FreeEmailForm />

          <section id="free-author" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', borderTop: '1px solid #e5e7eb', margin: '40px 0 0', paddingTop: '24px' }}>
            <div aria-hidden style={{ flex: '0 0 44px', height: '44px', borderRadius: '50%', background: '#ECF5F6', color: '#075E6A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>VC</div>
            <div>
              <p style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{AUTHOR.name}</a>, {AUTHOR.jobTitle}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: '15px', color: '#475569', lineHeight: 1.6 }}>
                Builds every Kampaio checklist on Google&apos;s own Help pages and marks it plainly when a number is a rule of thumb. Found a check that no longer matches Google? Write to vitalii@kampaio.com.
              </p>
              <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: '15px', color: '#0A8294', textDecoration: 'underline' }}>Vitali on LinkedIn</a>
            </div>
          </section>

          <section id="free-cta" style={{ textAlign: 'center', border: '1px solid #b9dde2', background: '#F3FAFB', borderRadius: '14px', padding: '28px 20px', margin: '40px 0 0' }}>
            <p style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: '0 0 16px' }}>Run these checks automatically</p>
            <a
              id="free-start"
              href={startFreeUrl(g.slug)}
              style={{ background: 'linear-gradient(135deg, #0A7C8C 0%, #0A8294 100%)', color: 'white', padding: '14px 30px', borderRadius: '10px', fontSize: '17px', fontWeight: 600, display: 'inline-block', boxShadow: '0 4px 12px rgba(10, 124, 140, 0.3)', textDecoration: 'none' }}
            >
              Start free
            </a>
          </section>

          <section id="free-more" style={{ margin: '36px 0 0' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#075E6A', margin: '0 0 12px' }}>More free tools</p>
            <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
              {more.map((m) => (
                <a key={m.slug} href={`/free/${m.slug}`} style={{ display: 'block', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px 18px', textDecoration: 'none' }}>
                  <span style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A8294', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '6px' }}>{m.kind}</span>
                  <span style={{ display: 'block', fontSize: '17px', fontWeight: 700, color: '#1e293b', lineHeight: 1.35, marginBottom: '6px' }}>{m.name}</span>
                  <span style={{ display: 'block', fontSize: '15px', color: '#475569', lineHeight: 1.5 }}>{m.line}</span>
                </a>
              ))}
            </div>
            <p style={{ margin: '16px 0 0', fontSize: '15px' }}>
              <a href="/free" style={{ color: '#0A8294', textDecoration: 'underline' }}>All free checklists, scripts and prompts</a>
            </p>
          </section>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}
