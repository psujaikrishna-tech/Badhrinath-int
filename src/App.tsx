import { useRef, useState } from 'react';
import {
  ArrowDownRight,
  ChevronDown,
  ChevronUp,
  Phone,
  Star,
} from 'lucide-react';
import ConsultationSection from './components/ConsultationSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroScene3D, { type SceneMood } from './components/HeroScene3D';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import WorksGallery from './components/WorksGallery';
import { BUSINESS_INFO, PROJECT_TYPES } from './data/business';

const MOOD_OPTIONS: { id: SceneMood; label: string }[] = [
  { id: 'dusk', label: 'Warm Dusk' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'blueprint', label: 'Blueprint' },
];

export default function App() {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [sceneMood, setSceneMood] = useState<SceneMood>('dusk');
  const [explode, setExplode] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState<string>(PROJECT_TYPES[0]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (serviceTitle: string) => {
    const matched = PROJECT_TYPES.find(
      (t) =>
        t.toLowerCase() === serviceTitle.toLowerCase() ||
        serviceTitle.toLowerCase().includes(t.toLowerCase().replace(/s$/, ''))
    );
    setSelectedProjectType(matched ?? 'General Inquiry');
    scrollToContact();
  };

  return (
    <div id="top" className="min-h-screen bg-[#0e0d0c] text-[#f2ece2]">
      <Header onBookConsultation={scrollToContact} />

      <main>
        {/* Full-Viewport 3D Architectural Hero */}
        <section
          ref={heroSectionRef}
          aria-label="Hero showcase"
          className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#0e0d0c] pt-[72px]"
        >
          {/* Isolated Three.js WebGL Mount */}
          <HeroScene3D
            mood={sceneMood}
            explode={explode}
            sectionRef={heroSectionRef}
          />

          {/* Measured radial scrim for effortless WCAG AA text legibility over the 3D scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e0d0c]/92 via-[#0e0d0c]/58 to-transparent lg:from-[#0e0d0c]/90 lg:via-[#0e0d0c]/48 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0e0d0c] to-transparent"
          />

          {/* Semantic DOM Hero Content */}
          <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-28 pt-10 sm:px-8 lg:pb-24">
            <div className="pointer-events-auto max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#c8a977]">
                {BUSINESS_INFO.category} · {BUSINESS_INFO.neighborhood}
              </p>

              <h1
                className="mt-4 font-display font-semibold tracking-tight text-[#f5efe6]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                  lineHeight: 1.07,
                  textWrap: 'balance',
                }}
              >
                {BUSINESS_INFO.name}
              </h1>

              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#cfc5b7] sm:text-lg">
                {BUSINESS_INFO.tagline} Structural building, modular kitchens, sliding
                wardrobes, and lighting-led interiors engineered in Chennai.
              </p>

              {/* Unboxed inline verified proof */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#e4dbce]">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-[#c8a977] text-[#c8a977]" />
                  <span className="tabular-nums font-semibold">{BUSINESS_INFO.rating}</span>
                </span>
                <span className="text-[#6f6559]" aria-hidden="true">·</span>
                <span className="tabular-nums">{BUSINESS_INFO.reviewLabel}</span>
                <span className="text-[#6f6559]" aria-hidden="true">·</span>
                <span className="text-[#a99e8f]">{BUSINESS_INFO.hours}</span>
              </div>

              {/* Primary CTA + Direct Call Secondary Action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="brass-glow-cta inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#c8a977] px-6 py-3.5 text-sm font-semibold text-[#12100d] whitespace-nowrap transition-colors hover:bg-[#dfc395] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfc395] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0d0c]"
                >
                  <span>Book Free Consultation</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="inline-flex items-center gap-2 rounded-md border border-[#3a3228] bg-[#141210]/90 px-5 py-3.5 text-sm font-medium tabular-nums text-[#f2ece2] whitespace-nowrap transition-colors hover:border-[#c8a977]/65 hover:text-[#dfc395]"
                >
                  <Phone className="h-4 w-4 text-[#c8a977]" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Collapsible Bottom 3D Control Dock (no backdrop-blur over WebGL, unobstructed center) */}
          <div className="absolute bottom-5 left-1/2 z-20 w-auto max-w-[94vw] -translate-x-1/2">
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setDockCollapsed((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-t-md border border-b-0 border-[#2c2620] bg-[#141210]/95 px-3 py-1 text-[11px] font-medium text-[#b8aea0] transition-colors hover:text-[#f2ece2]"
                aria-expanded={!dockCollapsed}
              >
                {dockCollapsed ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5 text-[#c8a977]" />
                    <span>Show 3D controls</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5 text-[#c8a977]" />
                    <span>Hide 3D controls</span>
                  </>
                )}
              </button>

              {!dockCollapsed && (
                <div className="flex flex-wrap items-center justify-center gap-4 rounded-lg border border-[#2c2620] bg-[#141210]/95 px-4 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.55)]">
                  <div
                    role="group"
                    aria-label="3D lighting mood"
                    className="flex items-center gap-1 rounded-md bg-[#0e0d0c] p-0.5"
                  >
                    {MOOD_OPTIONS.map((option) => {
                      const active = sceneMood === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSceneMood(option.id)}
                          className={`cursor-pointer rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-[#c8a977] text-[#12100d]'
                              : 'text-[#a99e8f] hover:text-[#f2ece2]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden h-5 w-px bg-[#2c2620] sm:block" aria-hidden="true" />

                  <label className="flex items-center gap-3 text-xs text-[#b8aea0]">
                    <span className="whitespace-nowrap">Explode layers</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={explode}
                      onChange={(e) => setExplode(parseFloat(e.target.value))}
                      className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-[#2c2620] accent-[#c8a977]"
                    />
                    <span className="w-8 text-right font-mono text-[11px] tabular-nums text-[#dfc395]">
                      {Math.round(explode * 100)}%
                    </span>
                  </label>
                </div>
              )}
            </div>
          </div>
        </section>

        <ServicesSection onSelectService={handleSelectService} />
        <WorksGallery />
        <TestimonialsSection />
        <ConsultationSection
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer />
    </div>
  );
}
