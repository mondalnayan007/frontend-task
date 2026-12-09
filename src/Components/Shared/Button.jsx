import React from 'react';
import { Lock } from 'lucide-react';

const Button = ({
  label = 'Sign In',
  onClick,
  href,
  className = '',
  type = 'button',
}) => {
  // Subtle grain texture
  const noisePattern = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

  const buttonStyles = `
    group relative overflow-hidden inline-flex items-center justify-center gap-2.5
    px-8 py-3 rounded-xl font-['Geist',sans-serif]
    text-[17px] font-medium tracking-[-0.01em] text-white
    
    /* Light & Dark Theme Sync */
    bg-gradient-to-b from-[#ff7b29] via-[#f56614] to-[#e65505]
    dark:from-[#ff731c] dark:via-[#ea580c] dark:to-[#c2410c]
    
    border border-[#ffd4b8]/80 dark:border-[#ffedd5]/35
    
    shadow-[inset_0_0_16px_rgba(255,235,220,0.85),0_6px_20px_rgba(245,102,20,0.3)]
    dark:shadow-[inset_0_0_14px_rgba(255,220,195,0.5),0_6px_24px_rgba(234,88,12,0.45)]
    
    /* Smooth Hover & Click Animation */
    transition-all duration-300 ease-out
    hover:-translate-y-0.5 hover:brightness-105
    active:translate-y-0 active:scale-[0.97]
    cursor-pointer select-none
    ${className}
  `;

  const innerContent = (
    <>
      {/* Grain Overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-75"
        style={{ backgroundImage: noisePattern }}
      />

      {/* Hover Shimmer Animation */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Icon with subtle tilt on hover */}
      <Lock className="relative z-10 w-[18px] h-[18px] stroke-[2.2] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />

      {/* Button Text */}
      <span className="relative z-10">{label}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={buttonStyles}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={buttonStyles}>
      {innerContent}
    </button>
  );
};

export default Button;