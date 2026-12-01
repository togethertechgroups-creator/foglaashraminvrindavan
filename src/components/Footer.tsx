import React, { useState } from 'react';
import { MapPin, Phone, X } from 'lucide-react';
import { ASHRAM_INFO, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#111B2D] text-[#E9E4DA] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid md:grid-cols-12 gap-10 text-left">
            {/* Brand Summary */}
            <div className="md:col-span-5">
              <div>
                <strong className="block font-serif text-[28px] font-normal text-white leading-none">
                  {ASHRAM_INFO.name}
                </strong>
                <small className="block font-serif text-[16px] font-normal uppercase tracking-[0.06em] text-[#E0A64B] mt-1">
                  {ASHRAM_INFO.locationTag}
                </small>
              </div>

              <p className="mt-5 text-sm text-[#B8C1CE] leading-relaxed max-w-sm">
                A serene spiritual retreat in the heart of Raman Reiti, Vrindavan offering peaceful
                AC &amp; Non-AC accommodation, daily yoga &amp; meditation, pure vegetarian meals,
                and warm hospitality.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <p className="font-serif text-lg text-white font-normal">Quick Links</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B8C1CE]">
                <li>
                  <a href="#home" className="hover:text-[#E0A64B] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E0A64B] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="hover:text-[#E0A64B] transition-colors">
                    Rooms
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E0A64B] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#E0A64B] transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E0A64B] transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="hover:text-[#E0A64B] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Booking & Contact */}
            <div className="md:col-span-4">
              <p className="font-serif text-lg text-white font-normal">
                Direct Booking &amp; Contact
              </p>
              <ul className="mt-4 space-y-3.5 text-sm text-[#B8C1CE]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E0A64B] shrink-0 mt-1" />
                  <span>
                    {ASHRAM_INFO.addressLine1}
                    <br />
                    {ASHRAM_INFO.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E0A64B] shrink-0" />
                  <a
                    href={ASHRAM_INFO.phoneHref}
                    className="hover:text-[#E0A64B] transition-colors"
                  >
                    {ASHRAM_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-[#E0A64B]" />
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E0A64B] transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8D99AA]">
            <p>© 2026 Fogla Ashram Vrindavan | All Rights Reserved</p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#E0A64B] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
          className="fixed inset-0 z-50 bg-[#0D1422]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="max-w-lg w-full bg-[#FDFBF7] text-[#162133] rounded-3xl p-6 sm:p-8 border border-[#E0A64B]/40 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-serif text-2xl font-normal text-[#162133]">Privacy Policy</h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="w-9 h-9 rounded-full border border-[#DECBB0] flex items-center justify-center hover:bg-[#F5EFE4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#555E6B] leading-relaxed">
              <p>
                Fogla Ashram Vrindavan respects your privacy. Room booking inquiries shared via
                telephone or WhatsApp are used solely to assist with pilgrim accommodation,
                check-in registration, and ashram guest support.
              </p>
              <p>
                We do not sell or distribute guest contact information to third parties. Original
                government photo ID is verified in person at the ashram reception upon arrival.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
