import type { Metadata } from 'next';
import Accelerator from '../../src/page-components/accelerators/Intelligent Processing Engine';

export const metadata: Metadata = {
  title: 'Intelligent Processing Engine | AI Accelerator',
  description:
    'Convert complex enterprise data into structured, ERP-ready intelligence using OCR, semantic AI, and workflow orchestration. Built as a reusable AI accelerator for enterprise teams.',
  alternates: { canonical: 'https://newtechnossus-v2.vercel.app/accelerator' },
  openGraph: {
    url: 'https://newtechnossus-v2.vercel.app/accelerator',
    type: 'website',
    title: 'Intelligent Processing Engine | AI Accelerator — Technossus',
    description:
      'Convert complex enterprise data into structured, ERP-ready intelligence using OCR, semantic AI, and workflow orchestration.',
  },
};

export default function Page() {
  return <Accelerator />;
}
