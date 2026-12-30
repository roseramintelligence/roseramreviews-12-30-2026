import { ReviewArticle, ProseSegment } from '../types/review';
import { getFeedbackDatasetForReview, computeFeedbackSummary } from '../data/feedbackGenerator';

export function buildArticleJsonLd(article: ReviewArticle): Record<string, unknown> {
  const entries = getFeedbackDatasetForReview(article);
  const summary = computeFeedbackSummary(entries);
  const canonicalUrl = `https://roseram.com${article.canonicalPath}`;
  const coverUrl = article.coverImage
    ? article.coverImage.startsWith('http')
      ? article.coverImage
      : `https://roseram.com${article.coverImage}`
    : 'https://roseram.com/src/assets/images/hero_scam_warning_desk_1798620977799.jpg';
  const coverAlt =
    article.coverAlt || `${article.primaryKeyword} — ${article.productName} honest review preview`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Roseram', item: 'https://roseram.com' },
        { '@type': 'ListItem', position: 2, name: 'SCAM Review', item: 'https://roseram.com/reviews' },
        ...(article.track === 'scams'
          ? [{ '@type': 'ListItem', position: 3, name: 'Scam Checks', item: 'https://roseram.com/reviews/scams' }]
          : []),
        {
          '@type': 'ListItem',
          position: article.track === 'scams' ? 4 : 3,
          name: article.productName,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'ImageObject',
      url: coverUrl,
      contentUrl: coverUrl,
      name: `${article.primaryKeyword} — ${article.productName}`,
      caption: article.coverCaption || coverAlt,
      description: coverAlt,
      representativeOfPage: true,
    },
    {
      '@type': 'SoftwareApplication',
      name: article.productName,
      applicationCategory: article.category,
      operatingSystem: 'Web, macOS, Windows, Linux',
      url: article.officialUrl,
      image: coverUrl,
      keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: summary.average,
        bestRating: 5,
        worstRating: 1,
        ratingCount: summary.total,
      },
      review: {
        '@type': 'Review',
        name: article.headline,
        url: canonicalUrl,
        keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
        author: {
          '@type': 'Person',
          name: article.author,
          jobTitle: article.authorRole,
        },
        publisher: {
          '@type': 'Organization',
          name: 'SCAM Review',
          url: 'https://roseram.com/reviews',
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: article.scoreOutOfFive,
          bestRating: 5,
          worstRating: 1,
        },
        reviewBody: article.verdictSummary,
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  if (article.youtubeVideoId) {
    graph.push({
      '@type': 'VideoObject',
      name: article.youtubeTitle || `${article.productName} Video Walkthrough`,
      description: article.metaDescription,
      thumbnailUrl: [
        `https://i.ytimg.com/vi/${article.youtubeVideoId}/hqdefault.jpg`,
        coverUrl,
      ],
      embedUrl: `https://www.youtube-nocookie.com/embed/${article.youtubeVideoId}`,
      contentUrl: `https://www.youtube.com/watch?v=${article.youtubeVideoId}`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function segmentsToMarkdown(segments: ProseSegment[]): string {
  return segments
    .map((seg) => {
      if (seg.href) {
        return `[${seg.text}](${seg.href})`;
      }
      return seg.text;
    })
    .join('');
}

export function compileArticleMdx(article: ReviewArticle): string {
  const jsonLd = JSON.stringify(buildArticleJsonLd(article), null, 2);
  const bodyMarkdown = article.sections
    .map((section) => {
      const paras = section.paragraphs.map(segmentsToMarkdown).join('\n\n');
      return `## ${section.heading}\n\n${paras}`;
    })
    .join('\n\n');

  const claimRows = article.claimVsEvidence
    .map((row) => `| ${row.claim} | ${row.evidence} | **${row.status}** |`)
    .join('\n');

  const pricingRows = article.pricingAudit
    .map((row) => `| ${row.tier} | ${row.price} | ${row.realLimit} | ${row.hiddenCatch} |`)
    .join('\n');

  const faqMd = article.faqs
    .map((f) => `### ${f.question}\n\n${f.answer}`)
    .join('\n\n');

  const videoBlock = article.youtubeVideoId
    ? `\n## ${article.productName} Video Walkthrough\n\n<iframe width="100%" height="420" src="https://www.youtube-nocookie.com/embed/${article.youtubeVideoId}" title="${article.youtubeTitle || article.productName}" allowFullScreen />\n`
    : '';

  return `---
title: "${article.metaTitle}"
description: "${article.metaDescription}"
slug: "${article.slug}"
canonical: "https://roseram.com${article.canonicalPath}"
track: "${article.track}"
productName: "${article.productName}"
vendorName: "${article.vendorName}"
category: "${article.category}"
officialUrl: "${article.officialUrl}"
coverImage: "${article.coverImage || ''}"
youtubeVideoId: "${article.youtubeVideoId || ''}"
verdict: "${article.verdict}"
scoreOutOfFive: ${article.scoreOutOfFive}
primaryKeyword: "${article.primaryKeyword}"
secondaryKeywords:
${article.secondaryKeywords.map((k) => `  - "${k}"`).join('\n')}
author: "${article.author}"
authorRole: "${article.authorRole}"
readerFeedbackCount: ${article.feedbackProfile.totalReviews}
readerFeedbackFile: "../../data/feedback/${article.slug}-feedback.json"
---

# ${article.headline}

> ${article.deck}

**Verdict:** ${article.verdict} (${article.scoreOutOfFive}/5) — ${article.verdictSummary}
${videoBlock}
## ${article.productName} Promises vs. What We Found

| Marketing Claim | Tested Reality & Evidence | Status |
| :--- | :--- | :--- |
${claimRows}

## ${article.productName} Real Cost & Pricing Breakdown

| Tier | Listed Price | Real Allowance | Billing Nuance |
| :--- | :--- | :--- | :--- |
${pricingRows}

${bodyMarkdown}

> "${article.pullQuote}"

## ${article.productName} Pros & Things to Keep in Mind

### What We Liked About ${article.productName}
${article.pros.map((p) => `- ${p}`).join('\n')}

### Things to Keep in Mind About ${article.productName}
${article.limitations.map((l) => `- ${l}`).join('\n')}

## Common Questions About ${article.primaryKeyword}

${faqMd}

<script type="application/ld+json">
${jsonLd}
</script>
`;
}

export function compileSitemapXml(reviews: ReviewArticle[]): string {
  const urls = [
    `  <url>\n    <loc>https://roseram.com/reviews</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
    `  <url>\n    <loc>https://roseram.com/reviews/scams</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
    ...reviews.map(
      (r) =>
        `  <url>\n    <loc>https://roseram.com${r.canonicalPath}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

export function compileManifestTs(reviews: ReviewArticle[]): string {
  const minimal = reviews.map((r) => ({
    id: r.id,
    slug: r.slug,
    track: r.track,
    canonicalPath: r.canonicalPath,
    productName: r.productName,
    category: r.category,
    verdict: r.verdict,
    scoreOutOfFive: r.scoreOutOfFive,
    primaryKeyword: r.primaryKeyword,
    metaTitle: r.metaTitle,
    metaDescription: r.metaDescription,
    officialUrl: r.officialUrl,
    readerFeedbackCount: r.feedbackProfile.totalReviews,
    feedbackDatasetPath: `data/feedback/${r.slug}-feedback.json`,
  }));

  return `// Auto-compiled SCAM Review Manifest
// Drop directly into your roseram.com Git repository under src/data/reviews-manifest.ts

export interface RoseramReviewManifestItem {
  id: string;
  slug: string;
  track: 'reviews' | 'scams';
  canonicalPath: string;
  productName: string;
  category: string;
  verdict: string;
  scoreOutOfFive: number;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  officialUrl: string;
  readerFeedbackCount: number;
  feedbackDatasetPath: string;
}

export const ROSERAM_REVIEWS_MANIFEST: RoseramReviewManifestItem[] = ${JSON.stringify(minimal, null, 2)};
`;
}

export function compileTemplateComponentTsx(): string {
  return `// Drop-in Roseram Review & Accountability File Template Component
// Path in roseram.com repo: src/components/RoseramReviewTemplate.tsx

import React, { useState } from 'react';
import type { ReviewArticle, ReaderFeedbackEntry } from '../types/review';
import { RoseramPlansModal, RoseramPromoBanner } from './RoseramPlansModal';

interface Props {
  article: ReviewArticle;
  feedback: ReaderFeedbackEntry[];
  jsonLd: Record<string, unknown>;
}

export function RoseramReviewTemplate({ article, feedback, jsonLd }: Props) {
  const [plansOpen, setPlansOpen] = useState(false);

  return (
    <article className="max-w-5xl mx-auto px-6 py-12 font-sans text-[#09090B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mb-8">
        <RoseramPromoBanner variant="inline" onOpenPlans={() => setPlansOpen(true)} />
      </div>
      <header className="border-b-2 border-[#09090B] pb-8 mb-10">
        <div className="text-xs text-[#52525B] flex flex-wrap items-center gap-2 mb-4">
          <span className="font-bold text-[#DC2626]">SCAM Review</span>
          <span aria-hidden="true">·</span>
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{feedback.length.toLocaleString()} Reader Reviews</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4 text-[#09090B]">
          {article.headline}
        </h1>
        <p className="text-lg text-[#27272A] max-w-3xl leading-relaxed">
          {article.deck}
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="font-serif text-2xl font-bold mb-4 text-[#09090B]">{section.heading}</h2>
              <div className="space-y-4 leading-relaxed text-[#18181B]">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>
                    {para.map((seg, sIdx) =>
                      seg.href ? (
                        <a
                          key={sIdx}
                          href={seg.href}
                          rel={seg.href.startsWith('https://roseram.com') ? undefined : 'noopener noreferrer'}
                          target={seg.href.startsWith('https://roseram.com') ? undefined : '_blank'}
                          className="text-[#DC2626] font-semibold underline underline-offset-4 hover:text-[#09090B]"
                        >
                          {seg.text}
                        </a>
                      ) : (
                        <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                      )
                    )}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <RoseramPromoBanner variant="inline" onOpenPlans={() => setPlansOpen(true)} />
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="border-2 border-[#09090B] bg-white p-6">
            <div className="text-xs font-bold text-[#DC2626] mb-1">Our Verdict</div>
            <div className="font-serif text-2xl font-bold text-[#09090B]">
              {article.verdict}
            </div>
            <p className="text-sm text-[#27272A] mt-3 leading-relaxed">
              {article.verdictSummary}
            </p>
          </div>
          <RoseramPromoBanner variant="sidebar" onOpenPlans={() => setPlansOpen(true)} />
        </aside>
      </section>

      <RoseramPlansModal isOpen={plansOpen} onClose={() => setPlansOpen(false)} />
    </article>
  );
}
`;
}

export function compileGitImportScript(reviews: ReviewArticle[]): string {
  const totalFeedback = reviews.reduce((s, r) => s + r.feedbackProfile.totalReviews, 0);
  return `#!/usr/bin/env bash
# Roseram.com Git Batch Import Script
# Imports ${reviews.length} new reviews (/reviews & /reviews/scams) + ${totalFeedback.toLocaleString()} reader feedback records

set -euo pipefail

BRANCH="content/reviews-batch-import"

echo "1. Creating clean import branch: $BRANCH"
git checkout -b "$BRANCH"

echo "2. Syncing MDX reviews, TypeScript manifest, sitemap, and feedback JSON bundles..."
mkdir -p content/reviews/scams content/reviews data/feedback seo src/components

# Copy exported bundle files into roseram.com repository:
#   - content/reviews/scams/*.mdx  (${reviews.filter((r) => r.track === 'scams').length} Accountability Files)
#   - content/reviews/*.mdx        (${reviews.filter((r) => r.track === 'reviews').length} Buyer Guides)
#   - data/reviews-manifest.ts
#   - data/feedback/<slug>-feedback.json (${totalFeedback.toLocaleString()} total reader reviews)
#   - seo/sitemap-reviews-batch.xml
#   - src/components/RoseramReviewTemplate.tsx

echo "3. Staging and committing batch..."
git add content/ data/ seo/ src/components/RoseramReviewTemplate.tsx
git commit -m "content(reviews): import ${reviews.length} software audits with ${totalFeedback.toLocaleString()} reader reviews"

echo "4. Ready to push and open PR:"
echo "   git push -u origin $BRANCH"
`;
}

export function feedbackToCsv(article: ReviewArticle): string {
  const entries = getFeedbackDatasetForReview(article);
  const headers = [
    'id',
    'reviewSlug',
    'authorName',
    'authorRole',
    'companySize',
    'rating',
    'headline',
    'body',
    'topicTag',
    'verifiedReader',
    'helpfulCount',
    'sourceChannel',
  ];
  const escape = (val: string | number | boolean) => {
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };
  const lines = [
    headers.join(','),
    ...entries.map((e) =>
      [
        e.id,
        e.reviewSlug,
        e.authorName,
        e.authorRole,
        e.companySize,
        e.rating,
        e.headline,
        e.body,
        e.topicTag,
        e.verifiedReader,
        e.helpfulCount,
        e.sourceChannel,
      ]
        .map(escape)
        .join(',')
    ),
  ];
  return lines.join('\n');
}

export function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
