import React from 'react';

interface LotusEmblemProps {
  className?: string;
}

export const LotusEmblem: React.FC<LotusEmblemProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 11C27.5 19.5 26 26.5 32 37.5C38 26.5 36.5 19.5 32 11Z"
      fill="currentColor"
      fillOpacity="0.92"
    />
    <path
      d="M32 38C22 33 17 25.5 16 18C23 20.5 28 27.5 32 38Z"
      fill="currentColor"
      fillOpacity="0.72"
    />
    <path
      d="M32 38C42 33 47 25.5 48 18C41 20.5 36 27.5 32 38Z"
      fill="currentColor"
      fillOpacity="0.72"
    />
    <path
      d="M32 40.5C20 39.5 13 35 10.5 28.5C18 28.5 25 33 32 40.5Z"
      stroke="#C69B4B"
      strokeWidth="1.6"
      fill="#C69B4B"
      fillOpacity="0.28"
    />
    <path
      d="M32 40.5C44 39.5 51 35 53.5 28.5C46 28.5 39 33 32 40.5Z"
      stroke="#C69B4B"
      strokeWidth="1.6"
      fill="#C69B4B"
      fillOpacity="0.28"
    />
    <path
      d="M19 46.5C24.5 49 39.5 49 45 46.5"
      stroke="#C69B4B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="32" cy="51.5" r="2.1" fill="#C69B4B" />
  </svg>
);

export const SacredDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#E0A64B]/65" />
    <LotusEmblem className="w-6 h-6 text-[#C48D38]" />
    <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#E0A64B]/65" />
  </div>
);
