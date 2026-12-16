import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Camera, CheckCircle2 } from 'lucide-react';
import { HERO_METRICS, PROFILE_CONFIG } from '../data/portfolioData';

interface HeroSectionProps {
  onBookClick: () => void;
  onInspectCases: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookClick, onInspectCases }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-200 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split Layout: Portrait Left + Value Hook Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: Editorial Portrait Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              {/* Portrait Visual Frame */}
              <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] bg-[#0F172A] overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={PROFILE_CONFIG.profileImagePath}
                    alt="Bukunmi Martins — Growth Strategist and Founder of Brand Forge Agency"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top text-transparent transition-transform duration-500 ease-out-expo hover:scale-[1.02]"
                  />
                ) : (
                  /* High-Craft Editorial Portrait Fallback when /public/bukunmi-profile.jpg is not yet added */
                  <div className="w-full h-full flex flex-col justify-between p-7 bg-[#0D1117] text-white relative">
                    {/* Subtle architectural grid lines */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                      }}
                    />

                    {/* Top Viewfinder Framing Corner Marks */}
                    <div className="relative z-10 flex items-center justify-between text-xs font-mono-tabular text-slate-400">
                      <span>BM · BFA-LAGOS</span>
                      <span>35MM PORTRAIT SLOT</span>
                    </div>

                    {/* Center Editorial Monogram & Camera Identity */}
                    <div className="relative z-10 my-auto py-8 flex flex-col items-center text-center">
                      <div className="w-24 h-24 rounded-full border border-slate-700 bg-slate-900/90 flex items-center justify-center mb-5 shadow-inner">
                        <span className="font-display text-3xl font-bold tracking-tight text-white">
                          BM
                        </span>
                      </div>
                      <p className="font-display text-xl font-semibold text-white tracking-tight">
                        {PROFILE_CONFIG.fullName}
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        {PROFILE_CONFIG.agencyName} · {PROFILE_CONFIG.location}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 text-xs text-slate-300 font-mono-tabular">
                        <Camera className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <span>Add photo at public/bukunmi-profile.jpg</span>
                      </div>
                    </div>

                    {/* Bottom Viewfinder Metadata */}
                    <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-4">
                      <span>Paid Acquisition &amp; Content Systems</span>
                      <span className="font-mono-tabular text-slate-300">2025 – Present</span>
                    </div>
                  </div>
                )}

                {/* Subtle bottom scrim when actual photo is loaded so caption overlay stays crisp */}
                {!imageFailed && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent"
                  />
                )}
              </div>

              {/* Clean Unboxed Identity & Availability Footer inside Portrait Card */}
              <div className="p-5 sm:p-6 bg-white border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
                  <span className="text-slate-900 font-semibold">{PROFILE_CONFIG.availability}</span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span>{PROFILE_CONFIG.location}</span>
                </div>

                <p className="text-xs leading-relaxed text-slate-600">
                  {PROFILE_CONFIG.roles.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Conversion Hook & Proof */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              {/* Quiet unboxed text kicker (Zero-pill discipline) */}
              <p className="text-xs sm:text-sm font-medium text-slate-600 tracking-wide mb-4">
                Founder, Brand Forge Agency &nbsp;·&nbsp; Paid Acquisition &amp; Growth Systems
              </p>

              {/* Outcome-driven Display Headline */}
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                I don&apos;t just post content. I install marketing systems that turn attention into revenue.
              </h1>

              {/* Subheadline summarizing full-funnel execution */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                From Meta Pixel attribution and 5x ROAS paid acquisition to repeatable organic calendars, WhatsApp/DM conversion funnels, and Leapworld-trained event videography and photography—I own the entire growth channel so your budget produces measurable pipeline.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 shadow-xs cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>Book a Strategy Call</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onInspectCases}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  <span>Inspect Proof &amp; Case Studies</span>
                  <ArrowDownRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Compact System Snapshot Panel (Replaces single-operator posting with structured system) */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-900">
                  Full-Funnel Operating Architecture
                </h2>
                <span className="text-xs font-mono-tabular text-slate-500">
                  Attention → Conversion → Retention
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900">Paid Acquisition:</strong> Meta Ads, Pixel, Custom &amp; Lookalike Audiences
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900">Lead Routing:</strong> WhatsApp, Instagram DM &amp; Web Conversion Flows
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900">Organic Compounding:</strong> Multi-platform calendars &amp; SEO referral content
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900">Visual Direction:</strong> Event Videography &amp; Photography (Best Student, Leapworld)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip Below the Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono-tabular">
                {metric.value}
              </div>
              <div className="mt-2">
                <div className="text-sm font-semibold text-slate-900">{metric.label}</div>
                <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{metric.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
