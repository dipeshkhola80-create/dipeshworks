import { useState } from 'react';
import { ArrowUpRight, Coffee, ExternalLink, Eye } from 'lucide-react';
import { RevealSection } from './RevealSection';
import { FEATURED_PROJECT } from '../data/siteConfig';

interface FeaturedProjectSectionProps {
  onOpenPreview: () => void;
}

export function FeaturedProjectSection({ onOpenPreview }: FeaturedProjectSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const hasExternalUrl = Boolean(FEATURED_PROJECT.externalLiveUrl.trim());

  return (
    <RevealSection
      id="work"
      className="border-b border-white/[0.08] bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        {/* Section header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#A1A1AA]">
              <span className="text-[#E5B567]">{FEATURED_PROJECT.category}</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span>{FEATURED_PROJECT.label}</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F4F4F5]">
              {FEATURED_PROJECT.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-right">
            {FEATURED_PROJECT.subtitle}
          </p>
        </div>

        {/* Full-width polished showcase preview */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0E0F14]">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0C10]">
            {!imageFailed ? (
              <>
                <img
                  src={FEATURED_PROJECT.desktopImage}
                  alt={FEATURED_PROJECT.desktopImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.015]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/50 via-transparent to-transparent"
                />
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#16171E] to-[#0B0C10] p-8 text-center">
                <Coffee className="h-10 w-10 text-[#E5B567]/75" aria-hidden="true" />
                <p className="font-display text-xl font-semibold text-[#F4F4F5]">
                  {FEATURED_PROJECT.title}
                </p>
                <p className="max-w-md text-sm text-[#A1A1AA]">
                  {FEATURED_PROJECT.subtitle}
                </p>
              </div>
            )}
          </div>

          {/* Case study summary & controls bar */}
          <div className="flex flex-col gap-5 border-t border-white/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#A1A1AA]">
              {FEATURED_PROJECT.technologies.map((tech, index) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span>{tech}</span>
                  {index < FEATURED_PROJECT.technologies.length - 1 && (
                    <span className="text-white/20" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasExternalUrl ? (
                <a
                  href={FEATURED_PROJECT.externalLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#E5B567] px-5 py-2 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#EFC783] whitespace-nowrap shrink-0"
                >
                  <span>View Live Project</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenPreview}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#E5B567] px-5 py-2 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#EFC783] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Live Project</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Structured case study narrative */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Overview, challenge & solution */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
                Project Overview
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#A1A1AA]">
                {FEATURED_PROJECT.summary}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h4 className="text-sm font-semibold text-[#F4F4F5]">The Goal</h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#A1A1AA]">
                {FEATURED_PROJECT.challenge}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h4 className="text-sm font-semibold text-[#F4F4F5]">The Approach</h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#A1A1AA]">
                {FEATURED_PROJECT.solution}
              </p>
            </div>

            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A1A1AA]">Project Type</dt>
                <dd className="font-medium text-[#F4F4F5] text-right">
                  {FEATURED_PROJECT.metadata.type}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A1A1AA]">Role</dt>
                <dd className="font-medium text-[#F4F4F5] text-right">
                  {FEATURED_PROJECT.metadata.role}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A1A1AA]">Scope</dt>
                <dd className="font-medium text-[#F4F4F5] text-right">
                  {FEATURED_PROJECT.metadata.scope}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Key Features breakdown */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
              Key Features Built
            </h3>

            <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FEATURED_PROJECT.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#E5B567] sm:col-span-1 sm:pt-1">
                    0{index + 1}.
                  </span>
                  <div className="sm:col-span-11">
                    <h4 className="font-display text-base font-semibold text-[#F4F4F5]">
                      {feature.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {feature.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#A1A1AA]">
                Want a custom website crafted with this level of care for your business?
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5B567] transition-colors hover:text-[#EFC783] whitespace-nowrap"
              >
                <span>Discuss your website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
