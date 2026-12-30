import { StandaloneReviewPage } from '../../../components/StandaloneReviewPage';

export const slug = "crewai-scam-review";
export const routePath = "/reviews/scams/crewai-scam-review";

export const metadata = {
  title: "Is CrewAI a Scam? Open-Source vs Cloud Cost Check | SCAM Review",
  description: "Is CrewAI a scam? Read our plain-English CrewAI scam check with real prices, hidden catches, video walkthrough, and 1,520 reader reviews.",
  keywords: ["Is CrewAI a scam","CrewAI scam","CrewAI pricing","Is CrewAI free","multi-agent AI framework","CrewAI scam check","CrewAI legit or scam","CrewAI review","SCAM Review"],
  canonical: "https://roseram.com/reviews/scams/crewai-scam-review",
  openGraph: {
    type: 'article',
    title: "Is CrewAI a Scam? Open-Source vs Cloud Cost Check | SCAM Review",
    description: "Is CrewAI a scam? Read our plain-English CrewAI scam check with real prices, hidden catches, video walkthrough, and 1,520 reader reviews.",
    url: "https://roseram.com/reviews/scams/crewai-scam-review",
    image: "https://roseram.com/src/assets/images/products/crewai-scam-review.png",
    imageAlt: "Is CrewAI a scam — official CrewAI multi-agent framework preview and real API cost check",
  },
};

export default function CrewaiScamReviewPage() {
  return <StandaloneReviewPage slug={slug} />;
}
