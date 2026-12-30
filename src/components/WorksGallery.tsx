import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  INITIAL_WORK_SLOTS,
  type GalleryCategory,
  type WorkSlot,
} from '../data/business';

interface PreviewEntry {
  url: string;
  fileName: string;
}

export default function WorksGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [previews, setPreviews] = useState<Record<string, PreviewEntry>>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const visibleSlots =
    activeCategory === 'All'
      ? INITIAL_WORK_SLOTS
      : INITIAL_WORK_SLOTS.filter((slot) => slot.category === activeCategory);

  const handleFileChange = (slot: WorkSlot, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviews((prev) => ({
          ...prev,
          [slot.id]: { url: reader.result as string, fileName: file.name },
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemove = (slotId: string) => {
    setPreviews((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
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
              Structured showcase slots for completed projects
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a99e8f] sm:text-[15px]">
              Prepared without stock imagery or placeholder project names. Attach your real
              project photographs directly into any frame below to preview the live portfolio layout.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="tablist"
            aria-label="Filter gallery slots by category"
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
                  onClick={() => setActiveCategory(category)}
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
          {visibleSlots.map((slot) => {
            const preview = previews[slot.id];
            const isWide = activeCategory === 'All' && slot.aspect === 'landscape';

            return (
              <div
                key={slot.id}
                className={`group relative overflow-hidden rounded-lg border border-[#2c2620] bg-[#161412] transition-colors hover:border-[#c8a977]/45 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <input
                  ref={(el) => {
                    inputRefs.current[slot.id] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange(slot, e)}
                />

                {preview ? (
                  <div className="relative h-72 w-full sm:h-80">
                    <img
                      src={preview.url}
                      alt={`Uploaded project preview for slot ${slot.slotNumber}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                      <div className="min-w-0 text-xs text-[#ede6da]">
                        <span className="font-mono tabular-nums text-[#dfc395]">
                          Slot {slot.slotNumber}
                        </span>
                        <span className="mx-2 text-white/40" aria-hidden="true">·</span>
                        <span>{slot.category}</span>
                        <span className="mx-2 text-white/40" aria-hidden="true">·</span>
                        <span className="truncate text-[#d1c7b9]">{preview.fileName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(slot.id)}
                        aria-label={`Remove photo from slot ${slot.slotNumber}`}
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-black/55 text-[#f2ece2] transition-colors hover:border-red-400/60 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => inputRefs.current[slot.id]?.click()}
                    className="architectural-grid relative flex h-72 w-full cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-[#1b1815]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c8a977] sm:h-80"
                  >
                    {/* Crisp architectural corner brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#c8a977]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#c8a977]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#c8a977]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#c8a977]/45"
                    />

                    <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#3a3228] bg-[#1a1714] text-[#c8a977] transition-transform duration-200 group-hover:scale-105">
                      <ImagePlus className="h-5 w-5" />
                    </div>

                    <p className="mt-4 font-display text-base font-medium text-[#ede6da]">
                      Slot {slot.slotNumber} — {slot.category}
                    </p>
                    <p className="mt-1.5 text-xs text-[#9e9384]">
                      {slot.label} · {slot.ratioLabel}
                    </p>
                    <span className="mt-4 text-xs font-medium text-[#dfc395] underline decoration-[#c8a977]/40 underline-offset-4 group-hover:decoration-[#dfc395]">
                      Preview with a project photo
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
