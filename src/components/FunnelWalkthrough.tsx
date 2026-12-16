import React, { useState } from 'react';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { FUNNEL_STAGES } from '../data/portfolioData';

export const FunnelWalkthrough: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = FUNNEL_STAGES[activeIndex];

  return (
    <section id="funnel" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium text-slate-500 tracking-wide mb-2">
            01. Revenue Architecture &nbsp;·&nbsp; Interactive Funnel Walkthrough
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            How I turn brand attention into predictable revenue
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Most businesses stall because they treat social media as an isolated posting task. Select any stage below to inspect the exact system Brand Forge Agency installs from first click to long-term retention.
          </p>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div
          role="tablist"
          aria-label="Conversion funnel stages"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {FUNNEL_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? 'bg-[#0F172A] border-[#0F172A] text-white shadow-xs'
                    : 'bg-[#F8FAFC] border-slate-200 text-slate-900 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-xs font-mono-tabular font-semibold ${
                      isActive ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'
                    }`}
                  >
                    Stage {stage.stepNumber}
                  </span>
                  {idx < FUNNEL_STAGES.length - 1 && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 hidden lg:block ${
                        isActive ? 'text-slate-400' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="font-display text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap truncate">
                  {stage.shortLabel}
                </div>
                <div
                  className={`mt-1 text-xs truncate ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {stage.flowMetric}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector + Visual Funnel Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 cols: Stage Detail */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-200">
                <div>
                  <span className="text-xs font-mono-tabular font-semibold text-[#1D4ED8]">
                    {activeStage.stepNumber}. {activeStage.shortLabel}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
                    {activeStage.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-1.5">
                    Bottleneck Removed
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {activeStage.bottleneckSolved}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-3">
                    System Installed
                  </h4>
                  <ul className="space-y-2.5">
                    {activeStage.installedSystem.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-800">
                        <span className="mt-0.5 w-5 h-5 rounded-md bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-1">Business Outcome</div>
                <p className="text-sm font-medium text-slate-900">{activeStage.conversionOutcome}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500 mb-1">Verified Proof</div>
                <p className="text-sm font-semibold text-[#1D4ED8]">{activeStage.attachedProof}</p>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Interactive Visual Funnel Diagram */}
          <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Layers className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>Conversion Pipeline Blueprint</span>
                </div>
                <span className="text-xs font-mono-tabular text-slate-400">
                  Stage {activeStage.stepNumber} / 04
                </span>
              </div>

              {/* Clean interactive layered funnel bars */}
              <div className="space-y-3" aria-label="Interactive funnel stage visualization">
                {FUNNEL_STAGES.map((stage, idx) => {
                  const selected = idx === activeIndex;
                  const widths = ['w-full', 'w-[88%]', 'w-[76%]', 'w-[64%]'];
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                    >
                      <div
                        className={`${widths[idx]} mx-auto rounded-xl px-4 py-3.5 border transition-all duration-150 ${
                          selected
                            ? 'bg-[#1D4ED8] border-[#60A5FA] text-white shadow-sm'
                            : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono-tabular opacity-80">
                            {stage.stepNumber}
                          </span>
                          <span className="text-xs font-medium truncate">
                            {stage.shortLabel}
                          </span>
                        </div>
                        <div
                          className={`mt-1 text-[11px] truncate ${
                            selected ? 'text-blue-100' : 'text-slate-400'
                          }`}
                        >
                          {stage.flowMetric}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
              <strong className="text-white font-semibold">Agency Principle:</strong> Traffic without tracking leaks budget. Every campaign routes into measurable WhatsApp, DM, or web conversion checkpoints reviewed weekly.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
