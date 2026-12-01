import React, { useEffect, useState } from 'react';
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { ASHRAM_INFO, HERO_SLIDES, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

export const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[88vh] sm:min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-[#111B2D]"
    >
      {/* Background Carousel Images */}
      {HERO_SLIDES.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={idx !== currentSlide}
        >
          <img
            src={item.image}
            alt={item.alt}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            className="w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Dark Atmospheric Scrim matching reference contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F1726]/85 via-[#131E32]/60 to-[#131E32]/38"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0E1522]/75 via-[#111B2D]/20 to-[#111B2D]/60"
        aria-hidden="true"
      />

      {/* Left Carousel Arrow */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous hero slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/50 border border-white/15 text-white/85 hover:text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Carousel Arrow */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next hero slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/50 border border-white/15 text-white/85 hover:text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Left-Aligned Hero Copy */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-14">
        <div className="max-w-2xl text-left">
          <p className="text-sm sm:text-base font-medium text-[#E0A64B] tracking-wide mb-3 sm:mb-4">
            {slide.eyebrow}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal text-white leading-[1.09] tracking-tight">
            {slide.headline}
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-white/85 leading-relaxed max-w-xl">
            {slide.subtitle}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href={ASHRAM_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E0A64B] hover:bg-[#CE943B] text-[#162133] font-semibold text-sm sm:text-base leading-none px-6 sm:px-7 py-3.5 shadow-[0_10px_25px_-6px_rgba(224,166,75,0.5)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-current shrink-0" />
              <span>Call Now: {ASHRAM_INFO.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/12 hover:bg-white/22 backdrop-blur-sm border border-white/40 text-white font-medium text-sm sm:text-base leading-none px-6 sm:px-7 py-3.5 transition-all duration-200"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Center Carousel Pagination Dots */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
        role="tablist"
        aria-label="Hero slide pagination"
      >
        {HERO_SLIDES.map((item, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? 'w-7 bg-[#E0A64B]' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
