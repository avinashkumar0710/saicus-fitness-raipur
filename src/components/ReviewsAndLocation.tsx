import {useEffect, useRef, useState, FormEvent} from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Smartphone,
  Star,
} from 'lucide-react';
import {
  BRANCH_INFO,
  BRANCH_LOCATIONS,
  BranchId,
  INITIAL_REVIEWS,
  MEMBERSHIP_TIERS,
  MemberReview,
  REVIEW_VIDEOS,
} from '../data/saicusData';
import {LocationGoogleMap} from './LocationGoogleMap';

type ReviewTopicFilter =
  | 'All'
  | 'Equipment'
  | 'Coaching'
  | 'Cleanliness'
  | 'Timing';

export interface TrialPassRecord {
  name: string;
  phone: string;
  slot: string;
  planInterest: string;
  branchName?: string;
  coachNote?: string;
  passCode: string;
}

const TOPIC_FILTERS: ReviewTopicFilter[] = [
  'All',
  'Equipment',
  'Coaching',
  'Cleanliness',
  'Timing',
];

interface ReviewsPageProps {
  reviews: MemberReview[];
  onAddReview: (review: MemberReview) => void;
}

export function ReviewsPage({reviews, onAddReview}: ReviewsPageProps) {
  const [branchFilter, setBranchFilter] = useState<'All' | BranchId>('All');
  const [topicFilter, setTopicFilter] = useState<ReviewTopicFilter>('All');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewBranch, setReviewBranch] = useState<BranchId>('VIP Chowk');
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewArea, setReviewArea] = useState('');
  const [reviewTopic, setReviewTopic] =
    useState<MemberReview['topic']>('Equipment');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSlideIndex, setReviewSlideIndex] = useState(0);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    setReviewSlideIndex(0);
  }, [branchFilter, topicFilter]);

  useEffect(() => {
    const refs = videoRefs.current;
    return () => {
      Object.values(refs).forEach((el) => {
        if (el && !el.paused) {
          el.pause();
        }
      });
    };
  }, []);

  const handleVideoPlay = (activeId: string) => {
    setPlayingVideoId(activeId);
    for (const [id, el] of Object.entries(videoRefs.current)) {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    }
  };

  const filteredReviews = reviews.filter((r) => {
    const matchBranch = branchFilter === 'All' || r.branch === branchFilter;
    const matchTopic = topicFilter === 'All' || r.topic === topicFilter;
    return matchBranch && matchTopic;
  });

  const REVIEWS_PER_SLIDE = 4;
  const reviewSlides: MemberReview[][] = [];
  for (let i = 0; i < filteredReviews.length; i += REVIEWS_PER_SLIDE) {
    reviewSlides.push(filteredReviews.slice(i, i + REVIEWS_PER_SLIDE));
  }
  const safeSlideIndex = Math.min(
    reviewSlideIndex,
    Math.max(0, reviewSlides.length - 1),
  );
  const activeStartIdx =
    filteredReviews.length === 0 ? 0 : safeSlideIndex * REVIEWS_PER_SLIDE + 1;
  const activeEndIdx = Math.min(
    filteredReviews.length,
    (safeSlideIndex + 1) * REVIEWS_PER_SLIDE,
  );

  const extraReviewsCount = (branch?: BranchId) => {
    const customList = reviews.slice(
      0,
      Math.max(0, reviews.length - INITIAL_REVIEWS.length),
    );
    return branch
      ? customList.filter((r) => r.branch === branch).length
      : customList.length;
  };

  const vipBranch = BRANCH_LOCATIONS[0];
  const snBranch = BRANCH_LOCATIONS[1];
  const activeSummaryBranch =
    branchFilter === 'Shankar Nagar' ? snBranch : vipBranch;
  const totalCombinedReviews =
    vipBranch.reviewCount + snBranch.reviewCount + extraReviewsCount();
  const displayedReviewCount =
    branchFilter === 'All'
      ? totalCombinedReviews
      : activeSummaryBranch.reviewCount + extraReviewsCount(branchFilter);
  const displayedRating =
    branchFilter === 'All' ? 4.7 : activeSummaryBranch.rating;

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (reviewAuthor.trim().length < 2) {
      setReviewError('Please enter your full name.');
      return;
    }
    if (reviewComment.trim().length < 15) {
      setReviewError('Please share at least a short sentence about your visit.');
      return;
    }
    setReviewError('');
    onAddReview({
      id: `local-${Date.now()}`,
      branch: reviewBranch,
      author: reviewAuthor.trim(),
      role: reviewArea.trim()
        ? `Member · ${reviewArea.trim()}`
        : 'Member · Raipur',
      tenure: 'Verified visitor',
      topic: reviewTopic,
      rating: reviewRating,
      date: 'Just now',
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewArea('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <section className="py-12 sm:py-16" aria-labelledby="reviews-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
              Member Proof · VIP Chowk &amp; Shankar Nagar
            </p>
            <h1
              id="reviews-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
            >
              Rated Across {totalCombinedReviews}+ Raipur Reviews
            </h1>
          </div>

          <div
            role="group"
            aria-label="Filter reviews by branch"
            className="flex flex-wrap items-center gap-1.5 self-start"
          >
            {(['All', 'VIP Chowk', 'Shankar Nagar'] as const).map((b) => {
              const active = branchFilter === b;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBranchFilter(b)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                      : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  {b === 'All' ? 'All Branches' : b}
                </button>
              );
            })}
          </div>
        </div>

        {/* Official Member Video Stories */}
        <div className="mb-10" aria-label="Member video testimonials">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <p className="text-xs font-mono tracking-wider text-red-600 font-semibold">
                Success Stories · Real Talks From Real People
              </p>
              <h2 className="font-display text-3xl font-bold text-zinc-950 mt-0.5">
                Member Video Reviews
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">
              {REVIEW_VIDEOS.length} verified member stories
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEW_VIDEOS.map((vid) => {
              const isPlaying = playingVideoId === vid.id;
              return (
                <article
                  key={vid.id}
                  className={`bg-white border rounded-xl overflow-hidden flex flex-col transition-colors ${
                    isPlaying ? 'border-red-600' : 'border-zinc-200'
                  }`}
                >
                  <div className="h-1 bg-red-600" />
                  <div className="bg-zinc-950 flex items-center justify-center h-[460px] sm:h-[520px] overflow-hidden">
                    <video
                      ref={(el) => {
                        videoRefs.current[vid.id] = el;
                      }}
                      src={`${vid.src}#t=0.001`}
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={vid.title}
                      onPlay={() => handleVideoPlay(vid.id)}
                      onPause={() =>
                        setPlayingVideoId((curr) =>
                          curr === vid.id ? null : curr,
                        )
                      }
                      onEnded={() =>
                        setPlayingVideoId((curr) =>
                          curr === vid.id ? null : curr,
                        )
                      }
                      className="w-full h-full object-contain bg-zinc-950"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3 border-t border-zinc-200">
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">
                        {vid.title}
                      </p>
                      <p className="text-xs font-mono text-zinc-500 mt-0.5">
                        {vid.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-red-600 shrink-0 tabular-nums">
                      {isPlaying && (
                        <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px]">
                          Playing
                        </span>
                      )}
                      <span>{vid.index}</span>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Rating Summary Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-zinc-950 text-white p-6 sm:p-8 rounded-2xl shadow-lg">
              <p className="text-xs font-mono text-red-400 font-semibold mb-2">
                {branchFilter === 'All'
                  ? 'Raipur Dual-Branch Rating'
                  : activeSummaryBranch.name}
              </p>
              <div className="pb-4 flex items-end gap-4">
                <span className="font-display text-6xl font-bold text-white tabular-nums leading-none">
                  {displayedRating.toFixed(1)}
                </span>
                <div>
                  <div
                    className="flex items-center gap-1 text-red-500"
                    aria-label={`${displayedRating.toFixed(1)} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(displayedRating)
                            ? 'fill-red-500 text-red-500'
                            : 'text-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-mono text-zinc-300 mt-1 tabular-nums">
                    Based on {displayedReviewCount} reviews
                  </p>
                </div>
              </div>

              {/* 5-to-1 Bar Distribution */}
              <div className="mt-4 space-y-2.5">
                {activeSummaryBranch.ratingBreakdown.map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-3 text-xs tabular-nums"
                  >
                    <span className="w-8 font-mono text-red-400">
                      {row.stars} ★
                    </span>
                    <div className="flex-1 h-2 bg-white/15 overflow-hidden rounded-xs">
                      <div
                        className="h-full bg-red-600"
                        style={{width: `${row.percent}%`}}
                      />
                    </div>
                    <span className="w-10 text-right font-mono text-zinc-300">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="w-full mt-6 px-4 py-3 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors cursor-pointer"
              >
                {showReviewForm ? 'Close Review Form' : 'Write a Branch Review'}
              </button>
            </div>

            {/* Both Branches Quick Scorecards */}
            <div className="grid grid-cols-2 gap-3">
              {BRANCH_LOCATIONS.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setBranchFilter(branch.branchTag)}
                  className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${
                    branchFilter === branch.branchTag
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white text-zinc-950 border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <p
                    className={`text-[11px] font-mono font-semibold ${
                      branchFilter === branch.branchTag
                        ? 'text-red-400'
                        : 'text-red-600'
                    }`}
                  >
                    {branch.branchTag}
                  </p>
                  <p className="font-display text-2xl font-bold mt-0.5 tabular-nums">
                    {branch.rating.toFixed(1)} ★
                  </p>
                  <p
                    className={`text-[11px] font-mono mt-0.5 tabular-nums ${
                      branchFilter === branch.branchTag
                        ? 'text-zinc-300'
                        : 'text-zinc-500'
                    }`}
                  >
                    {branch.reviewCount + extraReviewsCount(branch.branchTag)} reviews
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Review Cards Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-zinc-600">
                Filter member feedback across VIP Chowk &amp; Shankar Nagar:
              </p>
              <div
                role="group"
                aria-label="Filter reviews by topic"
                className="flex flex-wrap items-center gap-1.5"
              >
                {TOPIC_FILTERS.map((topic) => {
                  const active = topicFilter === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setTopicFilter(topic)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                          : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                noValidate
                className="bg-white border border-zinc-200 rounded-2xl shadow-xs p-6 space-y-4"
              >
                <h2 className="font-display text-2xl font-bold text-zinc-950">
                  Share Your Experience at Saicus Fitness
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="rev-branch"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Branch Visited
                    </label>
                    <select
                      id="rev-branch"
                      value={reviewBranch}
                      onChange={(e) => setReviewBranch(e.target.value as BranchId)}
                      className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    >
                      <option value="VIP Chowk">VIP Chowk</option>
                      <option value="Shankar Nagar">Shankar Nagar</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="rev-name"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="e.g. Aditya Sharma"
                      className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rev-area"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Locality (Optional)
                    </label>
                    <input
                      id="rev-area"
                      type="text"
                      value={reviewArea}
                      onChange={(e) => setReviewArea(e.target.value)}
                      placeholder="e.g. Shankar Nagar, Raipur"
                      className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rev-topic"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Primary Topic
                    </label>
                    <select
                      id="rev-topic"
                      value={reviewTopic}
                      onChange={(e) =>
                        setReviewTopic(e.target.value as MemberReview['topic'])
                      }
                      className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    >
                      <option value="Equipment">Equipment</option>
                      <option value="Coaching">Coaching</option>
                      <option value="Cleanliness">Cleanliness</option>
                      <option value="Timing">Timing</option>
                    </select>
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Rating
                    </span>
                    <div className="flex items-center gap-1.5 pt-1">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setReviewRating(num)}
                          aria-label={`Rate ${num} stars`}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              num <= reviewRating
                                ? 'fill-red-600 text-red-600'
                                : 'text-zinc-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="rev-comment"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Your Review
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="What stood out about the 7th floor equipment, coaching, or evening atmosphere?"
                    className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                  />
                </div>
                {reviewError && (
                  <p className="text-xs text-red-600" role="alert">
                    {reviewError}
                  </p>
                )}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-4 py-2 rounded-lg text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            )}

            {filteredReviews.length === 0 ? (
              <div className="p-8 rounded-xl bg-white border border-zinc-200 text-center">
                <p className="text-sm text-zinc-600">
                  No member reviews match this branch and topic filter yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  aria-label="Member feedback slider"
                  className="overflow-hidden"
                >
                  <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{
                      transform: `translateX(-${safeSlideIndex * 100}%)`,
                    }}
                  >
                    {reviewSlides.map((group, slideIdx) => (
                      <div
                        key={`slide-${slideIdx}`}
                        aria-hidden={slideIdx !== safeSlideIndex || undefined}
                        className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
                      >
                        {group.map((rev) => (
                          <article
                            key={rev.id}
                            className="p-6 rounded-2xl bg-white border border-zinc-200 flex flex-col justify-between gap-4 hover:border-zinc-300 transition-colors"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-3">
                                <div
                                  className="flex items-center gap-0.5 text-red-600"
                                  aria-label={`${rev.rating} out of 5 stars`}
                                >
                                  {[1, 2, 3, 4, 5].map((s) => (
                                    <Star
                                      key={s}
                                      className={`w-3.5 h-3.5 ${
                                        s <= rev.rating
                                          ? 'fill-red-600 text-red-600'
                                          : 'text-zinc-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs font-mono text-red-600 font-medium">
                                  {rev.branch} · {rev.topic} · {rev.date}
                                </span>
                              </div>
                              <p className="text-sm text-zinc-700 leading-relaxed">
                                &ldquo;{rev.comment}&rdquo;
                              </p>
                            </div>

                            <div className="pt-2">
                              <p className="text-sm font-semibold text-zinc-950">
                                {rev.author}
                              </p>
                              <p className="text-xs font-mono text-zinc-500 mt-0.5">
                                {rev.role} · {rev.tenure}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Group-of-4 Slide Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs font-mono text-zinc-500 tabular-nums">
                    Showing {activeStartIdx}–{activeEndIdx} of{' '}
                    {filteredReviews.length} reviews · Group{' '}
                    {safeSlideIndex + 1} of {reviewSlides.length}
                  </p>

                  {reviewSlides.length > 1 && (
                    <div className="flex items-center gap-2">
                      <div
                        role="group"
                        aria-label="Review slide indicators"
                        className="flex items-center gap-1.5 mr-1"
                      >
                        {reviewSlides.map((_, idx) => (
                          <button
                            key={`dot-${idx}`}
                            type="button"
                            onClick={() => setReviewSlideIndex(idx)}
                            aria-label={`Show review group ${idx + 1}`}
                            aria-current={
                              idx === safeSlideIndex ? 'true' : undefined
                            }
                            className={`h-1.5 rounded-xs transition-colors cursor-pointer ${
                              idx === safeSlideIndex
                                ? 'w-6 bg-red-600'
                                : 'w-3 bg-zinc-300 hover:bg-zinc-400'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setReviewSlideIndex((idx) => Math.max(0, idx - 1))
                        }
                        disabled={safeSlideIndex === 0}
                        aria-label="Previous 4 reviews"
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-900 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setReviewSlideIndex((idx) =>
                            Math.min(reviewSlides.length - 1, idx + 1),
                          )
                        }
                        disabled={safeSlideIndex >= reviewSlides.length - 1}
                        aria-label="Next 4 reviews"
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-900 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface LocationPageProps {
  isBranchSaved: boolean;
  onToggleSaveBranch: () => void;
  onOpenPhoneModal: () => void;
  onOpenShareModal: () => void;
  selectedPlanName: string;
  selectedCoachName: string;
  trialPass: TrialPassRecord | null;
  onBookTrialPass: (pass: TrialPassRecord) => void;
  onClearTrialPass: () => void;
}

export function LocationPage({
  isBranchSaved,
  onToggleSaveBranch,
  onOpenPhoneModal,
  onOpenShareModal,
  selectedPlanName,
  selectedCoachName,
  trialPass,
  onBookTrialPass,
  onClearTrialPass,
}: LocationPageProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    BRANCH_LOCATIONS[0].id,
  );
  const selectedBranch =
    BRANCH_LOCATIONS.find((b) => b.id === selectedBranchId) ??
    BRANCH_LOCATIONS[0];

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [preferredSlot, setPreferredSlot] = useState(
    'Evening Peak · 6:00 PM – 8:30 PM',
  );
  const [planChoice, setPlanChoice] = useState(selectedPlanName);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    if (selectedPlanName) {
      setPlanChoice(selectedPlanName);
    }
  }, [selectedPlanName]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback silently handled with visual confirmation
    }
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleTrialSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (visitorName.trim().length < 2) {
      setBookingError(
        `Enter your full name to generate a ${selectedBranch.branchTag} visitor pass.`,
      );
      return;
    }
    const digits = visitorPhone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 12) {
      setBookingError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setBookingError('');
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    onBookTrialPass({
      name: visitorName.trim(),
      phone: visitorPhone.trim(),
      slot: preferredSlot,
      planInterest: planChoice,
      branchName: selectedBranch.name,
      coachNote: selectedCoachName || undefined,
      passCode: `${selectedBranch.id === 'shankar-nagar' ? 'SSN' : 'SCV'}-${randomDigits}`,
    });
  };

  const confirmedBranch =
    BRANCH_LOCATIONS.find((b) => b.name === trialPass?.branchName) ??
    selectedBranch;

  return (
    <section className="py-12 sm:py-16" aria-labelledby="visit-heading">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono tracking-wider text-red-600 font-semibold mb-2">
            Both Raipur Branches · Est. {BRANCH_INFO.established}
          </p>
          <h1
            id="visit-heading"
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance"
          >
            VIP Chowk &amp; Shankar Nagar · Maps &amp; Trial Pass
          </h1>
        </div>

        {/* Side-by-Side 50% / 50% Google Maps for Both Branches */}
        <div
          aria-label="Both branch Google Maps"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10 items-stretch"
        >
          {BRANCH_LOCATIONS.map((branch) => (
            <div key={branch.id} className="min-w-0">
              <LocationGoogleMap branch={branch} />
            </div>
          ))}
        </div>

        {/* Branch Selector for Full Details & Trial Pass Form */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display text-3xl font-bold text-zinc-950">
            {selectedBranch.floorLabel} · Details &amp; Free Pass
          </h2>
          <div
            role="group"
            aria-label="Select Raipur gym branch"
            className="flex flex-wrap items-center gap-2"
          >
            {BRANCH_LOCATIONS.map((branch) => {
              const active = branch.id === selectedBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white shadow-xs'
                      : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span>{branch.name}</span>
                  <span
                    className={`ml-2 font-mono ${active ? 'text-red-400' : 'text-zinc-500'}`}
                  >
                    {branch.areaSize}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Location, Hours, Nearby & Quick Utilities */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xs flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <p className="text-xs font-mono text-zinc-500">
                    {selectedBranch.name} Address &amp; Landmark
                  </p>
                  <span className="text-[11px] font-mono font-semibold text-red-600 bg-zinc-100 px-2.5 py-0.5 rounded">
                    {selectedBranch.areaSize}
                  </span>
                </div>
                <p className="text-lg font-semibold text-zinc-950">
                  {selectedBranch.floorLabel}
                </p>
                <p className="text-sm text-zinc-600 mt-0.5">
                  {selectedBranch.address}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-zinc-600">
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        `plus-${selectedBranch.id}`,
                        selectedBranch.plusOrCode,
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-zinc-900 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <span>{selectedBranch.plusOrCode}</span>
                    {copiedField === `plus-${selectedBranch.id}` ? (
                      <Check className="w-3.5 h-3.5 text-red-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Branch Phone Numbers */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {selectedBranch.phoneNumbers.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-mono font-semibold text-zinc-900 transition-colors tabular-nums"
                    >
                      <Phone className="w-3 h-3 text-red-600" />
                      <span>{num}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                <a
                  href={selectedBranch.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>

                <button
                  type="button"
                  onClick={onToggleSaveBranch}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isBranchSaved
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isBranchSaved ? 'fill-red-500 text-red-500' : ''}`}
                  />
                  <span>{isBranchSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenPhoneModal}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5 text-red-600" />
                  <span>Send to Phone</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenShareModal}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-red-600" />
                  <span>Share</span>
                </button>
              </div>

              {/* Hours */}
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-zinc-600 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-red-600" />
                    {selectedBranch.branchTag} Timings
                  </span>
                  <span className="text-red-600 font-semibold">
                    {selectedBranch.hoursSummary}
                  </span>
                </div>
                <div className="space-y-1.5 text-sm">
                  {selectedBranch.dailyHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between text-zinc-700 tabular-nums"
                    >
                      <span>{row.days}</span>
                      <span className="font-mono text-xs text-zinc-950 font-semibold">
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branch Facilities & Studio Highlights */}
              <div>
                <p className="text-xs font-mono text-red-600 font-semibold mb-2.5">
                  Facilities &amp; Studios at {selectedBranch.branchTag}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedBranch.amenities.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2 p-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-700"
                    >
                      <Check className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Branch Landmarks */}
              <div>
                <p className="text-xs font-mono text-red-600 font-semibold mb-3 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  Nearby {selectedBranch.branchTag} Landmarks
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedBranch.landmarks.map((lm) => (
                    <div
                      key={lm.name}
                      className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200"
                    >
                      <p className="text-sm font-semibold text-zinc-950">
                        {lm.name}
                      </p>
                      <p className="text-xs font-mono text-red-600 mt-0.5 tabular-nums font-semibold">
                        {lm.distance}
                      </p>
                      <p className="text-xs text-zinc-600 mt-0.5">{lm.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 text-xs text-zinc-500">
              <span>{selectedBranch.parkingNote}</span>
              <a
                href={selectedBranch.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-red-600 font-semibold hover:text-red-700 whitespace-nowrap"
              >
                <span>Open Map</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Book Free Trial Pass Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-xs flex flex-col justify-between bg-white">
            {trialPass ? (
              <div className="my-auto space-y-6">
                <div className="p-6 rounded-2xl bg-zinc-950 text-white space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-red-400 font-semibold">
                      <Check className="w-4 h-4" />
                      {confirmedBranch.branchTag} Trial Pass Confirmed
                    </span>
                    <span className="font-mono text-sm font-bold text-white tabular-nums">
                      {trialPass.passCode}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-3xl font-bold text-white">
                      Welcome, {trialPass.name}
                    </h2>
                    <p className="text-sm text-zinc-300 mt-1">
                      Show code{' '}
                      <span className="font-mono font-semibold text-red-400">
                        {trialPass.passCode}
                      </span>{' '}
                      at the {confirmedBranch.floorLabel} reception desk.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 space-y-2 text-xs text-zinc-200">
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Branch</span>
                      <span className="font-medium text-white text-right">
                        {confirmedBranch.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Preferred Window</span>
                      <span className="font-mono text-white font-medium text-right">
                        {trialPass.slot}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Selected Interest</span>
                      <span className="font-medium text-white text-right">
                        {trialPass.planInterest}
                      </span>
                    </div>
                    {trialPass.coachNote && (
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-400">Requested Coach</span>
                        <span className="font-medium text-white text-right">
                          {trialPass.coachNote}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Contact Number</span>
                      <span className="font-mono text-white font-medium tabular-nums">
                        {trialPass.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClearTrialPass}
                  className="w-full px-4 py-3 rounded-xl text-xs font-semibold text-zinc-900 bg-zinc-100 hover:bg-zinc-900 hover:text-white transition-colors cursor-pointer"
                >
                  Book Another Visitor Pass
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleTrialSubmit}
                noValidate
                className="space-y-5"
              >
                <div>
                  <h2 className="font-display text-3xl font-bold text-zinc-950">
                    Book Your Complimentary 1-Day Trial Pass
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1.5">
                    Tour {selectedBranch.name} ({selectedBranch.floorLabel}),
                    test equipment or studio batches, and get a coach intro.
                  </p>
                  {selectedCoachName && (
                    <p className="text-xs font-mono text-red-600 font-semibold mt-2">
                      Requested coach intro: {selectedCoachName}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="trial-branch"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Preferred Raipur Branch
                    </label>
                    <select
                      id="trial-branch"
                      value={selectedBranchId}
                      onChange={(e) => setSelectedBranchId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    >
                      {BRANCH_LOCATIONS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} · {b.floorLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-medium text-zinc-700 mb-1.5"
                    >
                      Mobile Number (WhatsApp / Call)
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      inputMode="tel"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="+91 98261 00000"
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none tabular-nums"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="trial-slot"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Preferred Visit Window
                      </label>
                      <select
                        id="trial-slot"
                        value={preferredSlot}
                        onChange={(e) => setPreferredSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                      >
                        <option value="Morning · 6:00 AM – 10:00 AM">
                          Morning · 6:00 AM – 10:00 AM
                        </option>
                        <option value="Midday · 11:00 AM – 4:00 PM">
                          Midday · 11:00 AM – 4:00 PM
                        </option>
                        <option value="Evening Peak · 6:00 PM – 8:30 PM">
                          Evening Peak · 6:00 PM – 8:30 PM
                        </option>
                        <option value="Late Night · 8:30 PM – 10:30 PM">
                          Late Night · 8:30 PM – 10:30 PM
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-plan"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Membership Interest
                      </label>
                      <select
                        id="trial-plan"
                        value={planChoice}
                        onChange={(e) => setPlanChoice(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-zinc-100 text-zinc-900 focus:bg-white focus:ring-2 focus:ring-red-600 focus:outline-none"
                      >
                        {MEMBERSHIP_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.name}>
                            {tier.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {bookingError && (
                  <p className="text-xs text-red-600" role="alert">
                    {bookingError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full px-5 py-3.5 rounded-xl text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors duration-150 cursor-pointer shadow-xs"
                >
                  Generate {selectedBranch.branchTag} Trial Pass
                </button>

                <p className="text-xs font-mono text-zinc-500 text-center">
                  No upfront payment required · {selectedBranch.hoursSummary}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
