import React from 'react';
import bgImg from '../../../assets/bg.png';
import heroImg from '../../../assets/Hero-Image.png';
import Button from '../../Shared/Button';

const HeroSection = ({ onSignInClick, onCreateAccountClick }) => {
  return (
    <section className="relative w-full max-w-7xl mx-auto bg-zinc-50 dark:bg-[#060606] text-zinc-900 dark:text-white overflow-hidden flex items-center transition-colors duration-300">
      <img
        src={bgImg}
        alt="Global network background"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-300"
      />

      <div className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/25 transition-colors duration-300" />
      <div className="pointer-events-none hidden dark:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060606] to-transparent transition-colors duration-300" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-5 lg:gap-8">
          <div className="order-2 sm:order-1 w-full sm:w-[56%] lg:w-6/12 flex flex-col items-start text-left">
            <div className="geist inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wide text-orange-700 dark:text-[#F88841] bg-orange-500/15 dark:bg-orange-500/10 border border-orange-500/30 dark:border-orange-500/25 backdrop-blur-xs mb-3 sm:mb-5 transition-colors duration-300">
              World&apos;s #1 SMM PANEL
            </div>

            <h1 className="poetsen-one-regular text-2xl sm:text-3xl md:text-4xl lg:text-[46px] xl:text-[54px] leading-[1.15] tracking-normal text-zinc-900 dark:text-white mb-3 sm:mb-5 transition-colors duration-300">
              World&apos;s Best and
              <br />
              <span className="text-[#F88841]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            <p className="geist text-xs sm:text-[13px] md:text-sm lg:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-200 max-w-xl mb-2.5 sm:mb-3 transition-colors duration-300">
              4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting
              at $0.01/1K. Orders begin in 1 minute.
            </p>

            <p className="geist text-xs sm:text-[13px] md:text-sm lg:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-200 max-w-xl mb-6 sm:mb-8 transition-colors duration-300">
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Button label="Sign In" onClick={onSignInClick} />

              <button
                type="button"
                onClick={onCreateAccountClick}
                className="geist inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-zinc-900 dark:text-white bg-white/90 dark:bg-black/65 hover:bg-orange-50 dark:hover:bg-white/10 active:scale-[0.98] transition-all duration-200 border border-orange-500/60 dark:border-orange-500/50 hover:border-orange-500 dark:hover:border-orange-400 cursor-pointer select-none shadow-xs dark:shadow-none"
              >
                Create An Account
              </button>
            </div>
          </div>

          <div className="order-1 sm:order-2 w-full sm:w-[44%] lg:w-6/12 flex justify-center sm:justify-end items-center min-w-0">
            <div className="relative w-full max-w-[260px] sm:max-w-full lg:max-w-[560px]">
              <img
                src={heroImg}
                alt="Inforisen SMM panel growth showcase"
                className="w-full h-auto max-h-[240px] sm:max-h-[340px] md:max-h-[420px] lg:max-h-[540px] object-contain mx-auto sm:ml-auto sm:mr-0 select-none rounded-2xl dark:rounded-none shadow-xl dark:shadow-none dark:drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;