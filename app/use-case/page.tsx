import type { Metadata } from 'next';
import UseCase from '../../src/page-components/accelerators use-case/Intelligent Processing Engine Use Case';

export const metadata: Metadata = {
  title: 'BillSage AI: Enterprise Financial Intelligence Platform',
  description:
    'Transform invoices, receipts, and vendor records into structured financial intelligence with AI-powered automation and ERP integration.',
  alternates: { canonical: 'https://newtechnossus-v2.vercel.app/use-case' },
  openGraph: {
    url: 'https://newtechnossus-v2.vercel.app/use-case',
    type: 'website',
    title: 'BillSage AI: Enterprise Financial Intelligence Platform — Technossus',
    description:
      'Transform invoices, receipts, and vendor records into structured financial intelligence with AI-powered automation and ERP integration.',
  },
};

export default function Page() {
  return <UseCase />;
}
