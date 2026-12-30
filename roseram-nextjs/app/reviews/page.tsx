import type { Metadata } from 'next';
import App from '../../../src/App';

export const metadata: Metadata = {
  title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
  description:
    'Is Cursor AI, Devin AI, Sintra AI, Motion AI, or ChatGPT Plus a scam? Read 108 honest SCAM Reviews with real prices, video walkthroughs, and reader reviews.',
  alternates: { canonical: 'https://roseram.com/reviews' },
};

export default function NextReviewsHubPage() {
  return <App />;
}
