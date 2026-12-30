import { useRef, useState, type ChangeEvent } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Star, Trash2 } from 'lucide-react';
import { BUSINESS_INFO, REVIEW_SLOTS } from '../data/business';

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [uploads, setUploads] = useState<Record<string, string>>({});
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const visibleCount = 2;
  const maxStart = Math.max(0, REVIEW_SLOTS.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const handleUpload = (slotId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploads((prev) => ({ ...prev, [slotId]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClear = (slotId: string) => {
    setUploads((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  return (
    <section
      id="reviews"
      className="relative border-t border-[#241f1a] bg-[#0e0d0c] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Verified Google Rating Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#c8a977]">
              Google Reviews
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f2ece2] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Trusted by homeowners across Chennai
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-6 rounded-lg border border-[#2c2620] bg-[#151311] p-6">
              <div>
                <p className="font-display text-5xl font-semibold tracking-tight tabular-nums text-[#f2ece2]">
                  {BUSINESS_INFO.rating}
                </p>
                <p className="mt-1 text-xs text-[#9e9384]">Out of 5.0</p>
              </div>
              <div className="h-12 w-px bg-[#2c2620]" aria-hidden="true" />
              <div>
                <div className="flex items-center gap-1" aria-label="Five gold stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#c8a977] text-[#c8a977]"
                    />
                  ))}
                </div>
                <p className="mt-2 text-sm font-medium tabular-nums text-[#ede6da]">
                  {BUSINESS_INFO.reviewLabel}
                </p>
                <p className="text-xs text-[#9e9384]">{BUSINESS_INFO.neighborhood}</p>
              </div>
            </div>
          </div>

          {/* Right: Structured Review Screenshot Carousel Controls */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 pb-4">
              <p className="max-w-md text-sm leading-relaxed text-[#a99e8f]">
                Real customer review screenshots will be placed directly into this carousel.
                No fabricated quotes are displayed.
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review slots"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#2c2620] bg-[#151311] text-[#ede6da] transition-colors hover:border-[#c8a977]/60 hover:text-[#dfc395]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review slots"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#2c2620] bg-[#151311] text-[#ede6da] transition-colors hover:border-[#c8a977]/60 hover:text-[#dfc395]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {REVIEW_SLOTS.slice(startIndex, startIndex + visibleCount).map((slot) => {
                const imgUrl = uploads[slot.id];
                return (
                  <div
                    key={slot.id}
                    className="relative overflow-hidden rounded-lg border border-[#2c2620] bg-[#151311]"
                  >
                    <input
                      ref={(el) => {
                        inputRefs.current[slot.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleUpload(slot.id, e)}
                    />

                    {imgUrl ? (
                      <div className="relative h-60 w-full">
                        <img
                          src={imgUrl}
                          alt={`Customer review screenshot ${slot.slotNumber}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain bg-[#12100e] p-2"
                        />
                        <button
                          type="button"
                          onClick={() => handleClear(slot.id)}
                          aria-label={`Remove screenshot from review slot ${slot.slotNumber}`}
                          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-black/70 text-[#f2ece2] transition-colors hover:border-red-400/60 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => inputRefs.current[slot.id]?.click()}
                        className="flex h-60 w-full cursor-pointer flex-col items-center justify-center p-6 text-center transition-colors hover:bg-[#1a1714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c8a977]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#2c2620] bg-[#1c1916] text-[#c8a977]">
                          <ImagePlus className="h-4 w-4" />
                        </div>
                        <p className="mt-4 font-display text-sm font-medium text-[#ede6da]">
                          Review Slot {slot.slotNumber}
                        </p>
                        <p className="mt-1 text-xs text-[#9e9384]">{slot.label}</p>
                        <span className="mt-3 text-xs font-medium text-[#dfc395]">
                          Attach screenshot to preview
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Subtle carousel indicator */}
            <div className="mt-4 flex items-center justify-between text-xs text-[#8f8476]">
              <span className="tabular-nums">
                Showing {startIndex + 1}–{Math.min(startIndex + visibleCount, REVIEW_SLOTS.length)} of{' '}
                {REVIEW_SLOTS.length} prepared slots
              </span>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxStart + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View review page ${idx + 1}`}
                    onClick={() => setStartIndex(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      startIndex === idx ? 'w-6 bg-[#c8a977]' : 'w-2 bg-[#3a3228]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
