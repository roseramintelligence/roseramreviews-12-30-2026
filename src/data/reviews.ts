import { REVIEWS_BATCH_AGENTIC_CODING } from './reviewsBatchAgenticCoding';
import { REVIEWS_BATCH_AI_TOOLS } from './reviewsBatchAiTools';
import { REVIEWS_BATCH_CRUNCHBASE } from './reviewsBatchCrunchbase';
import { REVIEWS_BATCH_A } from './reviewsBatchA';
import { REVIEWS_BATCH_B } from './reviewsBatchB';
import { REVIEWS_BATCH_C } from './reviewsBatchC';
import { REVIEWS_BATCH_D } from './reviewsBatchD';
import { enrichReviewWithMedia } from './reviewMedia';
import { ReviewArticle } from '../types/review';

function rewriteInternalReviewHref(href: string): string {
  if (!href.startsWith('https://roseram.com/reviews/')) return href;
  if (
    href === 'https://roseram.com/reviews' ||
    href === 'https://roseram.com/reviews/' ||
    href === 'https://roseram.com/reviews/scams' ||
    href.startsWith('https://roseram.com/reviews/scams/')
  ) {
    return href;
  }
  const slugPart = href.slice('https://roseram.com/reviews/'.length);
  return `https://roseram.com/reviews/scams/${slugPart}`;
}

function buildScamMetaTitle(productName: string): string {
  const full = `Is ${productName} a Scam? Real Pricing & Check`;
  if (full.length <= 60) return full;
  const medium = `Is ${productName} a Scam? Pricing & Review`;
  if (medium.length <= 60) return medium;
  return `Is ${productName} a Scam? Honest Check`.slice(0, 60);
}

function buildScamMetaDescription(productName: string, existing: string): string {
  if (existing.toLowerCase().includes('scam') && existing.length >= 115 && existing.length <= 165) {
    return existing;
  }
  const prefix = `Is ${productName} a scam? `;
  const combined = `${prefix}${existing.replace(/^Read our honest\s+/i, 'We check ')}`;
  if (combined.length <= 158) return combined;
  return `${prefix}We check ${productName} real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.`.slice(
    0,
    158
  );
}

/**
 * Guarantees 100% of reviews across the entire catalog are SCAM Reviews
 * under /reviews/scams/<slug> with exact "Is [Product] a scam" keyword alignment.
 */
export function normalizeToScamReview(article: ReviewArticle): ReviewArticle {
  const alreadyScamKeyword = article.primaryKeyword.toLowerCase().includes('scam');
  const primaryKeyword = alreadyScamKeyword
    ? article.primaryKeyword
    : `Is ${article.productName} a scam`;

  const headline = article.headline.toLowerCase().includes('scam')
    ? article.headline
    : `Is ${article.productName} a Scam? ${article.headline.replace(
        new RegExp(`^${article.productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+Review:\\s*`, 'i'),
        ''
      )}`;

  const metaTitle = article.metaTitle.toLowerCase().includes('scam') && article.metaTitle.length <= 60
    ? article.metaTitle
    : buildScamMetaTitle(article.productName);

  const metaDescription = buildScamMetaDescription(article.productName, article.metaDescription);

  const secondaryKeywords = Array.from(
    new Set([
      ...article.secondaryKeywords,
      `${article.productName} scam check`,
      `${article.productName} legit or scam`,
    ])
  );

  const sections = article.sections.map((sec) => ({
    ...sec,
    paragraphs: sec.paragraphs.map((para) =>
      para.map((seg) =>
        seg.href ? { ...seg, href: rewriteInternalReviewHref(seg.href) } : seg
      )
    ),
  }));

  const anchorLinks = article.anchorLinks.map((link) => ({
    ...link,
    href: rewriteInternalReviewHref(link.href),
  }));

  return {
    ...article,
    track: 'scams',
    canonicalPath: `/reviews/scams/${article.slug}`,
    primaryKeyword,
    secondaryKeywords,
    headline,
    metaTitle,
    metaDescription,
    sections,
    anchorLinks,
  };
}

export const DEFAULT_REVIEWS: ReviewArticle[] = [
  ...REVIEWS_BATCH_AGENTIC_CODING,
  ...REVIEWS_BATCH_CRUNCHBASE,
  ...REVIEWS_BATCH_AI_TOOLS,
  ...REVIEWS_BATCH_A,
  ...REVIEWS_BATCH_B,
  ...REVIEWS_BATCH_C,
  ...REVIEWS_BATCH_D,
]
  .map(normalizeToScamReview)
  .map(enrichReviewWithMedia);

const CUSTOM_REVIEWS_KEY = 'roseram_custom_reviews_v1';

export function loadAllReviews(): ReviewArticle[] {
  try {
    const raw = localStorage.getItem(CUSTOM_REVIEWS_KEY);
    if (!raw) return DEFAULT_REVIEWS;
    const custom = JSON.parse(raw) as ReviewArticle[];
    if (!Array.isArray(custom)) return DEFAULT_REVIEWS;
    return [
      ...custom.map(normalizeToScamReview).map(enrichReviewWithMedia),
      ...DEFAULT_REVIEWS,
    ];
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export function saveCustomReview(article: ReviewArticle): ReviewArticle[] {
  const enriched = enrichReviewWithMedia(normalizeToScamReview(article));
  try {
    const raw = localStorage.getItem(CUSTOM_REVIEWS_KEY);
    const existing = raw ? (JSON.parse(raw) as ReviewArticle[]) : [];
    const next = [enriched, ...existing.filter((r) => r.slug !== enriched.slug)];
    localStorage.setItem(CUSTOM_REVIEWS_KEY, JSON.stringify(next));
    return [
      ...next.map(normalizeToScamReview).map(enrichReviewWithMedia),
      ...DEFAULT_REVIEWS,
    ];
  } catch {
    return [enriched, ...DEFAULT_REVIEWS];
  }
}

export function getBatchStats(reviews: ReviewArticle[]) {
  const scamCount = reviews.filter((r) => r.track === 'scams').length;
  const guideCount = reviews.filter((r) => r.track === 'reviews').length;
  const feedbackCounts = reviews.map((r) => r.feedbackProfile.totalReviews);
  const totalFeedback = feedbackCounts.reduce((sum, n) => sum + n, 0);
  const minFeedback = feedbackCounts.length > 0 ? Math.min(...feedbackCounts) : 0;
  const maxFeedback = feedbackCounts.length > 0 ? Math.max(...feedbackCounts) : 0;
  const totalAnchorLinks = reviews.reduce((sum, r) => sum + r.anchorLinks.length, 0);
  const avgScore =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + r.scoreOutOfFive, 0) / reviews.length
          ).toFixed(2)
        )
      : 0;

  return {
    totalArticles: reviews.length,
    scamCount,
    guideCount,
    totalFeedback,
    minFeedback,
    maxFeedback,
    totalAnchorLinks,
    avgScore,
  };
}
