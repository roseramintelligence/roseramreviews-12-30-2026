import { StandaloneReviewPage } from '../../../components/StandaloneReviewPage';

export const slug = "youmind-studio-review";
export const routePath = "/reviews/scams/youmind-studio-review";

export const metadata = {
  title: "Is YouMind a Scam? Real Pricing & Check | SCAM Review",
  description: "Is YouMind a scam? We check YouMind real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.",
  keywords: ["Is YouMind a scam","YouMind pricing","YouMind vs Notion AI","YouMind vs NotebookLM","AI research and writing studio","citation grounded writing tool","YouMind scam check","YouMind legit or scam","YouMind review","SCAM Review"],
  canonical: "https://roseram.com/reviews/scams/youmind-studio-review",
  openGraph: {
    type: 'article',
    title: "Is YouMind a Scam? Real Pricing & Check | SCAM Review",
    description: "Is YouMind a scam? We check YouMind real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.",
    url: "https://roseram.com/reviews/scams/youmind-studio-review",
    image: "https://roseram.com/src/assets/images/products/youmind-studio-review.jpg",
    imageAlt: "Is YouMind a scam — official YouMind creative studio product preview and scam check",
  },
};

export default function YoumindStudioReviewPage() {
  return <StandaloneReviewPage slug={slug} />;
}
