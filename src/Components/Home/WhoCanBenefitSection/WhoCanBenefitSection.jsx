import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import benefitBgImg from '../../../assets/benifit-bg.png';

gsap.registerPlugin(ScrollTrigger);

const BENEFIT_ITEMS = [
  {
    id: 'digital-marketing-agencies',
    title: 'Digital Marketing Agencies',
    description:
      'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.',
  },
  {
    id: 'ecommerce-local-businesses',
    title: 'E-commerce & Local Businesses',
    description:
      'Build strong social proof around your store launches, seasonal offers, and local promotions with consistent engagement. Reach nearby customers and buyers on major platforms without spending heavily on trial-and-error ad experiments.',
  },
  {
    id: 'influencers-content-creators',
    title: 'Influencers & Content Creators',
    description:
      'Give new reels, videos, and posts early momentum so your organic audience can discover them faster. Keep your profile growth steady across channels while focusing your energy on creating great content.',
  },
  {
    id: 'musicians-artists',
    title: 'Musicians & Artists',
    description:
      'Support every release, single, and music video with targeted visibility across streaming and social platforms. Build listener interest and shareable traction right around launch week.',
  },
  {
    id: 'startups-new-brands',
    title: 'Startups & New Brands',
    description:
      'Establish credibility from day one with dependable social presence and campaign reach. Test messaging, announcements, and product launches quickly on a budget that fits early-stage growth.',
  },
  {
    id: 'nonprofits-event-organisers',
    title: 'Non-Profits & Event Organisers',
    description:
      'Spread awareness for community drives, fundraisers, webinars, and live events across social channels. Help announcements reach more people quickly when timing and visibility matter most.',
  },
];

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

const SparkleBadgeMark = () => {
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

const WhoCanBenefitSection = ({
  items = BENEFIT_ITEMS,
  defaultOpenId = BENEFIT_ITEMS[0]?.id,
  onCtaClick,
  ctaHref = '#signup',
}) => {
  const sectionRef = useRef(null);
  const [openId, setOpenId] = useState(defaultOpenId);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-benefit-left]', {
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

      gsap.from('[data-benefit-item]', {
        y: 24,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-benefit-list]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const ctaClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const ctaContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-75"
        style={{ backgroundImage: noiseSvg }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <span className="relative z-10">Don&apos;t Wait</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="who-can-benefit"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <img
        src={benefitBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-95 transition-opacity duration-300"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-br from-orange-50/55 via-zinc-50 to-amber-100/40 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:pt-2">
            <div data-benefit-left>
              <SparkleBadgeMark />
            </div>

            <div
              data-benefit-left
              className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
            >
              Who can benefit
            </div>

            <h2
              data-benefit-left
              className="geist-mono text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight leading-[1.2] mb-4 transition-colors duration-300"
            >
              <span className="text-[#F88841]">Who Can Benefit</span>{' '}
              <span className="text-zinc-900 dark:text-white">From</span>
              <span className="block text-zinc-900 dark:text-white mt-0.5">
                Our SMM Services?
              </span>
            </h2>

            <p
              data-benefit-left
              className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-sm mb-7 sm:mb-8 transition-colors duration-300"
            >
              From solo creators to large agencies, our panel serves anyone who
              needs faster, more reliable social media growth at a price that makes
              sense for their budget.
            </p>

            <div data-benefit-left>
              {onCtaClick ? (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className={ctaClasses}
                >
                  {ctaContent}
                </button>
              ) : (
                <a href={ctaHref} className={ctaClasses}>
                  {ctaContent}
                </a>
              )}
            </div>
          </div>

          <div data-benefit-list className="lg:col-span-7 flex flex-col gap-2.5">
            {items.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  data-benefit-item
                  className={`transition-all duration-300 ${
                    isOpen
                      ? 'rounded-2xl bg-gradient-to-b from-[#ff7a24] via-[#f06210] to-[#d95306] text-white border border-[#ffd8be]/75 shadow-[0_14px_34px_rgba(245,102,20,0.35)] px-5 sm:px-6 py-4 sm:py-5 my-1'
                      : 'rounded-none bg-transparent text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-white/10 px-2 sm:px-3 py-4'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer select-none"
                  >
                    <span
                      className={`geist text-sm sm:text-base font-medium tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? 'text-white'
                          : 'text-zinc-900 dark:text-white hover:text-[#e05204] dark:hover:text-[#F88841]'
                      }`}
                    >
                      {item.title}
                    </span>

                    <span
                      className={`w-5 h-5 rounded-sm flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-white text-[#e05204]'
                          : 'bg-[#F88841] text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 stroke-[2.6]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="geist text-xs sm:text-[13px] leading-relaxed text-white/95 mt-3 pr-2">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoCanBenefitSection;