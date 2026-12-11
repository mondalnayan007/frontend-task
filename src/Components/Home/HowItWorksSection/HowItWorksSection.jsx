import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock, ArrowUpRight } from 'lucide-react';
import cardBgPattern from '../../../assets/Abstract Design.svg';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    id: 'step-1',
    roman: 'I',
    title: 'Sign Up',
    description:
      'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    buttonLabel: 'Sign Up Now',
    href: '#signup',
    featured: true,
    showLock: true,
  },
  {
    id: 'step-2',
    roman: 'II',
    title: 'Add Funds',
    description:
      'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    buttonLabel: 'Check Payment Methods',
    href: '#payment-methods',
    featured: false,
    showLock: false,
  },
  {
    id: 'step-3',
    roman: 'III',
    title: 'Browse Our Services',
    description:
      '4,562+ services across 12 platforms — find the right service for your campaign.',
    buttonLabel: 'Check Our Service',
    href: '#services',
    featured: false,
    showLock: false,
  },
  {
    id: 'step-4',
    roman: 'IV',
    title: 'Place Your Order',
    description:
      'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    buttonLabel: 'Sign Up Now',
    href: '#signup',
    featured: false,
    showLock: false,
  },
  {
    id: 'step-5',
    roman: 'IV',
    title: 'Get Result',
    description:
      'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    buttonLabel: 'Sign Up Now',
    href: '#signup',
    featured: false,
    showLock: false,
  },
];

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

const GlowActionButton = ({
  children,
  onClick,
  href,
  icon = 'arrow',
  className = '',
}) => {
  const classes = `group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_24px_rgba(245,102,20,0.42)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none ${className}`;

  const content = (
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
      {icon === 'lock' && <Lock className="relative z-10 w-3.5 h-3.5 stroke-[2.2]" />}
      <span className="relative z-10">{children}</span>
      {icon === 'arrow' && (
        <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

const SparkleCluster = () => {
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

const GlobeNetworkBackdrop = () => {
  return (
    <svg
      viewBox="0 0 800 620"
      className="pointer-events-none select-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[680px] lg:w-[760px] h-auto opacity-30 dark:opacity-55 transition-opacity duration-300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="globeWarmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F88841" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#E05204" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="400" cy="310" r="285" fill="url(#globeWarmGlow)" />
      <circle
        cx="400"
        cy="310"
        r="245"
        stroke="#F88841"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <ellipse
        cx="400"
        cy="310"
        rx="245"
        ry="92"
        transform="rotate(-18 400 310)"
        stroke="#F88841"
        strokeOpacity="0.25"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
      <ellipse
        cx="400"
        cy="310"
        rx="245"
        ry="120"
        transform="rotate(24 400 310)"
        stroke="#F88841"
        strokeOpacity="0.22"
        strokeDasharray="3 5"
        strokeWidth="1"
      />
      <ellipse
        cx="400"
        cy="310"
        rx="115"
        ry="245"
        transform="rotate(-10 400 310)"
        stroke="#F88841"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      <path
        d="M270 195 C295 175 340 175 360 198 C372 212 365 242 342 252 C320 262 292 250 278 232 C264 214 256 206 270 195 Z"
        fill="#F88841"
        fillOpacity="0.14"
      />
      <path
        d="M368 235 C405 220 455 232 475 268 C492 298 475 352 440 375 C412 394 378 375 366 340 C354 305 345 245 368 235 Z"
        fill="#F88841"
        fillOpacity="0.16"
      />
      <path
        d="M295 315 C325 308 355 328 360 365 C365 402 340 438 312 432 C285 426 275 385 282 350 C288 322 280 318 295 315 Z"
        fill="#F88841"
        fillOpacity="0.13"
      />
      <path
        d="M475 335 C508 328 538 348 534 382 C530 412 498 424 476 406 C456 388 455 340 475 335 Z"
        fill="#F88841"
        fillOpacity="0.14"
      />

      <circle cx="178" cy="212" r="9" fill="#F88841" fillOpacity="0.22" />
      <circle cx="614" cy="246" r="10" fill="#F88841" fillOpacity="0.22" />
      <circle cx="292" cy="526" r="9" fill="#F88841" fillOpacity="0.22" />
      <circle cx="512" cy="512" r="8" fill="#F88841" fillOpacity="0.22" />
      <circle cx="465" cy="462" r="7" fill="#F88841" fillOpacity="0.22" />
    </svg>
  );
};

const HowItWorksSection = ({
  steps = STEPS,
  onStepAction,
  onGetStartedClick,
  getStartedHref = '#signup',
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
      gsap.from('[data-hiw-header]', {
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

      gsap.from('[data-hiw-step]', {
        y: 32,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-hiw-grid]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-hiw-cta]', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-hiw-cta]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative  bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <GlobeNetworkBackdrop />

      <div className="relative z-10 ">
        <div className="flex flex-col items-center text-center  mb-10 sm:mb-14">
          <div data-hiw-header>
            <SparkleCluster />
          </div>

          <div
            data-hiw-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
          >
            How does SMM Panel Work?
          </div>

          <h2
            data-hiw-header
            className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug transition-colors duration-300"
          >
            Want To Start Placing Orders On Our Panel?
            <span className="block text-[#F88841] mt-1">
              Follow These Easy Steps.
            </span>
          </h2>
        </div>

        <div
          data-hiw-grid
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7"
        >
          {steps.map((step) => (
            <div key={step.id} data-hiw-step className="relative pl-3">
              <span
                aria-hidden="true"
                className="geist-mono absolute left-0 top-6 z-20 w-7 h-7 rounded-md flex items-center justify-center text-xs font-semibold text-white bg-gradient-to-b from-[#ff8838] to-[#df5306] border border-[#ffd8be]/75 shadow-[0_4px_14px_rgba(245,102,20,0.45)] select-none"
              >
                {step.roman}
              </span>

              <div className="relative h-full rounded-2xl overflow-hidden bg-white dark:bg-[#171514] border border-zinc-200 dark:border-white/[0.08] shadow-[0_14px_36px_rgba(0,0,0,0.06)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-colors duration-300">
                <img
                  src={cardBgPattern}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-[0.06] dark:opacity-60 dark:mix-blend-screen transition-opacity duration-300"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent dark:from-[#171514]/90 dark:via-[#171514]/45 dark:to-transparent transition-colors duration-300"
                />

                <div className="relative z-10 flex flex-col items-start text-left h-full p-6 sm:p-7 pl-7 sm:pl-8">
                  <h3 className="geist text-base sm:text-lg font-semibold text-zinc-900 dark:text-white tracking-tight mb-2 transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-md mb-6 transition-colors duration-300">
                    {step.description}
                  </p>

                  <div className="mt-auto">
                    {step.featured ? (
                      <GlowActionButton
                        icon={step.showLock ? 'lock' : 'arrow'}
                        href={step.href}
                        onClick={onStepAction ? () => onStepAction(step) : undefined}
                      >
                        {step.buttonLabel}
                      </GlowActionButton>
                    ) : (
                      <a
                        href={step.href}
                        onClick={onStepAction ? () => onStepAction(step) : undefined}
                        className="geist inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] bg-orange-500/[0.06] dark:bg-black/40 hover:bg-orange-500/15 dark:hover:bg-orange-500/10 border border-orange-500/45 hover:border-orange-500 transition-all duration-200 select-none"
                      >
                        {step.buttonLabel}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div data-hiw-cta className="mt-10 sm:mt-12 flex justify-center">
          <GlowActionButton
            icon="arrow"
            href={getStartedHref}
            onClick={onGetStartedClick}
          >
            Get Started
          </GlowActionButton>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;