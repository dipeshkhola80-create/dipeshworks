import { NAV_ITEMS, SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand */}
          <div>
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-[#F4F4F5]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-1 text-sm text-[#71717A]">
              {SITE_CONFIG.tagline}
              <span className="mx-2 text-white/20" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-xs text-[#A1A1AA]">
                {SITE_CONFIG.domain}
              </span>
            </p>
          </div>

          {/* Navigation links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A1A1AA]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
