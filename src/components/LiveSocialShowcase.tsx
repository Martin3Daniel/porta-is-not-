import React, { useState } from 'react';
import { ArrowUpRight, Globe, Instagram, Linkedin, Twitter, Eye, EyeOff } from 'lucide-react';
import { SOCIAL_LINKS, SocialPlatform } from '../data/socialLinks';

type PlatformFilter = 'All' | SocialPlatform;

const PlatformIcon: React.FC<{ platform: SocialPlatform }> = ({ platform }) => {
  switch (platform) {
    case 'Web':
      return <Globe className="w-4 h-4 text-slate-700" aria-hidden="true" />;
    case 'Instagram':
      return <Instagram className="w-4 h-4 text-slate-700" aria-hidden="true" />;
    case 'LinkedIn':
      return <Linkedin className="w-4 h-4 text-slate-700" aria-hidden="true" />;
    case 'X':
      return <Twitter className="w-4 h-4 text-slate-700" aria-hidden="true" />;
  }
};

export const LiveSocialShowcase: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All');
  const [expandedPostId, setExpandedPostId] = useState<string | null>('maca-web');

  const visibleLinks = SOCIAL_LINKS.filter((item) =>
    platformFilter === 'All' ? true : item.platform === platformFilter
  );

  return (
    <section id="live-proof" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Platform Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 tracking-wide mb-2">
              03. Managed Brands &amp; Live Social Proof &nbsp;·&nbsp; OpenGraph Link Directory
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Inspect the live brand ecosystems and channels
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Instead of static screenshots, each card below surfaces live metadata previews, campaign formats, and direct channel links across Brand Forge Agency clients and past growth roles.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter managed brand links by platform"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-auto"
          >
            {(['All', 'Web', 'Instagram', 'LinkedIn', 'X'] as PlatformFilter[]).map((plat) => {
              const active = platformFilter === plat;
              return (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setPlatformFilter(plat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {plat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Link Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleLinks.map((card) => {
            const isExpanded = expandedPostId === card.id;
            const initials = card.brand
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('')
              .toUpperCase();

            return (
              <div
                key={card.id}
                className="flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  {/* Top Unboxed Metadata Row */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200/80">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-display font-bold shrink-0"
                        style={{ backgroundColor: card.accentHex }}
                      >
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {card.brand}
                        </div>
                        <div className="text-xs font-mono-tabular text-slate-500 truncate">
                          {card.handle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 shrink-0">
                      <PlatformIcon platform={card.platform} />
                      <span>{card.platform}</span>
                    </div>
                  </div>

                  {/* OpenGraph Style Preview Card */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4">
                    <div className="text-[11px] font-mono-tabular text-slate-400 truncate mb-1">
                      {card.domain}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 leading-snug mb-1.5">
                      {card.ogTitle}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{card.ogDescription}</p>
                  </div>

                  {/* Quiet Unboxed Proof Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-4">
                    <span className="font-semibold text-slate-900">{card.engagementType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#1D4ED8]">{card.proofMetric}</span>
                  </div>

                  {/* Toggleable Sample Execution Preview */}
                  {isExpanded && (
                    <div className="mb-4 p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                      <div className="font-semibold text-slate-900">{card.samplePostTitle}</div>
                      <div className="text-slate-500 font-mono-tabular">{card.samplePostFormat}</div>
                    </div>
                  )}
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedPostId(isExpanded ? null : card.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isExpanded ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hide Format</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect Format</span>
                      </>
                    )}
                  </button>

                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Visit Channel</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
