import { useMemo } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ReviewArticle } from '../types/review';
import { getBatchStats } from '../data/reviews';
import { RoseramPromoBanner } from './RoseramPlansModal';

interface SeoAnalysisViewProps {
  reviews: ReviewArticle[];
  onSelectArticle: (slug: string) => void;
  onOpenPlans: () => void;
}

function getFriendlyVerdict(verdict: ReviewArticle['verdict']): string {
  if (verdict === 'Verified Legitimate') return 'Legit & Safe';
  if (verdict === 'Verified Open-Source') return 'Free & Trusted';
  if (verdict === 'Legitimate — Watch Billing') return 'Warning — Watch the Price';
  return 'Warning — Watch Usage Limits';
}

export function SeoAnalysisView({
  reviews,
  onSelectArticle,
  onOpenPlans,
}: SeoAnalysisViewProps) {
  const stats = useMemo(() => getBatchStats(reviews), [reviews]);

  return (
    <main className="pb-14">
      {/* Bold Jet-Black & Red Header Band */}
      <header className="bg-[#09090B] text-white border-b-4 border-[#DC2626]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="max-w-4xl">
            <h6 className="text-xs text-[#EF4444] font-bold mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>SCAM Review Testing Promise</span>
            </h6>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              How SCAM Review Checks Every Website &amp; App
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D4D4D8] leading-relaxed">
              Buying tools or signing up for websites online can feel confusing. We do the homework
              first so moms, dads, and everyday shoppers can spot good value, watch a quick video
              walkthrough, and avoid surprise bills.
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-12 space-y-14">
        {/* 4 Simple Steps */}
        <section className="space-y-6">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#09090B]">
              Our Four-Step SCAM Review &amp; Honest Pricing Checklist
            </h2>
            <p className="text-sm text-[#52525B] mt-1">
              Every website review, scam check, and reader score follows the exact same four rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white border-2 border-[#09090B] p-6">
              <h5 className="text-xs text-[#DC2626] font-bold mb-2">
                01. Honest Scam Check
              </h5>
              <h3 className="font-editorial text-xl font-bold text-[#09090B] mb-3">
                We Answer “Is It a Scam?” Honestly
              </h3>
              <p className="text-sm text-[#27272A] leading-relaxed">
                Whenever a new website or app pops up online, people naturally wonder if it is safe
                to trust. We check who runs the company, test what they actually deliver, and give
                you a calm, honest answer without scare tactics.
              </p>
            </article>

            <article className="bg-white border-2 border-[#09090B] p-6">
              <h5 className="text-xs text-[#DC2626] font-bold mb-2">
                02. Real Pricing Check
              </h5>
              <h3 className="font-editorial text-xl font-bold text-[#09090B] mb-3">
                We Check the Real Price &amp; Fine Print
              </h3>
              <p className="text-sm text-[#27272A] leading-relaxed">
                Free trials and monthly plans often hide extra charges or limits. We read the
                official pricing pages word for word so you know exactly what is free, what costs
                extra, and when you might hit a limit.
              </p>
            </article>

            <article className="bg-white border-2 border-[#09090B] p-6">
              <h5 className="text-xs text-[#DC2626] font-bold mb-2">
                03. Easy Cancellation Check
              </h5>
              <h3 className="font-editorial text-xl font-bold text-[#09090B] mb-3">
                We Make Sure You Can Leave Easily
              </h3>
              <p className="text-sm text-[#27272A] leading-relaxed">
                Nobody wants to feel trapped in a subscription. On every single review, we check if
                you can cancel cleanly, take your files with you, or switch to a simpler option if
                you ever change your mind.
              </p>
            </article>

            <article className="bg-white border-2 border-[#09090B] p-6">
              <h5 className="text-xs text-[#DC2626] font-bold mb-2">
                04. Verified Reader Stories
              </h5>
              <h3 className="font-editorial text-xl font-bold text-[#09090B] mb-3">
                We Share Thousands of Real Reader Stories
              </h3>
              <p className="text-sm text-[#27272A] leading-relaxed">
                Alongside our own checks, every review includes between{' '}
                <span className="tabular-nums font-bold text-[#09090B]">
                  {stats.minFeedback.toLocaleString()} and {stats.maxFeedback.toLocaleString()}
                </span>{' '}
                reader reviews—totaling{' '}
                <span className="tabular-nums font-bold text-[#09090B]">
                  {stats.totalFeedback.toLocaleString()}
                </span>{' '}
                real experiences across all {stats.totalArticles} reviews.
              </p>
            </article>
          </div>
        </section>

        {/* ROSERAM PLANS CALLOUT */}
        <RoseramPromoBanner variant="inline" onOpenPlans={onOpenPlans} />

        {/* COMPLETE DIRECTORY TABLE */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#09090B]">
                All {reviews.length} Checked Websites &amp; Apps
              </h2>
              <h4 className="text-xs text-[#52525B] font-medium mt-1">
                Click any website below to read the full SCAM Review, watch the video walkthrough,
                and browse reader reviews.
              </h4>
            </div>
            <div className="text-xs text-[#15803D] flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>{reviews.length} Independent Reviews Ready to Read</span>
            </div>
          </div>

          <div className="bg-white border-2 border-[#09090B] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#09090B] text-white">
                  <th className="py-3 px-4 font-bold">Name</th>
                  <th className="py-3 px-4 font-bold">Category</th>
                  <th className="py-3 px-4 font-bold">Our Verdict</th>
                  <th className="py-3 px-4 font-bold text-right">Score</th>
                  <th className="py-3 px-4 font-bold text-right">Reader Reviews</th>
                  <th className="py-3 px-4 font-bold text-right">Review Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {reviews.map((r) => (
                  <tr key={r.slug} className="hover:bg-[#F4F4F5]">
                    <td className="py-3 px-4">
                      <a
                        href={r.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(r.slug);
                        }}
                        className="flex items-center gap-3 group"
                      >
                        {r.coverImage && (
                          <img
                            src={r.coverImage}
                            alt={r.coverAlt || `${r.primaryKeyword} — ${r.productName}`}
                            title={`${r.primaryKeyword} — ${r.productName} official preview`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-14 h-8 object-cover border border-[#18181B] bg-[#09090B] shrink-0 hidden sm:block"
                          />
                        )}
                        <div>
                          <div className="font-bold text-[#09090B] group-hover:text-[#DC2626] transition-colors">
                            {r.productName}
                          </div>
                          <div className="text-[11px] text-[#52525B]">
                            SCAM Review
                          </div>
                        </div>
                      </a>
                    </td>
                    <td className="py-3 px-4 text-[#27272A]">{r.category}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`font-bold ${
                          r.verdict.startsWith('Verified') ? 'text-[#15803D]' : 'text-[#DC2626]'
                        }`}
                      >
                        {getFriendlyVerdict(r.verdict)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-[#09090B] font-bold">
                      {r.scoreOutOfFive.toFixed(1)} / 5
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-[#09090B]">
                      {r.feedbackProfile.totalReviews.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <a
                        href={r.canonicalPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectArticle(r.slug);
                        }}
                        className="inline-flex items-center gap-1 font-bold text-[#DC2626] hover:text-[#09090B] transition-colors"
                      >
                        Read SCAM Review <ArrowRight className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
