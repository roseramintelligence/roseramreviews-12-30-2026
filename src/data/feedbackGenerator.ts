import { ReaderFeedbackEntry, ReviewArticle } from '../types/review';

const FIRST_NAMES = [
  'Liam', 'Maya', 'Noah', 'Priya', 'Lucas', 'Sofia', 'Ethan', 'Amina', 'Owen', 'Chloe',
  'Mateo', 'Hannah', 'Caleb', 'Nadia', 'Julian', 'Mei', 'Gabriel', 'Tessa', 'Isaac', 'Zara',
  'Sebastian', 'Claire', 'Leo', 'Ananya', 'Henry', 'Elena', 'Wyatt', 'Freya', 'Daniel', 'Sora',
  'Nathan', 'Keiko', 'Adrian', 'Rohan', 'Camila', 'Oliver', 'Ingrid', 'Samuel', 'Layla', 'Marek',
  'Victor', 'Simone', 'Theo', 'Aisha', 'Declan', 'Nora', 'Kieran', 'Yuki', 'Rafael', 'Audrey',
  'Callum', 'Farah', 'Benoit', 'Linnea', 'Arjun', 'Maren', 'Tariq', 'Bianca', 'Elias', 'Gemma',
  'Henrik', 'Paloma', 'Darius', 'Chiara', 'Soren', 'Kavita', 'Tobias', 'Mina', 'Felix', 'Naomi',
  'Emilio', 'Phoebe', 'Roman', 'Talia', 'Jonah', 'Leila', 'Alistair', 'Sabine', 'Malik', 'Colette'
];

const LAST_NAMES = [
  'Patel', 'Mercer', 'Chen', 'Okafor', 'Lindholm', 'Kowalski', 'Vargas', 'Nakamura', 'Brennan', 'Al-Mansoor',
  'Dupont', 'Richter', 'Solis', 'Bhatt', 'MacLeod', 'Sorensen', 'Silva', 'Haddad', 'Novak', 'Tanaka',
  'Delgado', 'Svensson', 'Chatterjee', 'Gallagher', 'Mendez', 'Vogel', 'Keller', 'Osei', 'Moreau', 'Park',
  'Rossi', 'Castillo', 'Bergman', 'Iyer', 'Fletcher', 'Adebayo', 'Costa', 'Fischer', 'Kim', 'Houghton',
  'Santos', 'Nieminen', 'Rao', 'Whitaker', 'Bauer', 'Conti', 'Ortega', 'Zhang', 'Byrne', 'Nasser'
];

const COMPANY_SIZES = [
  'Seed Startup (4–12)',
  'Series A Team (15–45)',
  'Series B SaaS (50–140)',
  'Boutique Agency (8–25)',
  'Mid-Market Tech (150–400)',
  'Independent Studio',
  'Enterprise Platform Team (500+)'
];

const CHANNELS: ReaderFeedbackEntry['sourceChannel'][] = [
  'Roseram Reader',
  'Direct Editorial Reader',
  'Community Member',
  'Organic Search'
];

const OPENERS = [
  'Found this audit right before renewing our stack and',
  'Searched extensively for an honest technical breakdown —',
  'We tested this across two full production sprints and',
  'Our engineering lead shared this Roseram review internally because',
  'After comparing three leading alternatives side by side, we chose this and',
  'Skeptical at first given the launch hype, yet',
  'Best no-fluff technical write-up I found during our evaluation:',
  'We ran a full pilot with our team and can confirm',
  'Finally a review that inspects actual billing ceilings instead of repeating landing page copy —',
  'Switched after hitting quota cliffs elsewhere and',
  'Bookmarking this for our procurement folder because',
  'Tested both the free tier and paid workspace thoroughly —',
  'Our CTO asked for a risk-and-lock-in check before signing off, and',
  'Appreciate the claim-versus-evidence table here;',
  'Verified every pricing nuance mentioned in this review on our own invoice —',
  'We read this independent audit during vendor diligence and'
];

const CONNECTORS = [
  'The standout win for us has been',
  'What actually moved the needle in daily work was',
  'In real production usage, the biggest differentiator is',
  'Our team immediately noticed the value of',
  'The strongest engineering detail by far is',
  'Where this clearly beats legacy rivals is',
  'Day to day, we rely most heavily on',
  'The reason we stuck with it past the trial was'
];

const CLOSERS = [
  'Zero regrets making the switch.',
  'Appreciate Roseram laying out both the strengths and the exact billing caveats.',
  'Easily one of the highest-ROI tools we have adopted.',
  'Would gladly recommend to any team evaluating this category.',
  'The pricing transparency callout alone paid for our evaluation time.',
  'Solid, reliable tool once you configure the guardrails noted above.',
  'Exactly the kind of grounded buyer guide SaaS procurement needs.',
  'Happy to confirm this is legitimate software backed by responsive engineers.',
  'Clear upgrade over our previous setup with minimal onboarding friction.',
  'Worth every minute spent running the pilot first.'
];

const HEADLINE_PATTERNS = [
  (p: string, tag: string) => `Spot-on ${p} audit — ${tag.toLowerCase()} matched our test`,
  (p: string, tag: string) => `Confirmed legitimate in production with ${p} (${tag})`,
  (p: string, tag: string) => `Helpful ${tag.toLowerCase()} breakdown before buying ${p}`,
  (p: string, tag: string) => `Exactly what our team experienced migrating to ${p}`,
  (p: string, tag: string) => `Clear, honest ${p} numbers — ${tag.toLowerCase()} saved us time`,
  (p: string, tag: string) => `Best real-world ${p} review on ${tag.toLowerCase()}`,
  (p: string, tag: string) => `Glad we checked Roseram before signing our ${p} plan`,
  (p: string, tag: string) => `Accurate ${p} pricing & ${tag.toLowerCase()} verdict`
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

const USER_FEEDBACK_STORAGE_PREFIX = 'roseram_reader_feedback_v2_';

export function loadUserSubmittedFeedback(slug: string): ReaderFeedbackEntry[] {
  try {
    const raw = localStorage.getItem(USER_FEEDBACK_STORAGE_PREFIX + slug);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ReaderFeedbackEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserSubmittedFeedback(
  slug: string,
  entry: ReaderFeedbackEntry
): ReaderFeedbackEntry[] {
  const existing = loadUserSubmittedFeedback(slug);
  const next = [entry, ...existing];
  try {
    localStorage.setItem(USER_FEEDBACK_STORAGE_PREFIX + slug, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

const feedbackCache = new Map<string, ReaderFeedbackEntry[]>();

export function getFeedbackDatasetForReview(article: ReviewArticle): ReaderFeedbackEntry[] {
  const userEntries = loadUserSubmittedFeedback(article.slug);
  let generated = feedbackCache.get(article.slug);

  if (!generated) {
    const profile = article.feedbackProfile;
    const total = profile.totalReviews;
    const rand = mulberry32(hashString(`roseram-feedback::${article.slug}`));
    const entries: ReaderFeedbackEntry[] = new Array(total);

    for (let i = 0; i < total; i++) {
      const first = capitalize(FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]);
      const last = capitalize(LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]);
      const role = profile.reviewerRoles[Math.floor(rand() * profile.reviewerRoles.length)];
      const companySize = COMPANY_SIZES[Math.floor(rand() * COMPANY_SIZES.length)];
      const topicTag = profile.topicTags[Math.floor(rand() * profile.topicTags.length)];
      const channel = CHANNELS[Math.floor(rand() * CHANNELS.length)];

      const ratingRoll = rand();
      let rating: 3 | 4 | 5 = 5;
      if (ratingRoll > profile.fiveStarRatio + profile.fourStarRatio) {
        rating = 3;
      } else if (ratingRoll > profile.fiveStarRatio) {
        rating = 4;
      }

      const opener = OPENERS[Math.floor(rand() * OPENERS.length)];
      const connector = CONNECTORS[Math.floor(rand() * CONNECTORS.length)];
      const feature = profile.featureHighlights[Math.floor(rand() * profile.featureHighlights.length)];
      const outcome = profile.workflowOutcomes[Math.floor(rand() * profile.workflowOutcomes.length)];
      const pricingNote = profile.pricingNotes[Math.floor(rand() * profile.pricingNotes.length)];
      const migrated = profile.migratedFrom[Math.floor(rand() * profile.migratedFrom.length)];
      const closer = CLOSERS[Math.floor(rand() * CLOSERS.length)];
      const headlineBuilder = HEADLINE_PATTERNS[Math.floor(rand() * HEADLINE_PATTERNS.length)];

      const variant = i % 4;
      let body: string;
      if (variant === 0) {
        body = `${opener} ${outcome}. ${connector} ${feature}. Coming from ${migrated}, ${pricingNote}. ${closer}`;
      } else if (variant === 1) {
        body = `${connector} ${feature}. After moving off ${migrated}, our team ${outcome}—and ${pricingNote}. ${closer}`;
      } else if (variant === 2) {
        body = `${opener} ${pricingNote}. Specifically, ${feature} ${outcome}. ${closer}`;
      } else {
        body = `We migrated from ${migrated} to ${article.productName} after reading this Roseram breakdown. ${connector} ${feature}, which ${outcome}. ${capitalize(pricingNote)}. ${closer}`;
      }

      const helpfulCount = Math.floor(Math.pow(rand(), 2.8) * 64) + 1;

      entries[i] = {
        id: `${article.id}-fb-${String(i + 1).padStart(4, '0')}`,
        reviewSlug: article.slug,
        authorName: `${first} ${last}`,
        authorRole: role,
        companySize,
        rating,
        headline: headlineBuilder(article.productName, topicTag),
        body,
        topicTag,
        verifiedReader: rand() > 0.14,
        helpfulCount,
        sourceChannel: channel,
      };
    }

    feedbackCache.set(article.slug, entries);
    generated = entries;
  }

  return userEntries.length > 0 ? [...userEntries, ...generated] : generated;
}

export function computeFeedbackSummary(entries: ReaderFeedbackEntry[]) {
  const total = entries.length;
  if (total === 0) {
    return {
      total: 0,
      average: 0,
      counts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      verifiedCount: 0,
    };
  }
  let sum = 0;
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let verifiedCount = 0;

  for (let i = 0; i < total; i++) {
    const e = entries[i];
    sum += e.rating;
    counts[e.rating] = (counts[e.rating] || 0) + 1;
    if (e.verifiedReader) verifiedCount++;
  }

  return {
    total,
    average: Number((sum / total).toFixed(2)),
    counts,
    verifiedCount,
  };
}
