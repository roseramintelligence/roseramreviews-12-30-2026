export type ReviewTrack = 'scams' | 'reviews';

export type AuditVerdict =
  | 'Verified Legitimate'
  | 'Legitimate — Watch Billing'
  | 'Legitimate — Credit-Sensitive'
  | 'Verified Open-Source';

export interface AnchorLinkSpec {
  anchorText: string;
  href: string;
  type: 'official' | 'internal-review' | 'internal-scam' | 'internal-hub';
  rel?: string;
  intent: string;
}

export interface ProseSegment {
  text: string;
  href?: string;
  internalSlug?: string;
  internalTrack?: ReviewTrack;
  linkType?: AnchorLinkSpec['type'];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: ProseSegment[][];
}

export interface ClaimVsEvidenceRow {
  claim: string;
  evidence: string;
  status: 'Confirmed' | 'Nuanced' | 'Caveat';
}

export interface PricingTierAudit {
  tier: string;
  price: string;
  realLimit: string;
  hiddenCatch: string;
}

export interface ReviewFaq {
  question: string;
  answer: string;
}

export interface FeedbackSeedProfile {
  totalReviews: number;
  averageRating: number;
  fiveStarRatio: number;
  fourStarRatio: number;
  threeStarRatio: number;
  featureHighlights: string[];
  workflowOutcomes: string[];
  pricingNotes: string[];
  migratedFrom: string[];
  reviewerRoles: string[];
  topicTags: string[];
}

export interface ReviewArticle {
  id: string;
  slug: string;
  track: ReviewTrack;
  canonicalPath: string;
  productName: string;
  vendorName: string;
  category: string;
  officialUrl: string;
  readTimeMinutes: number;
  author: string;
  authorRole: string;
  coverImage?: string;
  coverAlt?: string;
  coverCaption?: string;
  youtubeVideoId?: string;
  youtubeTitle?: string;
  headline: string;
  deck: string;
  verdict: AuditVerdict;
  verdictSummary: string;
  scoreOutOfFive: number;
  billingTransparency: 'High' | 'Moderate' | 'Requires Monitoring';
  lockInRisk: 'Low' | 'Moderate' | 'Elevated';
  freeTierValue: string;
  topAlternative: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  pullQuote: string;
  claimVsEvidence: ClaimVsEvidenceRow[];
  pricingAudit: PricingTierAudit[];
  pros: string[];
  limitations: string[];
  sections: ArticleSection[];
  faqs: ReviewFaq[];
  anchorLinks: AnchorLinkSpec[];
  feedbackProfile: FeedbackSeedProfile;
}

export interface ReaderFeedbackEntry {
  id: string;
  reviewSlug: string;
  authorName: string;
  authorRole: string;
  companySize: string;
  rating: 1 | 2 | 3 | 4 | 5;
  headline: string;
  body: string;
  topicTag: string;
  verifiedReader: boolean;
  helpfulCount: number;
  sourceChannel: 'Roseram Reader' | 'Direct Editorial Reader' | 'Community Member' | 'Organic Search';
  isUserSubmitted?: boolean;
}
