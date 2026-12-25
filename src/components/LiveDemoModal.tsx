import { useEffect, useState } from 'react';
import { Coffee, Monitor, Smartphone, X } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/siteConfig';

interface LiveDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSimilar: () => void;
}

type RoastCategory = 'All' | 'Espresso' | 'Pour Over' | 'Beans';

const MENU_ITEMS: {
  name: string;
  category: Exclude<RoastCategory, 'All'>;
  notes: string;
  price: string;
  origin: string;
}[] = [
  {
    name: 'Obsidian House Espresso',
    category: 'Espresso',
    notes: 'Dark cocoa, roasted almond, velvet finish',
    price: '$5.00',
    origin: 'Brazil · Colombia',
  },
  {
    name: 'Nordic Cortado',
    category: 'Espresso',
    notes: 'Equal parts ristretto and lightly steamed milk',
    price: '$4.75',
    origin: 'Signature Blend',
  },
  {
    name: 'Highland Washed V60',
    category: 'Pour Over',
    notes: 'Bergamot tea, Meyer lemon, crisp honey sweetness',
    price: '$6.50',
    origin: 'Ethiopia Yirgacheffe',
  },
  {
    name: 'Solstice Kalita Wave',
    category: 'Pour Over',
    notes: 'Ripe stone fruit, caramelised fig, clean body',
    price: '$6.25',
    origin: 'Kenya Nyeri',
  },
  {
    name: 'Arctic Reserve Whole Bean',
    category: 'Beans',
    notes: 'Small-batch medium roast · 250g bag',
    price: '$18.00',
    origin: 'Single-Origin Seasonal',
  },
  {
    name: 'Midnight Decaf Roast',
    category: 'Beans',
    notes: 'Sugarcane process · chocolate & hazelnut · 250g',
    price: '$16.50',
    origin: 'Colombia Huila',
  },
];

const CATEGORIES: RoastCategory[] = ['All', 'Espresso', 'Pour Over', 'Beans'];

export function LiveDemoModal({
  isOpen,
  onClose,
  onStartSimilar,
}: LiveDemoModalProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [category, setCategory] = useState<RoastCategory>('All');
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredItems =
    category === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#050507]/95 backdrop-blur-md"
    >
      {/* Modal top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] bg-[#0B0C10] px-5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <h3
            id="demo-modal-title"
            className="font-display text-sm font-semibold text-[#F4F4F5] truncate"
          >
            {FEATURED_PROJECT.title}
          </h3>
          <span className="hidden text-xs text-[#A1A1AA] sm:inline whitespace-nowrap">
            · Interactive Concept Preview
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Desktop / Mobile preview switcher */}
          <div className="hidden sm:flex items-center rounded-md border border-white/[0.1] bg-[#111216] p-0.5">
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                device === 'desktop'
                  ? 'bg-[#E5B567] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                device === 'mobile'
                  ? 'bg-[#E5B567] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Mobile
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onStartSimilar();
            }}
            className="hidden md:inline-flex items-center rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F4F5] hover:bg-white/[0.06] transition-colors whitespace-nowrap"
          >
            Request Similar Site
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close live preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#F4F4F5] hover:bg-white/10 transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive concept canvas */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        <div
          className={`mx-auto overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0C0F] shadow-2xl transition-all duration-300 ${
            device === 'mobile' ? 'max-w-[390px]' : 'max-w-5xl'
          }`}
        >
          {/* Mini simulated brand header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
            <div className="flex items-center gap-2 text-[#F4F4F5]">
              <Coffee className="h-4 w-4 text-[#E5B567]" aria-hidden="true" />
              <span className="font-display text-sm font-semibold tracking-[0.08em]">
                ARCTIC BEAN
              </span>
            </div>
            <div className="flex items-center gap-5 text-xs text-[#A1A1AA]">
              <a href="#demo-menu" className="hover:text-[#F4F4F5] transition-colors">
                Menu
              </a>
              <a href="#demo-roast" className="hover:text-[#F4F4F5] transition-colors">
                Wholesale
              </a>
            </div>
          </div>

          {/* Mini hero */}
          <div className="relative border-b border-white/[0.08] px-6 py-12 sm:px-10 sm:py-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(229,181,103,0.12),transparent_60%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-medium text-[#E5B567]">
                Artisanal Single Origin · Small-Batch Roastery
              </p>
              <h4
                className={`mt-4 font-display font-semibold tracking-tight text-[#F4F4F5] ${
                  device === 'mobile' ? 'text-2xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                The Art of the Slow Roast.
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Ethically sourced coffees roasted in small batches for neighborhood cafes
                and discerning home brewers.
              </p>
            </div>

            <div className="relative mx-auto mt-8 max-w-3xl overflow-hidden rounded-lg border border-white/[0.08]">
              <img
                src={FEATURED_PROJECT.desktopImage}
                alt="Arctic Bean Roasters showcase preview"
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>

          {/* Interactive menu section */}
          <div id="demo-menu" className="px-6 py-10 sm:px-10 sm:py-12">
            <div
              className={`flex gap-4 ${
                device === 'mobile'
                  ? 'flex-col'
                  : 'flex-col sm:flex-row sm:items-end sm:justify-between'
              }`}
            >
              <div>
                <h5 className="font-display text-xl font-semibold text-[#F4F4F5]">
                  Seasonal Roast Menu
                </h5>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Demo interactive filter built into the concept preview.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-md border border-white/[0.08] bg-[#111216] p-1">
                {CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      category === item
                        ? 'bg-[#E5B567] text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`mt-8 grid gap-x-8 gap-y-5 ${
                device === 'mobile' ? 'grid-cols-1' : 'sm:grid-cols-2'
              }`}
            >
              {filteredItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4"
                >
                  <div className="space-y-1">
                    <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{item.notes}</p>
                    <p className="text-[11px] text-[#71717A]">
                      {item.category} · {item.origin}
                    </p>
                  </div>
                  <span className="font-mono text-sm tabular-nums text-[#E5B567] shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Demo wholesale CTA */}
          <div
            id="demo-roast"
            className="border-t border-white/[0.08] bg-[#111216] px-6 py-8 sm:px-10"
          >
            <div
              className={`flex gap-4 ${
                device === 'mobile'
                  ? 'flex-col'
                  : 'flex-col sm:flex-row sm:items-center sm:justify-between'
              }`}
            >
              <div>
                <p className="font-display text-base font-semibold text-[#F4F4F5]">
                  Wholesale & Cafe Partnerships
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Demo concept action — showcases a clean lead capture step.
                </p>
              </div>
              {inquirySent ? (
                <span className="text-xs font-medium text-[#E5B567]">
                  Sample tasting request recorded (demo only)
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setInquirySent(true)}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#E5B567] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#EFC783] transition-colors whitespace-nowrap"
                >
                  Request Sample Box
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
