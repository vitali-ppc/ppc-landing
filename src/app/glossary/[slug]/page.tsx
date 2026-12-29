import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import NewsRich from '../../../components/news/NewsRich';
import { KeyTakeaways } from '../../../components/blog/primitives';
import { AUTHOR } from '../../../lib/author';
import { formatNewsDate } from '../../../lib/news';
import { glossaryTerms, termsSorted, termBySlug, termUrl, termHeading, termInline, checkUrl, newsForTerm, GLOSSARY_URL, GLOSSARY_NAME, GLOSSARY_PUBLISHED } from '../../../lib/glossary';
import { assertGlossary } from '../../../lib/glossary-check';
import type { GlossaryTerm } from '../../../lib/glossary-types';

// Term page (owner via Koka, 13.12.2026; brief Кока/adriaan-dekker/BRIEF-glossary-1312.md), in the
// order of Investopedia and Ahrefs term pages: definition first, key takeaways, the rule with a number
// and an example, how it works in Google Ads now, common mistakes, what to do, our news on the term,
// FAQ, related terms, author, date and sources. Numbered sections feed the "On this page" rail.
const BASE = 'https://www.kampaio.com';

export function generateStaticParams() {
  assertGlossary(); // stops the build when a term lacks a required part
  return glossaryTerms.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = termBySlug(slug);
  if (!t) return {};
  const url = termUrl(t);
  const share = t.share && { url: `${BASE}/glossary/og/${t.slug}.png`, width: 1200, height: 630, alt: `${termHeading(t)} ${t.share}` };
  return {
    title: t.seoTitle,
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: termHeading(t), description: t.description, url, type: 'article', modifiedTime: t.updated, ...(share && { images: [share] }) },
    ...(share && {
      twitter: { card: 'summary_large_image' as const, title: termHeading(t), description: t.description, images: [share.url] },
      robots: 'index, follow, max-image-preview:large',
    }),
  };
}

const p: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px' };
const h2: React.CSSProperties = { fontSize: '30px', fontWeight: 700, color: '#1e293b', marginBottom: '24px', marginTop: '56px', scrollMarginTop: '24px' };
const ul: React.CSSProperties = { fontSize: '18px', lineHeight: '1.8', color: '#1e293b', marginBottom: '28px', paddingLeft: '24px' };
const li: React.CSSProperties = { marginBottom: '12px' };
const linkStyle: React.CSSProperties = { color: '#0A8294', textDecoration: 'underline' };

const wordCount = (t: GlossaryTerm) => {
  const rich = (r: (string | { label: string })[]) => r.map((x) => (typeof x === 'string' ? x : x.label)).join('');
  return [
    t.definition,
    ...t.takeaways,
    t.simple,
    ...t.rule.paragraphs.map(rich), ...t.rule.example.map(rich),
    ...(t.tables ?? []).flatMap((x) => [x.title, ...x.intro.map(rich), ...x.head, ...x.rows.flat(), ...(x.outro ?? []).map(rich)]),
    ...t.how.paragraphs.map(rich), ...(t.how.bullets ?? []).map(rich),
    ...t.mistakes.map((m) => `${m.title} ${rich(m.body)}`),
    ...t.steps.map((s) => `${s.title} ${rich(s.body)}`),
    ...t.faq.map((f) => `${f.q} ${f.a}`),
    t.bottomLine,
  ].join(' ').split(/\s+/).filter(Boolean).length;
};

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = termBySlug(slug);
  if (!t) notFound();

  const url = termUrl(t);
  const heading = termHeading(t);
  const news = newsForTerm(t);
  const related = t.related.map((s) => termBySlug(s)).filter((x): x is GlossaryTerm => !!x);
  // Previous and next term in A to Z order, like Ahrefs and Rank Math (owner's yes 29.12.2026): lets a reader
  // page through the glossary and gives every term two links from its neighbours (38 of 201 had none).
  const sorted = termsSorted();
  const pos = sorted.findIndex((x) => x.slug === t.slug);
  const prev = pos > 0 ? sorted[pos - 1] : null;
  const next = pos >= 0 && pos < sorted.length - 1 ? sorted[pos + 1] : null;
  const inline = termInline(t);
  const check = checkUrl(t);
  const words = wordCount(t);
  const minutes = Math.max(1, Math.round(words / 230));

  const author = { '@type': 'Person', '@id': AUTHOR.id, name: AUTHOR.name, url: AUTHOR.url, jobTitle: AUTHOR.jobTitle, sameAs: [AUTHOR.linkedin] };
  const termSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${url}#term`,
    name: t.term,
    ...(t.full ? { alternateName: t.full } : {}),
    description: t.definition,
    url,
    inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': `${GLOSSARY_URL}#set`, name: `Kampaio ${GLOSSARY_NAME}`, url: GLOSSARY_URL },
  };
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: heading,
    description: t.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: { '@id': `${url}#term` },
    datePublished: t.published ?? GLOSSARY_PUBLISHED,
    dateModified: t.updated,
    author,
    publisher: { '@type': 'Organization', '@id': `${BASE}/#organization`, name: 'Kampaio', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/logo.png` } },
    isPartOf: { '@id': `${GLOSSARY_URL}#set` },
    isBasedOn: t.sources.map((s) => s.href),
    ...(t.diagram && { image: `${BASE}/glossary/img/${t.slug}.png` }),
    wordCount: words,
    inLanguage: 'en',
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Glossary', item: GLOSSARY_URL },
      { '@type': 'ListItem', position: 3, name: t.term, item: url },
    ],
  };

  return (
    <>
      {[termSchema, pageSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div style={{ minHeight: '100vh', background: 'white' }}>
        <Header />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px 0' }}>
          {/* Empty hero: keeps the shell spacing under the fixed header, hosts the breadcrumbs and turns on
              the numbered sections, as on news pages with a cover. */}
          <div className="article-hero" style={{ maxWidth: '800px', margin: '0 auto' }} />
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <nav aria-label="Previous and next term" style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', margin: '0 0 24px', fontSize: '15px', fontWeight: 600 }}>
              {prev ? <a href={`/glossary/${prev.slug}`} rel="prev" style={{ color: '#0A8294', textDecoration: 'none' }}>← {prev.term}</a> : <span />}
              {next ? <a href={`/glossary/${next.slug}`} rel="next" style={{ color: '#0A8294', textDecoration: 'none', textAlign: 'right' }}>{next.term} →</a> : <span />}
            </nav>
            <div style={{ display: 'inline-block', background: '#ECF5F6', color: '#075E6A', padding: '4px 10px', borderRadius: '6px', fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace', fontSize: '12px', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '20px' }}>
              Glossary
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#1e293b', marginBottom: '24px', lineHeight: '1.2' }}>{heading}</h1>
            {/* Definition first, in one or two sentences: the line AI answers and featured snippets quote. */}
            <p id="definition" style={{ fontSize: '21px', lineHeight: '1.6', color: '#1e293b', fontWeight: 500, margin: '0 0 12px' }}>{t.definition}</p>
            <p style={{ fontSize: '15px', color: '#64748b', margin: 0 }}>
              By <a href={`/author/${AUTHOR.slug}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{AUTHOR.name}</a>, Google Ads
              specialist · Fact-checked against Google&apos;s Help pages · Updated <time dateTime={t.updated}>{formatNewsDate(t.updated)}</time> ·{' '}
              {minutes} min read
            </p>
            {/* The last dated change Google made to the feature (owner via Koka, 13.12.2026: what none of the
                leaders and not Adriaan show). Only from a dated Google source. */}
            {t.googleChange && (
              <p id="google-change" style={{ fontSize: '15px', color: '#334155', background: '#FEF9C3', borderRadius: '8px', padding: '10px 14px', margin: '16px 0 0', lineHeight: 1.6 }}>
                <strong>Last change by Google, <time dateTime={t.googleChange.date}>{formatNewsDate(t.googleChange.date)}</time>:</strong>{' '}
                <NewsRich parts={t.googleChange.note} />
              </p>
            )}

            <KeyTakeaways title="Key takeaways" items={t.takeaways} />

            {/* Investopedia's "explain it like I'm five": the idea without jargon. */}
            <aside id="plain-words" style={{ borderLeft: '3px solid #0A8294', padding: '2px 0 2px 18px', margin: '0 0 8px' }}>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>{t.term} in plain words</p>
              <p style={{ fontSize: '17px', lineHeight: '1.7', color: '#1e293b', margin: 0 }}>{t.simple}</p>
            </aside>

            <section id="rule">
              <h2 style={h2}>{t.rule.title}</h2>
              {t.rule.paragraphs.map((r, i) => (
                <p key={i} style={p}><NewsRich parts={r} /></p>
              ))}
              {t.diagram && (
                // Plain <img>: a stable, descriptive address for Google Images. Files are 70-110 KB.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`/glossary/img/${t.slug}.png`}
                  alt={t.diagram.alt}
                  width={640}
                  height={t.diagram.height}
                  loading="lazy"
                  style={{ display: 'block', width: '100%', maxWidth: '640px', height: 'auto', margin: '0 auto 24px', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
              )}
              <div id="example" style={{ background: '#F8FAFC', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px 24px', margin: '0 0 28px' }}>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '.06em', margin: '0 0 10px' }}>Example</p>
                {t.rule.example.map((r, i) => (
                  <p key={i} style={{ ...p, fontSize: '17px', marginBottom: i === t.rule.example.length - 1 ? 0 : '14px' }}><NewsRich parts={r} /></p>
                ))}
              </div>
            </section>

            {/* "What is a good X?" and "X vs Y": the tables AppsFlyer and Zendesk have (owner, 25.12.2026). */}
            {t.tables?.map((x) => (
              <section key={x.id} id={x.id}>
                <h2 style={h2}>{x.title}</h2>
                {x.intro.map((r, i) => (
                  <p key={i} style={p}><NewsRich parts={r} /></p>
                ))}
                <div style={{ overflowX: 'auto', border: '1px solid #e5e7eb', borderRadius: '12px', margin: '0 0 28px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px', lineHeight: 1.5, color: '#1e293b' }}>
                    <thead>
                      <tr>
                        {x.head.map((c) => (
                          <th key={c} scope="col" style={{ textAlign: 'left', minWidth: 0, padding: '12px clamp(8px, 1.4vw, 14px)', background: '#ECF5F6', color: '#075E6A', fontWeight: 700 }}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {x.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((c, i) =>
                            i === 0
                              ? <th key={i} scope="row" style={{ textAlign: 'left', minWidth: 0, padding: '12px clamp(8px, 1.4vw, 14px)', borderTop: '1px solid #e5e7eb', fontWeight: 700, verticalAlign: 'top' }}>{c}</th>
                              : <td key={i} style={{ minWidth: 0, padding: '12px clamp(8px, 1.4vw, 14px)', borderTop: '1px solid #e5e7eb', verticalAlign: 'top' }}>{c}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {x.outro?.map((r, i) => (
                  <p key={i} style={p}><NewsRich parts={r} /></p>
                ))}
              </section>
            ))}

            <section id="how-it-works">
              <h2 style={h2}>{t.how.title}</h2>
              {t.how.paragraphs.map((r, i) => (
                <p key={i} style={p}><NewsRich parts={r} /></p>
              ))}
              {t.how.bullets && (
                <>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#475569', margin: '0 0 10px' }}>How it works, step by step</p>
                  <ol style={{ ...ul, paddingLeft: '28px' }}>
                    {t.how.bullets.map((r, i) => (
                      <li key={i} style={li}><NewsRich parts={r} /></li>
                    ))}
                  </ol>
                </>
              )}
            </section>

            <section id="common-mistakes">
              <h2 style={h2}>What mistakes do advertisers make with {inline}?</h2>
              <ul style={ul}>
                {t.mistakes.map((m, i) => (
                  <li key={i} style={li}><strong>{m.title}.</strong> <NewsRich parts={m.body} /></li>
                ))}
              </ul>
            </section>

            <section id="what-to-do">
              <h2 style={h2}>What should you do in your account?</h2>
              <ol style={{ ...ul, paddingLeft: '28px' }}>
                {t.steps.map((s, i) => (
                  <li key={i} style={{ marginBottom: '16px' }}><strong>{s.title}.</strong> <NewsRich parts={s.body} /></li>
                ))}
              </ol>
            </section>

            {/* R3 of BRIEF-glossary-lider-2512.md (owner, 25.12.2026): what other glossaries do not have. */}
            {t.check && (
              <aside id="check-your-account" style={{ background: '#ECF5F6', borderRadius: '12px', padding: '22px 24px', margin: '8px 0 28px' }}>
                <p style={{ fontSize: '19px', fontWeight: 700, color: '#1e293b', margin: '0 0 8px' }}>Check it in your own account</p>
                <p style={{ fontSize: '17px', lineHeight: '1.7', color: '#1e293b', margin: '0 0 16px' }}>{t.check.covers}</p>
                <a href={check} target="_blank" rel="noopener" style={{ display: 'inline-block', background: '#075E6A', color: 'white', fontWeight: 700, fontSize: '16px', padding: '12px 20px', borderRadius: '8px', textDecoration: 'none' }}>
                  Run the free check
                </a>
                <p style={{ fontSize: '14px', color: '#475569', margin: '10px 0 0' }}>Sign in with Google and pick an account. The check only reads your data.</p>
              </aside>
            )}

            {news.length > 0 && (
              <section id="news">
                <h2 style={h2}>What is new with {inline}?</h2>
                <p style={p}>Kampaio News on {inline}, newest first. Each news links to Google&apos;s source.</p>
                <ul style={ul}>
                  {news.map((n) => (
                    <li key={n.slug} style={li}>
                      <a href={`/news/${n.slug}`} style={linkStyle}>{n.title}</a>{' '}
                      <span style={{ color: '#64748b', fontSize: '15px', whiteSpace: 'nowrap' }}>(<time dateTime={n.date}>{formatNewsDate(n.date)}</time>)</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section id="faq">
              <h2 style={h2}>FAQ</h2>
              {t.faq.map((f, i) => (
                <div key={i} style={{ marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#1e293b', margin: '0 0 6px', lineHeight: '1.4' }}>{f.q}</h3>
                  <p style={{ ...p, marginBottom: 0 }}>{f.a}</p>
                </div>
              ))}
            </section>

            {/* Investopedia's "The bottom line": what to remember. */}
            <section id="bottom-line">
              <h2 style={h2}>The bottom line</h2>
              <p style={p}>{t.bottomLine}</p>
            </section>

            {related.length > 0 && (
              <section id="related-terms">
                <h2 style={h2}>Related terms</h2>
                <ul style={{ ...ul, listStyle: 'none', paddingLeft: 0 }}>
                  {related.map((r) => (
                    <li key={r.slug} style={{ ...li, marginBottom: '16px' }}>
                      <a href={`/glossary/${r.slug}`} style={{ ...linkStyle, fontWeight: 700 }}>{r.term}</a>
                      <span style={{ display: 'block', fontSize: '16px', color: '#475569', lineHeight: 1.6 }}>{r.short}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div id="about-term" style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px', marginTop: '48px' }}>
              <p style={{ fontSize: '16px', color: '#334155', margin: '0 0 16px', lineHeight: 1.6 }}>
                Written by <a href={`/author/${AUTHOR.slug}`} style={linkStyle}>{AUTHOR.name}</a>, Google Ads specialist, founder of
                Kampaio. Checked against Google&apos;s pages on <time dateTime={t.updated}>{formatNewsDate(t.updated)}</time>.
              </p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Sources:</p>
              <ol style={{ fontSize: '15px', color: '#64748b', lineHeight: '1.8', paddingLeft: '24px', marginBottom: '24px', overflowWrap: 'anywhere' }}>
                {t.sources.map((s) => (
                  <li key={s.href}>
                    {s.label}: <a href={s.href} style={linkStyle} target="_blank" rel="noopener noreferrer">{s.href}</a>
                  </li>
                ))}
              </ol>
              <p style={{ fontSize: '15px', color: '#64748b', margin: '0 0 56px' }}>
                Found a mistake? Email{' '}
                <a href="mailto:vitalii@kampaio.com?subject=Kampaio%20Glossary%20correction" style={{ color: 'inherit', textDecoration: 'underline' }}>vitalii@kampaio.com</a>{' '}
                and we will correct it. <a href="/glossary" style={{ color: 'inherit', textDecoration: 'underline' }}>All glossary terms</a>
              </p>
            </div>
          </div>
        </div>
        <Footer compact={true} />
      </div>
    </>
  );
}
