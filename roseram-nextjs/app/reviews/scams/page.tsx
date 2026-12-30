import type { Metadata } from 'next';
import App from '../../../../src/App';

export const metadata: Metadata = {
  title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
  description:
    'Check if an AI tool, agentic coding assistant, or website is a scam before you pay. Browse all 108 SCAM Reviews with video walkthroughs and reader reviews.',
  alternates: { canonical: 'https://roseram.com/reviews/scams' },
};

export default function NextScamsHubPage() {
  return <App />;
}
