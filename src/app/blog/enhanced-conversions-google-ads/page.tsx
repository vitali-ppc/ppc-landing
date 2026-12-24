import type { Metadata } from 'next';
import ArticleContent from './ArticleContent';

// The full title is 89 characters; Google cuts the SERP title near 60, and the root layout
// appends " | Kampaio". The full title stays on the H1, the JSON-LD headline and social cards.
const SEO_TITLE = 'Google Ads Enhanced Conversions: Do You Need Them?';
const TITLE = 'Do You Need Enhanced Conversions in Google Ads? What Changes, When It Pays, How to Verify';
const DESCRIPTION =
  'Enhanced conversions fix measurement gaps and feed Smart Bidding better data. When they pay, when they do not, and how to verify them in 30 days.';

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/blog/enhanced-conversions-google-ads',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/blog/enhanced-conversions-google-ads',
    type: 'article',
    images: [
      {
        url: '/og/enhanced-conversions-google-ads.png',
        width: 1200,
        height: 630,
        alt: 'Do You Need Enhanced Conversions in Google Ads? What Changes, When It Pays, How to Verify, kampaio.com/blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/enhanced-conversions-google-ads.png'],
  },
};

export default function Page() {
  return <ArticleContent />;
}
