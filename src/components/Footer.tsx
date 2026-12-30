import { MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export default function Footer() {
  return (
    <footer className="border-t border-[#241f1a] bg-[#0b0a09] py-12 text-sm text-[#9e9384]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <a
              href="#top"
              className="font-display text-lg font-semibold tracking-tight text-[#f2ece2]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-2 text-xs text-[#c8a977]">{BUSINESS_INFO.tagline}</p>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#9e9384]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8a977]" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-[#b8aea0]">
            <a href="#services" className="transition-colors hover:text-[#f2ece2]">
              Services
            </a>
            <a href="#works" className="transition-colors hover:text-[#f2ece2]">
              Client Works
            </a>
            <a href="#reviews" className="transition-colors hover:text-[#f2ece2]">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-[#f2ece2]">
              Book Consultation
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#1e1a16] pt-6 text-xs text-[#857a6d] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="inline-flex items-center gap-1.5 tabular-nums text-[#c7bdb0] transition-colors hover:text-[#dfc395]"
            >
              <Phone className="h-3.5 w-3.5 text-[#c8a977]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.hours}</span>
          </div>

          <div className="inline-flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 fill-[#c8a977] text-[#c8a977]" />
            <span className="tabular-nums text-[#c7bdb0]">
              {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewLabel})
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
