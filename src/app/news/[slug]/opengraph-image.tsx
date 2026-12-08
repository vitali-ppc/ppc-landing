import { articleOgImageFrom, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/article-og';
import { newsBySlug, newsItems, newsWordCount } from '../../../lib/news';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Kampaio News';

export function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

// Same cover system as the blog, with a NEWS chip so a news card never reads as a guide.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = newsBySlug(slug);
  return articleOgImageFrom({
    title: n?.title ?? 'Kampaio News',
    subtitle: n?.dek ?? '',
    category: 'google-ads',
    readTime: n ? `${Math.max(1, Math.round(newsWordCount(n) / 230))} min` : '',
    chip: n ? `News · ${n.product}` : 'News',
  });
}
