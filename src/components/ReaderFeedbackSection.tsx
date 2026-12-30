import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Star,
  ThumbsUp,
  ThumbsDown,
  ChevronLeft,
  ChevronRight,
  Check,
  MessageSquare,
  MessageSquarePlus,
  Send,
} from 'lucide-react';
import { ReaderFeedbackEntry, ReviewArticle } from '../types/review';
import {
  computeFeedbackSummary,
  getFeedbackDatasetForReview,
  saveUserSubmittedFeedback,
} from '../data/feedbackGenerator';

interface ReaderFeedbackSectionProps {
  article: ReviewArticle;
}

interface ReviewCommentItem {
  id: string;
  authorName: string;
  body: string;
  parentReviewId?: string;
  upvotes: number;
  downvotes: number;
}

interface VoteState {
  productVote: 'up' | 'down' | null;
  entryVotes: Record<string, 'up' | 'down'>;
  commentVotes: Record<string, 'up' | 'down'>;
}

const PAGE_SIZE = 8;
const VOTE_STORAGE_PREFIX = 'roseram_votes_v1_';
const COMMENT_STORAGE_PREFIX = 'roseram_comments_v1_';

const STAR_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: '1 Star — Terrible / Stay Away',
  2: '2 Stars — Not Worth the Price',
  3: '3 Stars — Okay, Mixed Feelings',
  4: '4 Stars — Good & Mostly Fair',
  5: '5 Stars — Great & Honest Value',
};

function loadVotes(slug: string): VoteState {
  try {
    const raw = localStorage.getItem(VOTE_STORAGE_PREFIX + slug);
    if (!raw) return { productVote: null, entryVotes: {}, commentVotes: {} };
    const parsed = JSON.parse(raw) as Partial<VoteState>;
    return {
      productVote: parsed.productVote === 'up' || parsed.productVote === 'down' ? parsed.productVote : null,
      entryVotes: parsed.entryVotes || {},
      commentVotes: parsed.commentVotes || {},
    };
  } catch {
    return { productVote: null, entryVotes: {}, commentVotes: {} };
  }
}

function saveVotes(slug: string, state: VoteState) {
  try {
    localStorage.setItem(VOTE_STORAGE_PREFIX + slug, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function loadComments(slug: string): ReviewCommentItem[] {
  try {
    const raw = localStorage.getItem(COMMENT_STORAGE_PREFIX + slug);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ReviewCommentItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveComments(slug: string, comments: ReviewCommentItem[]) {
  try {
    localStorage.setItem(COMMENT_STORAGE_PREFIX + slug, JSON.stringify(comments));
  } catch {
    // Ignore storage quota errors
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ReaderFeedbackSection({ article }: ReaderFeedbackSectionProps) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState<'all' | 5 | 4 | 3 | 2 | 1>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'helpful' | 'rating' | 'verified'>('helpful');
  const [page, setPage] = useState(1);

  const [votes, setVotes] = useState<VoteState>(() => loadVotes(article.slug));
  const [comments, setComments] = useState<ReviewCommentItem[]>(() => loadComments(article.slug));

  // Form mode: Write a Full Review OR Add a Quick Comment
  const [formTab, setFormTab] = useState<'review' | 'comment'>('review');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  // Full Review fields
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [headline, setHeadline] = useState('');
  const [body, setBody] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(
    article.feedbackProfile.topicTags[0] || 'Pricing Value'
  );

  // Quick Standalone Comment fields
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');

  // Inline reply state on individual reader reviews
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyText, setReplyText] = useState('');

  // Sync per-article state on slug change
  useEffect(() => {
    setSelectedTopic(article.feedbackProfile.topicTags[0] || 'Pricing Value');
    setTopicFilter('all');
    setRatingFilter('all');
    setSearchQuery('');
    setPage(1);
    setSubmittedNotice(null);
    setReplyingToId(null);
    setVotes(loadVotes(article.slug));
    setComments(loadComments(article.slug));
  }, [article.slug, article.feedbackProfile.topicTags]);

  const allEntries = useMemo(() => {
    void refreshTick;
    return getFeedbackDatasetForReview(article);
  }, [article, refreshTick]);

  const summary = useMemo(() => computeFeedbackSummary(allEntries), [allEntries]);

  // Baseline product recommendation votes derived deterministically from summary
  const baseRecommendUp = Math.max(120, Math.round(summary.total * 0.89));
  const baseRecommendDown = Math.max(14, Math.round(summary.total * 0.11));
  const productUpCount = baseRecommendUp + (votes.productVote === 'up' ? 1 : 0);
  const productDownCount = baseRecommendDown + (votes.productVote === 'down' ? 1 : 0);
  const totalProductVotes = productUpCount + productDownCount;
  const recommendPct =
    totalProductVotes > 0 ? Math.round((productUpCount / totalProductVotes) * 100) : 0;

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allEntries.filter((entry) => {
      if (ratingFilter !== 'all' && entry.rating !== ratingFilter) return false;
      if (topicFilter !== 'all' && entry.topicTag !== topicFilter) return false;
      if (q) {
        const hay = `${entry.authorName} ${entry.authorRole} ${entry.headline} ${entry.body} ${entry.topicTag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      const aUser = a.isUserSubmitted ? 1 : 0;
      const bUser = b.isUserSubmitted ? 1 : 0;
      if (aUser !== bUser) return bUser - aUser;

      if (sortBy === 'helpful') {
        return b.helpfulCount - a.helpfulCount;
      }
      if (sortBy === 'verified') {
        return (
          Number(b.verifiedReader) - Number(a.verifiedReader) ||
          b.helpfulCount - a.helpfulCount
        );
      }
      return b.rating - a.rating || b.helpfulCount - a.helpfulCount;
    });
    return sorted;
  }, [allEntries, searchQuery, ratingFilter, topicFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageEntries = filteredEntries.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const standaloneComments = useMemo(
    () => comments.filter((c) => !c.parentReviewId),
    [comments]
  );

  const updateVotes = (updater: (prev: VoteState) => VoteState) => {
    setVotes((prev) => {
      const next = updater(prev);
      saveVotes(article.slug, next);
      return next;
    });
  };

  const handleProductVote = (dir: 'up' | 'down') => {
    updateVotes((prev) => ({
      ...prev,
      productVote: prev.productVote === dir ? null : dir,
    }));
  };

  const handleEntryVote = (entryId: string, dir: 'up' | 'down') => {
    updateVotes((prev) => {
      const nextMap = { ...prev.entryVotes };
      if (nextMap[entryId] === dir) {
        delete nextMap[entryId];
      } else {
        nextMap[entryId] = dir;
      }
      return { ...prev, entryVotes: nextMap };
    });
  };

  const handleCommentVote = (commentId: string, dir: 'up' | 'down') => {
    updateVotes((prev) => {
      const nextMap = { ...prev.commentVotes };
      if (nextMap[commentId] === dir) {
        delete nextMap[commentId];
      } else {
        nextMap[commentId] = dir;
      }
      return { ...prev, commentVotes: nextMap };
    });
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !headline.trim() || !body.trim()) return;

    const newEntry: ReaderFeedbackEntry = {
      id: `${article.id}-user-${Date.now()}`,
      reviewSlug: article.slug,
      authorName: authorName.trim(),
      authorRole: authorRole.trim() || 'Everyday Reader',
      companySize: 'Reader Review',
      rating,
      headline: headline.trim(),
      body: body.trim(),
      topicTag: selectedTopic,
      verifiedReader: true,
      helpfulCount: 1,
      sourceChannel: 'Roseram Reader',
      isUserSubmitted: true,
    };

    saveUserSubmittedFeedback(article.slug, newEntry);
    setRefreshTick((t) => t + 1);
    setAuthorName('');
    setAuthorRole('');
    setHeadline('');
    setBody('');
    setRating(5);
    setRatingFilter('all');
    setTopicFilter('all');
    setSearchQuery('');
    setPage(1);
    setSubmittedNotice(`Thank you! Your ${article.productName} review is live at the top of the list.`);
    setTimeout(() => setSubmittedNotice(null), 6000);
  };

  const handleSubmitStandaloneComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentBody.trim()) return;

    const nextComment: ReviewCommentItem = {
      id: `${article.id}-comment-${Date.now()}`,
      authorName: commentAuthor.trim(),
      body: commentBody.trim(),
      upvotes: 1,
      downvotes: 0,
    };

    const nextList = [nextComment, ...comments];
    setComments(nextList);
    saveComments(article.slug, nextList);
    setCommentAuthor('');
    setCommentBody('');
    setSubmittedNotice(`Your comment on ${article.productName} has been posted below.`);
    setTimeout(() => setSubmittedNotice(null), 6000);
  };

  const handleSubmitReply = (e: React.FormEvent, parentReviewId: string) => {
    e.preventDefault();
    if (!replyAuthor.trim() || !replyText.trim()) return;

    const nextReply: ReviewCommentItem = {
      id: `${article.id}-reply-${Date.now()}`,
      authorName: replyAuthor.trim(),
      body: replyText.trim(),
      parentReviewId,
      upvotes: 1,
      downvotes: 0,
    };

    const nextList = [...comments, nextReply];
    setComments(nextList);
    saveComments(article.slug, nextList);
    setReplyAuthor('');
    setReplyText('');
    setReplyingToId(null);
  };

  const visibleStars: Array<5 | 4 | 3 | 2 | 1> =
    summary.counts[1] > 0 || summary.counts[2] > 0 ? [5, 4, 3, 2, 1] : [5, 4, 3];

  const activeStarValue = hoverRating ?? rating;

  return (
    <section
      id="community-reviews"
      className="mt-16 pt-12 border-t-2 border-[#09090B] scroll-mt-24"
      aria-labelledby="reader-feedback-heading"
    >
      {/* Keep legacy #reader-feedback anchor working seamlessly */}
      <div id="reader-feedback" className="scroll-mt-24" />

      {/* Header Row — Roseram Community Reviews Style */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
        <div>
          <div className="text-xs font-bold text-[#DC2626] mb-1.5">
            Customer Feedback &amp; Reader Comments · {summary.total.toLocaleString()} Reviews
          </div>
          <h2
            id="reader-feedback-heading"
            className="font-editorial text-2xl sm:text-3xl font-bold text-[#09090B]"
          >
            Community Reviews &amp; Comments for {article.productName}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <div className="font-editorial text-2xl font-bold text-[#09090B] tabular-nums leading-none">
              {summary.average.toFixed(2)} <span className="text-xs font-sans font-normal text-[#52525B]">/ 5.0</span>
            </div>
            <div className="text-[11px] text-[#52525B] mt-1 tabular-nums">
              {summary.total.toLocaleString()} reader ratings
            </div>
          </div>
          <a
            href="#write-review"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Write a Review</span>
          </a>
        </div>
      </div>

      {/* ROSERAM VOTE BAR: Would you recommend trying [Product]? (Thumbs Up / Thumbs Down) */}
      <div className="mt-6 p-5 bg-[#F4F4F5] border-2 border-[#09090B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <strong className="block font-editorial text-base sm:text-lg font-bold text-[#09090B]">
            Would you recommend trying {article.productName}?
          </strong>
          <span className="block text-xs text-[#52525B] mt-0.5">
            Cast your thumbs up or thumbs down vote—change it whenever you like.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleProductVote('up')}
            aria-label={`Recommend trying ${article.productName}`}
            aria-pressed={votes.productVote === 'up'}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border-2 transition-colors cursor-pointer tabular-nums ${
              votes.productVote === 'up'
                ? 'bg-[#15803D] text-white border-[#15803D]'
                : 'bg-white text-[#09090B] border-[#09090B] hover:border-[#15803D] hover:text-[#15803D]'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{productUpCount.toLocaleString()}</span>
          </button>

          <button
            type="button"
            onClick={() => handleProductVote('down')}
            aria-label={`Do not recommend trying ${article.productName}`}
            aria-pressed={votes.productVote === 'down'}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border-2 transition-colors cursor-pointer tabular-nums ${
              votes.productVote === 'down'
                ? 'bg-[#DC2626] text-white border-[#DC2626]'
                : 'bg-white text-[#09090B] border-[#09090B] hover:border-[#DC2626] hover:text-[#DC2626]'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
            <span>{productDownCount.toLocaleString()}</span>
          </button>

          <b className="text-xs font-bold text-[#09090B] pl-1 tabular-nums">
            {recommendPct}% recommend ({totalProductVotes.toLocaleString()} votes)
          </b>
        </div>
      </div>

      {/* Rating Breakdown Strip */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-7 border-b border-[#E4E4E7]">
        <div className="md:col-span-4 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-[#DC2626]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <div className="mt-2 text-sm font-bold text-[#09090B] tabular-nums">
            {summary.average.toFixed(2)} out of 5.00 average
          </div>
          <div className="mt-1 text-xs text-[#52525B] tabular-nums">
            {summary.verifiedCount.toLocaleString()} verified reader stories ·{' '}
            {standaloneComments.length + comments.length} community comments
          </div>
        </div>

        <div className="md:col-span-8 space-y-2 flex flex-col justify-center">
          {visibleStars.map((star) => {
            const count = summary.counts[star];
            const pct = summary.total > 0 ? Math.round((count / summary.total) * 100) : 0;
            return (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setRatingFilter((prev) => (prev === star ? 'all' : star));
                  setPage(1);
                }}
                className={`w-full flex items-center gap-3 text-left group cursor-pointer py-0.5 ${
                  ratingFilter === star ? 'opacity-100' : 'opacity-90 hover:opacity-100'
                }`}
              >
                <span className="w-16 text-xs font-semibold text-[#09090B] tabular-nums shrink-0">
                  {star} {star === 1 ? 'Star' : 'Stars'}
                </span>
                <div className="flex-1 h-2 bg-[#E4E4E7] overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      ratingFilter === star ? 'bg-[#DC2626]' : 'bg-[#09090B] group-hover:bg-[#DC2626]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-24 text-right text-xs text-[#52525B] tabular-nums shrink-0">
                  {count.toLocaleString()} ({pct}%)
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* WRITE YOUR OWN REVIEW + ADD A COMMENT CARD (ALWAYS OPEN, ROSERAM #write-review STYLE) */}
      <div
        id="write-review"
        className="mt-8 scroll-mt-28 bg-white border-2 border-[#09090B] overflow-hidden"
      >
        <div id="write-your-review" className="scroll-mt-28" />
        <div aria-hidden="true" className="h-1.5 w-full caution-stripe" />

        <div className="bg-[#09090B] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-[#EF4444]">Share Your Experience</p>
            <h3 className="font-editorial text-xl font-bold text-white mt-0.5">
              Review or Comment on {article.productName}
            </h3>
          </div>

          {/* Toggle between Full Star Review & Quick Comment */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#18181B] border border-[#27272A] shrink-0">
            <button
              type="button"
              onClick={() => setFormTab('review')}
              className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                formTab === 'review'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              Write a Review
            </button>
            <button
              type="button"
              onClick={() => setFormTab('comment')}
              className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                formTab === 'comment'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-[#D4D4D8] hover:text-white'
              }`}
            >
              Add a Comment
            </button>
          </div>
        </div>

        <div className="p-6 bg-[#F4F4F5]">
          {submittedNotice && (
            <div className="mb-5 p-4 border-2 border-[#15803D] bg-[#F0FDF4] text-sm text-[#14532D] font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>{submittedNotice}</span>
            </div>
          )}

          {formTab === 'review' ? (
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              <p className="text-xs text-[#3F3F46] leading-relaxed">
                Describe your own experience with {article.productName}, including what worked,
                whether the price was fair, and anything other families should watch out for.
              </p>

              {/* Clickable 1-5 Star Rating Radiogroup */}
              <div>
                <label className="block text-xs font-bold text-[#09090B] mb-2">
                  Your Star Rating *
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    role="radiogroup"
                    aria-label="Rating"
                    className="inline-flex items-center gap-1 bg-white border border-[#18181B] px-3 py-1.5"
                    onMouseLeave={() => setHoverRating(null)}
                  >
                    {([1, 2, 3, 4, 5] as const).map((starValue) => {
                      const filled = starValue <= activeStarValue;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          role="radio"
                          aria-checked={rating === starValue}
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                          className="p-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              filled
                                ? 'text-[#DC2626] fill-[#DC2626]'
                                : 'text-[#A1A1AA] fill-transparent'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-bold text-[#09090B]">
                    {STAR_LABELS[activeStarValue as 1 | 2 | 3 | 4 | 5]}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="review-author-name"
                    className="block text-xs font-bold text-[#09090B] mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-author-name"
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Sarah M."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-author-role"
                    className="block text-xs font-bold text-[#09090B] mb-1"
                  >
                    About You (Optional)
                  </label>
                  <input
                    id="review-author-role"
                    type="text"
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                    placeholder="e.g. Stay-at-Home Parent / Shop Owner"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-topic-select"
                    className="block text-xs font-bold text-[#09090B] mb-1"
                  >
                    Topic
                  </label>
                  <select
                    id="review-topic-select"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] focus:border-[#DC2626] focus:outline-none cursor-pointer"
                  >
                    {article.feedbackProfile.topicTags.map((tag) => (
                      <option key={tag} value={tag}>
                        {tag}
                      </option>
                    ))}
                    <option value="Billing & Cancellation">Billing &amp; Cancellation</option>
                    <option value="Scam Warning">Scam Warning</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-headline-input"
                  className="block text-xs font-bold text-[#09090B] mb-1"
                >
                  Short Title *
                </label>
                <input
                  id="review-headline-input"
                  type="text"
                  required
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder={`My honest experience with ${article.productName}`}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-body-input"
                  className="block text-xs font-bold text-[#09090B] mb-1"
                >
                  Your Review *
                </label>
                <textarea
                  id="review-body-input"
                  required
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={`Did ${article.productName} work as promised? Any hidden fees or surprises?`}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#52525B]">
                  Posts immediately under {article.productName} — no sign-up required.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors cursor-pointer shrink-0"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Post My Review</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmitStandaloneComment} className="space-y-4">
              <p className="text-xs text-[#3F3F46] leading-relaxed">
                Have a quick question, billing tip, or warning about {article.productName}? Leave a
                short comment for other readers below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="comment-author-name"
                    className="block text-xs font-bold text-[#09090B] mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="comment-author-name"
                    type="text"
                    required
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    placeholder="e.g. David R."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="comment-body-input"
                    className="block text-xs font-bold text-[#09090B] mb-1"
                  >
                    Your Comment *
                  </label>
                  <input
                    id="comment-body-input"
                    type="text"
                    required
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder={`Ask a question or share a quick note about ${article.productName}...`}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#18181B] text-[#09090B] placeholder:text-[#71717A] focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#09090B] hover:bg-[#DC2626] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Comment</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* READER COMMENTS THREAD (Shows Immediately When Users Post Quick Comments) */}
      {standaloneComments.length > 0 && (
        <div className="mt-8 border-2 border-[#09090B] bg-white">
          <div className="px-5 py-3 bg-[#09090B] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <MessageSquare className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>Reader Comments on {article.productName}</span>
            </div>
            <span className="text-xs text-[#A1A1AA] tabular-nums">
              {standaloneComments.length} {standaloneComments.length === 1 ? 'comment' : 'comments'}
            </span>
          </div>
          <div className="divide-y divide-[#E4E4E7]">
            {standaloneComments.map((c) => {
              const voteDir = votes.commentVotes[c.id];
              const upCount = c.upvotes + (voteDir === 'up' ? 1 : 0);
              const downCount = c.downvotes + (voteDir === 'down' ? 1 : 0);
              return (
                <div key={c.id} className="p-4 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 bg-[#09090B] text-white text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {getInitials(c.authorName)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-xs font-bold text-[#09090B]">
                        {c.authorName}
                        <span className="ml-2 text-[#DC2626] font-bold">· Reader Comment</span>
                      </strong>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCommentVote(c.id, 'up')}
                          aria-label="Thumbs up comment"
                          className={`inline-flex items-center gap-1 px-2 py-1 text-xs border transition-colors cursor-pointer tabular-nums ${
                            voteDir === 'up'
                              ? 'bg-[#15803D] text-white border-[#15803D]'
                              : 'bg-white text-[#3F3F46] border-[#D4D4D8] hover:border-[#15803D] hover:text-[#15803D]'
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>{upCount}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCommentVote(c.id, 'down')}
                          aria-label="Thumbs down comment"
                          className={`inline-flex items-center gap-1 px-2 py-1 text-xs border transition-colors cursor-pointer tabular-nums ${
                            voteDir === 'down'
                              ? 'bg-[#DC2626] text-white border-[#DC2626]'
                              : 'bg-white text-[#3F3F46] border-[#D4D4D8] hover:border-[#DC2626] hover:text-[#DC2626]'
                          }`}
                        >
                          <ThumbsDown className="w-3 h-3" />
                          <span>{downCount}</span>
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm text-[#18181B] leading-relaxed">{c.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search, Topic Filter & Sort Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#52525B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${summary.total.toLocaleString()} reader reviews...`}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7]">
            <button
              type="button"
              onClick={() => {
                setTopicFilter('all');
                setPage(1);
              }}
              className={`px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                topicFilter === 'all'
                  ? 'bg-[#09090B] text-white'
                  : 'text-[#3F3F46] hover:text-[#09090B]'
              }`}
            >
              All Topics
            </button>
            {article.feedbackProfile.topicTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setTopicFilter(tag);
                  setPage(1);
                }}
                className={`px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  topicFilter === tag
                    ? 'bg-[#DC2626] text-white'
                    : 'text-[#3F3F46] hover:text-[#09090B]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort reader reviews"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as 'helpful' | 'rating' | 'verified');
              setPage(1);
            }}
            className="px-3 py-2 text-xs font-semibold bg-white border border-[#18181B] text-[#09090B] focus:outline-none cursor-pointer"
          >
            <option value="helpful">Sort: Most Helpful</option>
            <option value="verified">Sort: Verified Readers</option>
            <option value="rating">Sort: Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 flex items-center justify-between text-xs text-[#52525B] tabular-nums">
        <div className="flex items-center gap-2 font-bold text-[#09090B]">
          <MessageSquare className="w-3.5 h-3.5 text-[#DC2626]" />
          <span>
            Roseram Reader Reviews ({filteredEntries.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, filteredEntries.length)} of{' '}
            {filteredEntries.length.toLocaleString()})
            {ratingFilter !== 'all' ? ` · ${ratingFilter}-star` : ''}
          </span>
        </div>
        {(ratingFilter !== 'all' || topicFilter !== 'all' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setRatingFilter('all');
              setTopicFilter('all');
              setSearchQuery('');
              setPage(1);
            }}
            className="text-[#DC2626] font-bold underline underline-offset-2 cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Entries List with Avatar Initials + Thumbs Up / Thumbs Down + Reply Comment */}
      {pageEntries.length === 0 ? (
        <div className="mt-6 py-12 text-center border-2 border-[#E4E4E7] bg-white">
          <p className="text-sm text-[#52525B]">No reviews matched what you searched for.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setRatingFilter('all');
              setTopicFilter('all');
            }}
            className="mt-3 px-4 py-2 text-xs font-bold bg-[#DC2626] text-white cursor-pointer"
          >
            Show All {summary.total.toLocaleString()} Reviews
          </button>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-[#E4E4E7] border-t-2 border-b-2 border-[#09090B]">
          {pageEntries.map((entry) => {
            const voteDir = votes.entryVotes[entry.id];
            const baseDown = Math.max(0, Math.floor(entry.helpfulCount / 14));
            const upCount = entry.helpfulCount + (voteDir === 'up' ? 1 : 0);
            const downCount = baseDown + (voteDir === 'down' ? 1 : 0);
            const entryReplies = comments.filter((c) => c.parentReviewId === entry.id);

            return (
              <article
                key={entry.id}
                className={`py-6 ${
                  entry.isUserSubmitted ? 'bg-[#FEF2F2] -mx-4 px-4 border-l-4 border-[#DC2626]' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Monogram Avatar matching roseram.com/reviews community cards */}
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      entry.isUserSubmitted
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#09090B] text-white'
                    }`}
                  >
                    {getInitials(entry.authorName)}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                        <strong className="font-bold text-[#09090B]">{entry.authorName}</strong>
                        <span aria-hidden="true">·</span>
                        <span>{entry.authorRole}</span>
                        {entry.isUserSubmitted ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#DC2626] font-bold">Your Posted Review</span>
                          </>
                        ) : entry.verifiedReader ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#15803D] font-bold">Verified Reader</span>
                          </>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-1 text-xs tabular-nums">
                        <span className="text-[#DC2626] font-bold">{entry.rating}.0 / 5 Stars</span>
                      </div>
                    </div>

                    <h3 className="font-editorial text-base font-bold text-[#09090B] mb-1.5">
                      {entry.headline}
                    </h3>
                    <p className="text-sm text-[#18181B] leading-relaxed max-w-3xl">{entry.body}</p>

                    {/* Action Row: Topic + Thumbs Up + Thumbs Down + Reply Comment */}
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#52525B]">
                      <span>Topic: {entry.topicTag}</span>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEntryVote(entry.id, 'up')}
                          aria-label="Thumbs up this review"
                          aria-pressed={voteDir === 'up'}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                            voteDir === 'up'
                              ? 'bg-[#15803D] text-white border-[#15803D]'
                              : 'bg-white text-[#27272A] border-[#D4D4D8] hover:border-[#15803D] hover:text-[#15803D]'
                          }`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{upCount}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEntryVote(entry.id, 'down')}
                          aria-label="Thumbs down this review"
                          aria-pressed={voteDir === 'down'}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                            voteDir === 'down'
                              ? 'bg-[#DC2626] text-white border-[#DC2626]'
                              : 'bg-white text-[#27272A] border-[#D4D4D8] hover:border-[#DC2626] hover:text-[#DC2626]'
                          }`}
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                          <span>{downCount}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setReplyingToId((prev) => (prev === entry.id ? null : entry.id))
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border border-[#D4D4D8] bg-white text-[#09090B] hover:border-[#09090B] transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>
                            Comment{entryReplies.length > 0 ? ` (${entryReplies.length})` : ''}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Existing Comments/Replies on this Review */}
                    {entryReplies.length > 0 && (
                      <div className="mt-4 pl-4 border-l-2 border-[#09090B] space-y-3">
                        {entryReplies.map((reply) => {
                          const rVote = votes.commentVotes[reply.id];
                          const rUp = reply.upvotes + (rVote === 'up' ? 1 : 0);
                          const rDown = reply.downvotes + (rVote === 'down' ? 1 : 0);
                          return (
                            <div key={reply.id} className="bg-[#F4F4F5] p-3 border border-[#E4E4E7]">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <strong className="font-bold text-[#09090B]">
                                  {reply.authorName}
                                  <span className="ml-1.5 font-normal text-[#52525B]">commented</span>
                                </strong>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleCommentVote(reply.id, 'up')}
                                    aria-label="Thumbs up reply"
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border cursor-pointer tabular-nums ${
                                      rVote === 'up'
                                        ? 'bg-[#15803D] text-white border-[#15803D]'
                                        : 'bg-white text-[#3F3F46] border-[#D4D4D8] hover:border-[#15803D]'
                                    }`}
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                    <span>{rUp}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleCommentVote(reply.id, 'down')}
                                    aria-label="Thumbs down reply"
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border cursor-pointer tabular-nums ${
                                      rVote === 'down'
                                        ? 'bg-[#DC2626] text-white border-[#DC2626]'
                                        : 'bg-white text-[#3F3F46] border-[#D4D4D8] hover:border-[#DC2626]'
                                    }`}
                                  >
                                    <ThumbsDown className="w-3 h-3" />
                                    <span>{rDown}</span>
                                  </button>
                                </div>
                              </div>
                              <p className="mt-1 text-xs text-[#18181B] leading-relaxed">
                                {reply.body}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Inline Reply Comment Form */}
                    {replyingToId === entry.id && (
                      <form
                        onSubmit={(e) => handleSubmitReply(e, entry.id)}
                        className="mt-4 p-4 bg-[#F4F4F5] border border-[#09090B] space-y-3"
                      >
                        <div className="text-xs font-bold text-[#09090B]">
                          Add a Comment to {entry.authorName}’s Review
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <input
                            type="text"
                            required
                            value={replyAuthor}
                            onChange={(e) => setReplyAuthor(e.target.value)}
                            placeholder="Your name"
                            className="px-3 py-1.5 text-xs bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                          />
                          <input
                            type="text"
                            required
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write your comment..."
                            className="sm:col-span-2 px-3 py-1.5 text-xs bg-white border border-[#18181B] focus:border-[#DC2626] focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setReplyingToId(null)}
                            className="px-3 py-1.5 text-xs font-semibold text-[#52525B] hover:text-[#09090B] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>Post Comment</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#52525B] tabular-nums">
            Page {safePage} of {totalPages.toLocaleString()}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-[#18181B] bg-white text-[#09090B] disabled:opacity-40 hover:bg-[#09090B] hover:text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage(1)}
              className={`px-2.5 py-1.5 text-xs font-semibold border cursor-pointer tabular-nums ${
                safePage === 1
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-[#18181B] bg-white text-[#09090B] hover:border-[#DC2626]'
              }`}
            >
              1
            </button>
            {safePage > 2 && <span className="text-xs text-[#71717A]">…</span>}
            {safePage > 1 && safePage < totalPages && (
              <span className="px-2.5 py-1.5 text-xs font-semibold border border-[#DC2626] bg-[#DC2626] text-white tabular-nums">
                {safePage}
              </span>
            )}
            {safePage < totalPages - 1 && <span className="text-xs text-[#71717A]">…</span>}
            <button
              type="button"
              onClick={() => setPage(totalPages)}
              className={`px-2.5 py-1.5 text-xs font-semibold border cursor-pointer tabular-nums ${
                safePage === totalPages
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-[#18181B] bg-white text-[#09090B] hover:border-[#DC2626]'
              }`}
            >
              {totalPages}
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-[#18181B] bg-white text-[#09090B] disabled:opacity-40 hover:bg-[#09090B] hover:text-white cursor-pointer disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
