import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Monitor } from 'lucide-react';
import { HERO_MEDIA, HERO_PILLARS, SITE_CONFIG } from '../data/siteConfig';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-white/[0.08] bg-[#09090B]"
    >
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[460px] rounded-full bg-[#E5B567]/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        {/* Balanced 2-column split */}
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline, intro, primary & secondary CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="animate-fade-up text-sm font-medium text-[#A1A1AA]">
              <span>{SITE_CONFIG.tagline}</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[13px] text-[#E5B567]">
                {SITE_CONFIG.domain}
              </span>
            </p>

            <h1 className="animate-fade-up animate-delay-100 mt-5 max-w-xl font-display text-[clamp(2.5rem,4.7vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5]">
              I Build Websites That Help Businesses Grow.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-6 max-w-lg text-base leading-[1.68] text-[#A1A1AA] sm:text-[17px]">
              {SITE_CONFIG.brandName} partners with small businesses, startups, and
              founders to craft modern, responsive websites that earn trust and turn
              visitors into real inquiries.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#E5B567] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#EFC783] whitespace-nowrap shrink-0"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/15 bg-transparent px-6 py-3 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.04] whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Studio workspace visual */}
          <div className="animate-fade-up animate-delay-200 lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-white/[0.1] bg-[#111216] sm:min-h-[380px] lg:min-h-[430px]">
              {!imageFailed ? (
                <>
                  <img
                    src={HERO_MEDIA.src}
                    alt={HERO_MEDIA.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#14151B] via-[#111216] to-[#0B0B0F] p-10 text-center">
                  <Monitor className="h-10 w-10 text-[#E5B567]/70" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-display text-lg font-medium text-[#F4F4F5]">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="text-sm text-[#A1A1AA]">
                      Modern web architecture for growing businesses
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width hairline focus strip below the split */}
        <div className="mt-16 grid gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3 lg:mt-20">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-1.5">
              <h2 className="font-display text-[15px] font-semibold tracking-tight text-[#F4F4F5]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
