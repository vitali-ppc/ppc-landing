// Which news go into /news-sitemap.xml. Google's rule: news published in the last two days. When
// there are none (a weekend gap), the file used to be an empty <urlset>, and Search Console flagged it
// as "Missing XML tag: url" (seen 24.12.2026). Owner "делай" 24.12.2026 (seo-agent-team/
// BRIEF-search-console-2-2412.md, R5): then the latest published news stays in, so the file is never
// empty. No imports, so the rule can be tested on its own.
export const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

export function pickNewsForSitemap<T>(items: T[], publishedAt: (n: T) => string, now: number): T[] {
  const published = items
    .map((n) => ({ n, t: new Date(publishedAt(n)).getTime() }))
    .filter((x) => !Number.isNaN(x.t) && x.t <= now)
    .sort((a, b) => b.t - a.t);
  const recent = published.filter((x) => now - x.t <= TWO_DAYS_MS);
  return (recent.length ? recent : published.slice(0, 1)).map((x) => x.n);
}
