import { Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../data/business';

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="relative border-t border-[#241f1a] bg-[#0e0d0c] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Verified Google Rating Summary */}
          <div className="lg:col-span-4">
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

          {/* Right: Locked, Verified Customer Reviews */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-lg border border-[#2c2620] bg-[#151311] p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    {review.avatarUrl ? (
                      <img
                        src={review.avatarUrl}
                        alt={review.author}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-full object-cover border border-[#2c2620]"
                      />
                    ) : (
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                        style={{ backgroundColor: review.avatarBg ?? '#5c3f2e' }}
                        aria-hidden="true"
                      >
                        {review.avatarInitial}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-sm font-semibold text-[#f2ece2]">
                        {review.author}
                      </h3>
                      <p className="text-xs text-[#9e9384]">{review.meta}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#9e9384]">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#c8a977] text-[#c8a977]"
                        />
                      ))}
                    </div>
                    <span aria-hidden="true">·</span>
                    <span>{review.timeAgo}</span>
                  </div>

                  {review.headline && (
                    <p className="mt-3 text-sm font-semibold text-[#f2ece2]">
                      {review.headline}
                    </p>
                  )}

                  <p className="mt-2.5 text-sm leading-relaxed text-[#cfc5b7]">
                    {review.text}
                  </p>
                </div>

                <div className="mt-5 overflow-hidden rounded-md border border-[#26211c] bg-[#12100e]">
                  <img
                    src={review.photosStrip}
                    alt={review.photosAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-24 w-full object-cover"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
