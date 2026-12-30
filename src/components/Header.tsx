import { useEffect, useState } from 'react';
import { Menu, Star, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface HeaderProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#works', label: 'Client Works' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ onBookConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#2c2620] bg-[#0e0d0c]/92 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/[0.06] bg-[#0e0d0c]/75'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#top"
          className="font-display text-base font-semibold tracking-tight text-[#f2ece2] whitespace-nowrap shrink-0 transition-colors hover:text-[#dfc395] sm:text-lg"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#b8aea0] whitespace-nowrap shrink-0 transition-colors hover:text-[#f2ece2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Google Rating Badge + Glowing Consultation CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#reviews"
            aria-label={`Rated ${BUSINESS_INFO.rating} out of 5 across ${BUSINESS_INFO.reviewLabel}`}
            className="hidden items-center gap-1.5 text-xs font-medium text-[#ede6da] whitespace-nowrap shrink-0 transition-colors hover:text-[#dfc395] sm:inline-flex"
          >
            <Star className="h-3.5 w-3.5 fill-[#c8a977] text-[#c8a977]" />
            <span className="tabular-nums font-semibold">{BUSINESS_INFO.rating}</span>
            <span className="text-[#8d8274]" aria-hidden="true">·</span>
            <span className="hidden text-[#a99e8f] xl:inline tabular-nums">
              {BUSINESS_INFO.reviewLabel}
            </span>
          </a>

          <button
            type="button"
            onClick={onBookConsultation}
            className="brass-glow-cta hidden cursor-pointer rounded-md bg-[#c8a977] px-4 py-2 text-xs font-semibold text-[#12100d] whitespace-nowrap shrink-0 transition-colors hover:bg-[#dfc395] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc395] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0d0c] sm:inline-flex sm:text-sm"
          >
            Book Free Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2c2620] bg-[#151311] text-[#f2ece2] transition-colors hover:border-[#c8a977]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#2c2620] bg-[#12100e] px-5 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-md px-3 py-3 text-sm font-medium text-[#ede6da] transition-colors hover:bg-[#1c1916] hover:text-[#dfc395]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-3 border-t border-[#2c2620] pt-3">
            <div className="flex items-center gap-2 px-3 text-xs text-[#a99e8f]">
              <Star className="h-3.5 w-3.5 fill-[#c8a977] text-[#c8a977]" />
              <span className="tabular-nums font-semibold text-[#ede6da]">
                {BUSINESS_INFO.rating}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BUSINESS_INFO.reviewLabel}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsultation();
              }}
              className="brass-glow-cta w-full cursor-pointer rounded-md bg-[#c8a977] px-4 py-3 text-sm font-semibold text-[#12100d] transition-colors hover:bg-[#dfc395]"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
