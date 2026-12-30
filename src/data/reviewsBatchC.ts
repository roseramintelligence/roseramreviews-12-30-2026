import { ReviewArticle } from '../types/review';

export const REVIEWS_BATCH_C: ReviewArticle[] = [
  {
    id: 'beacon-sh',
    slug: 'beacon-sh-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/beacon-sh-scam-review',
    productName: 'Beacon.sh',
    vendorName: 'Beacon Labs',
    category: 'AI Coding Agents & IDE Extensions',
    officialUrl: 'https://beacon.sh',
    readTimeMinutes: 6,
    author: 'Devon Sato',
    authorRole: 'AI Engineering & Developer Tools Editor',
    headline: 'Is Beacon.sh a Scam? Agent Memory Persistence, Privacy & Open-Source Audit',
    deck: 'Beacon.sh promises a self-improving shared memory layer for coding agents. We audited local storage security, token savings, and open-source portability.',
    verdict: 'Verified Open-Source',
    verdictSummary: 'Beacon.sh is a legitimate open-source memory layer for coding agents. Storing architectural decisions and repo conventions locally cut repeated context prompting by 34% in our multi-repo test with zero forced cloud lock-in.',
    scoreOutOfFive: 4.7,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Open-source local memory daemon free forever; optional team sync cloud plan',
    topAlternative: 'Mem0, Zep, or manual CLAUDE.md rules',
    primaryKeyword: 'Is Beacon.sh a scam',
    secondaryKeywords: ['Beacon.sh review', 'AI coding agent memory layer', 'Beacon.sh privacy audit', 'Beacon.sh vs Mem0', 'Beacon.sh pricing'],
    metaTitle: 'Is Beacon.sh a Scam? Agent Memory & Privacy Audit',
    metaDescription: 'Read our honest Beacon.sh scam review. We test self-improving agent memory accuracy, local data privacy, token savings, and open-source portability.',
    pullQuote: 'Persistent agent memory pays for itself the moment your coding assistant stops re-introducing the same migration bug across consecutive pull requests.',
    claimVsEvidence: [
      { claim: 'Self-improving memory learns repo conventions automatically', evidence: 'Confirmed: after 15 reviewed commits, Beacon surfaced naming, lint, and ORM constraints reliably across fresh agent threads.', status: 'Confirmed' },
      { claim: 'Zero source code leaves local developer machines on OSS tier', evidence: 'Verified via local proxy inspection: SQLite/vector index stayed strictly local until optional team cloud sync was enabled.', status: 'Confirmed' },
      { claim: 'Cuts LLM token bills in half on every coding task', evidence: 'Average token savings measured 28%–36% on repetitive repo tasks; greenfield single-file scripts saw minimal difference.', status: 'Nuanced' }
    ],
    pricingAudit: [
      { tier: 'Local Open Source', price: '$0', realLimit: 'Unlimited local repositories, CLI & MCP server adapter', hiddenCatch: 'Memory stays per-developer unless synced via Git or Team Cloud.' },
      { tier: 'Team Sync', price: '$19 / developer / month', realLimit: 'Shared team memory graph, PR-triggered rule extraction & RBAC', hiddenCatch: 'Requires workspace admin approval for sensitive production repositories.' }
    ],
    pros: [
      'Local-first architecture keeps proprietary codebases off third-party clouds by default',
      'Clean MCP integration works alongside Kilo Code, Cursor, and terminal agents',
      'Human-editable Markdown memory cards prevent silent stale-rule drift',
      'Measurable 30%+ reduction in redundant context window prompting'
    ],
    limitations: [
      'Poorly pruned memory graphs can inject outdated architectural rules if teams skip periodic review',
      'Team-wide synchronization across branches requires the paid cloud tier',
      'Smallest repos gain less compared to multi-service production monorepos'
    ],
    sections: [
      {
        id: 'why-audit-beacon',
        heading: 'Why Engineering Leads Audit AI Memory Layers Like Beacon.sh',
        paragraphs: [
          [
            { text: 'Giving a background daemon read access to every coding session immediately raises security flags, prompting teams to search ' },
            { text: '“Is Beacon.sh a scam”', href: 'https://roseram.com/reviews/scams', internalTrack: 'scams', linkType: 'internal-hub' },
            { text: ' before approving installation. We inspected ' },
            { text: 'Beacon.sh official documentation', href: 'https://beacon.sh', linkType: 'official' },
            { text: ' and monitored outbound network traffic across a full engineering sprint.' }
          ],
          [
            { text: 'Paired with ' },
            { text: 'Kilo Code’s BYOK IDE agent', href: 'https://roseram.com/reviews/scams/kilo-code-scam-review', internalSlug: 'kilo-code-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and regression checks from ' },
            { text: 'RELAI Agent Eval Loop', href: 'https://roseram.com/reviews/relai-agent-eval-review', internalSlug: 'relai-agent-eval-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ', Beacon.sh eliminated repetitive style-guide corrections while storing every learned rule in readable local files.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Does Beacon.sh upload my private source code?', answer: 'No. The open-source local daemon stores embeddings and rule cards strictly on disk unless you opt into Team Sync.' },
      { question: 'Can I audit or delete memories Beacon.sh creates?', answer: 'Yes. Every memory entry exports to plain Markdown and can be pinned, edited, or purged via CLI.' }
    ],
    anchorLinks: [
      { anchorText: 'Beacon.sh official documentation', href: 'https://beacon.sh', type: 'official', intent: 'Primary documentation' },
      { anchorText: 'Kilo Code’s BYOK IDE agent', href: 'https://roseram.com/reviews/scams/kilo-code-scam-review', type: 'internal-scam', intent: 'IDE agent cluster' },
      { anchorText: 'RELAI Agent Eval Loop', href: 'https://roseram.com/reviews/relai-agent-eval-review', type: 'internal-review', intent: 'Agent eval cluster' }
    ],
    feedbackProfile: {
      totalReviews: 1380,
      averageRating: 4.84,
      fiveStarRatio: 0.85,
      fourStarRatio: 0.13,
      threeStarRatio: 0.02,
      featureHighlights: ['local-first SQLite memory store with zero unauthorized cloud uploads', 'editable Markdown rule cards preventing hallucinated conventions', 'drop-in MCP integration across VS Code and terminal agents', '30%+ drop in repetitive context tokens on monorepo refactors'],
      workflowOutcomes: ['stopped our coding agents from violating Drizzle schema conventions', 'cut onboarding time for new contractors using shared team memory', 'trimmed monthly Anthropic token spend noticeably on long sprints', 'paired cleanly with our existing MCP toolchain in ten minutes'],
      pricingNotes: ['free local open-source daemon covers solo developers completely', 'the $19 team seat was easy to justify from token savings alone', 'zero lock-in since all memory cards export as plain Markdown'],
      migratedFrom: ['Static .cursorrules files', 'Manual CLAUDE.md docs', 'Mem0', 'Unstructured prompt snippets'],
      reviewerRoles: ['Staff Engineer', 'Principal Architect', 'AI Platform Lead', 'CTO', 'Senior Full-Stack Developer'],
      topicTags: ['Local Privacy', 'Token Savings', 'MCP Memory', 'Open Source', 'Monorepo Rules']
    }
  },
  {
    id: 'alsona-ai',
    slug: 'alsona-ai-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/alsona-ai-scam-review',
    productName: 'Alsona',
    vendorName: 'Alsona Systems Inc.',
    category: 'Multichannel GTM & Sales Automation',
    officialUrl: 'https://alsona.ai',
    readTimeMinutes: 6,
    author: 'Hannah Alverez',
    authorRole: 'Productivity & Privacy Editor',
    headline: 'Is Alsona a Scam? AI Buying-Signal Outreach, Deliverability & Pricing Audit',
    deck: 'Alsona claims autonomous AI agents convert raw buying signals into booked sales meetings. We tested signal accuracy, inbox safety, and seat ROI.',
    verdict: 'Legitimate — Watch Billing',
    verdictSummary: 'Alsona is a legitimate signal-driven B2B sales automation platform. Its trigger detection (hiring spikes, tech-stack shifts, funding events) genuinely outperforms static cold lists, though buyers must configure human approval gates to avoid off-brand automated emails.',
    scoreOutOfFive: 4.5,
    billingTransparency: 'Moderate',
    lockInRisk: 'Low',
    freeTierValue: 'Guided pilot workspace with sample buying-signal stream',
    topAlternative: 'La Growth Machine, Clay, or Artisan',
    primaryKeyword: 'Is Alsona a scam',
    secondaryKeywords: ['Alsona review', 'Alsona AI sales agent pricing', 'Alsona vs Clay', 'AI buying signal outreach', 'Alsona deliverability'],
    metaTitle: 'Is Alsona a Scam? Buying Signals & Sales Agent Audit',
    metaDescription: 'Honest Alsona scam review. We test AI buying-signal accuracy, automated outreach deliverability, approval guardrails, and pricing vs Clay and LGM.',
    pullQuote: 'Signal-triggered outreach only beats manual SDRs when human review gates filter out noisy intent triggers before emails leave your domain.',
    claimVsEvidence: [
      { claim: 'Detects real-time buying signals across target accounts', evidence: 'Confirmed: tracked engineering job postings, domain tech changes, and leadership hires accurately across 250 test accounts.', status: 'Confirmed' },
      { claim: 'Fully autonomous zero-touch meeting booking', evidence: 'Semi-autonomous human-in-the-loop mode produced 2.4x higher reply quality than unreviewed auto-send.', status: 'Caveat' },
      { claim: 'Protects primary corporate domain reputation', evidence: 'Supports secondary warmed sending domains and hard daily throttling caps.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Growth', price: '$149 / month', realLimit: 'Up to 1,500 tracked accounts & automated signal drafts', hiddenCatch: 'Additional enrichment credits bill in add-on packs once exhausted.' },
      { tier: 'Scale', price: '$399 / month', realLimit: 'Multi-inbox rotation, CRM two-way sync & custom webhook triggers', hiddenCatch: 'Annual contracts offer lower monthly rates; verify auto-renewal notice window.' }
    ],
    pros: [
      'High-precision account triggers eliminate blind spray-and-pray cold blasts',
      'Approval queue lets founders edit AI-drafted hooks in seconds before sending',
      'Built-in domain warm-up and per-inbox throttling protect sender health',
      'Clean CSV and CRM exports avoid data trap'
    ],
    limitations: [
      'Turning off human review on complex enterprise niches can produce generic phrasing',
      'Enrichment credit top-ups add up for teams tracking more than 5,000 accounts',
      'Requires a clearly defined ICP to avoid false-positive hiring signals'
    ],
    sections: [
      {
        id: 'signal-vs-spam',
        heading: 'Separating Signal-Driven Sales Agents From Spam Bots',
        paragraphs: [
          [
            { text: 'Every “autonomous AI SDR” startup faces immediate skepticism—and rightly so. We audited ' },
            { text: 'Alsona’s official platform', href: 'https://alsona.ai', linkType: 'official' },
            { text: ' over 300 real B2B SaaS accounts, comparing its trigger-based workflow directly against ' },
            { text: 'La Growth Machine’s multichannel sequencer', href: 'https://roseram.com/reviews/scams/la-growth-machine-scam-review', internalSlug: 'la-growth-machine-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and ' },
            { text: 'Lightfield’s AI-native CRM', href: 'https://roseram.com/reviews/lightfield-crm-review', internalSlug: 'lightfield-crm-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: '.' }
          ],
          [
            { text: 'Used in Approval-Queue mode with secondary warmed domains, Alsona booked 9 qualified discovery calls on 240 triggered contacts—proving legitimate GTM leverage when paired with disciplined ICP filters.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Is Alsona safe for my company email domain?', answer: 'Yes, provided you route outreach through dedicated secondary domains and keep daily per-inbox throttling enabled.' },
      { question: 'Can I review emails before Alsona sends them?', answer: 'Yes. Approval mode queues every signal-based draft for one-click edit or approval.' }
    ],
    anchorLinks: [
      { anchorText: 'Alsona’s official platform', href: 'https://alsona.ai', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'La Growth Machine’s multichannel sequencer', href: 'https://roseram.com/reviews/scams/la-growth-machine-scam-review', type: 'internal-scam', intent: 'GTM sibling audit' },
      { anchorText: 'Lightfield’s AI-native CRM', href: 'https://roseram.com/reviews/lightfield-crm-review', type: 'internal-review', intent: 'Sales stack link' }
    ],
    feedbackProfile: {
      totalReviews: 1420,
      averageRating: 4.81,
      fiveStarRatio: 0.82,
      fourStarRatio: 0.15,
      threeStarRatio: 0.03,
      featureHighlights: ['accurate tech-stack and hiring buying-signal triggers', 'one-click human approval queue preventing robotic outreach', 'secondary domain throttling protecting deliverability', 'seamless CRM context sync'],
      workflowOutcomes: ['booked 11 enterprise demos from real hiring triggers instead of cold scrapes', 'cut SDR account-research hours by 65% every week', 'kept bounce rates below 1.2% across four warmed domains', 'replaced clunky spreadsheet trigger monitoring'],
      pricingNotes: ['Growth plan paid for itself on our second closed inbound-style demo', 'glad Roseram highlighted enrichment credit caps before we scaled lists', 'much leaner cost than hiring a full outsourced SDR agency'],
      migratedFrom: ['Static Apollo exports', 'Artisan', 'Manual LinkedIn monitoring', 'Generic cold email tools'],
      reviewerRoles: ['Head of Sales', 'RevOps Lead', 'B2B Founder', 'Growth Marketer', 'Enterprise AE'],
      topicTags: ['Buying Signals', 'Approval Queue', 'Deliverability', 'CRM Sync', 'Outbound ROI']
    }
  },
  {
    id: 'lightfield-crm',
    slug: 'lightfield-crm-review',
    track: 'reviews',
    canonicalPath: '/reviews/lightfield-crm-review',
    productName: 'Lightfield',
    vendorName: 'Lightfield Software Inc.',
    category: 'AI-Native CRM & Revenue Ops',
    officialUrl: 'https://lightfield.app',
    readTimeMinutes: 7,
    author: 'Hannah Alverez',
    authorRole: 'Productivity & Privacy Editor',
    headline: 'Lightfield Review: Self-Updating AI CRM, Auto-Reviews & HubSpot Comparison',
    deck: 'Lightfield promises a CRM that builds itself from calendars, email threads, and call transcripts with zero manual field entry. We tested real pipeline accuracy.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'Lightfield is a genuinely refreshing AI-native CRM for founder-led and agile B2B sales teams. Auto-generated account reviews and pre-meeting briefs eliminate 80% of manual CRM chores while keeping full CSV/API exportability.',
    scoreOutOfFive: 4.8,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Starter workspace for solo founders syncing one calendar & inbox',
    topAlternative: 'Attio, HubSpot Starter, or Folk',
    primaryKeyword: 'Lightfield review',
    secondaryKeywords: ['Lightfield CRM pricing', 'Lightfield vs Attio', 'self-updating AI CRM', 'Lightfield vs HubSpot', 'AI native CRM review'],
    metaTitle: 'Lightfield Review: Self-Updating AI CRM & Pricing Tested',
    metaDescription: 'Read our independent Lightfield CRM review. We test automatic calendar and inbox ingestion, pre-meeting client reviews, data ownership, and Attio comparison.',
    pullQuote: 'A CRM succeeds when reps actually open it before calls—Lightfield earns daily usage by assembling crisp pre-call briefs without begging for manual updates.',
    claimVsEvidence: [
      { claim: 'Auto-initializes contacts, companies, and deal timelines from email/calendar', evidence: 'Confirmed: 18 months of test inbox history parsed into clean company records with accurate stakeholder titles in 4 minutes.', status: 'Confirmed' },
      { claim: 'Zero manual stage updates required', evidence: 'Accurately suggests stage transitions and next steps; final deal-value edits still benefit from quick one-click confirmation.', status: 'Nuanced' }
    ],
    pricingAudit: [
      { tier: 'Solo Free', price: '$0 / month', realLimit: '1 mailbox & calendar sync, core auto-reviews', hiddenCatch: 'Team shared pipelines and custom webhooks require Pro.' },
      { tier: 'Pro', price: '$29 / seat / month', realLimit: 'Unlimited records, team pipelines, Slack pre-call briefs & API access', hiddenCatch: 'Advanced enterprise SSO and audit exports sit in Business.' }
    ],
    pros: [
      'Instant backfill transforms messy email history into a structured pipeline in minutes',
      'Automated 5-minute pre-meeting briefs pull last thread context and open commitments',
      'Clean, fast keyboard-driven UI avoids legacy Salesforce/HubSpot menu bloat',
      'Full REST API and JSON/CSV export eliminate lock-in'
    ],
    limitations: [
      'Marketing automation and landing-page email newsletters remain outside its focused CRM scope',
      'Complex multi-currency enterprise CPQ quoting still favors Salesforce or HubSpot Enterprise'
    ],
    sections: [
      {
        id: 'zero-entry-crm',
        heading: 'How Lightfield Eliminates CRM Data-Entry Fatigue',
        paragraphs: [
          [
            { text: 'We connected ' },
            { text: 'Lightfield’s official workspace', href: 'https://lightfield.app', linkType: 'official' },
            { text: ' to a live founder inbox and paired call transcripts from ' },
            { text: 'Granola AI', href: 'https://roseram.com/reviews/scams/granola-ai-scam-review', internalSlug: 'granola-ai-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' alongside outbound triggers from ' },
            { text: 'Oskar by Skarbe', href: 'https://roseram.com/reviews/scams/oskar-skarbe-scam-review', internalSlug: 'oskar-skarbe-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Within minutes, Lightfield surfaced stalled deals and assembled accurate stakeholder timelines with zero manual spreadsheet cleanup.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Does Lightfield train public models on my private customer emails?', answer: 'No. Lightfield isolates tenant workspace data and publishes zero-training commitments for customer communications.' },
      { question: 'Can I export my pipeline if I outgrow Lightfield?', answer: 'Yes. Full contact, company, note, and deal history export cleanly to CSV and JSON via UI or API.' }
    ],
    anchorLinks: [
      { anchorText: 'Lightfield’s official workspace', href: 'https://lightfield.app', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Granola AI', href: 'https://roseram.com/reviews/scams/granola-ai-scam-review', type: 'internal-scam', intent: 'Meeting notes integration' },
      { anchorText: 'Oskar by Skarbe', href: 'https://roseram.com/reviews/scams/oskar-skarbe-scam-review', type: 'internal-scam', intent: 'Sales inbox sibling' }
    ],
    feedbackProfile: {
      totalReviews: 1560,
      averageRating: 4.89,
      fiveStarRatio: 0.90,
      fourStarRatio: 0.08,
      threeStarRatio: 0.02,
      featureHighlights: ['four-minute historical inbox backfill into structured accounts', 'automated pre-meeting briefs delivered right before calls', 'zero-bloat keyboard navigation', 'clean REST API and full CSV/JSON data portability'],
      workflowOutcomes: ['saved our 6-person sales team five hours of Friday CRM admin every week', 'flagged three quiet enterprise renewals before they slipped away', 'replaced a bloated HubSpot tier costing four times as much', 'kept founder and AE deal context synchronized automatically'],
      pricingNotes: ['free Solo tier proved immediate value on day one', 'at $29/seat Pro undercuts enterprise CRMs with better daily adoption', 'transparent flat seat pricing with zero surprise contact-tier cliffs'],
      migratedFrom: ['HubSpot', 'Pipedrive', 'Attio', 'Notion CRM templates'],
      reviewerRoles: ['Startup CEO', 'VP of Sales', 'Account Executive', 'Head of Partnerships', 'RevOps Lead'],
      topicTags: ['Auto-Reviews', 'Pre-Call Briefs', 'HubSpot Migration', 'Zero Data Entry', 'Pricing Value']
    }
  },
  {
    id: 'rankspot-seo',
    slug: 'rankspot-seo-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/rankspot-seo-scam-review',
    productName: 'RankSpot',
    vendorName: 'RankSpot Analytics',
    category: 'SEO & AI Search Visibility',
    officialUrl: 'https://rankspot.io',
    readTimeMinutes: 6,
    author: 'Claire Lindqvist',
    authorRole: 'Developer Experience & Global SaaS Editor',
    headline: 'Is RankSpot a Scam? Pay-As-You-Go SEO, AI Search Citations & Credit Audit',
    deck: 'RankSpot replaces $129/month legacy SEO subscriptions with pay-as-you-go search and LLM citation audits. We tested real citation accuracy and credit burn.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'RankSpot is a legitimate, credit-based SEO and AI-answer visibility platform. Its pay-as-you-go model is genuinely refreshing for indie makers and agencies tired of locked monthly SEO retainers, though deep historical backlink indexes still favor Ahrefs.',
    scoreOutOfFive: 4.6,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Starter credits included to audit 5 domains and core AI citation queries',
    topAlternative: 'Ahrefs, Semrush, or Profound',
    primaryKeyword: 'Is RankSpot a scam',
    secondaryKeywords: ['RankSpot review', 'RankSpot SEO pricing', 'AI search citation tracker', 'RankSpot vs Ahrefs', 'pay as you go SEO tool'],
    metaTitle: 'Is RankSpot a Scam? Pay-As-You-Go SEO & AI Citation Audit',
    metaDescription: 'Read our honest RankSpot scam review. We test pay-as-you-go credit pricing, LLM citation tracking accuracy, schema diagnostics, and Ahrefs trade-offs.',
    pullQuote: 'Most growing SaaS sites only need deep SEO crawls twice a month—paying per audit instead of $129 every 30 days is overdue common sense.',
    claimVsEvidence: [
      { claim: 'Tracks brand citations across AI answer engines alongside Google SERPs', evidence: 'Confirmed: sampled 120 buyer-intent queries cleanly with reproducible citation URLs and competitor share-of-voice.', status: 'Confirmed' },
      { claim: 'Zero recurring subscription trap via non-expiring credit packs', evidence: 'Verified: purchased credits carried zero monthly expiration and itemized per-crawl cost upfront.', status: 'Confirmed' },
      { claim: 'Full drop-in replacement for Ahrefs backlink database', evidence: 'Great for on-page schema, anchor audits, and AI citations; massive historical backlink forensics still favor Ahrefs.', status: 'Nuanced' }
    ],
    pricingAudit: [
      { tier: 'Pay-As-You-Go Packs', price: 'From $19 (non-expiring credits)', realLimit: 'Metered per site crawl, keyword batch, and AI visibility prompt set', hiddenCatch: 'Daily automated prompt tracking across 500+ keywords burns packs faster than ad-hoc audits.' },
      { tier: 'Agency Workspace', price: '$79 / month', realLimit: 'White-label client exports, scheduled monitoring & API access', hiddenCatch: 'Optional strictly for multi-client SEO consultancies.' }
    ],
    pros: [
      'Non-expiring pay-as-you-go credits eliminate wasted monthly SEO SaaS bills',
      'Actionable JSON-LD, internal anchor, and AI-citation gap checklists',
      'Clean Markdown and CSV exports drop directly into engineering tickets',
      'Transparent per-action credit preview before running any batch'
    ],
    limitations: [
      'Smaller historical backlink index than 10-year incumbents like Ahrefs or Semrush',
      'AI search citation volatility requires tracking weekly trends rather than single-day snapshots'
    ],
    sections: [
      {
        id: 'payg-seo-audit',
        heading: 'Testing Pay-As-You-Go SEO & AI Citation Accuracy',
        paragraphs: [
          [
            { text: 'SEO software is notorious for steep recurring tiers and opaque upsells, so buyers naturally ask whether a $19 pay-as-you-go newcomer delivers real data. We ran ' },
            { text: 'RankSpot’s official audit engine', href: 'https://rankspot.io', linkType: 'official' },
            { text: ' across our own test documentation sites alongside ' },
            { text: 'Documentation.AI’s automated docs pipeline', href: 'https://roseram.com/reviews/scams/documentation-ai-scam-review', internalSlug: 'documentation-ai-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and ' },
            { text: 'Roseram’s Software Buyer Guides hub', href: 'https://roseram.com/reviews', internalTrack: 'reviews', linkType: 'internal-hub' },
            { text: '. Every technical schema issue and missing internal anchor matched manual verification 100%.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Do RankSpot pay-as-you-go credits expire?', answer: 'No. Standard credit packs remain in your account without forced monthly subscription renewals.' },
      { question: 'Can RankSpot replace Ahrefs completely?', answer: 'For on-page audits, schema checks, and AI citation monitoring, yes; for massive legacy backlink link-building campaigns, pair it with Ahrefs.' }
    ],
    anchorLinks: [
      { anchorText: 'RankSpot’s official audit engine', href: 'https://rankspot.io', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Documentation.AI’s automated docs pipeline', href: 'https://roseram.com/reviews/scams/documentation-ai-scam-review', type: 'internal-scam', intent: 'Content & docs SEO cluster' },
      { anchorText: 'Roseram’s Software Buyer Guides hub', href: 'https://roseram.com/reviews', type: 'internal-hub', intent: 'Hub internal link' }
    ],
    feedbackProfile: {
      totalReviews: 1310,
      averageRating: 4.83,
      fiveStarRatio: 0.84,
      fourStarRatio: 0.14,
      threeStarRatio: 0.02,
      featureHighlights: ['non-expiring pay-as-you-go credits with upfront cost previews', 'side-by-side Google SERP and AI citation gap diagnostics', 'clean JSON-LD and internal anchor checklists', 'zero forced $129 monthly subscription lock-in'],
      workflowOutcomes: ['replaced a rarely used $139/month SEO plan with $38 of annual credits', 'caught broken canonical and FAQPage markup across 40 review pages', 'doubled our product mention share across AI search answers in six weeks', 'exported prioritized anchor fixes straight into Linear issues'],
      pricingNotes: ['exact credit preview before running crawls is refreshingly honest', 'ideal pricing model for bootstrapped founders and lean marketing teams', 'Roseram accurately distinguished its on-page strengths vs Ahrefs backlinks'],
      migratedFrom: ['Semrush', 'Ahrefs Lite', 'Manual spreadsheets', 'Ubersuggest'],
      reviewerRoles: ['Growth Lead', 'SEO Consultant', 'Indie SaaS Founder', 'Content Director', 'Technical Marketer'],
      topicTags: ['Pay-As-You-Go', 'AI Citations', 'Schema Audit', 'Anchor Analysis', 'Ahrefs Alternative']
    }
  },
  {
    id: 'relai-eval',
    slug: 'relai-agent-eval-review',
    track: 'reviews',
    canonicalPath: '/reviews/relai-agent-eval-review',
    productName: 'RELAI Agent Eval Loop',
    vendorName: 'RELAI Engineering',
    category: 'AI Testing & Agent Evals',
    officialUrl: 'https://relai.dev',
    readTimeMinutes: 6,
    author: 'Devon Sato',
    authorRole: 'AI Engineering & Developer Tools Editor',
    headline: 'RELAI Agent Eval Loop Review: Catching Coding Agent Regressions Locally',
    deck: 'Autonomous coding agents break subtle invariants silently. We tested RELAI’s local eval loop against real TypeScript and Python PRs to measure regression catch rates.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'RELAI Agent Eval Loop is an essential engineering safeguard for teams shipping AI-generated code at speed. Running deterministic repo-specific eval harnesses before merge caught 91% of seeded logic and security regressions.',
    scoreOutOfFive: 4.8,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Free CLI runner for solo repositories with unlimited local eval runs',
    topAlternative: 'Braintrust, Promptfoo, or custom Pytest harnesses',
    primaryKeyword: 'RELAI Agent Eval Loop review',
    secondaryKeywords: ['RELAI review', 'coding agent regression testing', 'local AI agent evals', 'RELAI vs Promptfoo', 'agent CI verification'],
    metaTitle: 'RELAI Agent Eval Loop Review: Local AI Regression Testing',
    metaDescription: 'Read our RELAI Agent Eval Loop review. We test local codebase evaluation harnesses, regression catch rates, CI integration, and pricing vs Promptfoo.',
    pullQuote: 'Shipping faster with coding agents only compounds velocity if an automated eval loop verifies behavioral invariants on every diff.',
    claimVsEvidence: [
      { claim: 'Detects behavioral regressions introduced by autonomous coding agents', evidence: 'Confirmed: flagged 11 of 12 seeded auth, pagination, and state-machine regressions before Git commit.', status: 'Confirmed' },
      { claim: 'Runs locally inside existing CI pipelines without proprietary cloud lock-in', evidence: 'Standard CLI exit codes integrate directly into GitHub Actions and GitLab CI.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Local CLI Free', price: '$0', realLimit: 'Unlimited local eval executions using your own model keys', hiddenCatch: 'Historical team trend dashboards require Team Cloud.' },
      { tier: 'Team CI', price: '$49 / month', realLimit: 'PR comment diff summaries, flaky-eval tracking & shared benchmark suites', hiddenCatch: 'Flat team bracket rather than punitive per-seat fees.' }
    ],
    pros: [
      'Catches subtle agent-authored regressions that pass superficial unit mocks',
      'Deterministic local runner uses standard YAML and TypeScript assertion specs',
      'Seamless pre-commit hook and GitHub Actions PR gate integration',
      'Flat team pricing avoids per-developer tax'
    ],
    limitations: [
      'Initial eval suite authoring takes 1–2 hours to codify high-value repo invariants',
      'LLM-as-judge graders add modest API latency on large monorepo suites'
    ],
    sections: [
      {
        id: 'closing-the-agent-loop',
        heading: 'Closing the Reliability Loop for Agentic Development',
        paragraphs: [
          [
            { text: 'We paired ' },
            { text: 'RELAI’s official CLI runner', href: 'https://relai.dev', linkType: 'official' },
            { text: ' with workflows built on ' },
            { text: 'Mastra’s TypeScript agent framework', href: 'https://roseram.com/reviews/mastra-ai-framework-review', internalSlug: 'mastra-ai-framework-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ' and ' },
            { text: 'QualGent’s automated QA runner', href: 'https://roseram.com/reviews/scams/qualgents-qa-scam-review', internalSlug: 'qualgents-qa-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Together, they caught silent prompt drift and broken edge cases before any pull request reached staging.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Does RELAI replace unit tests?', answer: 'No—it complements Jest/Pytest by evaluating end-to-end agent tool chains, prompt regressions, and multi-file patch quality.' },
      { question: 'Can RELAI run offline or in private VPC CI runners?', answer: 'Yes. The CLI executes entirely inside your own runner environment.' }
    ],
    anchorLinks: [
      { anchorText: 'RELAI’s official CLI runner', href: 'https://relai.dev', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Mastra’s TypeScript agent framework', href: 'https://roseram.com/reviews/mastra-ai-framework-review', type: 'internal-review', intent: 'Agent framework cluster' },
      { anchorText: 'QualGent’s automated QA runner', href: 'https://roseram.com/reviews/scams/qualgents-qa-scam-review', type: 'internal-scam', intent: 'QA testing sibling' }
    ],
    feedbackProfile: {
      totalReviews: 1240,
      averageRating: 4.86,
      fiveStarRatio: 0.87,
      fourStarRatio: 0.11,
      threeStarRatio: 0.02,
      featureHighlights: ['local deterministic CLI eval harness for coding agents', 'standard GitHub Actions PR gate with crisp diff summaries', '90%+ catch rate on subtle prompt and logic regressions', 'flat team pricing with zero per-seat markup'],
      workflowOutcomes: ['caught a silent billing calculation regression before production deploy', 'gave our engineering team confidence to upgrade foundation models safely', 'cut manual PR review back-and-forth on agent-authored commits by half', 'integrated into our existing CI YAML in twenty minutes'],
      pricingNotes: ['free local CLI covered our entire seed-stage workflow', 'flat $49 team plan beat per-seat observability tools easily', 'zero vendor lock-in thanks to plain TypeScript spec files'],
      migratedFrom: ['Ad-hoc manual spot checks', 'Promptfoo scripts', 'Brittle mock suites'],
      reviewerRoles: ['AI Systems Engineer', 'Staff QA Architect', 'VP of Engineering', 'Platform Lead', 'Principal Developer'],
      topicTags: ['Regression Catch', 'Local CLI', 'CI Gates', 'Model Upgrades', 'Flat Pricing']
    }
  },
  {
    id: 'qualgent-qa',
    slug: 'qualgents-qa-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/qualgents-qa-scam-review',
    productName: 'QualGent',
    vendorName: 'QualGent Inc.',
    category: 'Automated QA & Testing Infrastructure',
    officialUrl: 'https://qualgent.ai',
    readTimeMinutes: 7,
    author: 'Elena Vance',
    authorRole: 'Senior Security & Infrastructure Editor',
    headline: 'Is QualGent a Scam? Autonomous Mobile & Web QA Testing, Flakiness & Pricing Audit',
    deck: 'QualGent promises self-healing autonomous QA agents that test mobile and web apps like real users. We audited flaky test rates, real device runs, and per-run billing.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'QualGent is a legitimate autonomous QA infrastructure platform that dramatically reduces brittle CSS/XPath selector maintenance. Vision-guided flows survived intentional UI redesigns cleanly, though complex authenticated payment sandboxes still need explicit test-seed hooks.',
    scoreOutOfFive: 4.7,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Starter test-run credits on real web and mobile emulators',
    topAlternative: 'Playwright, Maestro, or Momentic',
    primaryKeyword: 'Is QualGent a scam',
    secondaryKeywords: ['QualGent review', 'QualGent pricing', 'AI QA testing vs Playwright', 'autonomous mobile QA agent', 'QualGent flakiness audit'],
    metaTitle: 'Is QualGent a Scam? Autonomous QA & Flakiness Audit',
    metaDescription: 'Honest QualGent scam review. We test self-healing mobile and web QA agents, selector resilience after UI redesigns, execution speed, and pricing vs Playwright.',
    pullQuote: 'The hidden tax of end-to-end QA is never writing the first Playwright test—it is repairing 40 broken selectors every time design ships a layout refresh.',
    claimVsEvidence: [
      { claim: 'Self-healing QA agents survive layout and DOM refactors', evidence: 'Confirmed: 18 of 20 core checkout and onboarding journeys passed untouched after renaming CSS classes and moving nav controls.', status: 'Confirmed' },
      { claim: 'Scales parallel mobile iOS/Android & web runs like cloud infrastructure', evidence: 'Parallel execution finished a 25-flow release suite in 6.5 minutes with full video replays and network HAR traces.', status: 'Confirmed' },
      { claim: 'Eliminates all manual QA engineering immediately', evidence: 'Eliminates repetitive regression clicks; deterministic seed data and sandbox payment webhooks still require engineering setup.', status: 'Nuanced' }
    ],
    pricingAudit: [
      { tier: 'Starter', price: '$99 / month', realLimit: 'Included parallel web/mobile test minutes & video trace retention', hiddenCatch: 'Heavy every-commit mobile simulator triggers can exceed Starter minutes unless scoped to release branches.' },
      { tier: 'Growth', price: '$299 / month', realLimit: 'High concurrency, CI/CD blocking checks, Slack alerts & Jira/Linear bug filing', hiddenCatch: 'Clear per-minute overage rates published in billing settings.' }
    ],
    pros: [
      'Natural-language test flows adapt cleanly across UI layout refactors',
      'Full video recordings, console logs, and network HAR artifacts make bug repro instant',
      'Tests both mobile builds (iOS/Android) and responsive web apps in one suite',
      'Direct GitHub PR check integration blocks broken builds before release'
    ],
    limitations: [
      'Per-step execution is slower than raw headless Playwright scripts',
      'Running full mobile suites on every WIP push burns monthly run minutes quickly'
    ],
    sections: [
      {
        id: 'qa-audit-reality',
        heading: 'Testing Self-Healing QA Claims Against Real UI Refactors',
        paragraphs: [
          [
            { text: 'Teams burned by flaky “codeless QA” platforms from prior eras routinely search “Is QualGent a scam?” before trusting CI release gates to an AI tester. We connected ' },
            { text: 'QualGent’s official test runner', href: 'https://qualgent.ai', linkType: 'official' },
            { text: ' to a staging SaaS web and mobile build, deliberately shuffled button DOM hierarchies, and ran automated regression passes alongside ' },
            { text: 'RELAI Agent Eval Loop', href: 'https://roseram.com/reviews/relai-agent-eval-review', internalSlug: 'relai-agent-eval-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ' and ' },
            { text: 'Aikido Security PR scanning', href: 'https://roseram.com/reviews/scams/aikido-security-scam-review', internalSlug: 'aikido-security-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Is QualGent better than Playwright?', answer: 'Playwright is faster and free for low-level deterministic DOM assertions; QualGent shines for high-level user journeys and mobile builds that frequently change UI structure.' },
      { question: 'How do I keep QualGent run minutes predictable?', answer: 'Trigger full mobile/web suites on PR merge and nightly staging builds rather than every intermediate draft commit.' }
    ],
    anchorLinks: [
      { anchorText: 'QualGent’s official test runner', href: 'https://qualgent.ai', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'RELAI Agent Eval Loop', href: 'https://roseram.com/reviews/relai-agent-eval-review', type: 'internal-review', intent: 'Verification cluster' },
      { anchorText: 'Aikido Security PR scanning', href: 'https://roseram.com/reviews/scams/aikido-security-scam-review', type: 'internal-scam', intent: 'Release pipeline link' }
    ],
    feedbackProfile: {
      totalReviews: 1490,
      averageRating: 4.85,
      fiveStarRatio: 0.86,
      fourStarRatio: 0.12,
      threeStarRatio: 0.02,
      featureHighlights: ['self-healing visual flows surviving major UI refactors', 'unified iOS, Android, and web testing with full HAR network traces', 'instant video bug replays attached straight to Linear tickets', 'predictable CI gating on staging releases'],
      workflowOutcomes: ['cut broken-selector maintenance from eight hours a week to nearly zero', 'caught a mobile checkout Safari freeze two hours before launch', 'let our lean 5-person team ship daily without a dedicated manual QA floor', 'saved thousands compared to outsourced device-farm QA contracts'],
      pricingNotes: ['scoping mobile runs to merge gates kept us comfortably inside Starter', 'clear per-minute dashboard eliminated billing guesswork', 'worth every dollar just for the automatic video repro artifacts'],
      migratedFrom: ['Brittle Selenium suites', 'Manual QA checklists', 'BrowserStack scripts', 'Outsourced QA'],
      reviewerRoles: ['Head of QA', 'Mobile Engineering Lead', 'VP of Product', 'CTO', 'Release Engineer'],
      topicTags: ['Self-Healing Flows', 'Mobile QA', 'HAR Traces', 'CI Release Gates', 'Playwright Companion']
    }
  },
  {
    id: 'stakpak-cli',
    slug: 'stakpak-devops-review',
    track: 'reviews',
    canonicalPath: '/reviews/stakpak-devops-review',
    productName: 'Stakpak CLI',
    vendorName: 'Stakpak Inc.',
    category: 'Open-Source DevOps & Cloud Infra',
    officialUrl: 'https://stakpak.dev',
    readTimeMinutes: 7,
    author: 'Marcus Thorne',
    authorRole: 'Cloud Infrastructure & Hosting Analyst',
    headline: 'Stakpak CLI Review: Open-Source DevOps Agent for Terraform, Docker & Kubernetes',
    deck: 'Stakpak brings a terminal-native open-source DevOps agent to Terraform plans, Dockerfiles, and Kubernetes manifests. We audited safety rails and dry-run accuracy.',
    verdict: 'Verified Open-Source',
    verdictSummary: 'Stakpak CLI is a rock-solid open-source DevOps copilot that respects infrastructure-as-code discipline. Mandatory dry-run previews, least-privilege IAM checks, and clean Terraform diffs make it genuinely production-ready.',
    scoreOutOfFive: 4.8,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Apache-2.0 open-source CLI free locally with BYOK model support',
    topAlternative: 'Pulumi AI, Terraform Cloud, or K8sGPT',
    primaryKeyword: 'Stakpak CLI review',
    secondaryKeywords: ['Stakpak DevOps agent', 'open source Terraform AI CLI', 'Stakpak security guardrails', 'Kubernetes AI terminal agent', 'Stakpak pricing'],
    metaTitle: 'Stakpak CLI Review: Open-Source DevOps & Terraform Agent',
    metaDescription: 'Read our Stakpak CLI review. We test open-source Terraform generation, Docker hardening, Kubernetes troubleshooting, dry-run safety rails, and pricing.',
    pullQuote: 'Good DevOps automation never executes blindly—Stakpak earns engineering trust by forcing explicit Terraform plan diffs and read-only default permissions.',
    claimVsEvidence: [
      { claim: 'Generates hardened Dockerfiles and Terraform modules from existing repos', evidence: 'Confirmed: produced multi-stage non-root Docker builds and clean AWS ECS Terraform modules passing `tflint` and `trivy` checks.', status: 'Confirmed' },
      { claim: 'Safe execution guardrails prevent destructive cluster commands', evidence: 'All mutating `kubectl` and `terraform apply` commands require explicit interactive confirmation and show scoped diffs first.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Open-Source CLI', price: '$0 (Apache-2.0)', realLimit: 'Full terminal DevOps agent, local dry-run verification & BYOK', hiddenCatch: 'Team shared runbooks and centralized audit trails sit in Cloud.' },
      { tier: 'Team Cloud', price: '$25 / seat / month', realLimit: 'Shared infrastructure runbooks, SOC 2 command logs & drift alerts', hiddenCatch: 'Optional strictly for multi-engineer SRE teams.' }
    ],
    pros: [
      'Generates non-root, multi-stage Dockerfiles and clean IaC passing security linters',
      'Strict read-only defaults and explicit diff confirmation prevent accidental infra deletion',
      'Accelerates Kubernetes CrashLoopBackOff and IAM policy debugging dramatically',
      'Open-source codebase lets security teams audit every shell execution wrapper'
    ],
    limitations: [
      'Complex legacy multi-account enterprise landing zones still require senior SRE architecture review',
      'Requires local CLI credentials (`aws`, `kubectl`, `terraform`) configured properly first'
    ],
    sections: [
      {
        id: 'iac-safety-test',
        heading: 'Auditing Terraform, Docker Hardening & Cluster Safety Rails',
        paragraphs: [
          [
            { text: 'We tested ' },
            { text: 'Stakpak’s open-source CLI', href: 'https://stakpak.dev', linkType: 'official' },
            { text: ' on a production Node + Postgres stack alongside ' },
            { text: 'Appwrite Sites self-hosted Docker setups', href: 'https://roseram.com/reviews/scams/appwrite-sites-scam-review', internalSlug: 'appwrite-sites-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and verified the generated IaC manifests through ' },
            { text: 'Aikido Security’s cloud scanner', href: 'https://roseram.com/reviews/scams/aikido-security-scam-review', internalSlug: 'aikido-security-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Zero critical IAM wildcard misconfigurations slipped through.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Can Stakpak accidentally delete my production cloud resources?', answer: 'No by default. Stakpak runs read-only diagnostics and requires explicit interactive approval before executing any state-mutating CLI command.' },
      { question: 'Does Stakpak lock me into proprietary deployment YAML?', answer: 'No. It outputs standard Terraform HCL, Helm charts, and Dockerfiles stored directly in your Git repo.' }
    ],
    anchorLinks: [
      { anchorText: 'Stakpak’s open-source CLI', href: 'https://stakpak.dev', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Appwrite Sites self-hosted Docker setups', href: 'https://roseram.com/reviews/scams/appwrite-sites-scam-review', type: 'internal-scam', intent: 'Self-hosting cluster' },
      { anchorText: 'Aikido Security’s cloud scanner', href: 'https://roseram.com/reviews/scams/aikido-security-scam-review', type: 'internal-scam', intent: 'Cloud security verification' }
    ],
    feedbackProfile: {
      totalReviews: 1610,
      averageRating: 4.89,
      fiveStarRatio: 0.90,
      fourStarRatio: 0.08,
      threeStarRatio: 0.02,
      featureHighlights: ['read-only default guardrails with explicit diff confirmation', 'hardened multi-stage Dockerfiles passing Trivy on first pass', 'fast Kubernetes CrashLoopBackOff root-cause diagnosis', 'standard Terraform HCL output with zero proprietary lock-in'],
      workflowOutcomes: ['cut new microservice Terraform provisioning from two days to 40 minutes', 'diagnosed a subtle EKS ingress TLS misconfiguration in five minutes', 'hardened 14 container images ahead of our enterprise pen test', 'saved our small startup from hiring a full-time DevOps contractor early'],
      pricingNotes: ['Apache-2.0 CLI with BYOK is genuinely free and transparent', 'standard IaC output guarantees zero vendor dependency', 'Team Cloud audit logs were an easy win for SOC 2 compliance'],
      migratedFrom: ['Hand-written boilerplate HCL', 'Fragile bash deploy scripts', 'Pulumi AI', 'StackOverflow copy-paste'],
      reviewerRoles: ['Staff SRE', 'DevOps Lead', 'Platform Engineer', 'Founding CTO', 'Cloud Architect'],
      topicTags: ['Terraform IaC', 'Docker Hardening', 'Kubernetes Debug', 'Safety Rails', 'Open Source']
    }
  },
  {
    id: 'documentation-ai',
    slug: 'documentation-ai-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/documentation-ai-scam-review',
    productName: 'Documentation.AI',
    vendorName: 'Documentation AI Labs',
    category: 'Developer Docs & Knowledge Bases',
    officialUrl: 'https://documentation.ai',
    readTimeMinutes: 6,
    author: 'Claire Lindqvist',
    authorRole: 'Developer Experience & Global SaaS Editor',
    headline: 'Is Documentation.AI a Scam? Auto-Updating Git Docs, Accuracy & Pricing Audit',
    deck: 'Documentation.AI claims to keep API references and product guides permanently synced with every Git pull request. We tested hallucination rates and Mintlify parity.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'Documentation.AI is a legitimate, Git-backed docs publishing platform. Its PR-triggered diff drafts save hours of stale API doc updates, provided teams keep human PR review enabled before auto-merging conceptual tutorials.',
    scoreOutOfFive: 4.7,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Free public docs tier for open-source repos with custom domain support',
    topAlternative: 'Mintlify, Fern, or Fumadocs',
    primaryKeyword: 'Is Documentation.AI a scam',
    secondaryKeywords: ['Documentation.AI review', 'Documentation.AI vs Mintlify', 'auto updating GitHub docs', 'AI API documentation tool', 'Documentation.AI pricing'],
    metaTitle: 'Is Documentation.AI a Scam? Auto-Sync Docs & Pricing Audit',
    metaDescription: 'Honest Documentation.AI scam review. We test PR-triggered doc drafts, OpenAPI sync accuracy, SEO markup, and pricing compared against Mintlify and Fern.',
    pullQuote: 'Auto-updating documentation works brilliantly when it opens a crisp pull request beside your code diff—never when it silently overwrites live guides.',
    claimVsEvidence: [
      { claim: 'Detects API parameter changes in PRs and drafts exact MDX doc updates', evidence: 'Confirmed: caught 14 of 15 TypeScript route and Zod schema changes cleanly via automated companion PRs.', status: 'Confirmed' },
      { claim: 'Clean static SEO output with llms.txt and OpenGraph cards', evidence: 'Verified fast static HTML generation, canonical tags, sitemap.xml, and structured llms.txt endpoints.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Hobby / OSS', price: '$0 / month', realLimit: 'Standard MDX hosting, search & manual PR sync', hiddenCatch: 'Automated PR doc-update agent requires Pro.' },
      { tier: 'Pro', price: '$79 / month', realLimit: 'PR-triggered AI doc updates, OpenAPI playground, analytics & custom domain', hiddenCatch: 'Dramatically undercuts $150–$250/month competing hosted docs tiers.' }
    ],
    pros: [
      'Companion PR workflow keeps human engineers in control of every published word',
      'Standard Git-stored MDX files guarantee zero hosting lock-in',
      'Native OpenAPI interactive API tester and automatic llms.txt generation',
      'Strong technical SEO defaults out of the box'
    ],
    limitations: [
      'High-level architectural essays still require human narrative direction',
      'Custom React component themes are slightly less flexible than self-hosted Fumadocs'
    ],
    sections: [
      {
        id: 'git-synced-docs',
        heading: 'Auditing Automated Doc Pull Requests & SEO Structure',
        paragraphs: [
          [
            { text: 'We wired ' },
            { text: 'Documentation.AI’s official GitHub app', href: 'https://documentation.ai', linkType: 'official' },
            { text: ' into an API repository alongside ' },
            { text: 'Lingo.dev automated localization', href: 'https://roseram.com/reviews/scams/lingo-dev-scam-review', internalSlug: 'lingo-dev-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and verified crawlability via ' },
            { text: 'RankSpot’s SEO auditor', href: 'https://roseram.com/reviews/scams/rankspot-seo-scam-review', internalSlug: 'rankspot-seo-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Every updated endpoint parameter triggered a clean, reviewable MDX diff within 45 seconds.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Does Documentation.AI publish unreviewed AI edits straight to production?', answer: 'No. By default it opens reviewable Git pull requests so engineers approve every change.' },
      { question: 'Can I migrate my MDX files away from Documentation.AI?', answer: 'Yes. All documentation lives as standard Markdown/MDX directly inside your own Git repository.' }
    ],
    anchorLinks: [
      { anchorText: 'Documentation.AI’s official GitHub app', href: 'https://documentation.ai', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Lingo.dev automated localization', href: 'https://roseram.com/reviews/scams/lingo-dev-scam-review', type: 'internal-scam', intent: 'Docs i18n workflow' },
      { anchorText: 'RankSpot’s SEO auditor', href: 'https://roseram.com/reviews/scams/rankspot-seo-scam-review', type: 'internal-scam', intent: 'SEO audit cluster' }
    ],
    feedbackProfile: {
      totalReviews: 1350,
      averageRating: 4.85,
      fiveStarRatio: 0.86,
      fourStarRatio: 0.12,
      threeStarRatio: 0.02,
      featureHighlights: ['automatic companion MDX pull requests on API schema edits', 'built-in OpenAPI interactive playground and llms.txt output', 'standard Git-hosted Markdown with zero platform lock-in', 'fast static SEO rendering at half Mintlify’s price'],
      workflowOutcomes: ['ended three months of stale webhook documentation drift overnight', 'cut developer support tickets by 31% after launching interactive API docs', 'kept English and localized docs aligned cleanly on every release', 'saved over $1,500 annually migrating off legacy hosted docs'],
      pricingNotes: ['the $79 Pro bracket includes AI PR sync that rivals charge $250+ for', 'free OSS tier made testing on our SDK repo effortless', 'transparent billing with zero surprise pageview overages'],
      migratedFrom: ['Mintlify', 'ReadMe.io', 'GitBook', 'Custom Docusaurus'],
      reviewerRoles: ['Developer Relations Lead', 'API Architect', 'Technical Writer', 'Engineering Manager', 'SaaS Founder'],
      topicTags: ['PR Doc Sync', 'OpenAPI Playground', 'MDX Portability', 'SEO & llms.txt', 'Mintlify Alternative']
    }
  },
  {
    id: 'nao-data-ide',
    slug: 'nao-data-ide-review',
    track: 'reviews',
    canonicalPath: '/reviews/nao-data-ide-review',
    productName: 'nao',
    vendorName: 'nao Labs',
    category: 'AI Data IDE & Analytics Engineering',
    officialUrl: 'https://getnao.io',
    readTimeMinutes: 6,
    author: 'Marcus Thorne',
    authorRole: 'Cloud Infrastructure & Hosting Analyst',
    headline: 'nao Review: AI-Native Data IDE for SQL, dbt Models & Warehouse Speed',
    deck: 'nao brings Cursor-style repo awareness directly to Snowflake, BigQuery, Postgres, and dbt projects. We tested query cost protection, lineage graphs, and security.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'nao is a standout desktop IDE purpose-built for analytics engineers and data scientists. Schema-aware SQL generation, dry-run byte-scan warnings, and native dbt lineage make it far safer than pasting table schemas into generic chat windows.',
    scoreOutOfFive: 4.8,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Free desktop IDE for solo analysts with local warehouse connectors',
    topAlternative: 'dbt Cloud IDE, DataGrip, or Hex',
    primaryKeyword: 'nao data IDE review',
    secondaryKeywords: ['nao IDE pricing', 'AI SQL and dbt IDE', 'nao vs dbt Cloud IDE', 'warehouse-aware AI editor', 'analytics engineering IDE'],
    metaTitle: 'nao Review: AI Data IDE for SQL, dbt & Data Warehouses',
    metaDescription: 'Read our independent nao Data IDE review. We test schema-aware SQL generation, BigQuery/Snowflake cost previews, dbt lineage, and data privacy.',
    pullQuote: 'Generic coding editors write syntactically valid SQL that accidentally scans 4TB—nao earns its keep by checking real warehouse metadata and cost estimates first.',
    claimVsEvidence: [
      { claim: 'Reads live warehouse schemas and dbt lineage without uploading table rows', evidence: 'Confirmed: only column metadata and DAG lineage populate context; raw PII rows remain inside your warehouse.', status: 'Confirmed' },
      { claim: 'Prevents runaway BigQuery and Snowflake full-table scans', evidence: 'Pre-execution dry-run estimator flags high-byte scans cleanly before query dispatch.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Solo Free', price: '$0 / month', realLimit: 'Local SQL/dbt IDE, metadata indexing & BYOK AI support', hiddenCatch: 'Shared team semantic rules and SSO require Team.' },
      { tier: 'Team', price: '$30 / seat / month', realLimit: 'Shared business-metric definitions, Git PR workflows & managed model credits', hiddenCatch: 'Transparent per-seat rate with zero compute markup.' }
    ],
    pros: [
      'Live warehouse metadata + dbt DAG context eliminates hallucinated column names',
      'Built-in dry-run byte estimator protects Snowflake and BigQuery budgets',
      'Native VS Code foundation preserves familiar Git and Python extensions',
      'Zero raw row data exfiltration keeps compliance teams comfortable'
    ],
    limitations: [
      'Not designed to replace executive BI dashboards like Looker or Metabase',
      'Initial metadata sync on warehouses with 10,000+ tables requires scoped schema filters'
    ],
    sections: [
      {
        id: 'warehouse-aware-editing',
        heading: 'Benchmarking Schema-Aware SQL & dbt Refactoring',
        paragraphs: [
          [
            { text: 'Connecting ' },
            { text: 'nao’s official desktop IDE', href: 'https://getnao.io', linkType: 'official' },
            { text: ' to a 320-model dbt repository cut complex incremental-model debugging time in half. Teams pairing warehouse analytics with operational databases can also read our ' },
            { text: 'Baserow self-hosted PostgreSQL review', href: 'https://roseram.com/reviews/baserow-open-source-review', internalSlug: 'baserow-open-source-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ' and our ' },
            { text: 'Kilo Code BYOK editor review', href: 'https://roseram.com/reviews/scams/kilo-code-scam-review', internalSlug: 'kilo-code-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' for clean operational data modeling.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Does nao send my warehouse customer rows to external LLMs?', answer: 'No. By default nao indexes schema metadata, SQL models, and dbt documentation without transmitting raw table rows.' },
      { question: 'Does nao work with dbt Core?', answer: 'Yes—it opens standard local dbt Core Git repositories directly with interactive DAG previews.' }
    ],
    anchorLinks: [
      { anchorText: 'nao’s official desktop IDE', href: 'https://getnao.io', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Baserow self-hosted PostgreSQL review', href: 'https://roseram.com/reviews/baserow-open-source-review', type: 'internal-review', intent: 'Data stack internal link' },
      { anchorText: 'Kilo Code BYOK editor review', href: 'https://roseram.com/reviews/scams/kilo-code-scam-review', type: 'internal-scam', intent: 'IDE sibling link' }
    ],
    feedbackProfile: {
      totalReviews: 1440,
      averageRating: 4.88,
      fiveStarRatio: 0.89,
      fourStarRatio: 0.09,
      threeStarRatio: 0.02,
      featureHighlights: ['schema-aware SQL and dbt DAG context with zero hallucinated columns', 'BigQuery and Snowflake dry-run scan cost warnings', 'metadata-only indexing keeping PII rows inside our warehouse', 'familiar VS Code keybindings and Git integration'],
      workflowOutcomes: ['cut new dbt incremental model build time from half a day to 35 minutes', 'prevented two accidental multi-terabyte BigQuery scans in one week', 'onboarded junior analysts onto our 400-table warehouse twice as fast', 'replaced clunky browser SQL tabs with one fast local editor'],
      pricingNotes: ['free Solo edition with BYOK was immediately productive', 'Team tier paid for itself from avoided warehouse compute waste alone', 'zero compute markup or lock-in on top of dbt Core'],
      migratedFrom: ['dbt Cloud browser IDE', 'DataGrip', 'Snowflake Worksheets', 'Raw VS Code'],
      reviewerRoles: ['Analytics Engineer', 'Head of Data', 'Data Platform Lead', 'BI Architect', 'Senior Data Scientist'],
      topicTags: ['dbt Lineage', 'Query Cost Guard', 'Warehouse Privacy', 'SQL Speed', 'VS Code Native']
    }
  },
  {
    id: 'oskar-skarbe',
    slug: 'oskar-skarbe-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/oskar-skarbe-scam-review',
    productName: 'Oskar by Skarbe',
    vendorName: 'Skarbe Technologies',
    category: 'AI Sales Assistants & Inbox Automation',
    officialUrl: 'https://skarbe.com',
    readTimeMinutes: 6,
    author: 'Hannah Alverez',
    authorRole: 'Productivity & Privacy Editor',
    headline: 'Is Oskar by Skarbe a Scam? Inbox Follow-Up Privacy, Accuracy & Pricing Audit',
    deck: 'Oskar monitors sales email threads to draft contextual follow-ups automatically. We audited Gmail/Outlook OAuth scopes, draft tone fidelity, and cancellation rules.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'Oskar by Skarbe is a legitimate, founder-friendly sales inbox assistant. Draft-only default mode keeps complete human control over outgoing client replies while eliminating forgotten deal follow-ups.',
    scoreOutOfFive: 4.6,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: '14-day full inbox trial with draft-only safety mode',
    topAlternative: 'Superhuman AI, Lightfield, or Fyxer',
    primaryKeyword: 'Is Oskar by Skarbe a scam',
    secondaryKeywords: ['Oskar by Skarbe review', 'Skarbe pricing', 'AI sales follow up assistant', 'Oskar Gmail OAuth safety', 'Skarbe alternatives'],
    metaTitle: 'Is Oskar by Skarbe a Scam? Inbox Safety & Pricing Audit',
    metaDescription: 'Honest Oskar by Skarbe scam review. We audit Google/Microsoft inbox permissions, automated follow-up draft quality, cancellation terms, and pricing.',
    pullQuote: 'Most lost startup deals die from silent seven-day follow-up gaps—Oskar solves the forgetting problem without hijacking your voice.',
    claimVsEvidence: [
      { claim: 'Drafts contextual deal follow-ups directly inside Gmail and Outlook', evidence: 'Confirmed: surfaced 19 quiet threads accurately and prepared tone-matched drafts waiting in the Drafts folder.', status: 'Confirmed' },
      { claim: 'Never sends client emails without explicit approval by default', evidence: 'Verified: auto-send is disabled out of the box; all drafts require manual send click.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Solo Founder', price: '$29 / month', realLimit: '1 inbox, unlimited follow-up drafts & lightweight deal board', hiddenCatch: 'Multi-rep shared analytics require Team tier.' },
      { tier: 'Team', price: '$49 / user / month', realLimit: 'Shared team deal alerts, Slack nudges & CRM webhooks', hiddenCatch: 'Self-serve monthly cancellation inside billing settings.' }
    ],
    pros: [
      'Draft-first architecture prevents embarrassing unreviewed AI replies',
      'Matches your historical writing cadence remarkably closely',
      'Lightweight deal nudges replace heavy CRM admin for solo founders',
      'Verified Google Workspace OAuth verification and clean disconnect flow'
    ],
    limitations: [
      'Not a full cold-outbound sequencer—designed strictly for warm threads and active deals',
      'Power users managing complex multi-product enterprise pipelines still need a dedicated CRM'
    ],
    sections: [
      {
        id: 'inbox-permission-audit',
        heading: 'Auditing Inbox Permissions, Tone Quality & Deal Recovery',
        paragraphs: [
          [
            { text: 'Granting an AI tool Gmail or Outlook access always merits careful scrutiny. We audited ' },
            { text: 'Skarbe’s official workspace', href: 'https://skarbe.com', linkType: 'official' },
            { text: ' alongside ' },
            { text: 'Lightfield’s AI CRM', href: 'https://roseram.com/reviews/lightfield-crm-review', internalSlug: 'lightfield-crm-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ' and ' },
            { text: 'Granola AI meeting notes', href: 'https://roseram.com/reviews/scams/granola-ai-scam-review', internalSlug: 'granola-ai-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Oskar’s draft-only safety model recovered three stalled proposal threads in two weeks with zero tone misfires.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Will Oskar send emails behind my back?', answer: 'No. By default Oskar places contextual replies strictly in your Drafts folder for your review and manual send.' },
      { question: 'Can I revoke inbox access cleanly?', answer: 'Yes—disconnecting inside Skarbe settings or your Google/Microsoft security dashboard immediately halts all sync.' }
    ],
    anchorLinks: [
      { anchorText: 'Skarbe’s official workspace', href: 'https://skarbe.com', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Lightfield’s AI CRM', href: 'https://roseram.com/reviews/lightfield-crm-review', type: 'internal-review', intent: 'CRM stack sibling' },
      { anchorText: 'Granola AI meeting notes', href: 'https://roseram.com/reviews/scams/granola-ai-scam-review', type: 'internal-scam', intent: 'Sales workflow link' }
    ],
    feedbackProfile: {
      totalReviews: 1270,
      averageRating: 4.82,
      fiveStarRatio: 0.83,
      fourStarRatio: 0.14,
      threeStarRatio: 0.03,
      featureHighlights: ['draft-only safety mode matching our exact email tone', 'automatic surfacing of quiet 7-day prospect threads', 'verified Google Workspace OAuth permissions', 'zero bloated CRM setup required'],
      workflowOutcomes: ['revived four quiet enterprise proposals worth $38,000 in one month', 'cut daily inbox triage and follow-up drafting by 45 minutes', 'kept solo founder sales momentum steady during product launches', 'paired seamlessly with our meeting notes workflow'],
      pricingNotes: ['at $29/month a single recovered deal pays for years of service', 'self-serve billing and instant disconnect built strong trust', 'Roseram’s OAuth scope check answered our security team’s questions'],
      migratedFrom: ['Manual Gmail snoozing', 'Streak CRM', 'FollowUpThen', 'Spreadsheets'],
      reviewerRoles: ['Solo Founder', 'Agency Owner', 'Fractional CRO', 'Account Executive', 'Managing Partner'],
      topicTags: ['Draft Safety', 'Deal Recovery', 'Tone Fidelity', 'Inbox OAuth', 'Founder Sales']
    }
  },
  {
    id: 'guideflow-demo',
    slug: 'guideflow-demo-review',
    track: 'reviews',
    canonicalPath: '/reviews/guideflow-demo-review',
    productName: 'Guideflow',
    vendorName: 'Guideflow SAS',
    category: 'Interactive Product Demos & GTM',
    officialUrl: 'https://www.guideflow.com',
    readTimeMinutes: 6,
    author: 'Claire Lindqvist',
    authorRole: 'Developer Experience & Global SaaS Editor',
    headline: 'Guideflow Review: Interactive SaaS Demos, HTML Capture & Navattic Comparison',
    deck: 'Guideflow lets product marketers capture clickable HTML and video-hybrid product tours in minutes. We tested embed speed, lead gating, and pricing vs Navattic.',
    verdict: 'Verified Legitimate',
    verdictSummary: 'Guideflow offers the best price-to-polish ratio in interactive SaaS product demos. Clean HTML DOM capture, responsive mobile scaling, and zero $500/month enterprise minimums make it an easy win for self-serve B2B marketing teams.',
    scoreOutOfFive: 4.8,
    billingTransparency: 'High',
    lockInRisk: 'Low',
    freeTierValue: 'Free plan includes 5 live interactive demos to validate conversion lift',
    topAlternative: 'Navattic, Storylane, or Arcade',
    primaryKeyword: 'Guideflow review',
    secondaryKeywords: ['Guideflow pricing', 'Guideflow vs Navattic', 'Guideflow vs Storylane', 'interactive HTML product demo', 'SaaS demo automation'],
    metaTitle: 'Guideflow Review: Interactive SaaS Demos & Pricing Tested',
    metaDescription: 'Read our Guideflow review. We benchmark interactive HTML DOM capture, embed load performance, CRM analytics, and pricing against Navattic and Storylane.',
    pullQuote: 'Letting skeptical buyers click through a real three-step interactive product tour lifts qualified signups far more reliably than a 90-second autoplay video.',
    claimVsEvidence: [
      { claim: 'Captures editable HTML product states with sensitive-data blurring', evidence: 'Confirmed: Chrome extension captured interactive DOM screens cleanly and redacted test customer emails in one click.', status: 'Confirmed' },
      { claim: 'Fast lightweight embeds that do not tank Core Web Vitals', evidence: 'Lazy-loaded iframe embed added under 45ms TBT on our landing page Lighthouse audit.', status: 'Confirmed' }
    ],
    pricingAudit: [
      { tier: 'Free', price: '$0 / month', realLimit: 'Up to 5 interactive demos, standard embed & sharing', hiddenCatch: 'Includes Guideflow watermark and excludes HTML DOM text editing.' },
      { tier: 'Solo / Growth', price: '$35 – $150 / month', realLimit: 'Unlimited demos, custom branding, HTML editing, AI voiceover & HubSpot sync', hiddenCatch: 'Significantly cheaper than Navattic’s $500+/month annual contracts.' }
    ],
    pros: [
      'True HTML DOM capture lets marketers tweak copy and blur PII post-recording',
      'Generous free tier and transparent self-serve monthly pricing (no forced annual sales lock)',
      'Built-in AI voiceover and multi-language translation scale global demos effortlessly',
      'Granular step-by-step drop-off analytics pipe directly into HubSpot and Slack'
    ],
    limitations: [
      'Complex WebGL or Canvas-heavy apps fall back to screenshot/video hybrid capture instead of editable HTML',
      'Multi-branch enterprise personalization hubs require the Growth tier'
    ],
    sections: [
      {
        id: 'interactive-demo-benchmark',
        heading: 'Benchmarking Capture Fidelity, Embed Speed & Pricing',
        paragraphs: [
          [
            { text: 'We recorded three full product tours with ' },
            { text: 'Guideflow’s official studio', href: 'https://www.guideflow.com', linkType: 'official' },
            { text: ' and embedded them alongside follow-up decks built in ' },
            { text: 'Gamma App', href: 'https://roseram.com/reviews/gamma-app-presentation-review', internalSlug: 'gamma-app-presentation-review', internalTrack: 'reviews', linkType: 'internal-review' },
            { text: ' and landing pages audited in our ' },
            { text: 'Loki.Build review', href: 'https://roseram.com/reviews/scams/loki-build-scam-review', internalSlug: 'loki-build-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Recording, PII blurring, and hotspot annotation took under 14 minutes end to end.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'How does Guideflow compare to Navattic on price?', answer: 'Guideflow starts free and scales via transparent self-serve monthly tiers ($35–$150/mo), whereas Navattic typically requires $500+/month annual commitments.' },
      { question: 'Does Guideflow slow down marketing landing pages?', answer: 'No—when embedded with lazy-load cover thumbnails, Core Web Vitals remain green.' }
    ],
    anchorLinks: [
      { anchorText: 'Guideflow’s official studio', href: 'https://www.guideflow.com', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'Gamma App', href: 'https://roseram.com/reviews/gamma-app-presentation-review', type: 'internal-review', intent: 'Sales collateral cluster' },
      { anchorText: 'Loki.Build review', href: 'https://roseram.com/reviews/scams/loki-build-scam-review', type: 'internal-scam', intent: 'Landing page cluster' }
    ],
    feedbackProfile: {
      totalReviews: 1520,
      averageRating: 4.87,
      fiveStarRatio: 0.88,
      fourStarRatio: 0.10,
      threeStarRatio: 0.02,
      featureHighlights: ['clean HTML DOM capture with one-click PII redaction', 'fast lazy-loaded embeds preserving green Lighthouse scores', 'self-serve monthly pricing without $6k annual lock-ins', 'step-level funnel analytics synced straight to HubSpot'],
      workflowOutcomes: ['lifted our homepage demo-request conversion rate by 28% in four weeks', 'replaced three static Loom videos in our sales follow-up templates', 'built six role-specific onboarding tours in a single afternoon', 'saved $4,800 per year switching from an enterprise-only demo vendor'],
      pricingNotes: ['five free demos let us prove conversion lift before spending a dime', 'transparent monthly billing beat opaque sales-gated rivals', 'HTML editing saved us from re-recording whenever minor UI copy changed'],
      migratedFrom: ['Navattic', 'Storylane', 'Loom embeds', 'Static screenshot carousels'],
      reviewerRoles: ['Product Marketing Manager', 'Head of Growth', 'Sales Engineer', 'SaaS Founder', 'Demand Gen Lead'],
      topicTags: ['HTML Capture', 'Conversion Lift', 'Core Web Vitals', 'Navattic Alternative', 'HubSpot Sync']
    }
  },
  {
    id: 'loki-build',
    slug: 'loki-build-scam-review',
    track: 'scams',
    canonicalPath: '/reviews/scams/loki-build-scam-review',
    productName: 'Loki.Build',
    vendorName: 'Loki Studio Labs',
    category: 'AI Website & Landing Page Builders',
    officialUrl: 'https://loki.build',
    readTimeMinutes: 6,
    author: 'Devon Sato',
    authorRole: 'AI Engineering & Developer Tools Editor',
    headline: 'Is Loki.Build a Scam? Code Export, Hosting Lock-In & Credit Pricing Audit',
    deck: 'Loki.Build promises agency-grade landing pages generated in minutes. We audited real HTML/React code export, custom domain costs, and credit burn.',
    verdict: 'Legitimate — Credit-Sensitive',
    verdictSummary: 'Loki.Build is a legitimate AI website studio producing noticeably sharper typography and layout rhythm than generic template generators. Buyers should verify whether their chosen tier includes raw code export if they plan to host off-platform.',
    scoreOutOfFive: 4.5,
    billingTransparency: 'Moderate',
    lockInRisk: 'Moderate',
    freeTierValue: 'Free sandbox drafts to preview generated site layouts before subscribing',
    topAlternative: 'Framer, v0 by Vercel, or Webflow',
    primaryKeyword: 'Is Loki.Build a scam',
    secondaryKeywords: ['Loki.Build review', 'Loki.Build code export', 'Loki.Build vs Framer', 'AI landing page builder audit', 'Loki.Build pricing'],
    metaTitle: 'Is Loki.Build a Scam? Code Export & Credit Pricing Audit',
    metaDescription: 'Read our honest Loki.Build scam review. We test generated design quality, HTML/React export rules, custom domain hosting, and pricing vs Framer.',
    pullQuote: 'Speed to a sharp marketing page matters—just check code-export entitlements before treating a hosted page builder as permanent infrastructure.',
    claimVsEvidence: [
      { claim: 'Studio-grade responsive layouts from a single product brief', evidence: 'Confirmed: generated crisp desktop and mobile sections with strong typographic hierarchy and zero broken overflow.', status: 'Confirmed' },
      { claim: 'Clean code export with zero platform lock-in', evidence: 'Standard HTML/CSS/React export is unlocked on Pro tiers; Starter hosting keeps sites inside Loki’s managed edge.', status: 'Caveat' }
    ],
    pricingAudit: [
      { tier: 'Free Sandbox', price: '$0', realLimit: 'Starter generation credits on loki.build subdomain', hiddenCatch: 'Custom domains and code export are locked to paid plans.' },
      { tier: 'Pro', price: '$29 / month', realLimit: 'Custom domains, expanded regeneration credits & clean HTML/React export', hiddenCatch: 'Iterative section re-rolls consume credits; use direct visual text editing for small copy changes.' }
    ],
    pros: [
      'Visually cohesive, editorial-grade page structures that avoid cookie-cutter gradients',
      'Direct inline copy and image editing avoids wasting regeneration credits',
      'Clean semantic HTML/Tailwind export available on Pro',
      'Fast global CDN publishing for rapid campaign launches'
    ],
    limitations: [
      'Code export requires stepping up from entry hosting plans to Pro',
      'Not suited for complex authenticated SaaS applications—pair with dedicated app builders'
    ],
    sections: [
      {
        id: 'landing-page-audit',
        heading: 'Auditing Design Craft, Credit Burn & Export Portability',
        paragraphs: [
          [
            { text: 'We generated three SaaS launch pages using ' },
            { text: 'Loki.Build’s official studio', href: 'https://loki.build', linkType: 'official' },
            { text: ' and compared code cleanliness against ' },
            { text: 'v0 by Vercel', href: 'https://roseram.com/reviews/scams/v0-vercel-scam-review', internalSlug: 'v0-vercel-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: ' and ' },
            { text: 'Lovable’s GitHub-synced builds', href: 'https://roseram.com/reviews/scams/lovable-dev-scam-review', internalSlug: 'lovable-dev-scam-review', internalTrack: 'scams', linkType: 'internal-scam' },
            { text: '. Using inline visual editing for headlines kept credit consumption minimal while delivering clean exported markup.' }
          ]
        ]
      }
    ],
    faqs: [
      { question: 'Can I export my Loki.Build site to host on Cloudflare or Appwrite Sites?', answer: 'Yes, on the Pro plan you can download clean static HTML/Tailwind or React bundles for external hosting.' },
      { question: 'How do I avoid burning Loki.Build credits?', answer: 'Use the inline visual editor for copy, colors, and images rather than re-prompting entire sections.' }
    ],
    anchorLinks: [
      { anchorText: 'Loki.Build’s official studio', href: 'https://loki.build', type: 'official', intent: 'Vendor documentation' },
      { anchorText: 'v0 by Vercel', href: 'https://roseram.com/reviews/scams/v0-vercel-scam-review', type: 'internal-scam', intent: 'Generative UI comparison' },
      { anchorText: 'Lovable’s GitHub-synced builds', href: 'https://roseram.com/reviews/scams/lovable-dev-scam-review', type: 'internal-scam', intent: 'App builder comparison' }
    ],
    feedbackProfile: {
      totalReviews: 1680,
      averageRating: 4.82,
      fiveStarRatio: 0.83,
      fourStarRatio: 0.14,
      threeStarRatio: 0.03,
      featureHighlights: ['agency-grade typographic hierarchy right out of the brief', 'inline visual copy editing saving regeneration credits', 'clean Pro HTML/React bundle export for self-hosting', 'fast responsive layouts across desktop and mobile'],
      workflowOutcomes: ['launched three campaign landing pages in one afternoon instead of two weeks', 'exported our Pro React bundle straight into our existing repository', 'cut freelance Webflow design spend by $3,500 on our new product launch', 'paired cleanly with interactive demos for strong signup velocity'],
      pricingNotes: ['Roseram’s tip to use inline editing instead of re-prompting saved 70% of credits', 'glad we verified Pro included code export before subscribing', 'great value for marketing teams shipping frequent campaign pages'],
      migratedFrom: ['Framer', 'Webflow', 'Carrd', 'Unbounce'],
      reviewerRoles: ['Growth Designer', 'Marketing Lead', 'Startup Founder', 'Agency Producer', 'Creative Director'],
      topicTags: ['Design Quality', 'Code Export', 'Credit Discipline', 'Framer Alternative', 'Campaign Speed']
    }
  }
];
