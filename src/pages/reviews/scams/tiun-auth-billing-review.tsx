import { StandaloneReviewPage } from '../../../components/StandaloneReviewPage';

export const slug = "tiun-auth-billing-review";
export const routePath = "/reviews/scams/tiun-auth-billing-review";

export const metadata = {
  title: "Is tiun a Scam? Real Pricing & Check | SCAM Review",
  description: "Is tiun a scam? We check tiun real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.",
  keywords: ["Is tiun a scam","tiun auth and billing SDK","AI credit metering API","tiun vs Clerk","tiun pricing","indie SaaS auth billing","tiun scam check","tiun legit or scam","tiun review","SCAM Review"],
  canonical: "https://roseram.com/reviews/scams/tiun-auth-billing-review",
  openGraph: {
    type: 'article',
    title: "Is tiun a Scam? Real Pricing & Check | SCAM Review",
    description: "Is tiun a scam? We check tiun real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.",
    url: "https://roseram.com/reviews/scams/tiun-auth-billing-review",
    image: "https://roseram.com/src/assets/images/products/tiun-auth-billing-review.jpg",
    imageAlt: "Is tiun a scam — tiun sign-in and billing walkthrough preview and honest scam check",
  },
};

export default function TiunAuthBillingReviewPage() {
  return <StandaloneReviewPage slug={slug} />;
}
