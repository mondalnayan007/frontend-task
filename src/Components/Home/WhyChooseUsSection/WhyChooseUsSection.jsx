import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import chooseUsBgImg from '../../../assets/chooseUs-bg.png';
import googleLogo from '../../../assets/google.png';
import trustpilotLogo from '../../../assets/trustpilot.png';
import facebookLogo from '../../../assets/facebook-15.png';
import ratingStarsImg from '../../../assets/Star.png';

gsap.registerPlugin(ScrollTrigger);

const REVIEW_CARDS = [
  {
    id: 'google',
    name: 'Google',
    logo: googleLogo,
    logoClass: 'h-8 sm:h-9 md:h-10 w-auto object-contain select-none',
    rating: '4.9 / 5',
    href: '#reviews-google',
  },
  {
    id: 'trustpilot',
    name: 'Trustpilot',
    logo: trustpilotLogo,
    logoClass:
      'h-7 sm:h-8 md:h-9 w-auto object-contain select-none dark:brightness-100 brightness-75 contrast-125',
    rating: '4.8 / 5',
    href: '#reviews-trustpilot',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    logo: facebookLogo,
    logoClass: 'h-7 sm:h-8 md:h-9 w-auto object-contain select-none',
    rating: '5.0 / 5',
    href: '#reviews-facebook',
  },
];

const SparkleHeader = () => {
  return (
    <svg
      viewBox="0 0 110 24"
      className="w-24 h-6 text-zinc-800 dark:text-zinc-200 transition-colors duration-300 mb-2.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18 8 C18.5 11.2 20.8 13.5 24 14 C20.8 14.5 18.5 16.8 18 20 C17.5 16.8 15.2 14.5 12 14 C15.2 13.5 17.5 11.2 18 8 Z" />
      <path d="M37 5.5 C37.4 8.2 39.3 10.1 42 10.5 C39.3 10.9 37.4 12.8 37 15.5 C36.6 12.8 34.7 10.9 32 10.5 C34.7 10.1 36.6 8.2 37 5.5 Z" />
      <path d="M55 2 C55.6 6.8 59.2 10.4 64 11 C59.2 11.6 55.6 15.2 55 20 C54.4 15.2 50.8 11.6 46 11 C50.8 10.4 54.4 6.8 55 2 Z" />
      <path d="M73 6.5 C73.4 9 75.2 10.8 77.7 11.2 C75.2 11.6 73.4 13.4 73 15.9 C72.6 13.4 70.8 11.6 68.3 11.2 C70.8 10.8 72.6 9 73 6.5 Z" />
      <path d="M89 9.5 C89.3 11.3 90.7 12.7 92.5 13 C90.7 13.3 89.3 14.7 89 16.5 C88.7 14.7 87.3 13.3 85.5 13 C87.3 12.7 88.7 11.3 89 9.5 Z" />
    </svg>
  );
};

const WhyChooseUsSection = ({
  cards = REVIEW_CARDS,
  starsImage = ratingStarsImg,
  onCardClick,
}) => {
  const sectionRef = useRef(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-wcu-header]', {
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

      gsap.from('[data-wcu-card]', {
        y: 30,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-wcu-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative  bg-zinc-100 dark:bg-[#090706] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <img
        src={chooseUsBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-300"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-b from-orange-100/45 via-zinc-50 to-amber-100/45 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div data-wcu-header>
            <SparkleHeader />
          </div>

          <div
            data-wcu-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-white/85 dark:bg-[#1c1612]/90 border border-orange-500/35 dark:border-[#c87d4b]/45 shadow-2xs mb-4 transition-colors duration-300"
          >
            Why Choose Us
          </div>

          <h2
            data-wcu-header
            className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug transition-colors duration-300"
          >
            Why Users Choose Us?
          </h2>
        </div>

        <div
          data-wcu-grid
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch"
        >
          {cards.map((card) => (
            <a
              key={card.id}
              data-wcu-card
              href={card.href}
              onClick={onCardClick ? () => onCardClick(card) : undefined}
              className="group relative flex flex-col items-center justify-center min-h-[168px] sm:min-h-[190px] md:min-h-[205px] rounded-2xl px-6 py-8 bg-white/85 dark:bg-[#191411]/55 backdrop-blur-md border border-orange-500/45 dark:border-[#c97e4a]/50 hover:border-orange-500 dark:hover:border-[#F88841] shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-0.5 select-none"
            >
              <div className="pointer-events-none hidden dark:block absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/35 to-transparent" />

              <div className="flex items-center justify-center mb-4">
                <img
                  src={card.logo}
                  alt={`${card.name} logo`}
                  className={card.logoClass}
                />
              </div>

              <div className="flex items-center justify-center">
                <img
                  src={starsImage}
                  alt={`${card.name} 5 star rating`}
                  className="h-4 sm:h-[18px] w-auto object-contain select-none"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;