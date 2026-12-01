import React from 'react';
import { Star, BadgeCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { GUEST_REVIEWS } from '../data/ashramData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Guest Reviews</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            Happy Customers
          </h2>
          <div className="mt-3 flex justify-center">
            <img
              src="/images/google-powered.png"
              alt="Powered by Google"
              loading="lazy"
              className="h-5 w-auto object-contain"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {GUEST_REVIEWS.map((review, idx) => (
            <Reveal
              key={review.id}
              delay={((idx % 3) + 1) as 1 | 2 | 3}
              className="bg-[#FAF8F4] rounded-2xl p-6 sm:p-7 border border-[#EDE6D8] shadow-[0_8px_24px_-14px_rgba(22,33,51,0.08)] flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center gap-1 text-[#F4B400]" aria-label="5 out of 5 stars">
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm text-[#4C5563] italic leading-relaxed">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#162133]">
                <BadgeCheck className="w-4 h-4 text-[#C48D38] shrink-0" />
                <span>{review.authorLabel}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Center Indicator Pill */}
        <div className="mt-8 flex justify-center" aria-hidden="true">
          <span className="w-6 h-1.5 rounded-full bg-[#C48D38]" />
        </div>
      </div>
    </section>
  );
};
