import React from 'react';
import {
  Sparkles,
  Sun,
  BookOpen,
  Home,
  Utensils,
  Users,
  MapPin,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { SERVICE_REASONS, type ServiceReason } from '../data/ashramData';

const SERVICE_ICON_MAP: Record<ServiceReason['iconName'], React.ReactNode> = {
  sparkles: <Sparkles className="w-4 h-4" />,
  sun: <Sun className="w-4 h-4" />,
  book: <BookOpen className="w-4 h-4" />,
  home: <Home className="w-4 h-4" />,
  utensils: <Utensils className="w-4 h-4" />,
  users: <Users className="w-4 h-4" />,
  mapPin: <MapPin className="w-4 h-4" />,
};

export const FacilitiesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F7F3EB] border-t border-[#EDE6D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Our Services</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            Why Choose Fogla Ashram Vrindavan?
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#555E6B]">
            Discover the Best Ashram in Vrindavan for Your Spiritual Journey
          </p>
        </Reveal>

        {/* Two-Column Grid: 7 Left Cards + 2 Right Stacked Photos */}
        <div className="mt-12 grid lg:grid-cols-12 gap-7 items-start">
          {/* Left 7 Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 text-left">
            {SERVICE_REASONS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}
                className={`bg-white rounded-2xl p-6 border border-[#EDE6D8] shadow-[0_8px_24px_-14px_rgba(22,33,51,0.08)] hover:border-[#E0A64B] transition-colors ${
                  item.fullWidth ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF6EA] border border-[#F1DFC0] text-[#C48D38] flex items-center justify-center">
                  {SERVICE_ICON_MAP[item.iconName]}
                </div>
                <h3 className="mt-4 font-serif text-xl font-normal text-[#162133]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13.5px] text-[#555E6B] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Right Stacked Photos */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={1}>
              <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] bg-white shadow-[0_14px_36px_-14px_rgba(22,33,51,0.16)] aspect-[16/10]">
                <img
                  src="/images/gallery/gallery2.webp"
                  alt="Prem Mandir illuminated in the evening near Fogla Ashram Vrindavan"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="rounded-2xl overflow-hidden border border-[#E5DEC9] bg-white shadow-[0_14px_36px_-14px_rgba(22,33,51,0.16)] aspect-[16/10]">
                <img
                  src="/images/gallery/vrindavan-ashram.webp"
                  alt="Peaceful residential courtyard corridor inside Fogla Ashram Vrindavan"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
