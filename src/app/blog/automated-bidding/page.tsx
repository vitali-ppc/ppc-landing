import type { Metadata } from 'next';
import ArticleContent from './ArticleContent';

// The full title is 89 characters; Google cuts the SERP title near 60, and the root layout
// appends " | Kampaio". The full title stays on the H1, the JSON-LD headline and social cards.
const SEO_TITLE = 'Automated Bidding in Google Ads: How It Works';
const TITLE = "Automated Bidding in Google Ads: How It Works, When You're Ready, and What It Can't See";
const DESCRIPTION =
  "Automated bidding explained: how bids are set at auction time, the data your account needs first, what it can't see, and the guardrails you keep.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/blog/automated-bidding',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/blog/automated-bidding',
    type: 'article',
    images: [
      {
        url: '/og/automated-bidding.png',
        width: 1200,
        height: 630,
        alt: "Automated Bidding in Google Ads: How It Works, When You're Ready, and What It Can't See, kampaio.com/blog",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/automated-bidding.png'],
  },
};

export default function Page() {
  return <ArticleContent />;
}
