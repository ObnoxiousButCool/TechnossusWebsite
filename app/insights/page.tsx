import type { Metadata } from 'next';
import Insights from '../../src/page-components/Insights';

export const metadata: Metadata = {
  title: 'Insights — Technossus',
  description: 'Explore Technossus insights across healthcare, financial services, HiTech, and more.',
  alternates: { canonical: 'https://newtechnossus-v2.vercel.app/insights' },
  openGraph: { url: 'https://newtechnossus-v2.vercel.app/insights', type: 'website' },
};

export default function Page() {
  return <Insights />;
}