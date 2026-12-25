import { RevealSection } from './RevealSection';
import { ABOUT_CONTENT } from '../data/siteConfig';

export function AboutSection() {
  return (
    <RevealSection
      id="about"
      className="border-b border-white/[0.08] bg-[#0B0C10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Section heading and concise details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#E5B567]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F4F4F5]">
              {ABOUT_CONTENT.heading}
            </h2>

            <dl className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ABOUT_CONTENT.details.map((item) => (
                <div key={item.label} className="py-4 sm:flex sm:justify-between sm:gap-6">
                  <dt className="text-sm text-[#A1A1AA]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-[#F4F4F5] sm:mt-0 sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Approachable, confident narrative */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-display text-xl leading-[1.45] tracking-[-0.015em] text-[#F4F4F5] sm:text-2xl">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-[#A1A1AA] sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
