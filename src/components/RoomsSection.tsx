import React from 'react';
import { Phone, Users, Snowflake, Wind } from 'lucide-react';
import { Reveal } from './Reveal';
import { ASHRAM_INFO, ROOM_OPTIONS, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

interface RoomsSectionProps {
  onSelectRoom?: (roomTitle: string) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = () => {
  return (
    <section id="rooms" className="py-20 sm:py-24 bg-white border-y border-[#EDE6D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header matching screenshot */}
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Rooms</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            Our Accommodation
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#555E6B] leading-relaxed">
            Clean, serene, and thoughtfully maintained rooms tailored for solo pilgrims, couples,
            and families.
          </p>
        </Reveal>

        {/* 4-Column Room Cards matching reference layout */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROOM_OPTIONS.map((room, index) => (
            <Reveal
              key={room.id}
              delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
              className="group bg-[#FAF8F4] rounded-2xl overflow-hidden border border-[#EDE6D8] shadow-[0_8px_28px_-12px_rgba(22,33,51,0.08)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-14px_rgba(22,33,51,0.14)]"
            >
              <div>
                {/* Room Photo + Top-Left Badge */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE8DA]">
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#111B2D]/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E0A64B]">
                    {room.badgeLabel}
                  </span>
                </div>

                {/* Title & Specs */}
                <div className="p-5 pb-4 text-left">
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-normal text-[#162133] leading-snug">
                    {room.title}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#555E6B] font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#E0A64B]" />
                      <span>{room.bedsLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {room.category === 'ac' ? (
                        <Snowflake className="w-3.5 h-3.5 text-[#E0A64B]" />
                      ) : (
                        <Wind className="w-3.5 h-3.5 text-[#E0A64B]" />
                      )}
                      <span>{room.comfortLabel}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Call + WhatsApp */}
              <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-2.5">
                <a
                  href={ASHRAM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-[#111B2D] hover:bg-[#1B2942] text-white text-xs font-semibold leading-none transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Call</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    `Namaste! I would like to inquire about "${room.title}" at Fogla Ashram, Vrindavan.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-[#F3EDE1] hover:bg-[#E9DFCD] border border-[#E3D8C5] text-[#162133] text-xs font-semibold leading-none transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
