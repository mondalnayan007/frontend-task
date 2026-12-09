import React from 'react';
import bgImg from '../../../assets/bg.png';
import heroImg from '../../../assets/Hero-Image.png';
import Button from '../../Shared/Button';


const HeroSection = ({ onSignInClick, onCreateAccountClick }) => {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] bg-[#060606] text-white overflow-hidden flex items-center">
      <img
        src={bgImg}
        alt="Global network background"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-95"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060606] to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="geist inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-wide text-zinc-200 bg-white/[0.06] border border-white/15 backdrop-blur-xs mb-5">
              World&apos;s #1 SMM PANEL
            </div>

            <h1 className="poetsen-one-regular text-3xl sm:text-5xl xl:text-[54px] leading-[1.15] tracking-normal text-white mb-5">
              World&apos;s Best and
              <br />
              <span className="text-[#ff6a00]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            <p className="geist text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-200 max-w-xl mb-3">
              4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting
              at $0.01/1K. Orders begin in 1 minute.
            </p>

            <p className="geist text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-200 max-w-xl mb-8">
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Button label="Sign In" onClick={onSignInClick} />

              <button
                type="button"
                onClick={onCreateAccountClick}
                className="geist inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-black/65 hover:bg-white/10 active:scale-[0.98] transition-all duration-200 border border-orange-500/50 hover:border-orange-400 cursor-pointer select-none"
              >
                Create An Account
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[560px]">
              <img
                src={heroImg}
                alt="Inforisen SMM panel growth showcase"
                className="w-full h-auto object-contain select-none drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;