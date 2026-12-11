import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Users,
  Settings,
  ClipboardCheck,
  PackageCheck,
  Ticket,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Sparkle = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`pointer-events-none text-[#c86224] ${className}`}
  >
    <path d="M12 0C12 7.5 16.5 12 24 12C16.5 12 12 16.5 12 24C12 16.5 7.5 12 0 12C7.5 12 12 7.5 12 0Z" />
  </svg>
);

const GlowButton = ({ label, onClick, href, className = '' }) => {
  const noisePattern = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

  const styles = `
    group relative overflow-hidden inline-flex items-center justify-center gap-1.5
    px-6 py-2.5 rounded-lg font-['Geist',sans-serif]
    text-[13px] font-medium text-white
    bg-gradient-to-b from-[#ff7b29] via-[#f56614] to-[#e65505]
    dark:from-[#ff7824] dark:via-[#f0600e] dark:to-[#d95004]
    border border-[#ffd4b8]/80 dark:border-[#ffd4b8]/65
    shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_24px_rgba(245,102,20,0.35)]
    dark:shadow-[inset_0_0_15px_rgba(255,235,220,0.8),0_8px_30px_rgba(245,102,20,0.48)]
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
      <span className="relative z-10">{label}</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

const StatCard = ({ icon, title, value, splitDirection = 'bottom-right' }) => {
  const darkModeGradient =
    splitDirection === 'bottom-right'
      ? 'linear-gradient(142deg, rgba(30, 27, 25, 0.96) 0%, rgba(30, 27, 25, 0.96) 51%, rgba(92, 46, 18, 0.92) 68%, rgba(142, 68, 22, 0.95) 100%)'
      : 'linear-gradient(218deg, rgba(30, 27, 25, 0.96) 0%, rgba(30, 27, 25, 0.96) 51%, rgba(92, 46, 18, 0.92) 68%, rgba(142, 68, 22, 0.95) 100%)';

  const lightModeGradient =
    splitDirection === 'bottom-right'
      ? 'linear-gradient(142deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.96) 51%, rgba(255, 226, 204, 0.92) 68%, rgba(253, 186, 138, 0.95) 100%)'
      : 'linear-gradient(218deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.96) 51%, rgba(255, 226, 204, 0.92) 68%, rgba(253, 186, 138, 0.95) 100%)';

  return (
    <div
      data-stat-card
      className="
        group relative overflow-hidden rounded-[12px]
        border border-orange-500/25 dark:border-[#ff8a3d]/30
        px-5 py-7 sm:py-8
        flex flex-col items-center justify-center text-center
        shadow-[0_10px_28px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.8)]
        transition-all duration-300 hover:-translate-y-1
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{ background: lightModeGradient }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{ background: darkModeGradient }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      />

      <div className="relative z-10 mb-3.5 text-[#f26413] dark:text-[#ff731c]">
        {icon}
      </div>

      <p className="relative z-10 font-['Geist',sans-serif] text-[11.5px] sm:text-[12px] font-normal text-zinc-600 dark:text-[#c4bfbc] tracking-wide mb-1">
        {title}
      </p>

      <h3 className="relative z-10 font-['Geist',sans-serif] text-[23px] sm:text-[26px] font-semibold text-[#ea580c] dark:text-[#ff7824] tracking-tight">
        {value}
      </h3>
    </div>
  );
};

const GrowthStatsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-anim]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-stat-card]', {
        y: 34,
        scale: 0.96,
        opacity: 0,
        duration: 0.72,
        stagger: { amount: 0.35, from: 'start' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-stats-grid]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-cta-bottom]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-cta-bottom]',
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
      className="
        relative w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden
        bg-[#fafafa] dark:bg-[#020202]
        text-zinc-900 dark:text-white
        
        flex flex-col justify-center
        transition-colors duration-300
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="
            absolute top-[46%] -left-[15%]
            w-[130%] h-[230px] sm:h-[290px] lg:h-[330px]
            rotate-[26deg]
            blur-[58px] sm:blur-[72px]
            opacity-30 dark:opacity-90
          "
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(168, 82, 32, 0.72) 48%, rgba(128, 60, 22, 0.55) 65%, transparent 100%)',
          }}
        />

        <div
          className="
            absolute top-[46%] -right-[15%]
            w-[130%] h-[230px] sm:h-[290px] lg:h-[330px]
            -rotate-[26deg]
            blur-[58px] sm:blur-[72px]
            opacity-30 dark:opacity-90
          "
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(168, 82, 32, 0.72) 48%, rgba(128, 60, 22, 0.55) 65%, transparent 100%)',
          }}
        />

        <div
          className="hidden dark:block absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#020202] via-[#020202]/90 to-transparent"
        />

        <div
          className="hidden dark:block absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#020202] via-[#020202]/85 to-transparent"
        />
      </div>

      <Sparkle className="absolute top-[9%] left-[12%] sm:left-[13.5%] w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-80" />
      <Sparkle className="hidden sm:block absolute top-[2.5%] left-[52%] w-3.5 h-3.5 opacity-75" />
      <Sparkle className="hidden md:block absolute top-[17.5%] left-[39.5%] w-6 h-6 opacity-65" />
      <Sparkle className="absolute top-[25%] sm:top-[26.5%] left-[24%] sm:left-[25.5%] w-6 h-6 sm:w-9 sm:h-9 opacity-70" />
      <Sparkle className="hidden sm:block absolute top-[27%] left-[7%] w-3.5 h-3.5 opacity-75" />
      <Sparkle className="hidden md:block absolute top-[15.5%] left-[74.5%] w-3 h-3 opacity-65" />
      <Sparkle className="hidden sm:block absolute top-[24%] left-[58.5%] w-6 h-6 opacity-50" />
      <Sparkle className="absolute top-[11%] right-[8%] sm:right-[7%] w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-75" />

      <div className="relative z-10 ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <div
              data-hero-anim
              className="inline-flex items-center px-3.5 py-1 rounded-md bg-orange-500/10 dark:bg-[#26160c]/90 border border-orange-500/30 dark:border-[#ff7b29]/30 mb-4 sm:mb-5"
            >
              <span className="font-['Geist',sans-serif] text-[11px] font-medium text-[#ea580c] dark:text-[#e87933] tracking-wide">
                Global Leader in SMM
              </span>
            </div>

            <h1
              data-hero-anim
              className="font-['Geist',sans-serif] text-[26px] sm:text-[32px] lg:text-[35px] font-semibold text-[#ea580c] dark:text-[#ff731c] tracking-tight leading-tight mb-3.5 sm:mb-4"
            >
              #1 Global Growth Platform
            </h1>

            <p
              data-hero-anim
              className="font-['Geist_Mono',monospace] text-[20px] sm:text-[25px] lg:text-[27px] font-normal text-zinc-800 dark:text-[#f3f3f3] leading-[1.38] tracking-[-0.02em] max-w-[510px]"
            >
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </div>

          <div className="lg:col-span-5 lg:pt-8 lg:pl-6 flex flex-col items-start">
            <p
              data-hero-anim
              className="font-['Geist',sans-serif] text-[13.5px] sm:text-[14px] leading-[1.68] text-zinc-600 dark:text-[#c7c3c0] mb-6 max-w-[430px]"
            >
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.
            </p>

            <div data-hero-anim>
              <GlowButton label="Get In Touch" href="#contact" />
            </div>
          </div>
        </div>

        <div data-stats-grid>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-4 sm:mb-5">
            <StatCard
              icon={<Users className="w-7 h-7 stroke-[1.75]" />}
              title="Total Active Users"
              value="13,485"
              splitDirection="bottom-right"
            />
            <StatCard
              icon={<Settings className="w-7 h-7 stroke-[1.75]" />}
              title="Total Services"
              value="4,298"
              splitDirection="bottom-left"
            />
            <StatCard
              icon={<Users className="w-7 h-7 stroke-[1.75]" />}
              title="Total Users"
              value="13,590"
              splitDirection="bottom-right"
            />
            <StatCard
              icon={<ClipboardCheck className="w-7 h-7 stroke-[1.75]" />}
              title="Total Orders"
              value="13,90,199"
              splitDirection="bottom-left"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-full sm:max-w-[520px] mx-auto mb-10 sm:mb-12">
            <StatCard
              icon={<PackageCheck className="w-7 h-7 stroke-[1.75]" />}
              title="Total Completed Orders"
              value="11,09,869"
              splitDirection="bottom-right"
            />
            <StatCard
              icon={<Ticket className="w-7 h-7 stroke-[1.75]" />}
              title="Total Ticket"
              value="10,561"
              splitDirection="bottom-left"
            />
          </div>
        </div>

        <div data-cta-bottom className="flex justify-center">
          <GlowButton
            label="Starting Prices"
            href="#pricing"
            className="w-full sm:w-auto px-11 py-2.5"
          />
        </div>
      </div>
    </section>
  );
};

export default GrowthStatsSection;