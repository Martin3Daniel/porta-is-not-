import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DELIVERABLE_PILLARS, ENGAGEMENT_PATHWAYS } from '../data/portfolioData';

interface DeliverablesMatrixProps {
  onSelectPathway: (pathwayId: 'retainer' | 'direct-role') => void;
}

export const DeliverablesMatrix: React.FC<DeliverablesMatrixProps> = ({ onSelectPathway }) => {
  const [activePathway, setActivePathway] = useState<'retainer' | 'direct-role'>('retainer');
  const selected = ENGAGEMENT_PATHWAYS.find((p) => p.id === activePathway) ?? ENGAGEMENT_PATHWAYS[0];

  return (
    <section id="deliverables" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium text-slate-500 tracking-wide mb-2">
            05. Value Proposition &amp; Offer &nbsp;·&nbsp; What You Get When You Hire Me
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Exact deliverables and business transformation from day one
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Whether you engage me through Brand Forge Agency on a client retainer or hire me directly to lead paid and organic growth inside your company, here is the operating system you receive.
          </p>
        </div>

        {/* 4 Core Deliverable Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {DELIVERABLE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="text-xs font-mono-tabular font-semibold text-[#1D4ED8] mb-2">
                  {pillar.number}. Core Deliverable
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {pillar.summary}
                </p>
              </div>

              <ul className="space-y-2.5 pt-5 border-t border-slate-100">
                {pillar.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Interactive Engagement Pathway Comparison */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">
                Engagement Pathways &nbsp;·&nbsp; Choose Your Model
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Two ways to put this system to work
              </h3>
            </div>

            <div
              role="group"
              aria-label="Select engagement model"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setActivePathway('retainer')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activePathway === 'retainer'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Brand Forge Agency Retainer
              </button>
              <button
                type="button"
                onClick={() => setActivePathway('direct-role')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activePathway === 'direct-role'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Direct Growth Role
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-mono-tabular font-semibold text-[#1D4ED8]">
                {selected.commitment}
              </div>
              <h4 className="font-display text-2xl font-bold text-slate-900">{selected.title}</h4>
              <p className="text-sm font-medium text-slate-700">{selected.subtitle}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{selected.idealFor}</p>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onSelectPathway(selected.id)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>{selected.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
              <div className="text-xs font-semibold text-slate-500 tracking-wide mb-4">
                Included Operational Scope
              </div>
              <ul className="space-y-3">
                {selected.includedScope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
