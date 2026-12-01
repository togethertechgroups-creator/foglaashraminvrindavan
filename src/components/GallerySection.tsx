import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  GALLERY_ITEMS,
  GALLERY_ROW_TOP,
  GALLERY_ROW_BOTTOM,
  type GalleryItem,
} from '../data/ashramData';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const openLightboxById = (id: string) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  const renderCard = (item: GalleryItem, keyPrefix: string) => (
    <button
      key={`${keyPrefix}-${item.id}`}
      type="button"
      onClick={() => openLightboxById(item.id)}
      aria-label={`View ${item.title}`}
      className="group relative w-[260px] sm:w-[300px] lg:w-[330px] aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-[#EDE6D8] shadow-[0_10px_28px_-12px_rgba(22,33,51,0.16)] shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A64B]"
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className={`w-full h-full object-cover ${
          item.objectPosition === 'top' ? 'object-top' : 'object-center'
        } transition-transform duration-500 group-hover:scale-105`}
      />
    </button>
  );

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-[#FDFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching screenshot */}
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Gallery</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            A Place to Heal Your Mind and Body
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#555E6B]">
            Glimpses of Fogla Ashram&apos;s serene campus, spacious halls, gardens, and comfortable
            rooms.
          </p>
        </Reveal>
      </div>

      {/* Dual Auto-Moving Carousel Rows */}
      <div className="mt-12 space-y-2">
        {/* Top Row: Glides smoothly Left */}
        <div className="marquee-wrapper relative w-full overflow-hidden py-1">
          <div
            className="animate-marquee-left"
            style={{ animationPlayState: isPaused ? 'paused' : undefined }}
          >
            <div className="flex gap-5 pr-5">
              {GALLERY_ROW_TOP.map((item) => renderCard(item, 'top-a'))}
            </div>
            <div className="flex gap-5 pr-5" aria-hidden="true">
              {GALLERY_ROW_TOP.map((item) => renderCard(item, 'top-b'))}
            </div>
          </div>
        </div>

        {/* Center Pagination Dots / Pause Toggle matching reference screenshot */}
        <div className="flex items-center justify-center gap-2.5 py-3">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume gallery auto-scroll' : 'Pause gallery auto-scroll'}
            title={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#F5EFE4] transition-colors cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
            <span className="w-6 h-1.5 rounded-full bg-[#E0A64B]" />
            <span className="sr-only">
              {isPaused ? 'Auto-scroll paused' : 'Auto-scrolling'}
            </span>
            {isPaused ? (
              <Play className="w-3 h-3 text-[#8B6B4A] ml-0.5" />
            ) : (
              <Pause className="w-3 h-3 text-[#8B6B4A] ml-0.5 opacity-60" />
            )}
          </button>
        </div>

        {/* Bottom Row: Glides smoothly Right */}
        <div className="marquee-wrapper relative w-full overflow-hidden py-1">
          <div
            className="animate-marquee-right"
            style={{ animationPlayState: isPaused ? 'paused' : undefined }}
          >
            <div className="flex gap-5 pr-5">
              {GALLERY_ROW_BOTTOM.map((item) => renderCard(item, 'bot-a'))}
            </div>
            <div className="flex gap-5 pr-5" aria-hidden="true">
              {GALLERY_ROW_BOTTOM.map((item) => renderCard(item, 'bot-b'))}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0D1422]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FDFBF7] rounded-3xl overflow-hidden border border-[#E0A64B]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery view"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#131E32]/80 hover:bg-[#E0A64B] hover:text-[#162133] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#111B2D] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 text-left">
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#162133]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#555E6B]">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-full border border-[#DECBB0] bg-white hover:bg-[#F5EFE4] text-[#162133] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                  className="w-10 h-10 rounded-full border border-[#DECBB0] bg-white hover:bg-[#F5EFE4] text-[#162133] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
