import React from 'react';
import { Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { ASHRAM_INFO, NEARBY_SPOTS } from '../data/ashramData';

export const LocationSection: React.FC = () => {
  return (
    <section id="nearby" className="relative py-20 sm:py-24 bg-[#111B2D] overflow-hidden">
      {/* Subtle Faded Ashram Gate Background */}
      <div className="absolute inset-0">
        <img
          src="/images/gallery/fogla-ashram-vrindavan.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover opacity-18"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#101A2C]/92 via-[#131F34]/88 to-[#0F1828]/95"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Intro + Why Stay with Us CTA Card */}
          <Reveal className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#E0A64B] font-semibold">
              <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
              <span>What&apos;s Nearby</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-white leading-[1.15]">
              Explore and Plan an Unforgettable Experience in Vrindavan with Fogla Ashram
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/78 leading-relaxed">
              Fogla Ashram&apos;s central location in Vrindavan makes it easy to explore the
              city&apos;s spiritual and natural beauty. Enjoy peaceful gardens, parks, and sacred
              temples just minutes away.
            </p>

            {/* Glass Highlight Card */}
            <div className="mt-7 rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/12 p-6 sm:p-7">
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#E0A64B]">
                Why Stay with Us? &amp; Plan Your Visit
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-white/78 leading-relaxed">
                With so many gardens, parks, and temples nearby, your stay at Fogla Ashram will be
                filled with opportunities to relax, reflect, and immerse yourself in Vrindavan&apos;s
                unique spiritual atmosphere. Whether you want to enjoy nature or explore sacred
                sites, everything is just a short walk or drive away.
              </p>
              <div className="mt-5">
                <a
                  href={ASHRAM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E0A64B] hover:bg-[#CE943B] text-[#162133] font-semibold text-sm leading-none px-6 py-3 shadow-[0_10px_24px_-6px_rgba(224,166,75,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4 fill-current shrink-0" />
                  <span>Call {ASHRAM_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: 10 Nearby Bagichas & Parks (2x5 Dark Glass Cards) */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5 sm:gap-4 text-left">
            {NEARBY_SPOTS.map((spot, idx) => (
              <Reveal
                key={spot.name}
                delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}
                className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-sm border border-white/12 p-4 sm:p-5 transition-colors"
              >
                <h3 className="font-serif text-lg font-normal text-white leading-snug">
                  {spot.name}
                </h3>
                <p className="mt-1.5 text-xs text-white/72 leading-relaxed">
                  {spot.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
