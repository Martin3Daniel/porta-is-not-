/**
 * Centralized portfolio source of truth for Bukunmi Martins (Bukunmi Daniel).
 *
 * HOW TO UPDATE:
 * 1. Drop your portrait photo into `/public/bukunmi-profile.jpg`.
 *    Vite serves `/public/bukunmi-profile.jpg` at the URL `/bukunmi-profile.jpg`.
 * 2. Update contact links, case study milestones, or deliverables here.
 */

export const PROFILE_CONFIG = {
  fullName: 'Bukunmi Martins',
  legalName: 'Bukunmi Daniel',
  agencyName: 'Brand Forge Agency',
  agencyShort: 'BFA',
  location: 'Lagos, Nigeria',
  availability: 'Available for Q1 Retainers & Growth Roles',
  /** Place file at `/public/bukunmi-profile.jpg` so it resolves cleanly at `/bukunmi-profile.jpg` */
  profileImagePath: '/bukunmi-profile.jpg',
  email: 'bukunmimartin@gmail.com',
  phoneDisplay: '+234-810-297-4987',
  whatsappUrl:
    'https://wa.me/2348102974987?text=Hi%20Bukunmi%2C%20I%20reviewed%20your%20growth%20systems%20portfolio%20and%20would%20like%20to%20discuss%20working%20together.',
  linkedinUrl: 'https://linkedin.com/in/bukunmidaniel',
  linkedinDisplay: 'linkedin.com/in/bukunmidaniel',
  roles: [
    'Social Media Manager',
    'Paid Acquisition Specialist',
    'Content Marketer',
    'Founder, Brand Forge Agency',
  ],
};

export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '5x ROAS',
    label: 'Peak Paid Media Return',
    context: 'Meta Ads scaling at Codelines (Sep 2024 – Jan 2025)',
  },
  {
    value: '-30% CAC',
    label: 'Acquisition Cost Reduction',
    context: 'Custom & lookalike audience refinement + weekly iteration',
  },
  {
    value: '6+ Months',
    label: 'Maca Ongoing Retention',
    context: 'Retained since March via Brand Forge Agency (maca.ng)',
  },
  {
    value: '+60%',
    label: 'Social Referral Traffic',
    context: 'SEO & shareable organic distribution at Kareerday',
  },
];

export interface FunnelStage {
  id: string;
  stepNumber: string;
  shortLabel: string;
  title: string;
  bottleneckSolved: string;
  installedSystem: string[];
  conversionOutcome: string;
  attachedProof: string;
  flowMetric: string;
}

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    id: 'traffic',
    stepNumber: '01',
    shortLabel: 'Paid Traffic & Targeting',
    title: 'Precision Paid Acquisition & Pixel Architecture',
    bottleneckSolved:
      'Eliminates boosted-post guesswork and wasted ad spend caused by uncalibrated targeting and missing conversion tracking.',
    installedSystem: [
      'Meta Pixel & Conversion API event verification before spending a naira',
      'Custom & Lookalike Audience segmentation built from high-intent buyer signals',
      'Retargeting layers calibrated strictly to client budget ceilings',
    ],
    conversionOutcome: 'Qualified top-of-funnel clicks at lower CPM and predictable cost per inquiry.',
    attachedProof: '5x ROAS & -30% CAC achieved at Codelines Technology Solutions',
    flowMetric: 'Meta Ads · Pixel · Retargeting',
  },
  {
    id: 'authority',
    stepNumber: '02',
    shortLabel: 'Content & Authority',
    title: 'Multi-Platform Organic Systems & Visual Production',
    bottleneckSolved:
      'Replaces erratic posting with a cohesive editorial engine backed by high-grade event videography, photography, and AI-assisted workflows.',
    installedSystem: [
      'Structured multi-platform calendars across Instagram, TikTok, X, and LinkedIn',
      'Event videography & photography direction that turns real operations into trust assets',
      'AI-streamlined content production cutting turnaround time by 40% without losing brand voice',
    ],
    conversionOutcome: 'Compounding organic reach, higher shareability, and unmistakable brand authority.',
    attachedProof: '+60% Brand Awareness & +70% Engagement (Codelines) · +40% Web Traffic (Kareerday)',
    flowMetric: 'Instagram · TikTok · X · LinkedIn',
  },
  {
    id: 'conversion',
    stepNumber: '03',
    shortLabel: 'DM & Web Conversion',
    title: 'WhatsApp, DM & Landing Page Lead Routing',
    bottleneckSolved:
      'Fixes leaky funnels where engagement never turns into booked calls, vehicle inspections, or paid enrollments.',
    installedSystem: [
      'Direct click-to-WhatsApp and Instagram DM qualification pathways',
      'SEO-aligned landing pages and referral links built to capture warm social traffic',
      'Friction-free inquiry scripts that move prospects from curiosity to sales conversation',
    ],
    conversionOutcome: 'Consistent daily pipeline of qualified buyer conversations instead of vanity likes.',
    attachedProof: '+35% Conversion Rate Lift (Codelines) · +60% Referral Traffic (Kareerday)',
    flowMetric: 'WhatsApp · IG DM · Web Funnel',
  },
  {
    id: 'retention',
    stepNumber: '04',
    shortLabel: 'Retention & Scaling',
    title: 'Weekly ROI Reporting & Long-Term System Efficiency',
    bottleneckSolved:
      'Replaces the fragile single-operator hire with a documented marketing system that compounds quarter over quarter.',
    installedSystem: [
      'Weekly ROAS, CPA, CPL, and engagement diagnostics driving creative iteration',
      'Disciplined budget allocation that protects margins before scaling spend',
      'Quarterly expansion roadmaps built on verified channel performance',
    ],
    conversionOutcome: 'Long-term client retention, predictable revenue efficiency, and multi-quarter expansion.',
    attachedProof: 'Maca (maca.ng) retained 6+ months since March — expanding into the new year',
    flowMetric: 'ROAS · CPA · Quarterly Scale',
  },
];

export type CaseStudyCategory = 'all' | 'agency' | 'track-record';

export interface CaseStudy {
  id: string;
  category: 'agency' | 'track-record';
  engagementLabel: 'Ongoing Agency Retainer' | 'Full-Time / Contract Role' | 'Project-Based Execution';
  client: string;
  industry: string;
  timeframe: string;
  roleTitle: string;
  domain?: string;
  headline: string;
  challenge: string;
  systemInstalled: string[];
  metrics: { value: string; label: string }[];
  milestoneNote: string;
  mockupType: 'maca-pipeline' | 'codelines-roas' | 'kareerday-seo' | 'guaranteed-sprint';
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'maca',
    category: 'agency',
    engagementLabel: 'Ongoing Agency Retainer',
    client: 'Maca (maca.ng)',
    industry: 'Automobile Agency',
    timeframe: 'March – Present · 6+ Months Retained',
    roleTitle: 'Founder & Lead Digital Strategist · Brand Forge Agency',
    domain: 'maca.ng',
    headline: '6+ months of sustained retention by building a budget-disciplined automotive acquisition system.',
    challenge:
      'Automotive buyers require high trust before booking an inspection. Maca needed consistent inbound vehicle inquiries within a strict monthly marketing budget—without relying on bloated agency retainers or uncalibrated ad spend.',
    systemInstalled: [
      'Replaced ad-hoc posting with a structured Brand Forge Agency acquisition and content workflow',
      'Calibrated Meta Pixel tracking, audience retargeting, and inventory showcase sequencing within budget limits',
      'Wired direct click-to-WhatsApp and DM inquiry routing with weekly CPA and engagement reviews',
    ],
    metrics: [
      { value: '6+ Mo', label: 'Continuous Retention (Since March)' },
      { value: '100%', label: 'Budget-Matched ROI Discipline' },
      { value: '2027', label: 'Approved New-Year Scope Expansion' },
    ],
    milestoneNote:
      'Consistent efficiency across 6+ months has earned an upcoming multi-channel expansion in the new year.',
    mockupType: 'maca-pipeline',
  },
  {
    id: 'codelines',
    category: 'track-record',
    engagementLabel: 'Full-Time / Contract Role',
    client: 'Codelines Technology Solutions',
    industry: 'EdTech · Lagos, Nigeria',
    timeframe: 'Sep 2024 – Jan 2025',
    roleTitle: 'Social Media Marketer & Manager',
    headline: 'Scaled paid Meta acquisition to 5x ROAS while cutting customer acquisition cost by 30%.',
    challenge:
      'Needed predictable student and client acquisition across social channels while reducing high production overhead and lowering cost per enrollment.',
    systemInstalled: [
      'Designed and managed targeted Facebook & Meta ad campaigns backed by weekly analytics reviews',
      'Built a multi-platform content calendar that aligned organic storytelling with paid offers',
      'Deployed AI-powered content workflows to cut production time by 40% while preserving quality',
    ],
    metrics: [
      { value: '5x ROAS', label: 'Return on Meta Ad Spend' },
      { value: '-30% CAC', label: 'Lowered Acquisition Cost' },
      { value: '+35%', label: 'Client Conversion Rate Lift' },
      { value: '+70%', label: 'Community Engagement Growth' },
    ],
    milestoneNote:
      'Also drove a +60% lift in brand awareness and 40% faster content production turnaround.',
    mockupType: 'codelines-roas',
  },
  {
    id: 'kareerday',
    category: 'track-record',
    engagementLabel: 'Full-Time / Contract Role',
    client: 'Kareerday',
    industry: 'Career & Talent Platform · Lagos, Nigeria',
    timeframe: 'Oct 2024 – Dec 2024',
    roleTitle: 'Content Creator & Strategist',
    headline: 'Grew website traffic by 40% and social referral traffic by 60% inside a 3-month sprint.',
    challenge:
      'Organic social impressions were not translating efficiently into measurable website visits or search-discoverable brand equity.',
    systemInstalled: [
      'Authored research-driven editorial pillars aligned with high-intent audience search queries',
      'Restructured SEO metadata and social distribution hooks to funnel readers directly to web pages',
      'Engineered shareable, platform-native formats tailored for organic amplification',
    ],
    metrics: [
      { value: '+40%', label: 'Website Traffic in 3 Months' },
      { value: '+60%', label: 'Social Referral Traffic Lift' },
      { value: '+50%', label: 'Social Media Engagement' },
    ],
    milestoneNote:
      'Delivered measurable organic compounding in 90 days without paid media spend.',
    mockupType: 'kareerday-seo',
  },
  {
    id: 'guaranteed-properties',
    category: 'agency',
    engagementLabel: 'Project-Based Execution',
    client: 'Guaranteed Properties',
    industry: 'Real Estate · Lagos, Nigeria',
    timeframe: 'Project-Based Engagement',
    roleTitle: 'Digital Strategy & Campaign Execution · BFA',
    headline: 'Targeted project sprint delivering structured property positioning and buyer lead capture.',
    challenge:
      'Needed focused, time-bound digital execution to showcase key property inventory and route serious buyer inquiries without a long-term overhead commitment.',
    systemInstalled: [
      'Executed project-scoped property showcase content tailored for high-intent real estate buyers',
      'Configured Meta campaign targeting and conversion tracking for direct lead capture',
      'Delivered clean handoff of repeatable campaign creative templates and inquiry routing',
    ],
    metrics: [
      { value: 'Project', label: 'Scoped Sprint Execution' },
      { value: 'Meta + IG', label: 'Targeted Property Distribution' },
      { value: 'Direct DM', label: 'Qualified Lead Capture Flow' },
    ],
    milestoneNote:
      'Scoped specifically as a high-impact project deliverable rather than an ongoing multi-year retainer.',
    mockupType: 'guaranteed-sprint',
  },
];

export interface CredentialItem {
  title: string;
  institution: string;
  detail: string;
  badgeText: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'Best Graduating Student — Event Videography & Photography',
    institution: 'LSETF / Leapworld Digital Skills Training Program',
    detail:
      'Ranked #1 in cohort for live-event camera direction, visual storytelling, lighting composition, and post-production pacing.',
    badgeText: 'Top Cohort Distinction',
  },
  {
    title: 'Digital Marketing Certification',
    institution: 'United States for African Development (USADF)',
    detail:
      'Formal grounding in paid media strategy, analytics attribution, funnel architecture, and digital campaign management.',
    badgeText: 'Certified Strategist',
  },
  {
    title: 'Most Innovative Employee of the Month',
    institution: '2024 Industry Recognition',
    detail:
      'Awarded for introducing workflow automation and performance-led content systems that cut turnaround time while lifting ROI.',
    badgeText: '2024 Award',
  },
  {
    title: 'Secondary School Certificate (SSCE)',
    institution: 'Empirical College',
    detail: 'Foundational academic credential prior to specialized digital marketing and production training.',
    badgeText: 'Academic Foundation',
  },
];

export interface DeliverablePillar {
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
}

export const DELIVERABLE_PILLARS: DeliverablePillar[] = [
  {
    number: '01',
    title: 'End-to-End Growth Ownership',
    summary:
      'You never have to coordinate disconnected freelancers. Strategy, Meta ad buying, Pixel tracking, content calendars, and DM conversion routing operate under one unified owner.',
    outcomes: [
      'Meta Pixel, Conversion API, and Custom/Lookalike Audience setup',
      'Direct WhatsApp, Instagram DM, and website landing conversion paths',
      'Consistent brand voice across Instagram, TikTok, X, and LinkedIn',
    ],
  },
  {
    number: '02',
    title: 'Plug-and-Play Marketing Systems',
    summary:
      'I replace the fragile single-operator posting model with documented workflows tailored to your actual budget—proven by 6+ months of continuous agency retention at Maca.',
    outcomes: [
      'Repeatable weekly content production accelerated by AI workflow automation (-40% time)',
      'Budget-disciplined scaling rules that protect return on ad spend',
      'Zero dependency on guesswork or trend-chasing',
    ],
  },
  {
    number: '03',
    title: 'High-Impact Visual Production',
    summary:
      'Trained as Best Graduating Student in Event Videography & Photography at Leapworld, I direct crisp, documentary-grade visual assets built specifically to stop the scroll and convert.',
    outcomes: [
      'Event coverage, product walkarounds, and founder-led video capture',
      'Native vertical reels and widescreen edits paced for ad retention',
      'Authentic visual proof with zero filler or generic templates',
    ],
  },
  {
    number: '04',
    title: 'Transparent ROI & Execution',
    summary:
      'Every week closes with plain-English numbers—ROAS, CPA, CPL, referral traffic, and conversion lift—so you always know what is compounding and what gets cut.',
    outcomes: [
      'Weekly Google Analytics & Meta Ads Manager performance reviews',
      'Continuous creative and audience testing to drive acquisition costs down',
      'Clear quarterly expansion roadmaps aligned to revenue targets',
    ],
  },
];

export interface EngagementPathway {
  id: 'retainer' | 'direct-role';
  title: string;
  subtitle: string;
  idealFor: string;
  commitment: string;
  includedScope: string[];
  ctaLabel: string;
}

export const ENGAGEMENT_PATHWAYS: EngagementPathway[] = [
  {
    id: 'retainer',
    title: 'Agency Retainer via Brand Forge Agency',
    subtitle: 'Full-Funnel Growth Partner for Businesses',
    idealFor:
      'Dealerships, real estate firms, retail brands, and service businesses ready to install a repeatable paid + organic revenue system.',
    commitment: 'Monthly or Quarterly Retainer (or Scoped Launch Sprint)',
    includedScope: [
      'Full Meta Ads management, Pixel attribution & weekly ROAS/CPA optimization',
      'Multi-platform content calendar, copywriting & AI-assisted production',
      'Event videography & photography direction (Lagos & on-location)',
      'WhatsApp / DM / Web funnel engineering & weekly executive reporting',
    ],
    ctaLabel: 'Book Agency Retainer Call',
  },
  {
    id: 'direct-role',
    title: 'Direct Growth / Marketing Management Role',
    subtitle: 'Embedded Paid & Social Lead for High-Velocity Teams',
    idealFor:
      'EdTech platforms, startups, and consumer brands hiring a proven operator to own paid acquisition, organic growth, and channel attribution in-house.',
    commitment: 'Full-Time / Embedded Contract (Lagos Hybrid or Remote)',
    includedScope: [
      'Channel ownership from strategy and creative briefs through to ROAS/CAC reporting',
      'Proven EdTech & career-platform growth playbook (5x ROAS, +60% social referrals)',
      'Cross-functional collaboration with sales, product, and leadership teams',
      'Rapid AI-enabled content operations and weekly conversion experimentation',
    ],
    ctaLabel: 'Discuss Full-Time / Contract Role',
  },
];
