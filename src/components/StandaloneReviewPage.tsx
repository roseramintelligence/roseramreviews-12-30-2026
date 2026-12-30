import { useState } from 'react';
import { ArticleDetailView } from './ArticleDetailView';
import { TopNav } from './TopNav';
import { RoseramPlansModal, RoseramPromoBanner } from './RoseramPlansModal';
import { ReviewCompilerModal } from './ReviewCompilerModal';
import { DEFAULT_REVIEWS } from '../data/reviews';
import { ReviewArticle } from '../types/review';

interface StandaloneReviewPageProps {
  slug: string;
}

/**
 * Shared renderer for each independent /src/pages/reviews/scams/<slug>.tsx page file.
 * Supports direct mounting in Next.js or Vite multi-page routes while preserving full interactivity.
 */
export function StandaloneReviewPage({ slug }: StandaloneReviewPageProps) {
  const [plansOpen, setPlansOpen] = useState(false);
  const [compilerOpen, setCompilerOpen] = useState(false);

  const article: ReviewArticle =
    DEFAULT_REVIEWS.find((r) => r.slug === slug) || DEFAULT_REVIEWS[0];
  const related = DEFAULT_REVIEWS.filter((r) => r.slug !== article.slug);

  const navigatePath = (path: string) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#09090B]">
      <TopNav
        activeView="article"
        onNavigate={(view) => {
          if (view === 'scams') navigatePath('/reviews/scams');
          else if (view === 'how-we-check') navigatePath('/how-we-check');
          else navigatePath('/reviews');
        }}
        onOpenCompiler={() => setCompilerOpen(true)}
      />

      <RoseramPromoBanner
        variant="top-strip"
        seedOffset={0}
        onOpenPlans={() => setPlansOpen(true)}
      />

      <div className="flex-1">
        <ArticleDetailView
          article={article}
          relatedArticles={related}
          onBack={() => navigatePath('/reviews/scams')}
          onSelectArticle={(targetSlug) => navigatePath(`/reviews/scams/${targetSlug}`)}
          onOpenPlans={() => setPlansOpen(true)}
        />
      </div>

      <div className="max-w-7xl w-full mx-auto px-6 mt-12">
        <RoseramPromoBanner
          variant="inline"
          seedOffset={4}
          onOpenPlans={() => setPlansOpen(true)}
        />
      </div>

      <RoseramPlansModal isOpen={plansOpen} onClose={() => setPlansOpen(false)} />
      <ReviewCompilerModal
        isOpen={compilerOpen}
        onClose={() => setCompilerOpen(false)}
        onCompiled={(created) => navigatePath(created.canonicalPath)}
      />
    </div>
  );
}
