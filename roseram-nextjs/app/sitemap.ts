import type { MetadataRoute } from 'next';
import { DEFAULT_REVIEWS } from '../../src/data/reviews';

const SITE_ORIGIN = 'https://roseram.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_ORIGIN}/reviews`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_ORIGIN}/reviews/scams`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_ORIGIN}/how-we-check`, changeFrequency: 'monthly', priority: 0.7 },
    ...DEFAULT_REVIEWS.map((review) => ({
      url: `${SITE_ORIGIN}${review.canonicalPath}`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
