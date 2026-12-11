import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import advBgImg from '../../../assets/adv-bg.png';
import engagements from '../../../assets/high-quality-engagements.png';
import wideRangeImg from '../../../assets/wide-range-of-services.png';
import dashboardImg from '../../../assets/user-friendly-dashboard.png';
import costEffectiveImg from '../../../assets/cost-effective-smm-services.png';
import paymentSystemsImg from '../../../assets/ten-methods-payment-system.png';
import ordersStartImg from '../../../assets/order-start-in-1-minute.png';
import supportResponseImg from '../../../assets/avg-response-under-5-minutes.png';
import refundOpportunityImg from '../../../assets/refund-opportunity.png';
import countrySpecificImg from '../../../assets/country-specific-services.png';

gsap.registerPlugin(ScrollTrigger);

const ADVANTAGE_CARDS = [
  {
    id: 'high-quality-engagements',
    title: 'High-Quality Engagements',
    description:
      'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.',
    image: engagements,
  },
  {
    id: 'wide-range-of-services',
    title: 'Wide Range of Services',
    description:
      'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.',
    image: wideRangeImg,
  },
  {
    id: 'user-friendly-dashboard',
    title: 'User-Friendly Dashboard',
    description:
      'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance',
    image: dashboardImg,
  },
  {
    id: 'cost-effective-services',
    title: 'Cost-Effective SMM Services (From $0.01)',
    description:
      'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.',
    image: costEffectiveImg,
  },
  {
    id: 'payment-systems',
    title: '10+ methods Payment Systems',
    description:
      'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.',
    image: paymentSystemsImg,
  },
  {
    id: 'orders-start-in-1-minute',
    title: 'Orders start in 1 minute',
    description:
      'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.',
    image: ordersStartImg,
  },
  {
    id: 'avg-response-under-5-minutes',
    title: 'Avg response under 5 minutes (24/7 Support)',
    description:
      'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.',
    image: supportResponseImg,
  },
  {
    id: 'refund-opportunity',
    title: 'Refund Opportunity',
    description:
      'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.',
    image: refundOpportunityImg,
  },
  {
    id: 'country-specific-services',
    title: 'Country-Specific Services',
    description:
      'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.',
    image: countrySpecificImg,
  },
];

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

const SparkleBadge = () => {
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

const AdvantagesSection = ({
  advantages = ADVANTAGE_CARDS,
  onBuyNowClick,
  buyNowHref = '#services',
}) => {
  const sectionRef = useRef(null);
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
      gsap.from('[data-adv-header]', {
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

      gsap.from('[data-adv-card]', {
        y: 32,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: { amount: 0.4, from: 'start' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-adv-grid]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-adv-cta]', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-adv-cta]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const buyButtonClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const buyButtonInner = (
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
      <span className="relative z-10">Buy Now</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="advantages"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative  bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <img
        src={advBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-95 transition-opacity duration-300"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-b from-orange-50/45 via-zinc-50 to-orange-50/45 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <div data-adv-header>
            <SparkleBadge />
          </div>

          <div
            data-adv-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
          >
            The key Power
          </div>

          <h2
            data-adv-header
            className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug mb-3 transition-colors duration-300"
          >
            Advantages of Using{' '}
            <span className="text-[#F88841]">Our Top SMM Panels Services</span>
          </h2>

          <p
            data-adv-header
            className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-xl transition-colors duration-300"
          >
            Every order you place on our premium SMM panel comes backed by quality
            delivery, competitive pricing, and support that keeps your campaigns
            running without interruption.
          </p>
        </div>

        <div
          data-adv-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
        >
          {advantages.map((item) => (
            <article
              key={item.id}
              data-adv-card
              className="group relative flex flex-col items-start text-left rounded-2xl p-5 sm:p-6 bg-white/95 dark:bg-[#17120e]/95 border border-orange-500/35 dark:border-[#b97343]/45 hover:border-orange-500 dark:hover:border-[#F88841] shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-xl mb-5 flex items-center justify-center bg-transparent border border-orange-500/35 dark:border-[#b97343]/45 overflow-hidden shrink-0">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover select-none"
                  />
                ) : (
                  <span className="w-full h-full" />
                )}
              </div>

              <h3 className="geist text-base sm:text-[17px] font-semibold text-[#e05204] dark:text-[#F88841] tracking-tight mb-2.5 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/90 transition-colors duration-300">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div data-adv-cta className="mt-10 sm:mt-12 flex justify-center">
          {onBuyNowClick ? (
            <button
              type="button"
              onClick={onBuyNowClick}
              className={buyButtonClasses}
            >
              {buyButtonInner}
            </button>
          ) : (
            <a href={buyNowHref} className={buyButtonClasses}>
              {buyButtonInner}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdvantagesSection;