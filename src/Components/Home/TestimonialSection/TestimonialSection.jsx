import React, { useState, useEffect, useRef } from 'react';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 'zin-min-khant',
    name: 'Zin Min Khant',
    role: 'Business Owner',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  },
  {
    id: 'emily-chen',
    name: 'Emily',
    role: 'Social Media Influencer',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
  },
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Digital Marketer',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
  },
  {
    id: 'sophia-laurent',
    name: 'Sophia Laurent',
    role: 'Brand Strategist',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
  },
  {
    id: 'daniel-cho',
    name: 'Daniel Cho',
    role: 'Agency Founder',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80',
  },
  {
    id: 'nora-hassan',
    name: 'Nora Hassan',
    role: 'Content Creator',
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    rating: 5,
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80',
  },
];

const SparkleHeaderMark = () => {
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

const TestimonialCard = ({ item, isCenterFocused, isDark }) => {
  return (
    <div
      className={`group flex flex-col items-start shrink-0 w-[82vw] sm:w-[390px] md:w-[420px] lg:w-[445px] transition-all duration-300 select-none ${
        isCenterFocused
          ? 'opacity-100 scale-100'
          : 'opacity-55 sm:opacity-65 scale-[0.98]'
      }`}
    >
      <div className="relative w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden dark:block absolute -top-2.5 left-10 right-10 h-6 rounded-full bg-[#ff6a00]/16 blur-xl"
        />

        <div
          className={`relative rounded-2xl p-[1.2px] transition-all duration-300 ${
            isCenterFocused
              ? 'bg-gradient-to-b from-[#F88841]/85 via-orange-500/35 to-zinc-300/70 dark:to-white/10 shadow-[0_18px_45px_rgba(0,0,0,0.08)] dark:shadow-[0_22px_55px_rgba(0,0,0,0.85)]'
              : 'bg-gradient-to-b from-orange-500/30 via-zinc-200 to-zinc-200 dark:from-white/15 dark:via-white/5 dark:to-white/5'
          }`}
        >
          <div className="relative rounded-2xl bg-white/95 dark:bg-[#080706]/95 px-6 sm:px-7 py-6 sm:py-7 min-h-[195px] sm:min-h-[210px] flex flex-col justify-between transition-colors duration-300">
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-[#1e1d1c] border border-zinc-200/80 dark:border-white/[0.06] w-fit mb-4 transition-colors duration-300">
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-[#F88841] text-[#F88841]"
                />
              ))}
            </div>

            <p className="geist text-xs sm:text-[13px] leading-[1.65] text-zinc-700 dark:text-zinc-200/90 text-left transition-colors duration-300">
              {item.quote}
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="ml-8 sm:ml-9 -mt-[1px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[9px] border-t-white dark:border-t-[#080706] drop-shadow-[0_2px_1px_rgba(248,136,65,0.28)] transition-colors duration-300"
        />
      </div>

      <div className="mt-3.5 pl-4 sm:pl-5 flex items-center gap-3 text-left">
        <div
          className={`w-10 h-10 rounded-full p-[1.5px] shrink-0 transition-all duration-300 ${
            isCenterFocused
              ? 'bg-gradient-to-tr from-[#e05204] via-[#F88841] to-amber-300'
              : 'bg-zinc-300 dark:bg-zinc-700'
          }`}
        >
          <img
            src={item.avatar}
            alt={item.name}
            className="w-full h-full rounded-full object-cover bg-zinc-200 dark:bg-zinc-900"
          />
        </div>

        <div className="flex flex-col">
          <span
            className={`geist text-xs sm:text-[13px] font-medium leading-tight transition-colors duration-300 ${
              isCenterFocused
                ? 'text-[#e05204] dark:text-[#F88841]'
                : isDark
                  ? 'text-[#F88841]/80'
                  : 'text-[#e05204]/85'
            }`}
          >
            {item.name}
          </span>
          <span className="geist text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight mt-0.5 transition-colors duration-300">
            {item.role}
          </span>
        </div>
      </div>
    </div>
  );
};

const TestimonialSection = ({ testimonials = TESTIMONIALS }) => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.28);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  const count = testimonials.length;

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

  const updateProgressFromScroll = () => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0.5);
      return;
    }

    const ratio = el.scrollLeft / maxScroll;
    const clampedRatio = Math.min(Math.max(ratio, 0), 1);
    setScrollProgress(clampedRatio);

    const nearestIdx = Math.round(clampedRatio * Math.max(count - 1, 0));
    setActiveIndex(nearestIdx);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => updateProgressFromScroll();
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateProgressFromScroll);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateProgressFromScroll);
    };
  }, [count]);

  const handleSegmentSelect = (index) => {
    const el = trackRef.current;
    setActiveIndex(index);

    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const targetRatio = count > 1 ? index / (count - 1) : 0;
    el.scrollTo({
      left: maxScroll * targetRatio,
      behavior: 'smooth',
    });
  };

  const handleTrackBarClick = (e) => {
    const el = trackRef.current;
    if (!el) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.min(Math.max(clickX / rect.width, 0), 1);
    const maxScroll = el.scrollWidth - el.clientWidth;

    el.scrollTo({
      left: maxScroll * ratio,
      behavior: 'smooth',
    });
  };

  const segmentsCount = Math.max(count - 1, 4);
  const knobLeftPercent = Math.min(Math.max(scrollProgress * 100, 3), 97);

  return (
    <section
      id="testimonials"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-14 left-1/2 -translate-x-1/2 w-[540px] h-[200px] rounded-full bg-[#ff6a00]/12 blur-[130px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <SparkleHeaderMark />

          <div className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300">
            Testimonial
          </div>

          <h2 className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight leading-snug mb-3 transition-colors duration-300">
            <span className="text-zinc-900 dark:text-white">
              Client feedback on our
            </span>
            <span className="block text-[#F88841] mt-0.5">
              Cheap SMM Panel Services
            </span>
          </h2>

          <p className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-xl transition-colors duration-300">
            Nothing speaks louder than the voices of satisfied customers. At
            inforisen, we pride ourselves on the positive impacts we&apos;ve made
            on our clients.
          </p>
        </div>
      </div>

      <div className="relative z-10 w-full">
        <div
          ref={trackRef}
          className="flex items-start gap-5 sm:gap-6 lg:gap-7 overflow-x-auto px-5 sm:px-10 lg:px-16 pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item, idx) => {
            const isCenterFocused =
              idx === activeIndex || idx === (activeIndex + 1) % count;

            return (
              <TestimonialCard
                key={item.id}
                item={item}
                isCenterFocused={isCenterFocused}
                isDark={isDark}
              />
            );
          })}
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 mt-10 sm:mt-12">
        <div
          onClick={handleTrackBarClick}
          role="slider"
          aria-label="Testimonial scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(scrollProgress * 100)}
          tabIndex={0}
          className="relative h-5 flex items-center cursor-pointer select-none"
        >
          <div className="w-full h-[3px] rounded-full bg-zinc-200 dark:bg-zinc-800/90 overflow-hidden transition-colors duration-300">
            <div
              style={{ width: `${knobLeftPercent}%` }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-[#F88841] transition-all duration-150"
            />
          </div>

          <div className="pointer-events-none absolute inset-x-0 flex justify-between px-[20%]">
            {Array.from({ length: segmentsCount }).map((_, idx) => (
              <span
                key={idx}
                className="w-[1px] h-2.5 bg-zinc-300 dark:bg-zinc-600/80 transition-colors duration-300"
              />
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSegmentSelect((activeIndex + 1) % count);
            }}
            aria-label="Next testimonial slide"
            style={{ left: `${knobLeftPercent}%` }}
            className="absolute -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white dark:bg-[#141214] border-2 border-[#a855f7] shadow-[0_0_10px_rgba(168,85,247,0.65)] transition-transform duration-150 hover:scale-125 cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;