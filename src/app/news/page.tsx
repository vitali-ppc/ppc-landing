import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { newsSorted, formatNewsDate } from '../../lib/news';

const TITLE = 'Google Ads News: What Changed and What to Do';
const DESCRIPTION =
  'Short, checked Google Ads and Merchant Center news for advertisers. Every update links to the Google source and says what to change in your account.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.kampaio.com/news' },
  openGraph: {
    title: 'Kampaio News',
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/news',
    type: 'website',
  },
};

export default function NewsHubPage() {
  const items = newsSorted();

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://www.kampaio.com/news#collection',
    name: 'Kampaio News',
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/news',
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    hasPart: items.map((n) => ({
      '@type': 'NewsArticle',
      headline: n.title,
      url: `https://www.kampaio.com/news/${n.slug}`,
      datePublished: n.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main>
          <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 24px 24px' }}>
            <div style={{ display: 'inline-block', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, marginBottom: '20px' }}>
              Kampaio News
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '16px', lineHeight: 1.2 }}>
              Google Ads news, with what to do next
            </h1>
            <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, maxWidth: '760px', margin: 0 }}>
              Three updates a week on Google Ads and everything around it: Merchant Center, GA4, tagging, Search Console and more. We only cover changes that need an action in your account, check each one against Google&apos;s own documentation and link to it. For long-form playbooks, see the <a href="/blog" style={{ color: '#764ba2', textDecoration: 'underline' }}>Kampaio blog</a>.
            </p>
          </section>

          <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 24px 80px' }}>
            {items.map((n) => (
              <article key={n.slug} style={{ borderTop: '1px solid #e5e7eb', padding: '28px 0' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>
                  <time dateTime={n.date}>{formatNewsDate(n.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span style={{ color: '#667eea', fontWeight: 600 }}>{n.product}</span>
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: 700, lineHeight: 1.35, margin: '0 0 8px' }}>
                  <a href={`/news/${n.slug}`} style={{ color: '#1e293b', textDecoration: 'none' }}>
                    {n.title}
                  </a>
                </h2>
                <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.7, margin: 0 }}>{n.dek}</p>
              </article>
            ))}
          </section>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}
