import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, TrendingUp, BarChart3, Globe, Building2 } from 'lucide-react';
import { CASE_STUDIES, CaseStudy, CaseStudyCategory } from '../data/portfolioData';

const InteractiveCaseMockup: React.FC<{ study: CaseStudy }> = ({ study }) => {
  if (study.mockupType === 'maca-pipeline') {
    return (
      <div className="bg-[#0F172A] text-white rounded-xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800 text-xs">
          <span className="font-mono-tabular text-slate-300">maca.ng · Retainer System</span>
          <span className="font-mono-tabular text-[#93C5FD]">Month 06+ Active</span>
        </div>

        {/* Retention Timeline Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Retention Timeline (March → Present → New Year)</span>
            <span className="font-mono-tabular text-white">Budget-Matched ROI</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug+'].map((mo) => (
              <div key={mo} className="space-y-1 text-center">
                <div className="h-2 rounded-sm bg-[#2563EB]" />
                <span className="block text-[10px] font-mono-tabular text-slate-400">{mo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Workflow Nodes */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
            <div className="text-[11px] text-slate-400">01. Paid + Reels</div>
            <div className="mt-1 font-semibold text-white">Buyer Intent</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
            <div className="text-[11px] text-slate-400">02. Routing</div>
            <div className="mt-1 font-semibold text-white">WhatsApp / DM</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-2.5">
            <div className="text-[11px] text-slate-400">03. Outcome</div>
            <div className="mt-1 font-semibold text-[#93C5FD]">2027 Scale</div>
          </div>
        </div>
      </div>
    );
  }

  if (study.mockupType === 'codelines-roas') {
    return (
      <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
          <span className="font-semibold text-slate-900 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>Meta Ads &amp; Content Telemetry</span>
          </span>
          <span className="font-mono-tabular text-slate-500">Sep 2024 – Jan 2025</span>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Meta Ad Return (ROAS)', value: '5.0x', barWidth: 'w-[92%]', color: 'bg-[#1D4ED8]' },
            { label: 'Community Engagement Lift', value: '+70%', barWidth: 'w-[78%]', color: 'bg-slate-900' },
            { label: 'Brand Awareness Growth', value: '+60%', barWidth: 'w-[68%]', color: 'bg-slate-700' },
            { label: 'Production Time Saved (AI)', value: '-40%', barWidth: 'w-[54%]', color: 'bg-slate-500' },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">{row.label}</span>
                <span className="font-mono-tabular font-semibold text-slate-900">{row.value}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${row.color} ${row.barWidth}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (study.mockupType === 'kareerday-seo') {
    return (
      <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
          <span className="font-semibold text-slate-900 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>90-Day Organic Traffic Curve</span>
          </span>
          <span className="font-mono-tabular text-slate-500">Oct – Dec 2024</span>
        </div>

        <div className="grid grid-cols-3 gap-3 items-end h-24 pt-2 px-1">
          {[
            { month: 'Oct', height: 'h-10', metric: 'Baseline' },
            { month: 'Nov', height: 'h-16', metric: '+28% Ref' },
            { month: 'Dec', height: 'h-22', metric: '+60% Ref' },
          ].map((col, idx) => (
            <div key={col.month} className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono-tabular text-slate-600">{col.metric}</span>
              <div
                className={`w-full rounded-t-md ${col.height} ${
                  idx === 2 ? 'bg-[#1D4ED8]' : idx === 1 ? 'bg-slate-700' : 'bg-slate-300'
                }`}
              />
              <span className="text-[11px] font-mono-tabular text-slate-500">{col.month}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>SEO + Shareable Social Distribution</span>
          <span className="font-mono-tabular font-semibold text-slate-900">+40% Site Visits</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
        <span className="font-semibold text-slate-900 flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
          <span>Project Sprint Architecture</span>
        </span>
        <span className="font-mono-tabular text-slate-500">Scoped Deliverable</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200">
          <div className="text-slate-500">Deliverable 01</div>
          <div className="mt-1 font-semibold text-slate-900">Listing Creative</div>
        </div>
        <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200">
          <div className="text-slate-500">Deliverable 02</div>
          <div className="mt-1 font-semibold text-slate-900">Meta Buyer Ads</div>
        </div>
        <div className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200">
          <div className="text-slate-500">Deliverable 03</div>
          <div className="mt-1 font-semibold text-slate-900">DM Lead Routing</div>
        </div>
      </div>

      <div className="text-xs text-slate-600 pt-1">
        Executed as a dedicated real estate campaign sprint with clean handoff of buyer-capture assets.
      </div>
    </div>
  );
};

export const CaseStudiesSection: React.FC = () => {
  const [filter, setFilter] = useState<CaseStudyCategory>('all');

  const filteredStudies = CASE_STUDIES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="case-studies" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 tracking-wide mb-2">
              02. Proof &amp; Case Studies &nbsp;·&nbsp; Retention &amp; Track Record
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Verified systems, exact numbers, and client retention
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every engagement below distinguishes clearly between ongoing agency retainers, embedded growth roles, and scoped project deliveries.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter case studies by engagement type"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {[
              { id: 'all', label: 'All Case Studies' },
              { id: 'agency', label: 'Brand Forge Agency' },
              { id: 'track-record', label: 'Past Track Record' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as CaseStudyCategory)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-8">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs"
            >
              {/* Unboxed Metadata Line (Zero-pill discipline) */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                  <span className="font-semibold text-[#1D4ED8]">{study.engagementLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular text-slate-500">{study.timeframe}</span>
                </div>

                {study.domain && (
                  <a
                    href={`https://${study.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{study.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left 7 Cols: Narrative & System */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <div className="text-sm font-medium text-slate-500 mb-1">
                      {study.client} &nbsp;·&nbsp; {study.roleTitle}
                    </div>
                    <h3
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug"
                      style={{ textWrap: 'balance' }}
                    >
                      {study.headline}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-1">
                        The Challenge
                      </h4>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-500 tracking-wide mb-2.5">
                        The System Installed
                      </h4>
                      <ul className="space-y-2">
                        {study.systemInstalled.map((step) => (
                          <li key={step} className="flex items-start gap-2.5 text-sm text-slate-800">
                            <CheckCircle2
                              className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right 5 Cols: Interactive UI Mockup + KPI Grid */}
                <div className="lg:col-span-5 space-y-5">
                  <InteractiveCaseMockup study={study} />

                  <div
                    className={`grid gap-3 ${
                      study.metrics.length === 4 ? 'grid-cols-2' : 'grid-cols-3'
                    }`}
                  >
                    {study.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200"
                      >
                        <div className="font-display text-lg sm:text-xl font-bold text-slate-900 font-mono-tabular">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[11px] leading-snug text-slate-600">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900 font-semibold">Milestone:</strong>{' '}
                    {study.milestoneNote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
