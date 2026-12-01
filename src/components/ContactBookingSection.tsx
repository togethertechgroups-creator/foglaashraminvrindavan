import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { ASHRAM_INFO, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

export const ContactBookingSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-white border-t border-[#EDE6D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#C48D38] font-semibold">
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
            <span>Contact Us</span>
            <span className="h-px w-7 bg-[#E0A64B]" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#162133]">
            Fogla Ashram Vrindavan
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[#555E6B]">
            Reach us directly by phone or WhatsApp for room availability and spiritual stay
            enquiries.
          </p>
        </Reveal>

        {/* Two Cards: Left Dark Navy Info Card + Right Google Maps Embed */}
        <div className="mt-12 grid lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Dark Navy Contact Card */}
          <Reveal className="lg:col-span-5 text-left">
            <div className="h-full rounded-3xl bg-[#111B2D] p-7 sm:p-9 text-white shadow-[0_20px_50px_-18px_rgba(17,27,45,0.38)] flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-[1.85rem] font-normal text-white leading-[1.25]">
                  We Put Effort our 100% to serve you the best among all !!
                </h3>

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/10 text-[#E0A64B] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#E0A64B] font-semibold">
                        Ashram Address
                      </p>
                      <p className="mt-1 text-sm text-white/90 leading-relaxed">
                        {ASHRAM_INFO.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/10 text-[#E0A64B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#E0A64B] font-semibold">
                        Phone Number
                      </p>
                      <a
                        href={ASHRAM_INFO.phoneHref}
                        className="mt-1 inline-block text-sm sm:text-base font-medium text-white hover:text-[#E0A64B] transition-colors"
                      >
                        {ASHRAM_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={ASHRAM_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E0A64B] hover:bg-[#CE943B] text-[#162133] font-semibold text-sm leading-none px-6 py-3 shadow-[0_8px_22px_-6px_rgba(224,166,75,0.45)] transition-colors"
                >
                  <Phone className="w-4 h-4 fill-current shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold text-sm leading-none px-6 py-3 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Embedded Google Map */}
          <Reveal delay={1} className="lg:col-span-7">
            <div className="h-full min-h-[340px] sm:min-h-[380px] rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-[0_14px_40px_-14px_rgba(22,33,51,0.12)] bg-[#F5EFE4]">
              <iframe
                title="Fogla Ashram Vrindavan Location Map"
                src={ASHRAM_INFO.googleMapsEmbedUrl}
                className="w-full h-full min-h-[340px] sm:min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
