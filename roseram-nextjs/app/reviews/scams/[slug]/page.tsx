import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_REVIEWS } from '../../../../../src/data/reviews';
import { HERO_BANNER_IMAGE } from '../../../../../src/data/reviewMedia';
import { buildArticleJsonLd } from '../../../../../src/utils/exportCompiler';
import { StandaloneReviewPage } from '../../../../../src/components/StandaloneReviewPage';

const SITE_ORIGIN = 'https://roseram.com';

/**
 * Pre-renders all 108 SCAM Review slugs into individual static HTML pages at build time.
 */
export async function generateStaticParams() {
  return DEFAULT_REVIEWS.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const review = DEFAULT_REVIEWS.find((r) => r.slug === slug);
  if (!review) return {};

  const title = `${review.metaTitle} | SCAM Review`;
  const canonical = `${SITE_ORIGIN}${review.canonicalPath}`;
  const imageUrl = `${SITE_ORIGIN}${review.coverImage || HERO_BANNER_IMAGE}`;

  return {
    title,
    description: review.metaDescription,
    keywords: [
      review.primaryKeyword,
      ...review.secondaryKeywords,
      `${review.productName} review`,
      'SCAM Review',
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      siteName: 'SCAM Review',
      title,
      description: review.metaDescription,
      url: canonical,
      images: [
        {
          url: imageUrl,
          alt: review.coverAlt || `${review.primaryKeyword} — ${review.productName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: review.metaDescription,
      images: [imageUrl],
    },
  };
}

export default async function NextScamReviewSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const review = DEFAULT_REVIEWS.find((r) => r.slug === slug);
  if (!review) notFound();

  const jsonLd = buildArticleJsonLd(review);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StandaloneReviewPage slug={review.slug} />
    </>
  );
}
