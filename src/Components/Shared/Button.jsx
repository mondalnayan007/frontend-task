import React from 'react';
import { Lock } from 'lucide-react';

const Button = ({
  label = 'Sign In',
  onClick,
  href,
  className = '',
  type = 'button',
}) => {
  const baseClasses = `geist inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-[#ff7a1a] via-[#ff6a00] to-[#e85800] hover:from-[#ff8833] hover:via-[#ff7514] hover:to-[#f26205] active:scale-[0.98] transition-all duration-200 shadow-[0_0_24px_rgba(255,106,0,0.45)] border border-orange-300/35 cursor-pointer select-none ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        <Lock className="w-4 h-4 stroke-[2]" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      <Lock className="w-4 h-4 stroke-[2]" />
      <span>{label}</span>
    </button>
  );
};

export default Button;