import { sortedPosts } from '../../lib/posts';
import { newsSorted } from '../../lib/news';
import { termsSorted } from '../../lib/glossary';
import { GIFTS } from '../../lib/free-list';

// llms.txt (llmstxt.org) for AI assistants and AI search (owner via Koka, 12.12.2026). A short
// map of what Kampaio is and where the useful pages are. Built at deploy time from the same
// lists as the blog and news hubs, so new articles appear without editing this file.
export const dynamic = 'force-static';

const BASE = 'https://www.kampaio.com';

export function GET() {
  const news = newsSorted()
    .map((n) => `- [${n.title}](${BASE}/news/${n.slug}): ${n.dek}`)
    .join('\n');
  const terms = termsSorted()
    .map((t) => `- [${t.term}](${BASE}/glossary/${t.slug}): ${t.short}`)
    .join('\n');
  const free = GIFTS.map((g) => `- [${g.name}](${BASE}/free/${g.slug}): ${g.line} Free, open, no email.`).join('\n');
  const guides = sortedPosts()
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.excerpt}`)
    .join('\n');
  const body = `# Kampaio

> Kampaio is a Google Ads dashboard for marketers and PPC managers. All your Google Ads accounts on one screen, 14 automatic checks that flag wasted spend and stalled campaigns, and budget and target changes with a preview and a rollback. Free during early access.

Written by Vitali Chornyi, Google Ads specialist. Every news page links to the Google source it is based on and says what to change in the account.

## Product

- [Kampaio home](${BASE}/): what the dashboard does and who it is for
- [Pricing](${BASE}/pricing): free during early access, no card
- [Open the dashboard](https://dashboard.kampaio.com/): sign in with Google and connect Google Ads
- [About the author](${BASE}/author/vitalii-chornyi): Vitali Chornyi, Google Ads specialist

## Google Ads news

${news}

## Google Ads glossary

${terms}

## Free checklists, scripts and prompts

${free}

## Guides

${guides}

## Optional

- [All news](${BASE}/news)
- [How we check the news](${BASE}/news/how-we-check)
- [Google Ads changes tracker](${BASE}/news/tracker): dates and deadlines from Kampaio News
- [Google Ads glossary](${BASE}/glossary): every term with a one-line definition
- [Free checklists, scripts and prompts](${BASE}/free): every check links to Google Ads Help
- [All guides](${BASE}/blog)
- [News RSS feed](${BASE}/news/feed.xml)
- [Sitemap](${BASE}/sitemap.xml)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
