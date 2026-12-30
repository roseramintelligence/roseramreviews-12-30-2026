import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppView, TopNav } from './components/TopNav';
import { ReviewsCatalogView } from './components/ReviewsCatalogView';
import { ArticleDetailView } from './components/ArticleDetailView';
import { SeoAnalysisView } from './components/SeoAnalysisView';
import { ReviewCompilerModal } from './components/ReviewCompilerModal';
import { RoseramPlansModal, RoseramPromoBanner } from './components/RoseramPlansModal';
import { loadAllReviews, saveCustomReview } from './data/reviews';
import { ReviewArticle } from './types/review';
import { syncPageSeoHead } from './utils/seoHead';

function resolveRouteFromPath(
  pathname: string,
  reviews: ReviewArticle[]
): { view: AppView; slug: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/reviews/scams') {
    return { view: 'scams', slug: null };
  }
  if (clean === '/how-we-check') {
    return { view: 'how-we-check', slug: null };
  }
  if (clean.startsWith('/reviews/scams/')) {
    const slug = clean.slice('/reviews/scams/'.length);
    if (reviews.some((r) => r.slug === slug)) {
      return { view: 'article', slug };
    }
  }
  if (clean.startsWith('/reviews/') && clean !== '/reviews') {
    const slug = clean.slice('/reviews/'.length);
    if (reviews.some((r) => r.slug === slug)) {
      return { view: 'article', slug };
    }
  }
  return { view: 'reviews', slug: null };
}

export default function App() {
  const [reviews, setReviews] = useState<ReviewArticle[]>(() => loadAllReviews());
  const initialRoute = useMemo(
    () => resolveRouteFromPath(window.location.pathname, loadAllReviews()),
    []
  );
  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialRoute.slug);
  const [compilerOpen, setCompilerOpen] = useState(false);
  const [plansModalOpen, setPlansModalOpen] = useState(false);

  const pushPath = useCallback((path: string) => {
    try {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
    } catch {
      // Sandboxed iframe history fallback ignored
    }
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPath(window.location.pathname, reviews);
      setActiveView(next.view);
      setSelectedSlug(next.slug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [reviews]);

  // Keep full <head> SEO metadata aligned with non-article views
  useEffect(() => {
    if (activeView === 'reviews') {
      syncPageSeoHead({
        title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
        description:
          'Is Cursor AI, Devin AI, Sintra AI, Motion AI, or ChatGPT Plus a scam? Read 108 honest SCAM Reviews for top AI tools and agentic coding apps with video walkthroughs and reader reviews.',
        keywords: [
          'SCAM Review',
          'AI tools scam review',
          'agentic coding scam check',
          'is Cursor AI a scam',
          'is Devin AI a scam',
          'is Sintra AI a scam',
          'is Motion AI a scam',
          'is 11x AI a scam',
          'is it a scam',
        ],
        canonicalPath: '/reviews',
        ogType: 'website',
      });
    } else if (activeView === 'scams') {
      syncPageSeoHead({
        title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
        description:
          'Check if an AI tool, agentic coding assistant, or website is a scam before you pay. Read clear price checks, watch real video walkthroughs, and browse reader reviews.',
        keywords: [
          'is it a scam',
          'SCAM Review',
          'AI scam check',
          'agentic coding scam review',
          'Cursor AI scam',
          'Devin AI scam',
          'Replit Agent scam',
          'hidden fees check',
        ],
        canonicalPath: '/reviews/scams',
        ogType: 'website',
      });
    } else if (activeView === 'how-we-check') {
      syncPageSeoHead({
        title: 'How We Check Every Website & App | SCAM Review',
        description:
          'Learn how SCAM Review checks online apps and websites for real pricing, hidden fees, easy cancellation, and genuine reader feedback before you sign up.',
        keywords: [
          'how we check scams',
          'SCAM Review guide',
          'honest website review process',
          'check if a website is legit',
        ],
        canonicalPath: '/how-we-check',
        ogType: 'website',
      });
    }
  }, [activeView]);

  const handleNavigate = useCallback(
    (view: Exclude<AppView, 'article'>) => {
      setActiveView(view);
      setSelectedSlug(null);
      const pathMap: Record<Exclude<AppView, 'article'>, string> = {
        reviews: '/reviews',
        scams: '/reviews/scams',
        'how-we-check': '/how-we-check',
      };
      pushPath(pathMap[view]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath]
  );

  const handleSelectArticle = useCallback(
    (slug: string) => {
      const found = reviews.find((r) => r.slug === slug);
      if (!found) return;
      setSelectedSlug(found.slug);
      setActiveView('article');
      pushPath(found.canonicalPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [reviews, pushPath]
  );

  const handleCompiledReview = useCallback(
    (article: ReviewArticle) => {
      const updated = saveCustomReview(article);
      setReviews(updated);
      setSelectedSlug(article.slug);
      setActiveView('article');
      pushPath(article.canonicalPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath]
  );

  const activeArticle = useMemo(
    () => (selectedSlug ? reviews.find((r) => r.slug === selectedSlug) || null : null),
    [reviews, selectedSlug]
  );

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    return reviews.filter((r) => r.slug !== activeArticle.slug);
  }, [reviews, activeArticle]);

  const openPlansModal = useCallback(() => setPlansModalOpen(true), []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#09090B]">
      <TopNav
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenCompiler={() => setCompilerOpen(true)}
      />

      {/* Global Promo Banner Included on Every Page */}
      <RoseramPromoBanner variant="top-strip" seedOffset={0} onOpenPlans={openPlansModal} />

      <div className="flex-1">
        {(activeView === 'reviews' || activeView === 'scams') && (
          <ReviewsCatalogView
            mode={activeView}
            reviews={reviews}
            onSelectArticle={handleSelectArticle}
            onNavigateView={handleNavigate}
            onOpenPlans={openPlansModal}
          />
        )}

        {activeView === 'article' && activeArticle && (
          <ArticleDetailView
            article={activeArticle}
            relatedArticles={relatedArticles}
            onBack={() =>
              handleNavigate(activeArticle.track === 'scams' ? 'scams' : 'reviews')
            }
            onSelectArticle={handleSelectArticle}
            onOpenPlans={openPlansModal}
          />
        )}

        {activeView === 'how-we-check' && (
          <SeoAnalysisView
            reviews={reviews}
            onSelectArticle={handleSelectArticle}
            onOpenPlans={openPlansModal}
          />
        )}
      </div>

      {/* Global Pre-Footer Roseram Promo Banner */}
      <div className="max-w-7xl w-full mx-auto px-6 mt-12">
        <RoseramPromoBanner variant="inline" seedOffset={4} onOpenPlans={openPlansModal} />
      </div>

      {/* Bold Jet-Black & Red Footer */}
      <footer className="bg-[#09090B] text-[#A1A1AA] border-t-2 border-[#DC2626] mt-14">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs">
          <div className="space-y-1">
            <div className="font-editorial text-base font-bold text-white">
              <span className="text-[#EF4444]">SCAM</span> Review
            </div>
            <p className="text-[#A1A1AA]">
              Honest, easy-to-read reviews and scam checks to help families and everyday shoppers
              avoid surprise bills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('reviews')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              All Reviews
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('scams')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Scam Checks
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('how-we-check')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              How We Check
            </button>
            <button
              type="button"
              onClick={openPlansModal}
              className="font-bold text-[#EF4444] hover:text-white transition-colors cursor-pointer"
            >
              Roseram Plans (Save BIG)
            </button>
          </div>
        </div>
      </footer>

      <ReviewCompilerModal
        isOpen={compilerOpen}
        onClose={() => setCompilerOpen(false)}
        onCompiled={handleCompiledReview}
      />

      <RoseramPlansModal
        isOpen={plansModalOpen}
        onClose={() => setPlansModalOpen(false)}
      />
    </div>
  );
}
