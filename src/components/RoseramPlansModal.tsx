import { useEffect, useState } from 'react';
import { X, Check, ArrowRight, AlertTriangle, ExternalLink } from 'lucide-react';

export const ROSERAM_PROMO_COPY =
  'Try Roseram.com to build applications and websites in seconds, get free hosting and more (Save BIG).';

export const ROSERAM_PLANS_URL = 'https://roseram.com/plans';

interface RotatingCtaSlide {
  badge: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  topStripLabel: string;
}

export const ROSERAM_ROTATING_CTAS: RotatingCtaSlide[] = [
  {
    badge: 'Special Offer · Free Hosting Included',
    headline: ROSERAM_PROMO_COPY,
    subcopy:
      'Start free or pick a simple monthly plan starting at $5/month—no computer skills needed, cancel anytime.',
    ctaLabel: 'See Plans & Save BIG',
    topStripLabel: 'See Plans',
  },
  {
    badge: 'Stop Overpaying · Launch in Seconds',
    headline:
      'Why pay $50+/month for complicated tools? Build your website or app in seconds on Roseram.com — free hosting included.',
    subcopy:
      'Just describe what you want in plain English. Roseram builds it, hosts it free, and saves you hundreds every year.',
    ctaLabel: 'Start Free on Roseram',
    topStripLabel: 'Start Free',
  },
  {
    badge: 'No Computer Skills Needed',
    headline:
      'Turn any idea into a live website or app in 60 seconds with Roseram.com — free hosting, zero setup, Save BIG.',
    subcopy:
      'Built for moms, dads, and small business owners. Skip expensive web designers and launch today from $5/month.',
    ctaLabel: 'Build Mine in Seconds',
    topStripLabel: 'Try It Now',
  },
  {
    badge: 'No Surprise Bills · All-In-One Deal',
    headline:
      'Skip hidden hosting fees and confusing add-ons. Build, launch, and host your apps & websites free on Roseram.com.',
    subcopy:
      'One honest monthly price with zero lock-in, full ownership of your site, and one-click canceling anytime.',
    ctaLabel: 'Unlock Free Hosting',
    topStripLabel: 'Save BIG',
  },
  {
    badge: 'Readers’ #1 Easy Alternative',
    headline:
      'Tired of overpriced AI subscriptions? Try Roseram.com to create your own app or website in seconds & Save BIG.',
    subcopy:
      'Test it free ($0) right away with instant hosting built in—only upgrade when you love what you created.',
    ctaLabel: 'Claim Your Free Trial',
    topStripLabel: 'Try Free ($0)',
  },
  {
    badge: 'Fastest Way to Launch Online',
    headline:
      'Launch your family site, online shop, or side-hustle app in seconds on Roseram.com — get free hosting and more!',
    subcopy:
      'Simple plans start at $5/month—save BIG compared to paying for separate builders, hosting, and tech support.',
    ctaLabel: 'View $5/mo Plans',
    topStripLabel: 'View $5 Plans',
  },
];

interface RoseramPromoBannerProps {
  variant?: 'top-strip' | 'inline' | 'sidebar';
  onOpenPlans: () => void;
  seedOffset?: number;
}

export function RoseramPromoBanner({
  variant = 'inline',
  onOpenPlans,
  seedOffset,
}: RoseramPromoBannerProps) {
  const defaultOffset =
    seedOffset !== undefined
      ? seedOffset
      : variant === 'top-strip'
      ? 0
      : variant === 'sidebar'
      ? 2
      : 1;

  const [slideIndex, setSlideIndex] = useState(defaultOffset % ROSERAM_ROTATING_CTAS.length);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % ROSERAM_ROTATING_CTAS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = ROSERAM_ROTATING_CTAS[slideIndex];

  if (variant === 'top-strip') {
    return (
      <div
        className="bg-[#DC2626] text-white border-b-2 border-[#09090B]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <button
            type="button"
            onClick={onOpenPlans}
            className="text-xs sm:text-sm font-semibold text-white hover:underline underline-offset-4 cursor-pointer flex items-center justify-center sm:justify-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 text-[#09090B] fill-white" />
            <span>{active.headline}</span>
          </button>
          <button
            type="button"
            onClick={onOpenPlans}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-[#09090B] hover:bg-[#18181B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{active.topStripLabel}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div
        className="bg-[#09090B] text-white border-2 border-[#09090B] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="text-xs font-bold text-[#EF4444]">{active.badge}</div>
            <div className="flex items-center gap-1" aria-label="Switch offer message">
              {ROSERAM_ROTATING_CTAS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show Roseram offer ${idx + 1}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === slideIndex ? 'w-4 bg-[#EF4444]' : 'w-1.5 bg-[#3F3F46] hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="font-editorial text-lg font-bold leading-snug text-white">
            {active.headline}
          </p>
          <p className="mt-2.5 text-xs text-[#D4D4D8] leading-relaxed">{active.subcopy}</p>
          <button
            type="button"
            onClick={onOpenPlans}
            className="mt-4 w-full inline-flex items-center justify-between px-4 py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer"
          >
            <span>{active.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-[#09090B] text-white border-2 border-[#09090B] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
      <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-1.5">
            <div className="text-xs font-bold text-[#EF4444] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{active.badge}</span>
            </div>
            <div className="flex items-center gap-1" aria-label="Switch offer message">
              {ROSERAM_ROTATING_CTAS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show Roseram offer ${idx + 1}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === slideIndex ? 'w-4 bg-[#EF4444]' : 'w-1.5 bg-[#3F3F46] hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="font-editorial text-lg sm:text-xl font-bold text-white leading-snug">
            {active.headline}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[#D4D4D8]">{active.subcopy}</p>
        </div>
        <button
          type="button"
          onClick={onOpenPlans}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{active.ctaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

interface RoseramPlansModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PlanOption {
  name: string;
  price: string;
  period: string;
  highlight?: string;
  summary: string;
  perks: string[];
  featured?: boolean;
}

const PLANS: PlanOption[] = [
  {
    name: 'Plus',
    price: '$5',
    period: '/ month',
    summary: 'Great for getting started with your first personal website or simple app.',
    perks: [
      'Build websites & apps in seconds',
      'Free hosting included right away',
      'Easy step-by-step editing in plain English',
      'Cancel anytime with no hidden fees',
    ],
  },
  {
    name: 'Plus Super',
    price: '$20',
    period: '/ month',
    highlight: 'Most Popular',
    summary: 'Ideal for family projects, side hustles, and growing small businesses.',
    perks: [
      'Everything in Plus with 4× more monthly room',
      'Free fast hosting for all your websites & apps',
      'Quick updates whenever you want to change pages',
      'Save BIG compared to hiring a designer',
    ],
    featured: true,
  },
  {
    name: 'Pro',
    price: '$50',
    period: '/ month',
    summary: 'Built for busy home businesses running several websites and projects.',
    perks: [
      'High monthly allowance for bigger builds',
      'Free hosting and priority speed included',
      'Great for online shops, blogs & family brands',
      'Simple monthly billing with zero lock-in',
    ],
  },
  {
    name: 'Pro Super',
    price: '$200',
    period: '/ month',
    summary: 'Maximum room for everyday builders launching lots of sites and apps.',
    perks: [
      'Our largest monthly building allowance',
      'Free hosting across all your live projects',
      'Fastest responses for big, busy websites',
      'Full ownership of everything you create',
    ],
  },
];

export function RoseramPlansModal({ isOpen, onClose }: RoseramPlansModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#09090B]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roseram-plans-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border-2 border-[#09090B] max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b-2 border-[#09090B]">
            <div className="max-w-3xl">
              <div className="text-xs font-bold text-[#DC2626] mb-1.5">
                Roseram.com Plans · Free Hosting Included
              </div>
              <h2
                id="roseram-plans-modal-title"
                className="font-editorial text-2xl sm:text-3xl font-bold text-[#09090B] leading-snug"
              >
                {ROSERAM_PROMO_COPY}
              </h2>
              <p className="mt-2 text-sm text-[#3F3F46] leading-relaxed">
                Pick a simple plan below—no computer skills needed, free hosting included on every
                plan, and you can cancel anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close plans window"
              className="p-2 text-[#52525B] hover:text-white hover:bg-[#09090B] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Starter Strip */}
          <div className="mt-6 p-4 bg-[#F4F4F5] border border-[#D4D4D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-[#09090B]">
                Want to try it first? Start with a Free Trial ($0)
              </div>
              <p className="text-xs text-[#52525B] mt-0.5">
                Test building your first website or app in seconds before paying a penny.
              </p>
            </div>
            <a
              href={ROSERAM_PLANS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-[#09090B] bg-white border-2 border-[#09090B] hover:bg-[#09090B] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Try Free on Roseram.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Plans Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between p-5 border-2 ${
                  plan.featured
                    ? 'bg-[#09090B] text-white border-[#DC2626]'
                    : 'bg-white text-[#09090B] border-[#E4E4E7]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3
                      className={`font-editorial text-lg font-bold ${
                        plan.featured ? 'text-white' : 'text-[#09090B]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.highlight && (
                      <span className="text-[11px] font-bold text-[#EF4444]">
                        {plan.highlight}
                      </span>
                    )}
                  </div>

                  <div
                    className={`flex items-baseline gap-1 pb-3 border-b ${
                      plan.featured ? 'border-[#27272A]' : 'border-[#E4E4E7]'
                    }`}
                  >
                    <span
                      className={`font-editorial text-3xl font-bold tabular-nums ${
                        plan.featured ? 'text-white' : 'text-[#09090B]'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs ${plan.featured ? 'text-[#A1A1AA]' : 'text-[#52525B]'}`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      plan.featured ? 'text-[#D4D4D8]' : 'text-[#3F3F46]'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul
                    className={`mt-4 space-y-2 text-xs ${
                      plan.featured ? 'text-[#E4E4E7]' : 'text-[#18181B]'
                    }`}
                  >
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#EF4444]' : 'text-[#15803D]'
                          }`}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={ROSERAM_PLANS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold transition-colors ${
                    plan.featured
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'bg-[#09090B] text-white hover:bg-[#DC2626]'
                  }`}
                >
                  <span>Choose {plan.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Footer Action */}
          <div className="mt-6 pt-5 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#52525B]">
            <span>
              Every plan includes free hosting, simple step-by-step building, and cancel-anytime
              peace of mind.
            </span>
            <a
              href={ROSERAM_PLANS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#DC2626] hover:text-[#09090B] whitespace-nowrap shrink-0"
            >
              <span>Open Full Plans Page (roseram.com/plans)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
