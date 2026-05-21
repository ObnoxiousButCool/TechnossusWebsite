import type { Metadata } from 'next';
import ChatBot from '../../src/page-components/ChatBot';

export const metadata: Metadata = {
  title: 'AI Chatbot — Technossus',
  description: 'Ask Technossus AI about services, industries, solutions, and case studies.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ChatBot />;
}
