import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock } from 'lucide-react';
import affiliateBg from '../../../assets/affiliate-bg.png';
import earnMoneyImg from '../../../assets/earn-money.png';

gsap.registerPlugin(ScrollTrigger);

const StarFour = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`text-zinc-800 dark:text-white ${className}`}
  >
    <path d="M12 0C12 7.5 16.5 12 24 12C16.5 12 12 16.5 12 24C12 16.5 7.5 12 0 12C7.5 12 12 7.5 12 0Z" />
  </svg>
);

const GlowLockButton = ({ label = 'Sign Up for Free', onClick, href, className = '' }) => {
  const noisePattern = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

  const styles = `
    group relative overflow-hidden inline-flex items-center justify-center gap-2
    px-6 py-2.5 rounded-lg font-['Geist',sans-serif]
    text-[13.5px] font-medium text-white
    bg-gradient-to-b from-[#ff7b29] via-[#f56614] to-[#e65505]
    dark:from-[#ff7824] dark:via-[#f0600e] dark:to-[#d95004]
    border border-[#ffd4b8]/80 dark:border-[#ffd4b8]/70
    shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_24px_rgba(245,102,20,0.35)]
    dark:shadow-[inset_0_0_15px_rgba(255,235,220,0.85),0_8px_30px_rgba(245,102,20,0.5)]
    transition-all duration-300 ease-out
    hover:-translate-y-0.5 hover:brightness-105
    active:translate-y-0 active:scale-[0.98]
    cursor-pointer select-none
    ${className}
  `;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-75"
        style={{ backgroundImage: noisePattern }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <Lock className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:-rotate-12" />
      <span className="relative z-10">{label}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={styles}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={styles}>
      {content}
    </button>
  );
};

const AffiliateSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-affiliate-left]', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-affiliate-visual]', {
        x: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative  overflow-hidden
        bg-[#fafafa] dark:bg-[#030202]
        text-zinc-900 dark:text-white
        w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-12
        transition-colors duration-300
      "
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={affiliateBg}
          alt=""
          className="w-full h-full object-cover object-center opacity-15 dark:opacity-100 transition-opacity duration-300"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-orange-50/70 dark:hidden" />
      </div>

      <div className="relative z-10 max-w-[1120px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div data-affiliate-left className="flex items-center gap-1.5 mb-2.5 pl-0.5">
              <span className="w-1 h-1 rounded-full bg-zinc-700 dark:bg-white/85" />
              <StarFour className="w-2.5 h-2.5 opacity-85" />
              <StarFour className="w-3.5 h-3.5" />
              <StarFour className="w-2.5 h-2.5 opacity-85" />
              <span className="w-1 h-1 rounded-full bg-zinc-700 dark:bg-white/85" />
            </div>

            <div
              data-affiliate-left
              className="inline-flex items-center px-3.5 py-1 rounded-md bg-orange-500/10 dark:bg-[#24150c]/90 border border-orange-500/30 dark:border-[#ff7b29]/25 mb-5"
            >
              <span className="font-['Geist',sans-serif] text-[11px] font-medium text-[#ea580c] dark:text-[#d97736] tracking-wide">
                Affiliate &amp; Child Panel
              </span>
            </div>

            <h2
              data-affiliate-left
              className="font-['Geist_Mono',monospace] text-[22px] sm:text-[26px] lg:text-[29px] font-normal leading-[1.35] tracking-[-0.02em] mb-4 max-w-[560px]"
            >
              <span className="text-zinc-900 dark:text-[#f2f2f2]">
                Want To Earn Money With{' '}
              </span>
              <span className="text-[#ea580c] dark:text-[#e86f28]">
                Affiliate &amp; Child Panel In Bangladesh?
              </span>
            </h2>

            <p
              data-affiliate-left
              className="font-['Geist',sans-serif] text-[13.5px] sm:text-[14px] leading-[1.68] text-zinc-600 dark:text-[#b5b0ac] mb-3.5 max-w-[515px]"
            >
              If you&apos;re interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.
            </p>

            <p
              data-affiliate-left
              className="font-['Geist',sans-serif] text-[13.5px] sm:text-[14px] font-normal text-zinc-800 dark:text-[#d6d2cf] mb-7"
            >
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>

            <div data-affiliate-left>
              <GlowLockButton
                label="Sign Up for Free"
                href="#signup"
                className="w-full sm:w-auto"
              />
            </div>
          </div>

          <div
            data-affiliate-visual
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[440px]">
              <img
                src={earnMoneyImg}
                alt="Earn Money with Affiliate and Child Panel"
                className="
                  w-full h-auto object-contain rounded-2xl
                  dark:mix-blend-lighten
                  select-none
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AffiliateSection;