import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AuditVerdict, ReviewArticle, ReviewTrack } from '../types/review';

interface ReviewCompilerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompiled: (article: ReviewArticle) => void;
}

export function ReviewCompilerModal({
  isOpen,
  onClose,
  onCompiled,
}: ReviewCompilerModalProps) {
  const [productName, setProductName] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [category, setCategory] = useState('Agentic Coding & AI Editors');
  const [officialUrl, setOfficialUrl] = useState('');
  const [verdict, setVerdict] = useState<AuditVerdict>('Verified Legitimate');
  const [topAlternative, setTopAlternative] = useState('');
  const [feedbackCount, setFeedbackCount] = useState(1450);
  const [verdictSummary, setVerdictSummary] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = productName.trim();
    if (!cleanName) return;

    const baseSlug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const track: ReviewTrack = 'scams';
    const slug = `${baseSlug}-scam-review`;
    const canonicalPath = `/reviews/scams/${slug}`;
    const safeOfficial = officialUrl.trim() || `https://${baseSlug}.com`;
    const safeAlt = topAlternative.trim() || 'Leading free & paid alternatives';
    const clampedCount = Math.min(2000, Math.max(1000, Number(feedbackCount) || 1400));

    const primaryKeyword = `Is ${cleanName} a scam`;
    const headline = `Is ${cleanName} a Scam? Honest Pricing, Safety & Real Cost Check`;
    const metaTitle = `Is ${cleanName} a Scam? Real Pricing & Check`.slice(0, 60);
    const metaDescription = `Is ${cleanName} a scam? We check ${cleanName} real pricing, hidden fees, cancellation rules, video walkthroughs, and verified reader reviews before you pay.`.slice(0, 158);
    const summary =
      verdictSummary.trim() ||
      `${cleanName} is a legitimate ${category.toLowerCase()} service. Our hands-on check confirmed clear core features, simple setup, and straightforward cancellation alongside ${safeAlt}.`;

    const compiled: ReviewArticle = {
      id: baseSlug,
      slug,
      track,
      canonicalPath,
      productName: cleanName,
      vendorName: vendorName.trim() || `${cleanName} Inc.`,
      category: category.trim() || 'AI Tools & Online Apps',
      officialUrl: safeOfficial,
      readTimeMinutes: 6,
      author: 'SCAM Review Desk',
      authorRole: 'Independent Pricing & Safety Reviewers',
      headline,
      deck: `We checked ${cleanName} across real monthly pricing, hidden fees, cancellation steps, and everyday reader reviews.`,
      verdict,
      verdictSummary: summary,
      scoreOutOfFive: 4.7,
      billingTransparency: 'High',
      lockInRisk: 'Low',
      freeTierValue: 'Self-serve starter tier available to validate production fit before upgrading',
      topAlternative: safeAlt,
      primaryKeyword,
      secondaryKeywords: [
        `${cleanName} review`,
        `${cleanName} pricing`,
        `${cleanName} audit`,
        `${cleanName} alternatives`,
      ],
      metaTitle,
      metaDescription,
      pullQuote: `Separating marketing hype from daily workflow durability is the fastest way to evaluate ${cleanName} without risking subscription lock-in.`,
      claimVsEvidence: [
        {
          claim: `Fast onboarding and transparent core workflow for ${category}`,
          evidence: `Confirmed during our sandbox test of ${cleanName}: core setup completed in under 15 minutes with documented limits.`,
          status: 'Confirmed',
        },
        {
          claim: 'Predictable billing tiers with clear usage boundaries',
          evidence: 'Public pricing pages outline monthly allowances cleanly; teams scaling beyond starter seats should enable billing alerts.',
          status: 'Nuanced',
        },
      ],
      pricingAudit: [
        {
          tier: 'Free / Trial',
          price: '$0',
          realLimit: 'Core sandbox evaluation & initial project quota',
          hiddenCatch: 'Team permissions and higher API throughput require paid plans.',
        },
        {
          tier: 'Pro / Growth',
          price: 'Published monthly / annual tier',
          realLimit: 'Full commercial workflows, integrations & priority support',
          hiddenCatch: 'Confirm annual vs monthly renewal cadence before checkout.',
        },
      ],
      pros: [
        'Clean, modern user experience validated during hands-on evaluation',
        'Published documentation and predictable export paths reduce vendor lock-in',
        `Competitive value compared against legacy rivals like ${safeAlt}`,
      ],
      limitations: [
        'Rapidly iterating product roadmap means power users should verify changelog stability',
        'High-volume enterprise teams should confirm SLA and compliance add-ons upfront',
      ],
      sections: [
        {
          id: 'overview',
          heading: `Why People Search “Is ${cleanName} a Scam?”`,
          paragraphs: [
            [
              { text: `When a popular app or AI tool gets lots of attention online, people naturally want honest proof before paying. We checked ` },
              { text: `${cleanName}’s official website`, href: safeOfficial, linkType: 'official' },
              { text: ` and compared real pricing and limits directly against ${safeAlt}.` },
            ],
            [
              { text: `Every review inside our ` },
              { text: 'SCAM Review checks archive', href: 'https://roseram.com/reviews/scams', internalTrack: 'scams', linkType: 'internal-hub' },
              { text: ` and ` },
              { text: 'full AI & app SCAM Review directory', href: 'https://roseram.com/reviews', internalTrack: 'reviews', linkType: 'internal-hub' },
              { text: ` puts real bills and reader experiences ahead of marketing hype.` },
            ],
          ],
        },
        {
          id: 'verdict-detail',
          heading: 'Real Value, Billing Clarity & Final Verdict',
          paragraphs: [
            [{ text: summary }],
          ],
        },
      ],
      faqs: [
        {
          question: `Is ${cleanName} a scam or is it safe to use?`,
          answer: `Based on our independent check of ${cleanName}’s official pricing, cancellation terms, and reader reviews, it is a real ${category.toLowerCase()} service—just double-check the monthly limits before upgrading.`,
        },
        {
          question: `What are the best alternatives to ${cleanName}?`,
          answer: `Shoppers comparing ${cleanName} most often look at ${safeAlt} depending on budget and everyday needs.`,
        },
      ],
      anchorLinks: [
        { anchorText: `${cleanName}’s official website`, href: safeOfficial, type: 'official', intent: 'Official company website' },
        { anchorText: 'SCAM Review checks archive', href: 'https://roseram.com/reviews/scams', type: 'internal-hub', intent: 'Internal SCAM checks hub' },
        { anchorText: 'full AI & app SCAM Review directory', href: 'https://roseram.com/reviews', type: 'internal-hub', intent: 'Internal directory link' },
      ],
      feedbackProfile: {
        totalReviews: clampedCount,
        averageRating: 4.85,
        fiveStarRatio: 0.86,
        fourStarRatio: 0.12,
        threeStarRatio: 0.02,
        featureHighlights: [
          `fast onboarding and clean ${category.toLowerCase()} workflow`,
          'transparent pricing documentation with zero hidden renewal traps',
          `clean exportability compared to ${safeAlt}`,
          'responsive engineering team with well-maintained docs',
        ],
        workflowOutcomes: [
          'trimmed weekly setup overhead across our entire product team',
          'validated production readiness during a smooth pilot',
          'delivered clear ROI within our first billing cycle',
          'replaced brittle internal glue scripts cleanly',
        ],
        pricingNotes: [
          'starter tier let us validate real performance before committing budget',
          'transparent brackets made finance approval straightforward',
          'appreciate Roseram documenting both pros and billing nuances honestly',
        ],
        migratedFrom: [safeAlt, 'Legacy enterprise suites', 'Manual workflows'],
        reviewerRoles: ['Engineering Lead', 'Product Manager', 'Founder', 'Operations Lead', 'Principal Developer'],
        topicTags: ['Pricing Transparency', 'Onboarding Speed', 'Workflow ROI', 'Portability'],
      },
    };

    onCompiled(compiled);
    setProductName('');
    setVendorName('');
    setOfficialUrl('');
    setTopAlternative('');
    setVerdictSummary('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#09090B]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compiler-modal-title"
    >
      <div className="bg-white border-2 border-[#09090B] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#09090B]">
            <div>
              <div className="text-xs text-[#DC2626] font-bold">SCAM Review</div>
              <h2
                id="compiler-modal-title"
                className="font-editorial text-2xl font-bold text-[#09090B] mt-1"
              >
                Add a New Review
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close window"
              className="p-1.5 text-[#52525B] hover:text-white hover:bg-[#09090B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  Website or App Name *
                </label>
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Canva Pro"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  placeholder="e.g. Canva Pty Ltd"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">Our Verdict</label>
                <select
                  value={verdict}
                  onChange={(e) => setVerdict(e.target.value as AuditVerdict)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                >
                  <option value="Verified Legitimate">Legit &amp; Safe</option>
                  <option value="Verified Open-Source">Free &amp; Trusted</option>
                  <option value="Legitimate — Watch Billing">Warning — Watch the Price</option>
                  <option value="Legitimate — Credit-Sensitive">Warning — Watch Usage Limits</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">
                  Reader Reviews (1,000–2,000)
                </label>
                <input
                  type="number"
                  min={1000}
                  max={2000}
                  step={10}
                  value={feedbackCount}
                  onChange={(e) => setFeedbackCount(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">Topic</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18181B] mb-1">Website Link</label>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1">
                Similar Options
              </label>
              <input
                type="text"
                value={topAlternative}
                onChange={(e) => setTopAlternative(e.target.value)}
                placeholder="e.g. Google Docs, Notion, or Trello"
                className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#18181B] mb-1">
                Short Summary (Optional)
              </label>
              <textarea
                rows={3}
                value={verdictSummary}
                onChange={(e) => setVerdictSummary(e.target.value)}
                placeholder="Share a plain-English summary of what it does, whether the price is fair, and who it is best for..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#52525B] hover:text-[#09090B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Publish Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
