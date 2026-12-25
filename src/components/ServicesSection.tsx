import { ArrowUpRight } from 'lucide-react';
import { RevealSection } from './RevealSection';
import { SERVICES } from '../data/siteConfig';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <RevealSection
      id="services"
      className="border-b border-white/[0.08] bg-[#0B0C10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E5B567]">Services</p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F4F4F5]">
            Websites built around what your business needs most.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#A1A1AA] sm:text-base">
            Whether you are launching your first online presence or refreshing an
            outdated website, each service focuses on clarity, mobile usability, and
            lasting quality.
          </p>
        </div>

        {/* Clean 2x2 hairline-divided grid */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col justify-between bg-[#0E0F14] p-7 transition-colors duration-200 hover:bg-[#13141B] sm:p-9"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-[#E5B567]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA] sm:text-[15px]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5 text-sm text-[#D4D4D8]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#E5B567]/80 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.selectValue)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 group-hover:text-[#E5B567] cursor-pointer"
                >
                  <span>Discuss this service</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
