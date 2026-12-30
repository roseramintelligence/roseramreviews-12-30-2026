import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
    template: '%s | SCAM Review',
  },
  description:
    'Read 108 honest SCAM Reviews for top AI tools, agentic coding apps, and online services with real video walkthroughs and reader reviews.',
  metadataBase: new URL('https://roseram.com'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function ReviewsLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-white text-[#09090B]">{children}</div>;
}
