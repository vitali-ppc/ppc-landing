import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { gifts, FREE_URL, FREE_PUBLISHED, FREE_CHECKED } from '../../lib/free';
import { AUTHOR } from '../../lib/author';

// Catalog of free gifts (task Кока/adriaan-dekker/подарки/ZADANIE-chat-saita-1312.md, part 1; owner
// "давай" 13.12.2026). Five cards: kind, name, one line, figures, checked date. Everything is open.
const TITLE = 'Free Google Ads Checklists, Scripts and Prompts';
const DESCRIPTION =
  'Free Google Ads checklists, a script and a prompt: account audit, conversion tracking, Merchant Center. Open, no email needed, every check links to Google Help.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: FREE_URL },
  openGraph: {
    title: `${TITLE} | Kampaio`,
    description: DESCRIPTION,
    url: FREE_URL,
    type: 'website',
    images: [{ url: '/free/opengraph-image', width: 1200, height: 630, alt: 'Free Google Ads checklists, scripts and prompts, kampaio.com/free' }],
  },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Kampaio`, description: DESCRIPTION, images: ['/free/opengraph-image'] },
};

export default function FreePage() {
  const list = gifts();
  const setSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${FREE_URL}#page`,
    name: TITLE,
    description: DESCRIPTION,
    url: FREE_URL,
    inLanguage: 'en',
    datePublished: FREE_PUBLISHED,
    dateModified: FREE_PUBLISHED,
    author: { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: list.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title, url: g.url })),
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Free', item: FREE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(setSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 20px 72px' }}>
          <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
            Free tools
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '16px', lineHeight: 1.2 }}>Free Google Ads checklists, scripts and prompts</h1>
          <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, maxWidth: '760px', margin: '0 0 36px' }}>
            Open, no email needed. Every check links to the Google Ads Help page behind it. All scripts on one page: <a href="/free/google-ads-scripts" style={{ color: '#0A8294' }}>free Google Ads scripts</a>.
          </p>
          <div id="free-list" style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {list.map((g) => (
              <a key={g.slug} href={`/free/${g.slug}`} className="free-card" style={{ display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '22px', textDecoration: 'none', background: '#fff', boxShadow: '0 1px 2px rgba(15,23,42,.04)' }}>
                <span style={{ alignSelf: 'flex-start', fontSize: '12px', fontWeight: 700, color: '#075E6A', background: '#ECF5F6', borderRadius: '6px', padding: '3px 8px', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '12px' }}>{g.kind}</span>
                <span style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', lineHeight: 1.3, marginBottom: '8px' }}>{g.name}</span>
                <span style={{ fontSize: '15px', color: '#475569', lineHeight: 1.55, marginBottom: '14px', flex: 1 }}>{g.line}</span>
                <span style={{ fontSize: '14px', color: '#1e293b', fontWeight: 600, marginBottom: '6px' }}>{g.stats.join(' · ')}</span>
                <span style={{ fontSize: '13px', color: '#64748b' }}>Checked: {FREE_CHECKED.replace('December', 'Dec')}</span>
              </a>
            ))}
          </div>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '36px 0 0' }}>
            By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a>, Google Ads specialist. More in the <a href="/blog" style={{ color: 'inherit', textDecoration: 'underline' }}>blog</a>, the <a href="/news" style={{ color: 'inherit', textDecoration: 'underline' }}>news</a> and the <a href="/glossary" style={{ color: 'inherit', textDecoration: 'underline' }}>glossary</a>.
          </p>
        </main>
        <Footer compact={true} />
      </div>
    </>
  );
}
