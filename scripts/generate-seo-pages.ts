import fs from 'fs';
import path from 'path';
import { DEFAULT_REVIEWS, getBatchStats } from '../src/data/reviews';
import { buildArticleJsonLd } from '../src/utils/exportCompiler';
import { HERO_BANNER_IMAGE } from '../src/data/reviewMedia';
import type { ReviewArticle } from '../src/types/review';

const SITE_ORIGIN = 'https://roseram.com';
const ROOT = process.cwd();
const IS_PRERENDER_ONLY = process.argv.includes('--prerender');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toComponentName(slug: string): string {
  const clean = slug
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  return (/^[0-9]/.test(clean) ? `Review${clean}` : clean) + 'Page';
}

function ensureDir(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
}

/**
 * 1. Generate 111 independent .tsx route page files under src/pages/
 *    so every single URL/slug has its own standalone page module in GitHub.
 */
function generateStandaloneTsxPages() {
  const scamsPagesDir = path.join(ROOT, 'src/pages/reviews/scams');
  const reviewsPagesDir = path.join(ROOT, 'src/pages/reviews');
  const howDir = path.join(ROOT, 'src/pages/how-we-check');

  ensureDir(scamsPagesDir);
  ensureDir(reviewsPagesDir);
  ensureDir(howDir);

  const stats = getBatchStats(DEFAULT_REVIEWS);

  // Hub page: /reviews
  fs.writeFileSync(
    path.join(reviewsPagesDir, 'index.tsx'),
    `import App from '../../App';

export const routePath = '/reviews';

export const metadata = {
  title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
  description:
    'Is Cursor AI, Devin AI, Sintra AI, Motion AI, or ChatGPT Plus a scam? Read ${stats.totalArticles} honest SCAM Reviews for top AI tools and agentic coding apps with video walkthroughs and ${stats.totalFeedback.toLocaleString()} reader reviews.',
  canonical: '${SITE_ORIGIN}/reviews',
};

export default function ReviewsHubPage() {
  return <App />;
}
`
  );

  // Hub page: /reviews/scams
  fs.writeFileSync(
    path.join(scamsPagesDir, 'index.tsx'),
    `import App from '../../../App';

export const routePath = '/reviews/scams';

export const metadata = {
  title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
  description:
    'Check if an AI tool, agentic coding assistant, or website is a scam before you pay. Browse all ${stats.totalArticles} SCAM Reviews with video walkthroughs and ${stats.totalFeedback.toLocaleString()} reader reviews.',
  canonical: '${SITE_ORIGIN}/reviews/scams',
};

export default function ScamsArchivePage() {
  return <App />;
}
`
  );

  // Hub page: /how-we-check
  fs.writeFileSync(
    path.join(howDir, 'index.tsx'),
    `import App from '../../App';

export const routePath = '/how-we-check';

export const metadata = {
  title: 'How We Check Every Website & App | SCAM Review',
  description:
    'Learn how SCAM Review checks online apps, AI tools, and agentic coding platforms for real pricing, hidden fees, easy cancellation, and genuine reader feedback.',
  canonical: '${SITE_ORIGIN}/how-we-check',
};

export default function HowWeCheckPage() {
  return <App />;
}
`
  );

  // 108 individual slug page files: src/pages/reviews/scams/<slug>.tsx
  const manifestLines: string[] = [];

  for (const r of DEFAULT_REVIEWS) {
    const compName = toComponentName(r.slug);
    const fullTitle = `${r.metaTitle} | SCAM Review`;
    const canonicalUrl = `${SITE_ORIGIN}${r.canonicalPath}`;
    const keywords = [
      r.primaryKeyword,
      ...r.secondaryKeywords,
      `${r.productName} review`,
      'SCAM Review',
    ];

    const pageCode = `import { StandaloneReviewPage } from '../../../components/StandaloneReviewPage';

export const slug = ${JSON.stringify(r.slug)};
export const routePath = ${JSON.stringify(r.canonicalPath)};

export const metadata = {
  title: ${JSON.stringify(fullTitle)},
  description: ${JSON.stringify(r.metaDescription)},
  keywords: ${JSON.stringify(keywords)},
  canonical: ${JSON.stringify(canonicalUrl)},
  openGraph: {
    type: 'article',
    title: ${JSON.stringify(fullTitle)},
    description: ${JSON.stringify(r.metaDescription)},
    url: ${JSON.stringify(canonicalUrl)},
    image: ${JSON.stringify(`${SITE_ORIGIN}${r.coverImage || HERO_BANNER_IMAGE}`)},
    imageAlt: ${JSON.stringify(r.coverAlt || `${r.primaryKeyword} — ${r.productName}`)},
  },
};

export default function ${compName}() {
  return <StandaloneReviewPage slug={slug} />;
}
`;
    fs.writeFileSync(path.join(scamsPagesDir, `${r.slug}.tsx`), pageCode);
    manifestLines.push(
      `  { slug: ${JSON.stringify(r.slug)}, path: ${JSON.stringify(r.canonicalPath)}, title: ${JSON.stringify(fullTitle)}, file: ${JSON.stringify(`src/pages/reviews/scams/${r.slug}.tsx`)} },`
    );
  }

  // Write index manifest
  fs.writeFileSync(
    path.join(ROOT, 'src/pages/index.ts'),
    `// Auto-generated route manifest for all ${DEFAULT_REVIEWS.length + 3} standalone SCAM Review pages

export interface SeoRouteEntry {
  slug: string;
  path: string;
  title: string;
  file: string;
}

export const SEO_PAGE_ROUTES: SeoRouteEntry[] = [
  { slug: 'reviews', path: '/reviews', title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks', file: 'src/pages/reviews/index.tsx' },
  { slug: 'scams', path: '/reviews/scams', title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review', file: 'src/pages/reviews/scams/index.tsx' },
  { slug: 'how-we-check', path: '/how-we-check', title: 'How We Check Every Website & App | SCAM Review', file: 'src/pages/how-we-check/index.tsx' },
${manifestLines.join('\n')}
];
`
  );
}

/**
 * 2. Generate public/sitemap.xml (with Google Image Sitemap entries) and public/robots.txt
 */
function generateSitemapAndRobots() {
  const publicDir = path.join(ROOT, 'public');
  ensureDir(publicDir);

  const hubUrls = [
    { loc: `${SITE_ORIGIN}/reviews`, priority: '1.0', changefreq: 'weekly', img: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`, title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks' },
    { loc: `${SITE_ORIGIN}/reviews/scams`, priority: '0.95', changefreq: 'weekly', img: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`, title: 'Is It a Scam? Honest Checks Before You Pay' },
    { loc: `${SITE_ORIGIN}/how-we-check`, priority: '0.7', changefreq: 'monthly', img: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`, title: 'How SCAM Review Checks Every Website & App' },
  ];

  const xmlEntries = [
    ...hubUrls.map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <image:image>
      <image:loc>${escapeHtml(u.img)}</image:loc>
      <image:title>${escapeHtml(u.title)}</image:title>
    </image:image>
  </url>`
    ),
    ...DEFAULT_REVIEWS.map(
      (r) => `  <url>
    <loc>${escapeHtml(`${SITE_ORIGIN}${r.canonicalPath}`)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${escapeHtml(`${SITE_ORIGIN}${r.coverImage || HERO_BANNER_IMAGE}`)}</image:loc>
      <image:title>${escapeHtml(r.coverAlt || r.headline)}</image:title>
    </image:image>
  </url>`
    ),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${xmlEntries.join('\n')}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt);
}

/**
 * 3. Generate drop-in Next.js App Router files under roseram-nextjs/app/
 *    using generateStaticParams() + generateMetadata() + sitemap.ts matching roseram.com
 */
function generateNextJsDropIn() {
  const nextAppDir = path.join(ROOT, 'roseram-nextjs/app');
  const nextReviewsDir = path.join(nextAppDir, 'reviews');
  const nextScamsDir = path.join(nextReviewsDir, 'scams');
  const nextSlugDir = path.join(nextScamsDir, '[slug]');

  ensureDir(nextSlugDir);

  fs.writeFileSync(
    path.join(nextReviewsDir, 'layout.tsx'),
    `import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
    template: '%s | SCAM Review',
  },
  description:
    'Read ${DEFAULT_REVIEWS.length} honest SCAM Reviews for top AI tools, agentic coding apps, and online services with real video walkthroughs and reader reviews.',
  metadataBase: new URL('${SITE_ORIGIN}'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function ReviewsLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-white text-[#09090B]">{children}</div>;
}
`
  );

  fs.writeFileSync(
    path.join(nextReviewsDir, 'page.tsx'),
    `import type { Metadata } from 'next';
import App from '../../../src/App';

export const metadata: Metadata = {
  title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
  description:
    'Is Cursor AI, Devin AI, Sintra AI, Motion AI, or ChatGPT Plus a scam? Read ${DEFAULT_REVIEWS.length} honest SCAM Reviews with real prices, video walkthroughs, and reader reviews.',
  alternates: { canonical: '${SITE_ORIGIN}/reviews' },
};

export default function NextReviewsHubPage() {
  return <App />;
}
`
  );

  fs.writeFileSync(
    path.join(nextScamsDir, 'page.tsx'),
    `import type { Metadata } from 'next';
import App from '../../../../src/App';

export const metadata: Metadata = {
  title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
  description:
    'Check if an AI tool, agentic coding assistant, or website is a scam before you pay. Browse all ${DEFAULT_REVIEWS.length} SCAM Reviews with video walkthroughs and reader reviews.',
  alternates: { canonical: '${SITE_ORIGIN}/reviews/scams' },
};

export default function NextScamsHubPage() {
  return <App />;
}
`
  );

  fs.writeFileSync(
    path.join(nextSlugDir, 'page.tsx'),
    `import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEFAULT_REVIEWS } from '../../../../../src/data/reviews';
import { HERO_BANNER_IMAGE } from '../../../../../src/data/reviewMedia';
import { buildArticleJsonLd } from '../../../../../src/utils/exportCompiler';
import { StandaloneReviewPage } from '../../../../../src/components/StandaloneReviewPage';

const SITE_ORIGIN = '${SITE_ORIGIN}';

/**
 * Pre-renders all ${DEFAULT_REVIEWS.length} SCAM Review slugs into individual static HTML pages at build time.
 */
export async function generateStaticParams() {
  return DEFAULT_REVIEWS.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const review = DEFAULT_REVIEWS.find((r) => r.slug === slug);
  if (!review) return {};

  const title = \`\${review.metaTitle} | SCAM Review\`;
  const canonical = \`\${SITE_ORIGIN}\${review.canonicalPath}\`;
  const imageUrl = \`\${SITE_ORIGIN}\${review.coverImage || HERO_BANNER_IMAGE}\`;

  return {
    title,
    description: review.metaDescription,
    keywords: [
      review.primaryKeyword,
      ...review.secondaryKeywords,
      \`\${review.productName} review\`,
      'SCAM Review',
    ],
    alternates: { canonical },
    openGraph: {
      type: 'article',
      siteName: 'SCAM Review',
      title,
      description: review.metaDescription,
      url: canonical,
      images: [
        {
          url: imageUrl,
          alt: review.coverAlt || \`\${review.primaryKeyword} — \${review.productName}\`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: review.metaDescription,
      images: [imageUrl],
    },
  };
}

export default async function NextScamReviewSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const review = DEFAULT_REVIEWS.find((r) => r.slug === slug);
  if (!review) notFound();

  const jsonLd = buildArticleJsonLd(review);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StandaloneReviewPage slug={review.slug} />
    </>
  );
}
`
  );

  fs.writeFileSync(
    path.join(nextAppDir, 'sitemap.ts'),
    `import type { MetadataRoute } from 'next';
import { DEFAULT_REVIEWS } from '../../src/data/reviews';

const SITE_ORIGIN = '${SITE_ORIGIN}';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: \`\${SITE_ORIGIN}/reviews\`, changeFrequency: 'weekly', priority: 1.0 },
    { url: \`\${SITE_ORIGIN}/reviews/scams\`, changeFrequency: 'weekly', priority: 0.95 },
    { url: \`\${SITE_ORIGIN}/how-we-check\`, changeFrequency: 'monthly', priority: 0.7 },
    ...DEFAULT_REVIEWS.map((review) => ({
      url: \`\${SITE_ORIGIN}\${review.canonicalPath}\`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
`
  );
}

/**
 * 4. Pre-render real static SEO HTML files into dist/ for EVERY single URL/slug
 *    so Googlebot gets complete HTML, meta tags, headings, links, and JSON-LD without JS.
 */
function buildHtmlShell(
  templateHtml: string,
  opts: {
    title: string;
    description: string;
    keywords: string[];
    canonicalUrl: string;
    ogType: 'website' | 'article';
    imageUrl: string;
    imageAlt: string;
    jsonLd: Record<string, unknown>;
    bodyHtml: string;
  }
): string {
  const headTags = `<title>${escapeHtml(opts.title)}</title>
    <meta name="description" content="${escapeHtml(opts.description)}" />
    <meta name="keywords" content="${escapeHtml(opts.keywords.join(', '))}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="theme-color" content="#09090B" />
    <link rel="canonical" href="${escapeHtml(opts.canonicalUrl)}" />
    <meta property="og:type" content="${opts.ogType}" />
    <meta property="og:site_name" content="SCAM Review" />
    <meta property="og:title" content="${escapeHtml(opts.title)}" />
    <meta property="og:description" content="${escapeHtml(opts.description)}" />
    <meta property="og:url" content="${escapeHtml(opts.canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(opts.imageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(opts.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(opts.title)}" />
    <meta name="twitter:description" content="${escapeHtml(opts.description)}" />
    <meta name="twitter:image" content="${escapeHtml(opts.imageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(opts.imageAlt)}" />
    <script type="application/ld+json">${JSON.stringify(opts.jsonLd)}</script>`;

  // Strip default title/meta/canonical/json-ld from template and inject per-page head tags
  let out = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="(description|keywords|robots|theme-color|twitter:[^"]+)"[^>]*\/?>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');

  out = out.replace('</head>', `    ${headTags}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${opts.bodyHtml}</div>`);
  return out;
}

function renderArticleSeoBody(r: ReviewArticle): string {
  const related = DEFAULT_REVIEWS.filter((x) => x.slug !== r.slug).slice(0, 6);
  const claimRows = r.claimVsEvidence
    .map(
      (c) =>
        `<tr><td>${escapeHtml(c.claim)}</td><td>${escapeHtml(c.evidence)}</td><td>${escapeHtml(c.status)}</td></tr>`
    )
    .join('');
  const pricingRows = r.pricingAudit
    .map(
      (p) =>
        `<tr><td>${escapeHtml(p.tier)}</td><td>${escapeHtml(p.price)}</td><td>${escapeHtml(p.realLimit)}</td><td>${escapeHtml(p.hiddenCatch)}</td></tr>`
    )
    .join('');
  const sectionsHtml = r.sections
    .map(
      (s) =>
        `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs
          .map(
            (para) =>
              `<p>${para
                .map((seg) =>
                  seg.href
                    ? `<a href="${escapeHtml(seg.href)}">${escapeHtml(seg.text)}</a>`
                    : escapeHtml(seg.text)
                )
                .join('')}</p>`
          )
          .join('')}</section>`
    )
    .join('');
  const faqsHtml = r.faqs
    .map((f) => `<div><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></div>`)
    .join('');
  const relatedHtml = related
    .map(
      (rel) =>
        `<li><a href="${escapeHtml(rel.canonicalPath)}">${escapeHtml(rel.primaryKeyword)}: ${escapeHtml(rel.productName)} SCAM Review</a></li>`
    )
    .join('');

  return `<main>
  <header>
    <h6>SCAM Check Warning · ${escapeHtml(r.category)} · ${escapeHtml(r.primaryKeyword)}</h6>
    <h1>${escapeHtml(r.headline)}</h1>
    <p>${escapeHtml(r.deck)}</p>
    <p>Try Roseram.com to build applications and websites in seconds, get free hosting and more (Save BIG).</p>
  </header>
  <article>
    <img src="${escapeHtml(r.coverImage || HERO_BANNER_IMAGE)}" alt="${escapeHtml(r.coverAlt || r.headline)}" />
    <section>
      <h2>${escapeHtml(r.primaryKeyword)}? What ${escapeHtml(r.productName)} Promises vs. What We Found</h2>
      <table><tbody>${claimRows}</tbody></table>
    </section>
    ${
      r.youtubeVideoId
        ? `<section>
      <h2>${escapeHtml(r.productName)} Video Walkthrough &amp; Live Look</h2>
      <h4>${escapeHtml(r.youtubeTitle || `${r.productName} Video Walkthrough`)}</h4>
      <iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(r.youtubeVideoId)}" title="${escapeHtml(r.youtubeTitle || r.productName)}"></iframe>
    </section>`
        : ''
    }
    ${sectionsHtml}
    <section>
      <h2>${escapeHtml(r.productName)} Real Cost &amp; Pricing Breakdown</h2>
      <table><tbody>${pricingRows}</tbody></table>
    </section>
    <section>
      <h2>${escapeHtml(r.productName)} Pros &amp; Warning Points</h2>
      <h3>What We Liked About ${escapeHtml(r.productName)}</h3>
      <ul>${r.pros.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      <h3>Warnings &amp; Things to Watch With ${escapeHtml(r.productName)}</h3>
      <ul>${r.limitations.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
    </section>
    <section>
      <h2>Common Questions About ${escapeHtml(r.primaryKeyword)}</h2>
      ${faqsHtml}
    </section>
    <section id="community-reviews">
      <h2>Community Reviews &amp; Comments for ${escapeHtml(r.productName)} (${r.feedbackProfile.totalReviews.toLocaleString()} Reader Reviews)</h2>
      <h5>Average rating ${r.feedbackProfile.averageRating.toFixed(2)} out of 5.0</h5>
    </section>
    <nav aria-label="Related SCAM Reviews">
      <h3>Compare ${escapeHtml(r.productName)} With Related SCAM Reviews</h3>
      <ul>${relatedHtml}</ul>
    </nav>
  </article>
</main>`;
}

function renderCatalogSeoBody(title: string, intro: string): string {
  const listHtml = DEFAULT_REVIEWS.map(
    (r) =>
      `<li><a href="${escapeHtml(r.canonicalPath)}">${escapeHtml(r.headline)}</a> — ${escapeHtml(r.deck)}</li>`
  ).join('');
  return `<main>
  <header>
    <h6>SCAM Review · Buyer Warning &amp; Honest Scam Checks</h6>
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(intro)}</p>
    <p>Try Roseram.com to build applications and websites in seconds, get free hosting and more (Save BIG).</p>
  </header>
  <section>
    <h2>All ${DEFAULT_REVIEWS.length} AI Tool, Agentic Coding &amp; App SCAM Reviews</h2>
    <ul>${listHtml}</ul>
  </section>
</main>`;
}

function prerenderDistHtmlPages() {
  const distDir = path.join(ROOT, 'dist');
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build before prerendering.');
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const stats = getBatchStats(DEFAULT_REVIEWS);

  // Copy sitemap.xml and robots.txt into dist if needed
  for (const fname of ['sitemap.xml', 'robots.txt']) {
    const src = path.join(ROOT, 'public', fname);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(distDir, fname));
    }
  }

  // 1. /reviews/index.html
  const reviewsHubDir = path.join(distDir, 'reviews');
  ensureDir(reviewsHubDir);
  fs.writeFileSync(
    path.join(reviewsHubDir, 'index.html'),
    buildHtmlShell(templateHtml, {
      title: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
      description: `Is Cursor AI, Devin AI, Sintra AI, Motion AI, or ChatGPT Plus a scam? Read ${stats.totalArticles} honest SCAM Reviews with video walkthroughs and ${stats.totalFeedback.toLocaleString()} reader reviews.`,
      keywords: [
        'SCAM Review',
        'AI tools scam review',
        'agentic coding scam check',
        'is Cursor AI a scam',
        'is Devin AI a scam',
        'is Sintra AI a scam',
      ],
      canonicalUrl: `${SITE_ORIGIN}/reviews`,
      ogType: 'website',
      imageUrl: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`,
      imageAlt: 'SCAM Review caution and verification desk checking AI tools and apps',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'SCAM Review – AI Tools, Agentic Coding & App Scam Checks',
        url: `${SITE_ORIGIN}/reviews`,
        numberOfItems: stats.totalArticles,
      },
      bodyHtml: renderCatalogSeoBody(
        'SCAM Review: Honest AI Tool & Agentic Coding Scam Checks',
        `Plain-English scam checks for ${stats.totalArticles} popular AI tools, agentic coding apps, and online services with ${stats.totalFeedback.toLocaleString()} reader reviews.`
      ),
    })
  );

  // 2. /reviews/scams/index.html
  const scamsHubDir = path.join(distDir, 'reviews/scams');
  ensureDir(scamsHubDir);
  fs.writeFileSync(
    path.join(scamsHubDir, 'index.html'),
    buildHtmlShell(templateHtml, {
      title: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
      description: `Check if an AI tool, agentic coding assistant, or website is a scam before you pay. Browse all ${stats.totalArticles} SCAM Reviews with video walkthroughs and reader reviews.`,
      keywords: ['is it a scam', 'SCAM Review', 'AI scam check', 'agentic coding scam review'],
      canonicalUrl: `${SITE_ORIGIN}/reviews/scams`,
      ogType: 'website',
      imageUrl: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`,
      imageAlt: 'SCAM Review caution and verification desk checking AI tools and apps',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Is It a Scam? AI Tools & Agentic Coding Checks | SCAM Review',
        url: `${SITE_ORIGIN}/reviews/scams`,
        numberOfItems: stats.totalArticles,
      },
      bodyHtml: renderCatalogSeoBody(
        'Is It a Scam? Honest Checks Before You Pay',
        `Check real prices, billing traps, video walkthroughs, and ${stats.totalFeedback.toLocaleString()} reader reviews before paying.`
      ),
    })
  );

  // 3. /how-we-check/index.html
  const howHubDir = path.join(distDir, 'how-we-check');
  ensureDir(howHubDir);
  fs.writeFileSync(
    path.join(howHubDir, 'index.html'),
    buildHtmlShell(templateHtml, {
      title: 'How We Check Every Website & App | SCAM Review',
      description:
        'Learn how SCAM Review checks online apps, AI tools, and agentic coding platforms for real pricing, hidden fees, easy cancellation, and genuine reader feedback.',
      keywords: ['how we check scams', 'SCAM Review process', 'honest app review checklist'],
      canonicalUrl: `${SITE_ORIGIN}/how-we-check`,
      ogType: 'website',
      imageUrl: `${SITE_ORIGIN}${HERO_BANNER_IMAGE}`,
      imageAlt: 'How SCAM Review checks websites and apps',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'How We Check Every Website & App | SCAM Review',
        url: `${SITE_ORIGIN}/how-we-check`,
      },
      bodyHtml: renderCatalogSeoBody(
        'How SCAM Review Checks Every Website & App',
        'Our four-step checklist checks company claims, real pricing, cancellation ease, and thousands of reader experiences.'
      ),
    })
  );

  // 4. All 108 individual /reviews/scams/<slug>/index.html static SEO pages
  for (const r of DEFAULT_REVIEWS) {
    const slugDir = path.join(distDir, 'reviews/scams', r.slug);
    ensureDir(slugDir);
    const fullTitle = `${r.metaTitle} | SCAM Review`;
    const canonicalUrl = `${SITE_ORIGIN}${r.canonicalPath}`;
    const imageUrl = `${SITE_ORIGIN}${r.coverImage || HERO_BANNER_IMAGE}`;

    const html = buildHtmlShell(templateHtml, {
      title: fullTitle,
      description: r.metaDescription,
      keywords: [r.primaryKeyword, ...r.secondaryKeywords, `${r.productName} review`, 'SCAM Review'],
      canonicalUrl,
      ogType: 'article',
      imageUrl,
      imageAlt: r.coverAlt || `${r.primaryKeyword} — ${r.productName}`,
      jsonLd: buildArticleJsonLd(r),
      bodyHtml: renderArticleSeoBody(r),
    });

    fs.writeFileSync(path.join(slugDir, 'index.html'), html);
  }

  console.log(`Pre-rendered ${DEFAULT_REVIEWS.length + 3} standalone static SEO HTML pages into dist/`);
}

if (IS_PRERENDER_ONLY) {
  prerenderDistHtmlPages();
} else {
  generateStandaloneTsxPages();
  generateSitemapAndRobots();
  generateNextJsDropIn();
  console.log(
    `Generated ${DEFAULT_REVIEWS.length + 3} independent .tsx pages in src/pages/, Next.js App Router files in roseram-nextjs/app/, and public/sitemap.xml + robots.txt`
  );
}
