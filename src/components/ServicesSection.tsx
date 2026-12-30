import { useRef, type PointerEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  Compass,
  Layers,
  LayoutPanelTop,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP = {
  building: Building2,
  compass: Compass,
  utensils: UtensilsCrossed,
  layers: Layers,
  layout: LayoutPanelTop,
  wrench: Wrench,
};

function TiltServiceCard({
  service,
  onSelect,
}: {
  service: ServiceItem;
  onSelect: (title: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = ICON_MAP[service.icon];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 9;
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease',
        willChange: 'transform',
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#2c2620] bg-[#151311] p-6 sm:p-8 hover:border-[#c8a977]/55 ${
        service.colSpan === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
      }`}
    >
      {/* Subtle dynamic brass spotlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 20%), rgba(200, 169, 119, 0.11), transparent 65%)',
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#2c2620] bg-[#1c1916] text-[#c8a977] transition-colors group-hover:border-[#c8a977]/50 group-hover:text-[#dfc395]">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs tabular-nums text-[#8f8476]">
            {service.index}
          </span>
        </div>

        <p className="mt-6 text-xs font-medium tracking-wide text-[#c8a977]">
          {service.shortTag}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#f2ece2] sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#b2a799] sm:text-[15px]">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2 border-t border-[#26211c] pt-4 text-sm text-[#d8cfc2]">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#c8a977]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#26211c] pt-4">
        <span className="text-xs text-[#8f8476]">{service.materialPalette}</span>
        <button
          type="button"
          onClick={() => onSelect(service.title)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#dfc395] whitespace-nowrap shrink-0 transition-colors hover:text-[#f8f3ea] focus-visible:outline-none focus-visible:underline"
        >
          <span>Inquire</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative border-t border-[#241f1a] bg-[#0e0d0c] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#c8a977]">
              Capabilities &amp; Offerings
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f2ece2] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Construction and interior craftsmanship under one roof
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a99e8f] sm:text-[15px]">
            Serving Chennai from Villivakkam with structural building, modular kitchens,
            sliding wardrobes, and lighting-led living spaces.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES.map((service) => (
            <TiltServiceCard
              key={service.id}
              service={service}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
