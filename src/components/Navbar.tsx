import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { ASHRAM_INFO, getWhatsAppUrl } from '../data/ashramData';
import { WhatsAppIcon } from './BrandIcons';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'rooms', label: 'Rooms', href: '#rooms' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'nearby', label: 'Nearby', href: '#nearby' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        return el ? { id: item.id, top: el.offsetTop - 140 } : null;
      }).filter(Boolean) as { id: string; top: number }[];

      for (let i = offsets.length - 1; i >= 0; i--) {
        if (y >= offsets[i].top) {
          setActiveId(offsets[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#131E32]/96 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_-10px_rgba(10,16,30,0.45)]'
          : 'bg-gradient-to-b from-[#111B2D]/90 via-[#111B2D]/50 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Brand matching exact DM Serif Display 29.6px + 17.6px #E0A64B */}
        <a
          href="#home"
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A64B] rounded-md shrink-0"
        >
          <strong className="block font-serif text-[26px] sm:text-[29.6px] font-normal text-white leading-[1.1] tracking-normal">
            {ASHRAM_INFO.name}
          </strong>
          <small className="block font-serif text-[15px] sm:text-[17.6px] font-normal uppercase tracking-[0.06em] text-[#E0A64B] leading-[1.1]">
            {ASHRAM_INFO.locationTag}
          </small>
        </a>

        {/* Center Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-[#E0A64B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#E0A64B]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Action Pills */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={ASHRAM_INFO.phoneHref}
            className="hidden md:inline-flex items-center justify-center gap-2 h-10 rounded-full bg-[#1C2A42]/80 hover:bg-[#243654] backdrop-blur-sm border border-white/25 text-white text-xs sm:text-sm font-medium leading-none px-4 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-white/90 shrink-0" />
            <span>{ASHRAM_INFO.phoneDisplay}</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 h-10 rounded-full bg-[#25D366] hover:bg-[#1EB954] text-white text-xs sm:text-sm font-semibold leading-none px-4.5 shadow-sm transition-colors"
          >
            <WhatsAppIcon className="w-[17px] h-[17px]" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#131E32] border-t border-white/10 px-4 py-5 space-y-1.5 shadow-xl">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-[#E0A64B]'
                    : 'text-white/90 hover:bg-white/5 hover:text-[#E0A64B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
            <a
              href={ASHRAM_INFO.phoneHref}
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-full bg-[#E0A64B] text-[#162133] text-sm font-semibold leading-none px-5"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call {ASHRAM_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white text-sm font-semibold leading-none px-5"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
