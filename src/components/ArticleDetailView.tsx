import React, { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  PlayCircle,
  ArrowRight,
  MessageSquarePlus,
} from 'lucide-react';
import { ReviewArticle } from '../types/review';
import { EditorialImage } from './EditorialImage';
import { ReaderFeedbackSection } from './ReaderFeedbackSection';
import { RoseramPromoBanner } from './RoseramPlansModal';
import { buildArticleJsonLd } from '../utils/exportCompiler';
import { syncPageSeoHead } from '../utils/seoHead';

interface ArticleDetailViewProps {
  article: ReviewArticle;
  relatedArticles: ReviewArticle[];
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
  onOpenPlans: () => void;
}

export function ArticleDetailView({
  article,
  relatedArticles,
  onBack,
  onSelectArticle,
  onOpenPlans,
}: ArticleDetailViewProps) {
  const jsonLd = useMemo(() => buildArticleJsonLd(article), [article]);

  // Dynamically sync full <head> SEO metadata for every review page
  useEffect(() => {
    syncPageSeoHead({
      title: `${article.metaTitle} | SCAM Review`,
      description: article.metaDescription,
      keywords: [
        article.primaryKeyword,
        ...article.secondaryKeywords,
        `${article.productName} review`,
        'SCAM Review',
      ],
      canonicalPath: article.canonicalPath,
      ogType: 'article',
      imagePath: article.coverImage,
      imageAlt:
        article.coverAlt || `${article.primaryKeyword} — ${article.productName} official preview`,
    });
  }, [article]);

  const verdictTone =
    article.verdict === 'Verified Legitimate' || article.verdict === 'Verified Open-Source'
      ? 'text-[#15803D]'
      : 'text-[#DC2626]';

  const friendlyVerdict =
    article.verdict === 'Verified Legitimate'
      ? 'Legit & Safe'
      : article.verdict === 'Verified Open-Source'
      ? 'Free & Trusted'
      : article.verdict === 'Legitimate — Watch Billing'
      ? 'Warning — Watch the Price'
      : 'Warning — Watch Usage Limits';

  // Prioritize same-category or same-track inner pages for rich internal linking
  const prioritizedRelated = useMemo(() => {
    const sameCat = relatedArticles.filter((r) => r.category === article.category);
    const sameTrack = relatedArticles.filter(
      (r) => r.category !== article.category && r.track === article.track
    );
    const others = relatedArticles.filter(
      (r) => r.category !== article.category && r.track !== article.track
    );
    return [...sameCat, ...sameTrack, ...others].slice(0, 6);
  }, [relatedArticles, article.category, article.track]);

  return (
    <div className="pb-10">
      {/* Structured data (BreadcrumbList + ImageObject + SoftwareApplication + Review + FAQPage + VideoObject) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bold Jet-Black & Red Article Header Band */}
      <section className="bg-[#09090B] text-white border-b-4 border-[#DC2626]">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-10">
          {/* Semantic Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#27272A]"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
              <a
                href={article.track === 'scams' ? '/reviews/scams' : '/reviews'}
                onClick={(e) => {
                  e.preventDefault();
                  onBack();
                }}
                className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#EF4444] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to {article.track === 'scams' ? 'Scam Checks' : 'All Reviews'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#D4D4D8]">{article.productName}</span>
            </div>
          </nav>

          {/* Editorial Header (H1 + Contextual H6 Eyebrow) */}
          <header className="max-w-4xl pt-8">
            <h6 className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA] mb-4">
              <span className="font-bold text-[#EF4444]">
                SCAM Check Warning
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#E4E4E7]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.primaryKeyword}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTimeMinutes} min read</span>
            </h6>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              {article.headline}
            </h1>

            <p className="mt-5 text-lg text-[#D4D4D8] leading-relaxed max-w-3xl">
              {article.deck}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]">
              <div>
                By <span className="font-semibold text-white">{article.author}</span> ·{' '}
                {article.authorRole}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#community-reviews"
                  className="text-[#EF4444] font-bold underline underline-offset-4 hover:text-white tabular-nums"
                >
                  {article.feedbackProfile.totalReviews.toLocaleString()} Reader Reviews (
                  {article.feedbackProfile.averageRating.toFixed(2)}/5)
                </a>
                <a
                  href="#write-review"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Write a Review or Comment</span>
                </a>
              </div>
            </div>
          </header>
        </div>
      </section>

      <article className="max-w-7xl mx-auto px-6 pt-10">
        {/* Asymmetric 70/30 Reading Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Primary-Source Product Visual with Keyword-Matched Alt & Title */}
            {article.coverImage && (
              <EditorialImage
                src={article.coverImage}
                alt={article.coverAlt || `${article.primaryKeyword} — ${article.headline}`}
                title={`${article.primaryKeyword} — ${article.productName} official product visual`}
                caption={article.coverCaption}
                aspectClass="aspect-[16/9]"
                priority
              />
            )}

            {/* Promise vs. Reality Table (H2 with Product & Primary Keyword) */}
            <section aria-labelledby="claim-evidence-heading">
              <h2
                id="claim-evidence-heading"
                className="font-editorial text-2xl font-bold text-[#09090B] mb-4"
              >
                {article.primaryKeyword}? What {article.productName} Promises vs. What We Found
              </h2>
              <div className="border-2 border-[#09090B] bg-white overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#09090B] text-white text-xs">
                      <th className="py-3 px-4 font-bold">What They Say</th>
                      <th className="py-3 px-4 font-bold">What We Actually Found</th>
                      <th className="py-3 px-4 font-bold w-32">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4E7]">
                    {article.claimVsEvidence.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-4 font-semibold text-[#09090B] align-top">
                          {row.claim}
                        </td>
                        <td className="py-3.5 px-4 text-[#27272A] leading-relaxed align-top">
                          {row.evidence}
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <span
                            className={`text-xs font-bold ${
                              row.status === 'Confirmed'
                                ? 'text-[#15803D]'
                                : row.status === 'Nuanced'
                                ? 'text-[#09090B]'
                                : 'text-[#DC2626]'
                            }`}
                          >
                            {row.status === 'Confirmed'
                              ? 'Verified True'
                              : row.status === 'Nuanced'
                              ? 'Mostly True'
                              : 'Warning: Watch Out'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* YouTube Video Walkthrough Embed (H2 + H4 + H5 Semantic Nesting) */}
            {article.youtubeVideoId && (
              <section
                aria-labelledby="video-walkthrough-heading"
                className="border-2 border-[#09090B] bg-[#09090B] text-white overflow-hidden"
              >
                <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2
                        id="video-walkthrough-heading"
                        className="font-editorial text-2xl font-bold text-white"
                      >
                        {article.productName} Video Walkthrough &amp; Live Look
                      </h2>
                      <h4 className="text-xs font-medium text-[#D4D4D8] mt-1 flex items-center gap-1.5">
                        <PlayCircle className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                        <span>{article.youtubeTitle || `${article.productName} Walkthrough`}</span>
                      </h4>
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${article.youtubeVideoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#EF4444] hover:text-white underline underline-offset-4 whitespace-nowrap"
                    >
                      Watch on YouTube <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="relative w-full aspect-video bg-black overflow-hidden border border-[#27272A]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${article.youtubeVideoId}?rel=0`}
                      title={article.youtubeTitle || `${article.productName} Video Review`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full border-0"
                    />
                  </div>

                  <h5 className="mt-3 text-xs font-normal text-[#A1A1AA] leading-relaxed">
                    Watch {article.productName} in action before deciding—then compare the real
                    monthly pricing and reader reviews below.
                  </h5>
                </div>
              </section>
            )}

            {/* Editorial Prose Sections with Inner-Page Contextual Anchor Hyperlinks */}
            <div className="editorial-prose max-w-2xl space-y-10">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-4">
                  <h2 className="font-editorial text-2xl font-bold text-[#09090B]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para.map((seg, segIdx) => {
                        if (!seg.href) {
                          return <React.Fragment key={segIdx}>{seg.text}</React.Fragment>;
                        }
                        if (seg.internalSlug) {
                          return (
                            <a
                              key={segIdx}
                              href={seg.href}
                              onClick={(e) => {
                                e.preventDefault();
                                onSelectArticle(seg.internalSlug!);
                              }}
                            >
                              {seg.text}
                            </a>
                          );
                        }
                        if (seg.internalTrack) {
                          return (
                            <a
                              key={segIdx}
                              href={seg.href}
                              onClick={(e) => {
                                e.preventDefault();
                                onBack();
                              }}
                            >
                              {seg.text}
                            </a>
                          );
                        }
                        return (
                          <a
                            key={segIdx}
                            href={seg.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {seg.text}
                          </a>
                        );
                      })}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="max-w-2xl py-8 my-8 border-t-2 border-b-2 border-[#09090B]">
              <p className="font-editorial italic text-2xl text-[#09090B] leading-snug">
                “{article.pullQuote}”
              </p>
              <footer className="mt-3 text-xs font-semibold text-[#DC2626]">
                — SCAM Review Desk · {article.productName} Review
              </footer>
            </blockquote>

            {/* Plain-English Pricing Breakdown (H2) */}
            <section aria-labelledby="pricing-audit-heading">
              <h2
                id="pricing-audit-heading"
                className="font-editorial text-2xl font-bold text-[#09090B] mb-4"
              >
                {article.productName} Real Cost &amp; Pricing Breakdown
              </h2>
              <div className="border-2 border-[#09090B] bg-white overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#09090B] text-white text-xs">
                      <th className="py-3 px-4 font-bold">Plan</th>
                      <th className="py-3 px-4 font-bold">Price</th>
                      <th className="py-3 px-4 font-bold">What You Get</th>
                      <th className="py-3 px-4 font-bold">Warning / Good to Know</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4E7]">
                    {article.pricingAudit.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-4 font-bold text-[#09090B] whitespace-nowrap">
                          {row.tier}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-bold text-[#DC2626] tabular-nums whitespace-nowrap">
                          {row.price}
                        </td>
                        <td className="py-3.5 px-4 text-[#27272A]">{row.realLimit}</td>
                        <td className="py-3.5 px-4 text-[#52525B]">{row.hiddenCatch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Pros & Cons (H2 + H3 Keyword Headings) */}
            <section aria-labelledby="pros-cons-heading" className="pt-2 space-y-6">
              <h2
                id="pros-cons-heading"
                className="font-editorial text-2xl font-bold text-[#09090B]"
              >
                {article.productName} Pros &amp; Warning Points
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#09090B] pb-2 border-b-2 border-[#09090B] mb-4">
                    What We Liked About {article.productName}
                  </h3>
                  <ul className="space-y-3 text-sm text-[#18181B] leading-relaxed">
                    {article.pros.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#15803D] font-bold text-xs mt-0.5">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#09090B] pb-2 border-b-2 border-[#DC2626] mb-4">
                    Warnings &amp; Things to Watch With {article.productName}
                  </h3>
                  <ul className="space-y-3 text-sm text-[#18181B] leading-relaxed">
                    {article.limitations.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#DC2626] font-bold text-xs mt-0.5">!</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Common Questions (H2 + H3) */}
            <section aria-labelledby="faq-heading" className="max-w-2xl">
              <h2
                id="faq-heading"
                className="font-editorial text-2xl font-bold text-[#09090B] mb-6"
              >
                Common Questions About {article.primaryKeyword}
              </h2>
              <div className="divide-y divide-[#E4E4E7] border-t-2 border-b-2 border-[#09090B]">
                {article.faqs.map((faq, idx) => (
                  <div key={idx} className="py-5">
                    <h3 className="font-editorial text-base font-bold text-[#09090B] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#27272A] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Inner-Page Contextual Anchor Link Cluster (H3 + H4 + H5 + Real <a> Links) */}
            <section
              aria-labelledby="compare-inner-links-heading"
              className="border-t-2 border-[#09090B] pt-8 space-y-4"
            >
              <h3
                id="compare-inner-links-heading"
                className="font-editorial text-xl font-bold text-[#09090B]"
              >
                Compare {article.productName} With Related Inner-Page Reviews
              </h3>
              <h4 className="text-xs font-medium text-[#52525B]">
                Before signing up for {article.productName}, browse our related honest reviews and
                scam checks below:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {prioritizedRelated.slice(0, 4).map((rel) => (
                  <a
                    key={rel.slug}
                    href={rel.canonicalPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(rel.slug);
                    }}
                    className="group block p-4 bg-white border-2 border-[#E4E4E7] hover:border-[#DC2626] transition-colors"
                  >
                    <h5 className="font-editorial text-base font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors leading-snug">
                      {rel.primaryKeyword}: {rel.productName} Review
                    </h5>
                    <h6 className="mt-1.5 text-xs font-normal text-[#52525B] flex items-center justify-between gap-2">
                      <span>{rel.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#DC2626] font-bold shrink-0">
                        Read SCAM Review <ArrowRight className="w-3 h-3" />
                      </span>
                    </h6>
                  </a>
                ))}
              </div>
            </section>

            {/* Roseram Plans Callout Before Reader Reviews */}
            <RoseramPromoBanner variant="inline" seedOffset={1} onOpenPlans={onOpenPlans} />

            {/* Reader Reviews */}
            <ReaderFeedbackSection article={article} />
          </div>

          {/* Sticky Margin Review Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            {/* Verdict Card (H3 + H4 + H5 + H6 Semantic Breakdown) */}
            <div className="bg-white border-2 border-[#09090B] overflow-hidden">
              <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7]">
                  <div>
                    <h4 className="text-xs font-semibold text-[#52525B]">
                      {article.productName} Safety Verdict
                    </h4>
                    <h3
                      className={`font-editorial text-xl font-bold mt-0.5 flex items-center gap-1.5 ${verdictTone}`}
                    >
                      {article.verdict.startsWith('Verified') ? (
                        <ShieldCheck className="w-5 h-5 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                      )}
                      <span>{friendlyVerdict}</span>
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-editorial text-3xl font-bold text-[#09090B] tabular-nums">
                      {article.scoreOutOfFive.toFixed(1)}
                    </div>
                    <div className="text-[11px] text-[#52525B]">/ 5.0 Rating</div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#27272A] leading-relaxed">
                  {article.verdictSummary}
                </p>

                <h5 className="mt-5 pt-4 border-t border-[#E4E4E7] text-xs font-bold text-[#09090B] mb-3">
                  {article.primaryKeyword} — Quick Facts
                </h5>
                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Clear Pricing</dt>
                    <dd className="font-bold text-[#09090B]">{article.billingTransparency}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Risk of Getting Stuck</dt>
                    <dd className="font-bold text-[#09090B]">{article.lockInRisk}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#52525B]">Other Options to Consider</dt>
                    <dd className="font-semibold text-[#09090B] text-right">
                      {article.topAlternative}
                    </dd>
                  </div>
                </dl>

                {/* Primary Official Website Link + Write Your Own Review Action */}
                <div className="mt-6 pt-4 border-t border-[#E4E4E7] space-y-2.5">
                  <a
                    href={article.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-bold text-white bg-[#09090B] hover:bg-[#DC2626] transition-colors"
                  >
                    <span>Visit {article.productName} Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#write-review"
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors"
                  >
                    <span>Write a Review or Comment</span>
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Roseram Sidebar Callout */}
            <RoseramPromoBanner variant="sidebar" seedOffset={2} onOpenPlans={onOpenPlans} />

            {/* Related Inner-Page Anchor Links in Sidebar */}
            <div className="border-t-2 border-[#09090B] pt-6">
              <h4 className="text-xs font-bold text-[#DC2626] mb-4">
                More Helpful {article.category} &amp; SCAM Reviews
              </h4>
              <div className="space-y-4">
                {prioritizedRelated.slice(0, 5).map((rel) => (
                  <a
                    key={rel.slug}
                    href={rel.canonicalPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectArticle(rel.slug);
                    }}
                    className="block w-full text-left group cursor-pointer pb-4 border-b border-[#E4E4E7] last:border-b-0"
                  >
                    <h6 className="text-[11px] font-medium text-[#52525B] mb-1">
                      SCAM Review ·{' '}
                      <span className="tabular-nums">
                        {rel.feedbackProfile.totalReviews.toLocaleString()} reviews
                      </span>
                    </h6>
                    <div className="font-editorial text-sm font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors leading-snug">
                      {rel.headline}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
