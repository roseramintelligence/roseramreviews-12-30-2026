import { useMemo, useState } from 'react';
import { ArrowRight, Search, ExternalLink, PlayCircle, AlertTriangle } from 'lucide-react';
import { ReviewArticle } from '../types/review';
import { EditorialImage } from './EditorialImage';
import { RoseramPromoBanner } from './RoseramPlansModal';
import { getBatchStats } from '../data/reviews';
import { HERO_BANNER_IMAGE } from '../data/reviewMedia';

interface ReviewsCatalogViewProps {
  mode: 'reviews' | 'scams';
  reviews: ReviewArticle[];
  onSelectArticle: (slug: string) => void;
  onNavigateView: (view: 'reviews' | 'scams' | 'how-we-check') => void;
  onOpenPlans: () => void;
}

function getFriendlyVerdict(verdict: ReviewArticle['verdict']): string {
  if (verdict === 'Verified Legitimate') return 'Legit & Safe';
  if (verdict === 'Verified Open-Source') return 'Free & Trusted';
  if (verdict === 'Legitimate — Watch Billing') return 'Warning — Watch the Price';
  return 'Warning — Watch Usage Limits';
}

export function ReviewsCatalogView({
  mode,
  reviews,
  onSelectArticle,
  onNavigateView,
  onOpenPlans,
}: ReviewsCatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [verdictFilter, setVerdictFilter] = useState<'all' | 'verified' | 'billing'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const stats = useMemo(() => getBatchStats(reviews), [reviews]);

  const categories = useMemo(
    () => Array.from(new Set(reviews.map((r) => r.category))).sort((a, b) => a.localeCompare(b)),
    [reviews]
  );

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((r) => {
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      if (verdictFilter === 'verified' && !r.verdict.startsWith('Verified')) return false;
      if (verdictFilter === 'billing' && r.verdict.startsWith('Verified')) return false;
      if (q) {
        const hay = `${r.productName} ${r.headline} ${r.category} ${r.primaryKeyword} ${r.verdict} ${r.deck}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reviews, categoryFilter, verdictFilter, searchQuery]);

  const leadArticle = filteredReviews[0] || reviews[0];
  const secondarySpotlights = filteredReviews.slice(1, 3);
  const archiveRows = mode === 'scams' ? filteredReviews : filteredReviews.slice(3);

  return (
    <main className="pb-20">
      {/* FULL-BLEED BOLD BLACK & RED CAUTION HERO */}
      {mode === 'reviews' ? (
        <section className="bg-[#09090B] text-white border-b-4 border-[#DC2626]">
          <div className="max-w-7xl mx-auto px-6 pt-12 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <h6 className="text-xs font-bold text-[#EF4444] mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>SCAM Review · Buyer Warning &amp; Honest Scam Checks</span>
                  </h6>
                  <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                    SCAM Review: Honest AI Tool &amp; Agentic Coding Scam Checks
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl">
                    Plain-English “Is it a scam?” checks for today’s most searched AI tools, agentic
                    coding assistants, and online apps. We check real prices, include video
                    walkthroughs, and share over {stats.totalFeedback.toLocaleString()} reader
                    reviews before you pay.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="/reviews/scams"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateView('scams');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Read Scam Checks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/how-we-check"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateView('how-we-check');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#18181B] border border-[#3F3F46] hover:border-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>How We Check</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <EditorialImage
                  src={HERO_BANNER_IMAGE}
                  alt="SCAM Review caution and verification desk checking online apps and websites for hidden bills"
                  title="SCAM Review — Honest Scam Checks & Buyer Warning Desk"
                  caption="SCAM Review Alert Desk — Every review checks company promises against real bills, video walkthroughs, and everyday reader feedback."
                  aspectClass="aspect-[16/10] lg:h-full"
                  className="h-full flex flex-col"
                  priority
                  darkCaption
                />
              </div>
            </div>

            {/* Summary Metrics Strip (H4 + H5 Semantic Labels) */}
            <div className="mt-10 pt-6 border-t border-[#27272A] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-[#EF4444]">Published SCAM Review Pages</h4>
                <div className="font-editorial text-2xl font-bold text-white mt-1 tabular-nums">
                  {stats.totalArticles} SCAM Reviews
                </div>
                <h5 className="text-xs font-normal text-[#A1A1AA] mt-0.5">
                  100% SCAM Checks · AI Tools, Agentic Coding &amp; Apps
                </h5>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#EF4444]">Total Reader Reviews</h4>
                <div className="font-editorial text-2xl font-bold text-white mt-1 tabular-nums">
                  {stats.totalFeedback.toLocaleString()}
                </div>
                <h5 className="text-xs font-normal text-[#A1A1AA] mt-0.5 tabular-nums">
                  {stats.minFeedback.toLocaleString()}–{stats.maxFeedback.toLocaleString()} reader reviews per company page
                </h5>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#EF4444]">Video Walkthroughs</h4>
                <div className="font-editorial text-2xl font-bold text-white mt-1 tabular-nums">
                  {stats.totalArticles} Videos
                </div>
                <h5 className="text-xs font-normal text-[#A1A1AA] mt-0.5">
                  Watch real demos inside every review
                </h5>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#EF4444]">Average Score</h4>
                <div className="font-editorial text-2xl font-bold text-white mt-1 tabular-nums">
                  {stats.avgScore} / 5.0
                </div>
                <h5 className="text-xs font-normal text-[#A1A1AA] mt-0.5">
                  Checked for clear pricing &amp; easy canceling
                </h5>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Dedicated Red & Black Emergency Scam Checks Header */
        <section className="bg-[#09090B] text-white border-b-4 border-[#DC2626]">
          <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
            <div className="max-w-4xl">
              <h6 className="text-xs text-[#EF4444] font-bold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>SCAM Review · Buyer Warning &amp; Scam Checks</span>
              </h6>
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                Is It a Scam? Honest Checks Before You Pay
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#D4D4D8] leading-relaxed">
                Before you type your credit card into a new website or app, check here first. We
                flag surprise bills, tricky renewals, video walkthroughs, and whether each company
                truly delivers what it promises.
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-6">
        {/* FILTER & SEARCH BAR */}
        <section className="py-6 border-b-2 border-[#09090B] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#52525B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, topic, or question..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">

            <select
              aria-label="Filter by topic"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-xs font-semibold text-[#09090B] bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none cursor-pointer"
            >
              <option value="all">All Topics ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7]">
              {(
                [
                  { id: 'all', label: 'All Results' },
                  { id: 'verified', label: 'Legit & Safe' },
                  { id: 'billing', label: 'Watch the Price' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVerdictFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    verdictFilter === opt.id
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#3F3F46] hover:text-[#09090B]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {filteredReviews.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-[#52525B]">No reviews matched what you searched for.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setVerdictFilter('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
            >
              Show All Reviews
            </button>
          </div>
        ) : (
          <>
            {/* TIER 1 & TIER 2 FEATURED REVIEWS (Reviews Hub Mode) */}
            {mode === 'reviews' && leadArticle && (
              <section className="py-12 border-b border-[#E4E4E7] grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Lead Featured Story */}
                <article className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#52525B] mb-3 flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-[#DC2626]">Featured SCAM Review</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#09090B] font-medium">
                        <PlayCircle className="w-3.5 h-3.5 text-[#DC2626]" /> Video Included
                      </span>
                    </div>

                    {leadArticle.coverImage && (
                      <a
                        href={leadArticle.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(leadArticle.slug);
                        }}
                        className="block w-full text-left mb-5 cursor-pointer group"
                      >
                        <EditorialImage
                          src={leadArticle.coverImage}
                          alt={leadArticle.coverAlt || `${leadArticle.primaryKeyword} — ${leadArticle.productName}`}
                          title={`${leadArticle.primaryKeyword} — ${leadArticle.productName} official preview`}
                          aspectClass="aspect-[16/9]"
                        />
                      </a>
                    )}

                    <a
                      href={leadArticle.canonicalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(leadArticle.slug);
                      }}
                      className="block text-left group cursor-pointer"
                    >
                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors leading-snug">
                        {leadArticle.headline}
                      </h2>
                    </a>
                    <p className="mt-3 text-sm sm:text-base text-[#27272A] leading-relaxed">
                      {leadArticle.deck}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4 text-xs text-[#52525B]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-bold ${
                          leadArticle.verdict.startsWith('Verified')
                            ? 'text-[#15803D]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {getFriendlyVerdict(leadArticle.verdict)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold text-[#09090B]">
                        {leadArticle.scoreOutOfFive.toFixed(1)}/5 Rating
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {leadArticle.feedbackProfile.totalReviews.toLocaleString()} Reader Reviews
                      </span>
                    </div>
                    <a
                      href={leadArticle.canonicalPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectArticle(leadArticle.slug);
                      }}
                      className="inline-flex items-center gap-1.5 font-bold text-[#DC2626] hover:text-[#09090B] cursor-pointer"
                    >
                      Read SCAM Review <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>

                {/* Secondary Spotlights */}
                <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#E4E4E7] flex flex-col divide-y divide-[#E4E4E7]">
                  {secondarySpotlights.map((item) => (
                    <article key={item.slug} className="py-6 first:pt-0 last:pb-0">
                      <div className="text-xs text-[#52525B] mb-2 flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-[#DC2626]">
                          SCAM Review
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {item.feedbackProfile.totalReviews.toLocaleString()} reviews
                        </span>
                      </div>
                      {item.coverImage && (
                        <a
                          href={item.canonicalPath}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(item.slug);
                          }}
                          className="block w-full text-left mb-3 cursor-pointer"
                        >
                          <EditorialImage
                            src={item.coverImage}
                            alt={item.coverAlt || `${item.primaryKeyword} — ${item.productName}`}
                            title={`${item.primaryKeyword} — ${item.productName} official preview`}
                            aspectClass="aspect-[16/9]"
                          />
                        </a>
                      )}
                      <a
                        href={item.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(item.slug);
                        }}
                        className="block text-left group cursor-pointer"
                      >
                        <h3 className="font-editorial text-xl font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors leading-snug">
                          {item.headline}
                        </h3>
                      </a>
                      <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed line-clamp-2">
                        {item.deck}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-xs text-[#52525B]">
                        <span
                          className={`font-bold ${
                            item.verdict.startsWith('Verified')
                              ? 'text-[#15803D]'
                              : 'text-[#DC2626]'
                          }`}
                        >
                          {getFriendlyVerdict(item.verdict)}
                        </span>
                        <span className="tabular-nums font-semibold text-[#09090B]">
                          {item.scoreOutOfFive.toFixed(1)}/5 Rating
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* MID-PAGE ROSERAM PLANS CALLOUT */}
            <div className="pt-10">
              <RoseramPromoBanner variant="inline" onOpenPlans={onOpenPlans} />
            </div>

            {/* COMPLETE REVIEW LIST WITH PRIMARY-SOURCE PRODUCT IMAGES & INNER-PAGE LINKS */}
            <section className="pt-10">
              <div className="flex items-end justify-between gap-4 pb-4 border-b-2 border-[#09090B]">
                <div>
                  <h2 className="font-editorial text-2xl font-bold text-[#09090B]">
                    {mode === 'scams'
                      ? 'All AI & App SCAM Reviews'
                      : 'More AI Tool, Agentic Coding & App SCAM Reviews'}
                  </h2>
                  <p className="text-xs text-[#52525B] mt-1">
                    Pick any review below to watch its video walkthrough, see what it really costs,
                    and browse over 1,000 reader reviews.
                  </p>
                </div>
                <div className="text-xs font-semibold text-[#09090B] tabular-nums shrink-0">
                  {archiveRows.length} reviews shown
                </div>
              </div>

              <div className="divide-y divide-[#E4E4E7]">
                {archiveRows.map((item) => (
                  <article
                    key={item.slug}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#F4F4F5]/80 transition-colors -mx-3 px-3"
                  >
                    {/* Primary-Source Product Thumbnail + Category */}
                    <div className="lg:col-span-3 space-y-2.5">
                      {item.coverImage && (
                        <a
                          href={item.canonicalPath}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectArticle(item.slug);
                          }}
                          className="block overflow-hidden border border-[#18181B] bg-[#09090B]"
                        >
                          <img
                            src={item.coverImage}
                            alt={item.coverAlt || `${item.primaryKeyword} — ${item.productName}`}
                            title={`${item.primaryKeyword} — ${item.productName} official preview`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[16/9] object-cover hover:scale-[1.02] transition-transform duration-300"
                          />
                        </a>
                      )}
                      <div>
                        <div className="text-xs font-bold text-[#09090B]">{item.productName}</div>
                        <div className="text-xs text-[#52525B]">{item.category}</div>
                      </div>
                    </div>

                    {/* Keyword-Rich Anchor Link Headline & Summary */}
                    <div className="lg:col-span-6">
                      <a
                        href={item.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(item.slug);
                        }}
                        className="text-left group cursor-pointer block"
                      >
                        <h3 className="font-editorial text-lg font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors leading-snug">
                          {item.headline}
                        </h3>
                      </a>
                      <p className="mt-1.5 text-sm text-[#3F3F46] leading-relaxed">{item.deck}</p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
                        <span>By {item.author}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#09090B]">
                          <PlayCircle className="w-3.5 h-3.5 text-[#DC2626]" /> Video Walkthrough
                        </span>
                        <span aria-hidden="true">·</span>
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#DC2626] underline underline-offset-2"
                        >
                          Visit Website <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Verdict, Rating & Inner-Page Action Link */}
                    <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-3">
                      <div className="lg:text-right">
                        <div
                          className={`text-xs font-bold ${
                            item.verdict.startsWith('Verified')
                              ? 'text-[#15803D]'
                              : 'text-[#DC2626]'
                          }`}
                        >
                          {getFriendlyVerdict(item.verdict)}
                        </div>
                        <div className="text-xs text-[#52525B] mt-1 tabular-nums">
                          {item.scoreOutOfFive.toFixed(1)}/5 ·{' '}
                          {item.feedbackProfile.totalReviews.toLocaleString()} reviews
                        </div>
                      </div>

                      <a
                        href={item.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(item.slug);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#09090B] hover:bg-[#DC2626] transition-colors cursor-pointer"
                      >
                        Read SCAM Review <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
