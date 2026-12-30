import { StandaloneReviewPage } from '../../../components/StandaloneReviewPage';

export const slug = "nao-data-ide-review";
export const routePath = "/reviews/scams/nao-data-ide-review";

export const metadata = {
  title: "Is nao a Scam? Real Pricing & Check | SCAM Review",
  description: "Is nao a scam? Read our independent nao Data IDE review. We test schema-aware SQL generation, BigQuery/Snowflake cost previews, dbt lineage, and data privacy.",
  keywords: ["Is nao a scam","nao IDE pricing","AI SQL and dbt IDE","nao vs dbt Cloud IDE","warehouse-aware AI editor","analytics engineering IDE","nao scam check","nao legit or scam","nao review","SCAM Review"],
  canonical: "https://roseram.com/reviews/scams/nao-data-ide-review",
  openGraph: {
    type: 'article',
    title: "Is nao a Scam? Real Pricing & Check | SCAM Review",
    description: "Is nao a scam? Read our independent nao Data IDE review. We test schema-aware SQL generation, BigQuery/Snowflake cost previews, dbt lineage, and data privacy.",
    url: "https://roseram.com/reviews/scams/nao-data-ide-review",
    image: "https://roseram.com/src/assets/images/products/nao-data-ide-review.png",
    imageAlt: "Is nao a scam — official nao data workspace interface preview and honest scam check",
  },
};

export default function NaoDataIdeReviewPage() {
  return <StandaloneReviewPage slug={slug} />;
}
