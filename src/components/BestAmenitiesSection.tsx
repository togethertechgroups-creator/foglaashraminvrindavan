import React from 'react';
import {
  Snowflake,
  Utensils,
  Sun,
  Building2,
  CircleParking,
  Trees,
  MapPin,
  Phone,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { ASHRAM_INFO, BEST_AMENITIES, type AmenityItem } from '../data/ashramData';

const AMENITY_ICON_MAP: Record<AmenityItem['iconName'], React.ReactNode> = {
  snowflake: <Snowflake className="w-5 h-5" />,
  utensils: <Utensils className="w-5 h-5" />,
  sun: <Sun className="w-5 h-5" />,
  building: <Building2 className="w-5 h-5" />,
  parking: <CircleParking className="w-5 h-5" />,
  trees: <Trees className="w-5 h-5" />,
  mapPin: <MapPin className="w-5 h-5" />,
  phone: <Phone className="w-5 h-5" />,
};

export const BestAmenitiesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-t border-[#EDE6D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Ashram Amenities</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            Best Amenities
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#555E6B]">
            Everything you need for spiritual reflection, comfort, and family gatherings in
            Vrindavan.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BEST_AMENITIES.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}
              className="bg-[#FAF8F4] rounded-2xl p-6 sm:p-7 border border-[#EDE6D8] shadow-[0_8px_24px_-14px_rgba(22,33,51,0.06)] hover:border-[#E0A64B] transition-colors text-center flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-xl bg-[#111B2D] text-[#E0A64B] flex items-center justify-center shadow-sm">
                {AMENITY_ICON_MAP[item.iconName]}
              </div>
              <h3 className="mt-5 font-serif text-xl font-normal text-[#162133]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-[#555E6B] leading-relaxed">
                {item.description}
                {item.phoneLink && (
                  <>
                    {' '}
                    <a
                      href={ASHRAM_INFO.phoneHref}
                      className="font-semibold text-[#162133] underline decoration-[#162133]/60 hover:text-[#C48D38]"
                    >
                      {item.phoneLink}
                    </a>
                    .
                  </>
                )}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
