import { RevealSection } from './RevealSection';
import { WHY_CHOOSE_ME } from '../data/siteConfig';

export function WhyChooseMeSection() {
  return (
    <RevealSection
      id="why-choose-me"
      className="border-b border-white/[0.08] bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Sticky editorial intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-medium text-[#E5B567]">Why Choose Me</p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5]">
                Simple process. Thoughtful execution.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-[#A1A1AA]">
                Great web development is more than visual polish — it is about clarity,
                speed, reliability, and making the collaboration effortless from start
                to finish.
              </p>
            </div>
          </div>

          {/* Right column: Clean horizontal hairline rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {WHY_CHOOSE_ME.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-3 py-7 transition-colors duration-150 hover:bg-white/[0.015] sm:grid-cols-12 sm:gap-6 sm:px-3"
                >
                  <span className="font-mono text-xs tabular-nums text-[#E5B567] sm:col-span-1 sm:pt-1.5">
                    {item.number}
                  </span>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#F4F4F5]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-[1.7] text-[#A1A1AA] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
