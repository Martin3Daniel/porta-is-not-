/**
 * Centralized configuration for Managed Brands & Live Social Proof cards.
 *
 * HOW TO UPDATE:
 * Replace placeholder `url` and `handle` values with exact live social or web URLs.
 * Every card in the "Managed Brands & Live Social Proof" grid reads directly from this array.
 */

export type SocialPlatform = 'Web' | 'Instagram' | 'LinkedIn' | 'X';

export interface SocialLinkPreview {
  id: string;
  brand: string;
  platform: SocialPlatform;
  handle: string;
  /** Replace with live URL when ready */
  url: string;
  domain: string;
  ogTitle: string;
  ogDescription: string;
  engagementType: 'Ongoing Retainer' | 'Agency Flagship' | 'Past Track Record' | 'Project Execution';
  proofMetric: string;
  samplePostTitle: string;
  samplePostFormat: string;
  accentHex: string;
}

export const SOCIAL_LINKS: SocialLinkPreview[] = [
  {
    id: 'maca-web',
    brand: 'Maca Motors',
    platform: 'Web',
    handle: 'maca.ng',
    url: 'https://maca.ng',
    domain: 'maca.ng',
    ogTitle: 'Maca — Automobile Dealership & Digital Inventory Hub',
    ogDescription:
      'Retained since March through Brand Forge Agency (6+ months ongoing). Delivering steady buyer inquiries within budget and expanding into the new year.',
    engagementType: 'Ongoing Retainer',
    proofMetric: '6+ Months Retained · Budget-Matched ROI',
    samplePostTitle: 'Verified Vehicle Inventory & Direct WhatsApp Inspection Funnel',
    samplePostFormat: 'Web + Paid Acquisition Routing',
    accentHex: '#1D4ED8',
  },
  {
    id: 'maca-ig',
    brand: 'Maca Motors',
    platform: 'Instagram',
    handle: '@maca.ng',
    url: 'https://instagram.com/maca.ng',
    domain: 'instagram.com/maca.ng',
    ogTitle: 'Maca on Instagram — Automotive Reels & Buyer Walkarounds',
    ogDescription:
      'Structured short-form inventory walkarounds, trust-first buyer proof, and retargeting sequences driving qualified DM and WhatsApp inquiries.',
    engagementType: 'Ongoing Retainer',
    proofMetric: 'Ongoing System Ownership since March',
    samplePostTitle: '60-Second Inspection Walkaround: Turning Reels Views into Dealership Visits',
    samplePostFormat: 'Instagram Reels + DM Automation',
    accentHex: '#0F172A',
  },
  {
    id: 'bfa-linkedin',
    brand: 'Brand Forge Agency',
    platform: 'LinkedIn',
    handle: 'linkedin.com/company/brand-forge-agency',
    url: 'https://linkedin.com/in/bukunmidaniel',
    domain: 'linkedin.com/in/bukunmidaniel',
    ogTitle: 'Brand Forge Agency (BFA) — Repeatable Digital Growth Systems',
    ogDescription:
      'Founded by Bukunmi Martins in Lagos. Replacing ad-hoc social posting with Meta Pixel tracking, paid acquisition, and full-funnel conversion systems.',
    engagementType: 'Agency Flagship',
    proofMetric: 'Multi-Client Retainer Architecture',
    samplePostTitle: 'Why Most Businesses Outgrow Single-Operator Social Media Management',
    samplePostFormat: 'Executive Thought Leadership',
    accentHex: '#1E40AF',
  },
  {
    id: 'codelines-ig',
    brand: 'Codelines Technology Solutions',
    platform: 'Instagram',
    handle: '@codelinestech',
    url: 'https://instagram.com/codelinestech',
    domain: 'instagram.com/codelinestech',
    ogTitle: 'Codelines Technology Solutions — EdTech Growth & Paid Acquisition',
    ogDescription:
      'Sep 2024 – Jan 2025: Scaled Meta ad campaigns to 5x ROAS while lowering CAC by 30% and lifting community engagement by 70%.',
    engagementType: 'Past Track Record',
    proofMetric: '5x ROAS · -30% CAC · +70% Engagement',
    samplePostTitle: 'Cohort Enrollment Campaign: Targeted Meta Ads + AI-Streamlined Content',
    samplePostFormat: 'Paid Meta Funnel + Multi-Platform Calendar',
    accentHex: '#0369A1',
  },
  {
    id: 'kareerday-x',
    brand: 'Kareerday',
    platform: 'X',
    handle: '@kareerday',
    url: 'https://x.com/kareerday',
    domain: 'x.com/kareerday',
    ogTitle: 'Kareerday — Organic Content & Search Referral Engine',
    ogDescription:
      'Oct 2024 – Dec 2024: Research-driven editorial strategy that lifted website traffic by 40% and social referral traffic by 60% in three months.',
    engagementType: 'Past Track Record',
    proofMetric: '+40% Web Traffic · +60% Social Referrals',
    samplePostTitle: 'Platform-Native Career Threads Built for Search & Shareable Referral Clicks',
    samplePostFormat: 'SEO Content + X Distribution',
    accentHex: '#334155',
  },
  {
    id: 'guaranteed-properties-ig',
    brand: 'Guaranteed Properties',
    platform: 'Instagram',
    handle: '@guaranteedproperties',
    url: 'https://instagram.com/guaranteedproperties',
    domain: 'instagram.com/guaranteedproperties',
    ogTitle: 'Guaranteed Properties — Real Estate Project Campaign Execution',
    ogDescription:
      'Project-based real estate campaign execution: structured property listing distribution, buyer targeting, and direct inquiry lead capture.',
    engagementType: 'Project Execution',
    proofMetric: 'Project-Based Delivery · Lead Capture Sprint',
    samplePostTitle: 'High-Intent Property Showcase & Direct Buyer Qualification Flow',
    samplePostFormat: 'Project Sprint · Listing Reels & Lead Routing',
    accentHex: '#1E293B',
  },
];
