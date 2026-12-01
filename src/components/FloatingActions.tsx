import React, { useEffect, useState } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { ASHRAM_INFO, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3"
      aria-label="Quick navigation and contact actions"
    >
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#FDFBF7] text-[#162133] border border-[#E0D4BE] flex items-center justify-center shadow-[0_8px_22px_rgba(22,33,51,0.16)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book via WhatsApp"
        title="Book via WhatsApp"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1EB954] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon className="w-[25px] h-[25px]" />
      </a>

      <a
        href={ASHRAM_INFO.phoneHref}
        aria-label={`Call ${ASHRAM_INFO.phoneDisplay}`}
        title={`Call ${ASHRAM_INFO.phoneDisplay}`}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#131E32] hover:bg-[#1C2B47] text-white border border-white/15 flex items-center justify-center shadow-[0_8px_24px_rgba(19,30,50,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
};
