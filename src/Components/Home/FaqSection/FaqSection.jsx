import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import faqBgImg from '../../../assets/faq-bg.png';

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: 'what-is-smm-panel',
    question: 'What is an SMM panel?',
    answer:
      'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.',
  },
  {
    id: 'is-account-safe',
    question: 'Is my account safe? Do you need my password?',
    answer:
      'Yes, your account stays completely safe and we never ask for your social media password or private login credentials. All orders only require your public profile, post, channel, or video link.',
  },
  {
    id: 'how-fast-delivery',
    question: 'How fast does delivery start?',
    answer:
      'Most orders start automatically within minutes of placement once queued. Exact delivery speeds and average start times are listed clearly on each service description before you place an order.',
  },
  {
    id: 'do-you-offer-refills',
    question: 'Do you offer refills?',
    answer:
      'Yes, refill protection is available on eligible services within their specified refill period. If engagement drops during that window, you can request a refill directly from your dashboard.',
  },
  {
    id: 'can-i-get-a-refund',
    question: 'Can I get a refund?',
    answer:
      'If an order is canceled, fails to complete, or runs into an eligible delivery issue, the unused or affected balance is credited back to your panel wallet so you can reuse it anytime.',
  },
  {
    id: 'what-is-drip-feed',
    question: 'What is drip feed delivery?',
    answer:
      'Drip feed delivery splits a larger order into smaller batches delivered gradually over time instead of all at once. This helps engagement pace look more natural and matches campaign schedules.',
  },
  {
    id: 'what-is-minimum-order',
    question: 'What is the minimum order?',
    answer:
      'Minimum order quantities vary by service and platform, starting with accessible entry minimums on budget services so both individual creators and bulk resellers can test and scale comfortably.',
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

const FaqSection = ({
  items = FAQ_ITEMS,
  defaultOpenId = FAQ_ITEMS[0]?.id,
  onContactClick,
  contactHref = '#contact',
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
      gsap.from('[data-faq-left]', {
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

      gsap.from('[data-faq-item]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-faq-list]',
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

  const contactClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const contactContent = (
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
      <span className="relative z-10">Contact Us</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <img
        src={faqBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-95 transition-opacity duration-300"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-black/35"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-br from-orange-50/55 via-zinc-50 to-amber-100/40 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:pt-2">
            <div data-faq-left>
              <SparkleBadgeMark />
            </div>

            <div
              data-faq-left
              className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
            >
              Frequently Asked Question
            </div>

            <h2
              data-faq-left
              className="geist-mono text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight leading-[1.2] mb-4 transition-colors duration-300"
            >
              <span className="text-[#F88841] block">
                Most Asked Questions
              </span>
              <span className="text-zinc-900 dark:text-white block mt-0.5">
                On Our SMM Panel
              </span>
            </h2>

            <p
              data-faq-left
              className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-sm mb-7 sm:mb-8 transition-colors duration-300"
            >
              See our replies to some of the most asked questions about SMM
              panels.
            </p>

            <div data-faq-left>
              {onContactClick ? (
                <button
                  type="button"
                  onClick={onContactClick}
                  className={contactClasses}
                >
                  {contactContent}
                </button>
              ) : (
                <a href={contactHref} className={contactClasses}>
                  {contactContent}
                </a>
              )}
            </div>
          </div>

          <div data-faq-list className="lg:col-span-7 flex flex-col gap-2">
            {items.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  data-faq-item
                  className={`transition-all duration-300 ${
                    isOpen
                      ? 'rounded-2xl bg-gradient-to-b from-[#ff7a24] via-[#f06210] to-[#d95306] text-white border border-[#ffd8be]/75 shadow-[0_14px_34px_rgba(245,102,20,0.35)] px-5 sm:px-6 py-4 sm:py-5 my-1'
                      : 'rounded-none bg-transparent text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-white/10 px-2 sm:px-3 py-3.5'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer select-none"
                  >
                    <span
                      className={`geist text-sm sm:text-[15px] font-medium tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? 'text-white'
                          : 'text-zinc-900 dark:text-white hover:text-[#e05204] dark:hover:text-[#F88841]'
                      }`}
                    >
                      {item.question}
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
                      {item.answer}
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

export default FaqSection;