import React, { useState } from 'react';
import { Award, Camera, Film, CheckCircle2 } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';

const PRODUCTION_STEPS = [
  {
    id: 'brief',
    num: '01',
    title: 'Conversion-First Shoot Brief',
    detail:
      'Every shoot starts with ad hooks and audience objections—not random B-roll. Shot lists are mapped directly to paid Meta creatives and organic Reels.',
    spec: 'Hook Scripting · Funnel Alignment',
  },
  {
    id: 'capture',
    num: '02',
    title: 'Event Videography & Photography',
    detail:
      'Documentary-grade framing, clean natural and key lighting, and crisp audio capture honed during Leapworld training to document real brand credibility.',
    spec: 'Live Events · Dealerships · Launches',
  },
  {
    id: 'edit',
    num: '03',
    title: 'Retention-Paced Post-Production',
    detail:
      'Fast-cut vertical sequences, color-consistent photography stills, and clear narrative pacing engineered to hold watch time past the critical 3-second mark.',
    spec: '9:16 Reels · 16:9 Recaps · Stills',
  },
  {
    id: 'deploy',
    num: '04',
    title: 'Paid & Organic Deployment',
    detail:
      'Finished visual assets feed directly into Custom/Lookalike Meta ad sets and weekly content calendars—measured by ROAS, CTR, and DM inquiries.',
    spec: 'Meta Ads · Instagram · TikTok · LinkedIn',
  },
];

export const ProductionSpotlight: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(0);
  const current = PRODUCTION_STEPS[selectedStep];

  return (
    <section id="production" className="py-16 lg:py-24 bg-[#0D1117] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[#93C5FD] tracking-wide">
              04. Credentials &amp; Production Excellence &nbsp;·&nbsp; Leapworld Spotlight
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Best Graduating Student in Event Videography &amp; Photography
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              High-converting paid campaigns and social feeds fail when creative looks generic. Trained through the Lagos State Employment Trust Fund (LSETF) and Leapworld Digital Skills Program—graduating #1 in cohort—I bring hands-on event videography and photography direction directly into your growth engine.
            </p>

            {/* Unboxed Distinction Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 border-t border-slate-800">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white pt-3">
                <Award className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Leapworld / LSETF Best Graduating Student</span>
              </span>
              <span className="inline-flex items-center gap-1.5 pt-3">
                <Camera className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Event Photography</span>
              </span>
              <span className="inline-flex items-center gap-1.5 pt-3">
                <Film className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Event Videography &amp; Pacing</span>
              </span>
            </div>
          </div>

          {/* Interactive Production-to-ROAS Pipeline */}
          <div className="lg:col-span-6 bg-[#131922] border border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800">
              <span className="text-sm font-semibold text-white">
                How Visual Production Fuels Paid &amp; Organic Performance
              </span>
              <span className="text-xs font-mono-tabular text-slate-400">
                Step {current.num} / 04
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              {PRODUCTION_STEPS.map((step, idx) => {
                const active = idx === selectedStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    className={`p-3 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                      active
                        ? 'bg-[#1D4ED8] border-[#60A5FA] text-white'
                        : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <div className="text-[11px] font-mono-tabular opacity-80">{step.num}</div>
                    <div className="mt-1 text-xs font-semibold leading-snug">
                      {step.title.split(' ')[0]} {step.title.split(' ')[1]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono-tabular text-[#93C5FD]">{current.spec}</div>
              <h3 className="font-display text-lg font-bold text-white">{current.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{current.detail}</p>
            </div>
          </div>
        </div>

        {/* Verified Credentials & Recognition Grid */}
        <div className="pt-10 border-t border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl font-bold text-white">
              Education, Certifications &amp; Recognition
            </h3>
            <span className="text-xs font-mono-tabular text-slate-400">Verified Record</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="p-5 rounded-xl bg-[#131922] border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                    <span className="font-semibold text-[#93C5FD]">{cred.institution}</span>
                    <span className="font-mono-tabular text-slate-400">{cred.badgeText}</span>
                  </div>
                  <h4 className="font-display text-base font-bold text-white flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{cred.title}</span>
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {cred.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
