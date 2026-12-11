import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import blog1Img from '../../../assets/blog-1.png';
import blog2Img from '../../../assets/blog-2.png';
import blog3Img from '../../../assets/blog-3.png';

gsap.registerPlugin(ScrollTrigger);

const BLOG_POSTS = [
  {
    id: 'what-is-smm-panel',
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'What is SMM Panel? Why SMM Panels are important in 2024?',
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a..",
    image: blog1Img,
    href: '#blog-what-is-smm-panel',
  },
  {
    id: 'tiktok-smm-panel-thailand',
    category: 'Marketing',
    date: 'Sunday, 08 Mar 2026',
    title:
      'Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from',
    excerpt:
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,..',
    image: blog2Img,
    href: '#blog-tiktok-smm-panel-thailand',
  },
  {
    id: 'facebook-smm-panel-bangladesh',
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title:
      'Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh',
    excerpt:
      'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...',
    image: blog3Img,
    href: '#blog-facebook-smm-panel-bangladesh',
  },
];

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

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

const BlogSection = ({
  posts = BLOG_POSTS,
  onReadMore,
  onViewAllClick,
  viewAllHref = '#blogs',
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
      gsap.from('[data-blog-header]', {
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

      gsap.from('[data-blog-card]', {
        y: 30,
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-blog-grid]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-blog-cta]', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-blog-cta]',
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const viewAllClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const viewAllInner = (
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
      <span className="relative z-10">View Our All Blog Post</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="blogs"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-8 lg:py-10 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#ff6a00]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div data-blog-header>
            <SparkleHeaderMark />
          </div>

          <div
            data-blog-header
            className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300"
          >
            Our Blogs
          </div>

          <h2
            data-blog-header
            className="geist-mono text-2xl sm:text-3xl md:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug mb-3 transition-colors duration-300"
          >
            Recently Posted <span className="text-[#F88841]">Blog</span>
          </h2>

          <p
            data-blog-header
            className="geist text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-xl transition-colors duration-300"
          >
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </div>

        <div
          data-blog-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start"
        >
          {posts.map((post) => (
            <article
              key={post.id}
              data-blog-card
              className="group flex flex-col items-start text-left"
            >
              <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden mb-4 bg-zinc-200 dark:bg-[#161312] border border-zinc-200/80 dark:border-white/[0.08] shadow-[0_12px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:border-orange-500/50 dark:group-hover:border-[#F88841]/55">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <span className="geist absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium text-[#e05204] bg-white/95 shadow-xs backdrop-blur-xs select-none">
                  {post.category}
                </span>
              </div>

              <time className="geist text-[11px] font-medium text-[#e05204] dark:text-[#F88841] mb-1.5 transition-colors duration-300">
                {post.date}
              </time>

              <h3 className="geist text-sm sm:text-[15px] font-semibold text-zinc-900 dark:text-white leading-snug mb-2 transition-colors duration-300 group-hover:text-[#e05204] dark:group-hover:text-[#F88841]">
                {post.title}
              </h3>

              <p className="geist text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mb-3.5 transition-colors duration-300">
                {post.excerpt}
              </p>

              <a
                href={post.href}
                onClick={
                  onReadMore
                    ? (e) => {
                        e.preventDefault();
                        onReadMore(post);
                      }
                    : undefined
                }
                className="geist inline-flex items-center gap-1 text-xs font-medium text-[#e05204] dark:text-[#F88841] hover:underline underline-offset-4 transition-colors duration-200"
              >
                <span>Read More</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          ))}
        </div>

        <div data-blog-cta className="mt-12 sm:mt-14 flex justify-center">
          {onViewAllClick ? (
            <button
              type="button"
              onClick={onViewAllClick}
              className={viewAllClasses}
            >
              {viewAllInner}
            </button>
          ) : (
            <a href={viewAllHref} className={viewAllClasses}>
              {viewAllInner}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;