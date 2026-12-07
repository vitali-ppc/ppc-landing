import type { Metadata } from 'next';
import ArticleContent from './ArticleContent';

// The full title is 75 characters; Google cuts the SERP title near 60, and the root layout
// appends " | Kampaio". The full title stays on the H1, the JSON-LD headline and social cards.
const SEO_TITLE = 'Target CPA: How to Set It, Loosen It or Drop It';
const TITLE = 'Target CPA in Google Ads: How to Set It, When to Loosen It, When to Drop It';
const DESCRIPTION =
  'Pick a Target CPA from your real CPA and break-even margin, learn when to loosen or drop it, and what changed for tCPA in 2026.';

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/blog/target-cpa',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/blog/target-cpa',
    type: 'article',
    images: [
      {
        url: '/og/target-cpa.png',
        width: 1200,
        height: 630,
        alt: 'Target CPA in Google Ads: How to Set It, When to Loosen It, When to Drop It, kampaio.com/blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/target-cpa.png'],
  },
};

export default function Page() {
  return <ArticleContent />;
}
