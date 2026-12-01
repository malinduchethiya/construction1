'use client';

import type { Testimonial } from '@/lib/types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="reviews"
      aria-labelledby="testimonials-heading"
      className="py-[82px] md:py-[120px] bg-[#161915] text-white"
    >
      <div className="w-[min(1240px,calc(100%-32px))] md:w-[min(1240px,calc(100%-48px))] mx-auto">
        <p className="flex items-center gap-2.5 mb-6 text-white/55 text-xs font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#ff6c2f] shrink-0"
          />
          <span>Client feedback</span>
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2
            id="testimonials-heading"
            className="bc-display max-w-[640px] text-[clamp(38px,4.8vw,64px)] text-balance"
          >
            Trusted by owners and architects.
          </h2>
          <p className="max-w-[360px] text-white/60 leading-[1.65] md:mb-1.5">
            Direct feedback from completed commercial builds, residences, and complex renovations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-[#1c201b] p-6 sm:p-7"
            >
              <blockquote className="text-[15px] leading-[1.7] text-white/88">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-7 pt-5 border-t border-white/12">
                <p className="font-display text-base font-bold text-white">
                  {review.clientName}
                </p>
                <p className="mt-0.5 text-xs text-white/60">{review.clientRole}</p>
                <p className="mt-2 text-xs font-medium text-[#d8ff43]">
                  {review.projectRef}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
