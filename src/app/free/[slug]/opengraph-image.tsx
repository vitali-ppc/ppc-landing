import { articleOgImageFrom, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/article-og';
import { gifts, giftBySlug } from '../../../lib/free';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Free Google Ads tool by Kampaio';

export function generateStaticParams() {
  return gifts().map((g) => ({ slug: g.slug }));
}

// Same template card as news without a cover (task, point 8), with a "Free <kind>" chip.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = giftBySlug(slug);
  return articleOgImageFrom({
    title: g?.name ?? 'Free Google Ads tools',
    subtitle: g?.line ?? '',
    category: 'google-ads',
    readTime: g ? g.stats[0] : '',
    chip: g ? `Free ${g.kind}` : 'Free',
  });
}
