import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import apiIntegrationImg from '../../../assets/api-integration-smm-panel.png';
import massOrderImg from '../../../assets/massorder-smm-panel.png';
import refundOpportunityImg from '../../../assets/refund-opportunity.png';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_CARDS = [
  {
    id: 'api-integration',
    title: 'API Integration',
    description:
      'Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
    image: apiIntegrationImg,
  },
  {
    id: 'mass-order',
    title: 'Mass Order',
    description:
      'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
    image: massOrderImg,
  },
  {
    id: 'drip-feed-system',
    title: 'Drip Feed System',
    description:
      'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
    image: refundOpportunityImg,
  },
  {
    id: 'instant-refill',
    title: 'Instant Refill Protection',
    description:
      'Keep your campaigns protected with one-click refill support on eligible services. If engagement drops within the refill window, trigger a replacement directly from your order history without raising manual support tickets every time.',
    image: refundOpportunityImg,
  },
  {
    id: 'bulk-reseller-pricing',
    title: 'Wholesale Reseller Pricing',
    description:
      'Scale agency margins with tiered wholesale rates across all supported social platforms. Place high-volume orders seamlessly while maintaining fast delivery speeds and transparent balance tracking from a single dashboard.',
    image: massOrderImg,
  },
  {
    id: 'realtime-analytics',
    title: 'Real-Time Order Tracking',
    description:
      'Monitor every campaign from queue to completion with live status updates and detailed API webhooks. Spot progress instantly, verify delivery speed, and manage multiple client orders with full operational clarity.',
    image: apiIntegrationImg,
  },
];

const SparkleTopMark = () => {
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

const KeyFeaturesSection = ({
  features = FEATURE_CARDS,
  visibleCount = 3,
  autoPlayInterval = 4500,
}) => {
  const sectionRef = useRef(null);
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  const totalItems = features.length;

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
      gsap.from('[data-kf-header]', {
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

      gsap.from('[data-kf-controls]', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-kf-controls]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-kf-card]',
        { y: 26, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.62,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [startIndex]);

  const handleNext = () => {
    if (totalItems <= 1) return;
    setStartIndex((prev) => (prev + 1) % totalItems);
  };

  const handlePrev = () => {
    if (totalItems <= 1) return;
    setStartIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  useEffect(() => {
    if (isPaused || totalItems <= visibleCount) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % totalItems);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPaused, totalItems, visibleCount, autoPlayInterval]);

  const displayedCards = [];
  const countToShow = Math.min(visibleCount, totalItems);
  for (let i = 0; i < countToShow; i += 1) {
    displayedCards.push(features[(startIndex + i) % totalItems]);
  }

  return (
    <section
      ref={sectionRef}
      id="features"
      data-theme={isDark ? 'dark' : 'light'}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative  bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-36 right-0 w-[440px] h-[340px] rounded-full bg-[#ff6a00]/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute bottom-12 left-0 w-[380px] h-[300px] rounded-full bg-[#e05204]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div data-kf-header>
            <SparkleTopMark />
          </div>

          <div
            data-kf-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
          >
            Key Features
          </div>

          <h2
            data-kf-header
            className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug mb-3 transition-colors duration-300"
          >
            Key Features of{' '}
            <span className="text-[#F88841]">Our SMM Panel</span>
          </h2>

          <p
            data-kf-header
            className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-xl transition-colors duration-300"
          >
            From API integration to drip-feed control, every feature in our SMM
            panel is built to give resellers, creators, and agencies full control
            over how their orders run.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {displayedCards.map((card) => (
            <article
              key={`${card.id}-${startIndex}`}
              data-kf-card
              className="group relative flex flex-col items-start text-left rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#1a1817]/95 border border-orange-500/35 dark:border-[#c87d4b]/45 hover:border-orange-500 dark:hover:border-[#F88841] shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.7)] transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-xl p-1.5 mb-5 flex items-center justify-center bg-zinc-100 dark:bg-[#231f1d] border border-orange-500/30 dark:border-[#c87d4b]/40 overflow-hidden shrink-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-contain rounded-lg select-none"
                />
              </div>

              <h3 className="geist text-base sm:text-[17px] font-semibold text-[#e05204] dark:text-[#F88841] tracking-tight mb-2.5 transition-colors duration-300">
                {card.title}
              </h3>

              <p className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/90 transition-colors duration-300">
                {card.description}
              </p>
            </article>
          ))}
        </div>

        <div
          data-kf-controls
          className="mt-8 sm:mt-10 flex items-center justify-center gap-3.5 select-none"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous feature cards"
            className="p-1.5 rounded-full text-zinc-500 dark:text-zinc-400 hover:text-[#e05204] dark:hover:text-[#F88841] hover:bg-orange-500/10 transition-colors duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
          </button>

          <div className="flex items-center gap-1.5">
            {features.map((item, idx) => {
              const isActive = idx === startIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Show ${item.title}`}
                  className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-5 bg-[#F88841]'
                      : 'w-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-orange-400/70'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next feature cards"
            className="p-1.5 rounded-full text-zinc-500 dark:text-zinc-400 hover:text-[#e05204] dark:hover:text-[#F88841] hover:bg-orange-500/10 transition-colors duration-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default KeyFeaturesSection;