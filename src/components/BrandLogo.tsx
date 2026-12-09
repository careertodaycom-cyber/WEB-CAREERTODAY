import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const logoContent = imgError ? (
    <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
      CAREER<span className="text-[#007DB7]">TODAY</span>
    </span>
  ) : (
    <span
      className={`relative overflow-hidden shrink-0 block ${
        variant === 'header' ? 'h-11 sm:h-12 aspect-[21/10]' : 'h-12 sm:h-14 aspect-[21/10]'
      }`}
    >
      <img
        src="/assets/aistudio/Logooo-01_6f839a4d.png"
        alt="CareerToday Group - Be your hand, by your side"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="absolute max-w-none w-[136%] h-[285.6%] -left-[19.3%] -top-[90.8%] select-none pointer-events-none"
      />
    </span>
  );

  if (variant === 'footer') {
    return (
      <span className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-xs">
        {logoContent}
      </span>
    );
  }

  return logoContent;
}
