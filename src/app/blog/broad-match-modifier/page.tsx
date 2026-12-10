import type { Metadata } from 'next';
import ArticleContent from './ArticleContent';

// The full title is 100 characters; Google cuts the SERP title near 60, and the root layout
// appends " | Kampaio". The full title stays on the H1, the JSON-LD headline and social cards.
const SEO_TITLE = 'Broad Match Modifier (BMM): What Replaced It';
const TITLE = 'Broad Match Modifier in Google Ads: What It Was, What Replaced It, and What to Do With Old +Keywords';
const DESCRIPTION =
  'Broad match modifier (+keyword) was retired in 2021. See how it worked, how legacy +keywords serve today, and how to migrate them to phrase match.';

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/blog/broad-match-modifier',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/blog/broad-match-modifier',
    type: 'article',
    images: [
      {
        url: '/og/broad-match-modifier.png',
        width: 1200,
        height: 630,
        alt: 'Broad Match Modifier in Google Ads: What It Was, What Replaced It, and What to Do With Old +Keywords, kampaio.com/blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/broad-match-modifier.png'],
  },
};

export default function Page() {
  return <ArticleContent />;
}
