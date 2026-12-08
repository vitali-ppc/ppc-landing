import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import NewsRich from '../../../components/news/NewsRich';
import { newsItems, newsBySlug, newsSorted, formatNewsDate, newsWordCount } from '../../../lib/news';

const BASE = 'https://www.kampaio.com';

export function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = newsBySlug(slug);
  if (!n) return {};
  const url = `${BASE}/news/${n.slug}`;
  return {
    title: n.seoTitle,
    description: n.dek,
    alternates: { canonical: url },
    openGraph: { title: n.title, description: n.dek, url, type: 'article', publishedTime: n.date },
    twitter: { card: 'summary_large_image', title: n.title, description: n.dek },
  };
}

const p: React.CSSProperties = { fontSize: '18px', lineHeight: 1.8, color: '#1e293b', marginBottom: '28px' };
const h2: React.CSSProperties = { fontSize: '28px', fontWeight: 700, color: '#1e293b', margin: '48px 0 20px', lineHeight: 1.3 };
const ul: React.CSSProperties = { fontSize: '18px', lineHeight: 1.8, color: '#1e293b', marginBottom: '28px', paddingLeft: '24px' };

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = newsBySlug(slug);
  if (!n) notFound();

  const url = `${BASE}/news/${n.slug}`;
  const words = newsWordCount(n);
  const minutes = Math.max(1, Math.round(words / 230));
  const more = newsSorted().filter((x) => x.slug !== n.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: n.title,
    description: n.dek,
    image: `${url}/opengraph-image`,
    datePublished: n.date,
    dateModified: n.date,
    author: {
      '@type': 'Person',
      '@id': `${BASE}/#person-vitalii-chornyi`,
      name: 'Vitalii Chornyi',
      url: `${BASE}/author/vitalii-chornyi`,
    },
    publisher: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Kampaio', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isBasedOn: n.sources.map((s) => s.href),
    articleSection: n.product,
    wordCount: words,
    inLanguage: 'en',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'News', item: `${BASE}/news` },
      { '@type': 'ListItem', position: 3, name: n.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main>
          <article style={{ maxWidth: '800px', margin: '0 auto', padding: '120px 24px 64px' }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>
              <a href="/" style={{ color: '#64748b' }}>Home</a> / <a href="/news" style={{ color: '#64748b' }}>News</a>
            </nav>

            <img
              src={`/news/${n.slug}/opengraph-image`}
              alt={n.title}
              width={1200}
              height={630}
              style={{ width: '100%', height: 'auto', borderRadius: '16px', marginBottom: '32px' }}
            />

            <div style={{ display: 'inline-block', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, marginBottom: '20px' }}>
              News · {n.product}
            </div>
            <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 800, color: '#1e293b', marginBottom: '20px', lineHeight: 1.2 }}>{n.title}</h1>
            <p style={{ fontSize: '20px', color: '#64748b', marginBottom: '24px', lineHeight: 1.6, fontWeight: 500 }}>{n.dek}</p>
            <div style={{ fontSize: '15px', color: '#64748b', paddingBottom: '24px', marginBottom: '32px', borderBottom: '1px solid #e5e7eb' }}>
              By <a href="/author/vitalii-chornyi" style={{ color: 'inherit', textDecoration: 'underline' }}>Vitalii Chornyi</a> · <time dateTime={n.date}>{formatNewsDate(n.date)}</time> · {minutes} min read
              {n.spottedBy && (
                <>
                  {' '}· Spotted by{' '}
                  <a href={n.spottedBy.href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                    {n.spottedBy.label}
                  </a>
                </>
              )}
            </div>

            <p style={p}><NewsRich parts={n.lead} /></p>

            <h2 id="what-changed" style={h2}>What changed?</h2>
            {n.changed.paragraphs.map((r, i) => (
              <p key={i} style={p}><NewsRich parts={r} /></p>
            ))}
            {n.changed.bullets && (
              <ul style={ul}>
                {n.changed.bullets.map((r, i) => (
                  <li key={i} style={{ marginBottom: '8px' }}><NewsRich parts={r} /></li>
                ))}
              </ul>
            )}

            <figure style={{ margin: '0 0 32px' }}>
              <img
                src={n.screenshot.src}
                alt={n.screenshot.alt}
                width={n.screenshot.width}
                height={n.screenshot.height}
                loading="lazy"
                style={{ width: '100%', height: 'auto', border: '1px solid #e5e7eb', borderRadius: '12px' }}
              />
              <figcaption style={{ fontSize: '14px', color: '#64748b', marginTop: '8px' }}>{n.screenshot.caption}</figcaption>
            </figure>

            <h2 id="who-it-affects" style={h2}>Who does it affect?</h2>
            <ul style={ul}>
              {n.who.map((r, i) => (
                <li key={i} style={{ marginBottom: '8px' }}><NewsRich parts={r} /></li>
              ))}
            </ul>

            <h2 id="what-to-do" style={h2}>What to do in your account</h2>
            <ol style={{ ...ul, paddingLeft: '28px' }}>
              {n.steps.map((s, i) => (
                <li key={i} style={{ marginBottom: '16px' }}>
                  <strong>{s.title}.</strong> <NewsRich parts={s.body} />
                </li>
              ))}
            </ol>

            <h2 id="why-it-matters" style={h2}>Why it matters</h2>
            {n.take.map((r, i) => (
              <p key={i} style={p}><NewsRich parts={r} /></p>
            ))}

            <section id="sources" style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources</p>
              <ol style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.8, paddingLeft: '24px', overflowWrap: 'anywhere' }}>
                {n.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ color: '#764ba2', textDecoration: 'underline' }}>{s.label}</a>
                  </li>
                ))}
              </ol>
            </section>

            {more.length > 0 && (
              <section style={{ marginTop: '40px' }}>
                <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '12px' }}>More news</p>
                <ul style={{ ...ul, fontSize: '16px' }}>
                  {more.map((m) => (
                    <li key={m.slug}><a href={`/news/${m.slug}`} style={{ color: '#764ba2' }}>{m.title}</a></li>
                  ))}
                </ul>
              </section>
            )}
            <p style={{ fontSize: '16px', color: '#64748b', marginTop: '24px' }}>
              <a href="/news" style={{ color: '#764ba2', textDecoration: 'underline' }}>All news</a>
              {' · '}
              <span>Guides: </span>
              <a href="/blog" style={{ color: '#764ba2', textDecoration: 'underline' }}>Kampaio blog</a>
            </p>
          </article>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}
