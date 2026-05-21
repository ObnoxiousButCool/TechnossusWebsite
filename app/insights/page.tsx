import type { Metadata } from 'next';
import InsightsDetail from '../../src/page-components/insights-detail/InsightsDetail';

export const metadata: Metadata = {
  title: 'The AI Middleware Revolution in BFSI | Insights',
  description:
    'How AI middleware acts as a secure orchestration layer in BFSI, enabling scalable AI adoption while protecting sensitive financial infrastructure and maintaining compliance.',
  alternates: { canonical: 'https://newtechnossus-v2.vercel.app/insights' },
  openGraph: {
    url: 'https://newtechnossus-v2.vercel.app/insights',
    type: 'article',
    title: 'The AI Middleware Revolution in BFSI — Technossus Insights',
    description:
      'How AI middleware acts as a secure orchestration layer in BFSI, enabling scalable AI adoption while protecting sensitive financial infrastructure.',
  },
};

export default function Page() {
  return <InsightsDetail />;
}
