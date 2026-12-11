import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import brandSuccessImg from '../../../assets/brand-success.png';
import fbIcon from '../../../assets/facebook.png';
import igIcon from '../../../assets/instagram.png';
import ytIcon from '../../../assets/youtube.png';
import liIcon from '../../../assets/linkedin.png';
import xIcon from '../../../assets/X.png';
import ttIcon from '../../../assets/tiktok.png';
import tgIcon from '../../../assets/telegram.png';
import spIcon from '../../../assets/spotify.png';
import scIcon from '../../../assets/soundcloud.png';
import thIcon from '../../../assets/thread.png';
import dcIcon from '../../../assets/discord.png';
import trIcon from '../../../assets/traffic.png';
import shIcon from '../../../assets/shopee.png';

gsap.registerPlugin(ScrollTrigger);

const PLATFORMS = [
  {
    id: 'facebook',
    name: 'Facebook',
    icon: fbIcon,
    title: 'Best SMM Panel for Facebook',
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    ctaLabel: 'Our Facebook Service',
    href: '#service-facebook',
    image: brandSuccessImg,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: igIcon,
    title: 'Best SMM Panel for Instagram',
    description:
      'Boost your Instagram reels, followers, and story engagement with fast, reliable delivery tailored for creators and brands. Scale organic visibility safely while keeping your account metrics growing steadily.',
    ctaLabel: 'Our Instagram Service',
    href: '#service-instagram',
    image: brandSuccessImg,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: ytIcon,
    title: 'Best SMM Panel for YouTube',
    description:
      'Accelerate your YouTube channel growth with high-retention views, subscribers, and engagement packages. Built to support creators looking to expand reach and build stronger social proof.',
    ctaLabel: 'Our YouTube Service',
    href: '#service-youtube',
    image: brandSuccessImg,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: liIcon,
    title: 'Best SMM Panel for LinkedIn',
    description:
      'Strengthen your professional brand and company page presence with targeted LinkedIn engagement solutions. Ideal for founders, agencies, and B2B marketers building authority.',
    ctaLabel: 'Our LinkedIn Service',
    href: '#service-linkedin',
    image: brandSuccessImg,
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    icon: xIcon,
    title: 'Best SMM Panel for X (Twitter)',
    description:
      'Amplify conversations, post reach, and profile momentum on X with quick turnaround services. Designed for fast-moving trends, announcements, and community growth.',
    ctaLabel: 'Our X Service',
    href: '#service-x',
    image: brandSuccessImg,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: ttIcon,
    title: 'Best SMM Panel for TikTok',
    description:
      'Get your short-form videos noticed faster with smooth TikTok views, likes, and follower growth. Built to help trending clips gain traction right when momentum matters most.',
    ctaLabel: 'Our TikTok Service',
    href: '#service-tiktok',
    image: brandSuccessImg,
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: tgIcon,
    title: 'Best SMM Panel for Telegram',
    description:
      'Grow active Telegram channels and communities with dependable member and post view services. Keep your announcements and broadcasts reaching a wider audience effortlessly.',
    ctaLabel: 'Our Telegram Service',
    href: '#service-telegram',
    image: brandSuccessImg,
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: spIcon,
    title: 'Best SMM Panel for Spotify',
    description:
      'Support your tracks, playlists, and artist profile with steady Spotify growth options. Helpful for independent musicians and curators building early listener traction.',
    ctaLabel: 'Our Spotify Service',
    href: '#service-spotify',
    image: brandSuccessImg,
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    icon: scIcon,
    title: 'Best SMM Panel for SoundCloud',
    description:
      'Increase plays and engagement on your SoundCloud releases with streamlined delivery. Built for producers, DJs, and audio creators sharing fresh mixes and tracks.',
    ctaLabel: 'Our SoundCloud Service',
    href: '#service-soundcloud',
    image: brandSuccessImg,
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: thIcon,
    title: 'Best SMM Panel for Threads',
    description:
      'Build early traction and engagement on Threads with fast, dependable social growth support. Ideal for brands extending their text-first conversations across social channels.',
    ctaLabel: 'Our Threads Service',
    href: '#service-threads',
    image: brandSuccessImg,
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: dcIcon,
    title: 'Best SMM Panel for Discord',
    description:
      'Energize your Discord servers and communities with reliable member and activity support. Great for gaming hubs, creator lounges, and project communities.',
    ctaLabel: 'Our Discord Service',
    href: '#service-discord',
    image: brandSuccessImg,
  },
  {
    id: 'traffic',
    name: 'Traffic',
    icon: trIcon,
    title: 'Best SMM Panel for Website Traffic',
    description:
      'Drive consistent visitor traffic to landing pages, campaigns, and funnels with flexible packages. Useful for testing pages, promotions, and outreach campaigns.',
    ctaLabel: 'Our Traffic Service',
    href: '#service-traffic',
    image: brandSuccessImg,
  },
  {
    id: 'shopee',
    name: 'Shopee',
    icon: shIcon,
    title: 'Best SMM Panel for Shopee',
    description:
      'Boost store visibility and product engagement on Shopee to support online retail growth. Designed for sellers looking to stand out in competitive marketplace listings.',
    ctaLabel: 'Our Shopee Service',
    href: '#service-shopee',
    image: brandSuccessImg,
  },
];

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

const ActionPillButton = ({
  children,
  onClick,
  href,
  className = '',
  size = 'md',
}) => {
  const paddingClass =
    size === 'lg' ? 'px-7 py-3 text-xs sm:text-sm' : 'px-5 py-2.5 text-xs sm:text-[13px]';

  const classes = `group relative overflow-hidden inline-flex items-center justify-center gap-1.5 rounded-lg geist font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_24px_rgba(245,102,20,0.38)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none ${paddingClass} ${className}`;

  const inner = (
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
      <span className="relative z-10">{children}</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
};

const SparkleBadgeMark = () => {
  return (
    <svg
      viewBox="0 0 84 22"
      className="w-20 h-5 text-zinc-700 dark:text-zinc-200 transition-colors duration-300 mb-2.5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 6.5 L15.4 10.6 L19.5 12 L15.4 13.4 L14 17.5 L12.6 13.4 L8.5 12 L12.6 10.6 Z" />
      <path d="M31 4.5 L32.2 8.2 L35.9 9.4 L32.2 10.6 L31 14.3 L29.8 10.6 L26.1 9.4 L29.8 8.2 Z" />
      <path d="M46 3 L47.8 8.2 L53 10 L47.8 11.8 L46 17 L44.2 11.8 L39 10 L44.2 8.2 Z" />
      <path d="M61 5.5 L62.1 8.9 L65.5 10 L62.1 11.1 L61 14.5 L59.9 11.1 L56.5 10 L59.9 8.9 Z" />
      <path d="M73 8 L73.8 10.2 L76 11 L73.8 11.8 L73 14 L72.2 11.8 L70 11 L72.2 10.2 Z" />
    </svg>
  );
};

const ServicesShowCase = ({
  platforms = PLATFORMS,
  onSelectPlatform,
  onViewMoreClick,
  viewMoreHref = '#services',
}) => {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(platforms[0]?.id || 'facebook');
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const updateThemeState = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    updateThemeState();

    const observer = new MutationObserver(updateThemeState);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-showcase-header]', {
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

      gsap.from('[data-platform-tab]', {
        y: 18,
        scale: 0.96,
        opacity: 0,
        duration: 0.55,
        stagger: { amount: 0.35, from: 'start' },
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-platform-tabs]',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('[data-showcase-panel]', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-showcase-panel]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-showcase-footer]', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-showcase-footer]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentPlatform =
    platforms.find((item) => item.id === activeId) || platforms[0];

  const handleTabClick = (platform) => {
    setActiveId(platform.id);
    if (onSelectPlatform) {
      onSelectPlatform(platform);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative  bg-zinc-50 dark:bg-[#060606] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full bg-[#ff6a00]/12 blur-[120px]"
      />

      <div className="relative z-10 ">
        <div className="flex flex-col items-center text-center  mb-8 sm:mb-10">
          <div data-showcase-header>
            <SparkleBadgeMark />
          </div>

          <div
            data-showcase-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#F88841]   border border-[#F88841]  shadow-2xs mb-4 transition-colors duration-300"
          >
            SMM Panel Services
          </div>

          <h2
            data-showcase-header
            className="geist-mono text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-zinc-900 dark:text-white leading-snug mb-3 transition-colors duration-300"
          >
            Our Affordable <span className='text-[#F88841]'>SMM Panel Services</span>  for Your Brand Success
          </h2>

          <p
            data-showcase-header
            className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl transition-colors duration-300"
          >
            Our social media marketing panel services cover every major platform at
            prices starting at $0.01. Resellers, creators, and businesses use our
            panel to grow their follower base, increase engagement, and drive
            conversions without overspending on social media marketing.
          </p>
        </div>

        <div
          data-platform-tabs
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-5xl mx-auto mb-8 sm:mb-10"
        >
          {platforms.map((platform) => {
            const isSelected = platform.id === currentPlatform.id;

            return (
              <button
                key={platform.id}
                data-platform-tab
                type="button"
                onClick={() => handleTabClick(platform)}
                aria-pressed={isSelected}
                className={`geist inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer select-none ${
                  isSelected
                    ? 'text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_12px_rgba(255,235,220,0.8),0_6px_20px_rgba(245,102,20,0.35)]'
                    : 'text-zinc-700 dark:text-zinc-200 bg-white dark:bg-[#111111]/90 hover:bg-orange-50/80 dark:hover:bg-[#1a1a1a] border border-zinc-200 dark:border-white/10 hover:border-orange-500/40 shadow-2xs'
                }`}
              >
                {platform.icon && (
                  <img
                    src={platform.icon}
                    alt={`${platform.name} icon`}
                    className="w-4 h-4 rounded-xs object-contain shrink-0 select-none"
                  />
                )}
                <span>{platform.name}</span>
              </button>
            );
          })}
        </div>

        <div
          data-showcase-panel
          className="relative rounded-2xl bg-white dark:bg-[#0d0d0d]/95 border border-zinc-200 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.75)] px-5 sm:px-8 lg:px-12 py-7 sm:py-9 transition-colors duration-300"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none hidden dark:block absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/35 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6 flex justify-center items-center">
              <div className="relative w-full max-w-[420px] sm:max-w-[460px] rounded-xl overflow-hidden bg-zinc-100 dark:bg-black/60 border border-zinc-200/80 dark:border-white/10">
                <img
                  src={currentPlatform.image || brandSuccessImg}
                  alt={currentPlatform.title}
                  className="w-full h-auto max-h-[270px] sm:max-h-[310px] object-contain mx-auto select-none transition-all duration-300"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <h3 className="geist text-lg sm:text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight mb-3 transition-colors duration-300">
                {currentPlatform.title}
              </h3>

              <p className="geist text-xs sm:text-[13px] md:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300/90 max-w-xl mb-6 transition-colors duration-300">
                {currentPlatform.description}
              </p>

              <ActionPillButton
                href={currentPlatform.href}
                onClick={
                  onSelectPlatform ? () => onSelectPlatform(currentPlatform) : undefined
                }
              >
                {currentPlatform.ctaLabel}
              </ActionPillButton>
            </div>
          </div>
        </div>

        <div data-showcase-footer className="mt-8 sm:mt-10 flex justify-center">
          <ActionPillButton
            size="lg"
            href={viewMoreHref}
            onClick={onViewMoreClick}
          >
            View More Services &amp; Prices
          </ActionPillButton>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowCase;