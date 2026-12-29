import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import GlossaryList from '../../components/glossary/GlossaryList';
import { termsSorted, termUrl, glossaryModified, GLOSSARY_URL, GLOSSARY_NAME } from '../../lib/glossary';
import { AUTHOR } from '../../lib/author';

// Glossary hub (owner via Koka, 13.12.2026; brief Кока/adriaan-dekker/BRIEF-glossary-1312.md). Like the
// Ahrefs SEO glossary: every term with a one-line definition, search, A to Z letters. The DefinedTermSet
// lists every term, each term page points back to it with inDefinedTermSet.
const DESCRIPTION =
  'Google Ads terms in plain words: ROAS, Target CPA, Performance Max, Merchant Center, GA4 and more. Each term is checked against Google’s own Help pages.';

export const metadata: Metadata = {
  // Term count in the title like 4 of 6 leaders (Ahrefs, adriaan-dekker.nl, StoreGrowers, AdNabu); counted, so it updates itself. Owner's yes 29.12.2026.
  title: `Google Ads Glossary: ${termsSorted().length} Terms Explained Simply`,
  description: DESCRIPTION,
  alternates: { canonical: GLOSSARY_URL },
  openGraph: { title: 'Kampaio Google Ads glossary', description: DESCRIPTION, url: GLOSSARY_URL, type: 'website' },
};

const link: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };

export default function GlossaryPage() {
  const terms = termsSorted();
  const setSchema = {
    '@context': 'https://schema.org',
    '@type': ['DefinedTermSet', 'CollectionPage'],
    '@id': `${GLOSSARY_URL}#set`,
    name: `Kampaio ${GLOSSARY_NAME}`,
    description: DESCRIPTION,
    url: GLOSSARY_URL,
    inLanguage: 'en',
    dateModified: glossaryModified(),
    author: { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url },
    publisher: { '@id': 'https://www.kampaio.com/#organization' },
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${termUrl(t)}#term`,
      name: t.term,
      ...(t.full ? { alternateName: t.full } : {}),
      description: t.short,
      url: termUrl(t),
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kampaio.com' },
      { '@type': 'ListItem', position: 2, name: 'Glossary', item: GLOSSARY_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(setSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 24px 80px' }}>
          <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
            Kampaio Glossary
          </div>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '16px', lineHeight: 1.2 }}>Google Ads glossary</h1>
          <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, maxWidth: '760px', margin: '0 0 12px' }}>
            The Google Ads terms that come up in our <a href="/news" style={link}>news</a>, explained in plain words: what each one
            means, the formula or rule behind it, and what to check in your account. Every term is checked against Google&apos;s own
            Help pages and links to them.
          </p>
          <p style={{ fontSize: '15px', color: '#64748b', margin: '0 0 36px' }}>
            {terms.length} terms · By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a>, Google Ads specialist
          </p>
          <GlossaryList items={terms.map((t) => ({ slug: t.slug, term: t.term, full: t.full, short: t.short }))} />
        </section>
        <Footer compact={true} />
      </div>
    </>
  );
}
