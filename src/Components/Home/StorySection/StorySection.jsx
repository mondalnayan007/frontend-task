import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import bitcoinGraphic from '../../../assets/bitcoin.png';

const noiseSvg = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.28'/%3E%3C/svg%3E")`;

const SparkleMark = () => {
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

const StorySection = ({
  onSignUpClick,
  signUpHref = '#signup',
}) => {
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

  const buttonClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.45)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const buttonContent = (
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
      <Lock className="relative z-10 w-3.5 h-3.5 stroke-[2.2]" />
      <span className="relative z-10">Sign Up for Free</span>
    </>
  );

  return (
    <section
      id="about"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-16 sm:py-20 lg:py-28 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute -top-24 right-[12%] w-[460px] h-[520px] -rotate-24 bg-gradient-to-b from-[#ff7a1a]/14 via-[#ff6a00]/5 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute -top-16 right-[28%] w-[260px] h-[440px] -rotate-24 bg-gradient-to-b from-[#ff8838]/10 via-transparent to-transparent blur-2xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <SparkleMark />

            <div className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300">
              SMM Panel Services Provider
            </div>

            <h2 className="geist-mono text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight text-zinc-900 dark:text-white leading-snug mb-5 transition-colors duration-300">
              The Story Behind{' '}
              <span className="text-[#F88841]">Inforisen</span>
            </h2>

            <div className="geist space-y-4 text-xs sm:text-[13px] md:text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-300/90 max-w-lg mb-7 sm:mb-8 transition-colors duration-300">
              <p>
                Inforisen started in 2020 after our founder experienced overpriced
                panels, frequent scams, slow delivery, and poor refunds firsthand.
                So we built what the market was missing.
              </p>

              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders
                across 20+ countries, including the USA, UK, India, Thailand,
                Philippines, and Nigeria. We never ask for your password or bank
                details. Our Trade License is publicly listed, and every
                transaction runs through verified payment gateways.
              </p>

              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>

            {onSignUpClick ? (
              <button
                type="button"
                onClick={onSignUpClick}
                className={buttonClasses}
              >
                {buttonContent}
              </button>
            ) : (
              <a href={signUpHref} className={buttonClasses}>
                {buttonContent}
              </a>
            )}
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[490px] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#ff6a00]/12 dark:bg-[#ff6a00]/16 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 opacity-20 dark:opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(248,136,65,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,136,65,0.22) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                  maskImage:
                    'radial-gradient(circle at center, black 42%, transparent 74%)',
                  WebkitMaskImage:
                    'radial-gradient(circle at center, black 42%, transparent 74%)',
                }}
              />
              <img
                src={bitcoinGraphic}
                alt="Inforisen crypto and global payments"
                className="relative z-10 w-full h-auto object-contain select-none transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;