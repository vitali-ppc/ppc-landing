import type { Metadata } from 'next';
import ArticleContent from './ArticleContent';

// The full title is 106 characters; Google cuts the SERP title near 60, and the root layout
// appends " | Kampaio". The full title stays on the H1, the JSON-LD headline and social cards.
const SEO_TITLE = 'Should Gemini Change Google Ads Daily Budgets?';
const TITLE = 'Should You Let Gemini Change Your Google Ads Daily Budgets? Guardrails and an Approval Policy for Agencies';
const DESCRIPTION =
  'Gemini can now change Google Ads daily budgets after you confirm. What it can and cannot do, who can use it, and a client approval policy.';

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.kampaio.com/blog/gemini-google-ads-daily-budget',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.kampaio.com/blog/gemini-google-ads-daily-budget',
    type: 'article',
    images: [
      {
        url: '/og/gemini-google-ads-daily-budget.png',
        width: 1200,
        height: 630,
        alt: 'Should You Let Gemini Change Your Google Ads Daily Budgets? Guardrails and an Approval Policy for Agencies, kampaio.com/blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og/gemini-google-ads-daily-budget.png'],
  },
};

export default function Page() {
  return <ArticleContent />;
}
