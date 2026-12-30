import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  PROJECTS,
  type GalleryCategory,
  type ProjectWork,
} from '../data/business';

export default function WorksGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects: ProjectWork[] =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const activeProject =
    lightboxIndex !== null ? visibleProjects[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleProjects.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="works"
      className="relative border-t border-[#241f1a] bg-[#12100e] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#c8a977]">
              Client Works Gallery
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f2ece2] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Completed spaces across Chennai
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a99e8f] sm:text-[15px]">
              Real interior and construction work delivered by Badrinath realtors and
              interior. Select any photograph to view it full size.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#2c2620] bg-[#171513] p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#c8a977] text-[#12100d]'
                      : 'text-[#a99e8f] hover:text-[#f2ece2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const isWide = activeCategory === 'All' && project.aspect === 'landscape';

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${project.title} full size`}
                className={`group relative cursor-pointer overflow-hidden rounded-lg border border-[#2c2620] bg-[#161412] text-left transition-colors hover:border-[#c8a977]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a977] ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className="relative h-72 w-full overflow-hidden sm:h-80">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                    <div className="min-w-0">
                      <p className="text-xs text-[#dfc395]">
                        <span className="font-mono tabular-nums">{project.index}</span>
                        <span className="mx-2 text-white/40" aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </p>
                      <p className="mt-1 truncate font-display text-base font-medium text-[#f5efe6]">
                        {project.title}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/20 bg-black/50 text-[#f2ece2] opacity-80 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Read-only Fullscreen Lightbox */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#2c2620] bg-[#12100e]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#241f1a] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[#f2ece2] sm:text-base">
                  {activeProject.title}
                </p>
                <p className="text-xs text-[#a99e8f]">
                  {activeProject.category} · {lightboxIndex + 1} of {visibleProjects.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#2c2620] bg-[#1a1714] text-[#f2ece2] transition-colors hover:border-[#c8a977]/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#0b0a09] p-3 sm:p-5">
              <img
                src={activeProject.image}
                alt={activeProject.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto rounded object-contain"
              />

              {visibleProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleProjects.length) %
                          visibleProjects.length
                      )
                    }
                    aria-label="Previous project photo"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-black/70 text-[#f2ece2] transition-colors hover:border-[#c8a977]/70 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleProjects.length)
                    }
                    aria-label="Next project photo"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-black/70 text-[#f2ece2] transition-colors hover:border-[#c8a977]/70 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
