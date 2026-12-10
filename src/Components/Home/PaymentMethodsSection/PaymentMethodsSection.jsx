import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

const PAYMENT_ORBITS = [
  {
    id: 'outer-orbit',
    rx: 460,
    ry: 132,
    duration: 42,
    direction: 'normal',
    nodes: [
      {
        id: 'visa',
        name: 'Visa',
        angleDeg: 162,
        logo: 'https://1000logos.net/wp-content/uploads/2017/06/VISA-Logo-2006.png',
      },
      {
        id: 'unionpay',
        name: 'UnionPay',
        angleDeg: 90,
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtD7rYCSp60hbcykSAIzqkbd5ADCG_bbX61jEXZiIp1w&s=10',
      },
      {
        id: 'upay',
        name: 'Upay',
        angleDeg: 18,
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Upay_logo.svg/1920px-Upay_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
      },
    ],
    dotsAngleDeg: [126, 54],
  },
  {
    id: 'middle-orbit',
    rx: 345,
    ry: 98,
    duration: 30,
    direction: 'reverse',
    nodes: [
      {
        id: 'bkash',
        name: 'bKash',
        angleDeg: 152,
        logo: 'https://1000logos.net/wp-content/uploads/2021/02/Bkash-logo-500x333.png',
      },
      {
        id: 'nagad',
        name: 'Nagad',
        angleDeg: 28,
        logo: 'https://static.vecteezy.com/system/resources/previews/068/764/276/non_2x/nagan-logo-mobile-banking-app-icon-transparent-background-free-png.png',
      },
    ],
    dotsAngleDeg: [90],
  },
  {
    id: 'inner-orbit',
    rx: 235,
    ry: 66,
    duration: 22,
    direction: 'normal',
    nodes: [
      {
        id: 'amex',
        name: 'American Express',
        angleDeg: 160,
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVO2LO5Eo-bpfsJ96os9ho9XKU59FCHwthhOjwM47ozA&s=10',
      },
      {
        id: 'mastercard',
        name: 'Mastercard',
        angleDeg: 20,
        logo: 'https://1000logos.net/wp-content/uploads/2024/07/Mastercard-credit-card-Logo-500x281.png',
      },
      {
        id: 'dbbl',
        name: 'DBBL',
        angleDeg: 20,
        logo: 'https://i.pinimg.com/474x/4c/45/0a/4c450ade83f30dc448a93f6748a8e41f.jpg',
      },
    ],
    dotsAngleDeg: [115, 65],
  },
];

const CENTER_GATEWAY_NODE = {
  id: 'eps-paystation',
  name: 'Payment Gateway',
  x: 500,
  y: 232,
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/120px-No_image_available.svg.png',
};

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

const SolarPaymentSystem = ({ orbits, centerGateway }) => {
  const cx = 500;
  const cy = 235;
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setElapsedSec((prev) => prev + dt);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const getPosition = (rx, ry, baseAngleDeg, duration, direction) => {
    const dirSign = direction === 'reverse' ? -1 : 1;
    const angularSpeed = (360 / duration) * dirSign;
    const currentDeg = baseAngleDeg + elapsedSec * angularSpeed;
    const rad = (currentDeg * Math.PI) / 180;
    return {
      x: cx + rx * Math.cos(rad),
      y: cy + ry * Math.sin(rad),
    };
  };

  return (
    <div className="relative w-full max-w-[1060px] mx-auto mt-4 sm:mt-6 select-none">
      <svg
        viewBox="0 0 1000 410"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Animated payment methods solar system"
      >
        <defs>
          <radialGradient id="solarCoreGlowDark" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#F88841" stopOpacity="0.28" />
            <stop offset="52%" stopColor="#E05204" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="solarCoreGlowLight" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#F88841" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#FF7A1A" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#FAFAFA" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orbitDiscDark" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#1E140D" stopOpacity="0.82" />
            <stop offset="70%" stopColor="#120C08" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#080605" stopOpacity="0.12" />
          </radialGradient>

          <radialGradient id="orbitDiscLight" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF3E8" stopOpacity="0.92" />
            <stop offset="75%" stopColor="#FFEDD9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </radialGradient>

          <filter id="nodeWhiteGlow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse
          cx={cx}
          cy={cy}
          rx="475"
          ry="150"
          className="fill-[url(#solarCoreGlowLight)] dark:fill-[url(#solarCoreGlowDark)] transition-colors duration-300"
        />

        {[...orbits].reverse().map((orbit) => (
          <g key={orbit.id}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={orbit.rx}
              ry={orbit.ry}
              className="fill-[url(#orbitDiscLight)] dark:fill-[url(#orbitDiscDark)] transition-colors duration-300"
            />
            <ellipse
              cx={cx}
              cy={cy}
              rx={orbit.rx}
              ry={orbit.ry}
              fill="none"
              stroke="#F88841"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {orbits.map((orbit) =>
          (orbit.dotsAngleDeg || []).map((dotDeg, idx) => {
            const pt = getPosition(
              orbit.rx,
              orbit.ry,
              dotDeg,
              orbit.duration,
              orbit.direction
            );
            return (
              <circle
                key={`${orbit.id}-dot-${idx}`}
                cx={pt.x}
                cy={pt.y}
                r="4.2"
                fill="#FFFFFF"
                filter="url(#dotGlow)"
              />
            );
          })
        )}

        <g transform={`translate(${centerGateway.x}, ${centerGateway.y})`}>
          <circle
            cx="0"
            cy="0"
            r="34"
            fill="#FFFFFF"
            filter="url(#nodeWhiteGlow)"
          />
          <circle
            cx="0"
            cy="0"
            r="32"
            fill="#FFFFFF"
            stroke="#F88841"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <image
            href={centerGateway.logo}
            x="-21"
            y="-14"
            width="42"
            height="28"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        {orbits.map((orbit) =>
          orbit.nodes.map((node) => {
            const pt = getPosition(
              orbit.rx,
              orbit.ry,
              node.angleDeg,
              orbit.duration,
              orbit.direction
            );

            return (
              <g
                key={node.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                className="transition-opacity duration-200 hover:opacity-95"
              >
                <circle
                  cx="0"
                  cy="0"
                  r="33"
                  fill="#FFFFFF"
                  filter="url(#nodeWhiteGlow)"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="31"
                  fill="#FFFFFF"
                  stroke="#F88841"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <image
                  href={node.logo}
                  x="-20"
                  y="-14"
                  width="40"
                  height="28"
                  preserveAspectRatio="xMidYMid meet"
                />
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
};

const PaymentMethodsSection = ({
  orbits = PAYMENT_ORBITS,
  centerGateway = CENTER_GATEWAY_NODE,
  onCreateAccountClick,
  createAccountHref = '#signup',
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

  const ctaClasses =
    'group relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg geist text-xs sm:text-[13px] font-medium text-white bg-gradient-to-b from-[#ff8333] via-[#f56614] to-[#e05204] border border-[#ffd8be]/80 shadow-[inset_0_0_14px_rgba(255,235,220,0.85),0_8px_28px_rgba(245,102,20,0.48)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] cursor-pointer select-none';

  const ctaInner = (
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
      <span className="relative z-10">Create An Account</span>
      <ArrowUpRight className="relative z-10 w-3.5 h-3.5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );

  return (
    <section
      id="payment-methods"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white pt-16 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-14 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#ff6a00]/10 blur-[125px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <SparkleHeaderMark />

          <div className="geist inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#e05204] dark:text-[#F88841] bg-orange-500/10 border border-orange-500/30 mb-4 transition-colors duration-300">
            Payment Methods
          </div>

          <h2 className="geist-mono text-xl sm:text-3xl md:text-[32px] font-medium tracking-tight leading-snug mb-3 transition-colors duration-300">
            <span className="text-[#F88841]">
              10+ Payment Methods Available
            </span>
            <span className="block text-zinc-900 dark:text-white mt-0.5">
              For International User and Local Users
            </span>
          </h2>

          <p className="geist text-[11px] sm:text-xs md:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 max-w-xl mb-6 sm:mb-7 transition-colors duration-300">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney,
            MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is
            verified through Pay Station and EPS gateways.
          </p>

          <div>
            {onCreateAccountClick ? (
              <button
                type="button"
                onClick={onCreateAccountClick}
                className={ctaClasses}
              >
                {ctaInner}
              </button>
            ) : (
              <a href={createAccountHref} className={ctaClasses}>
                {ctaInner}
              </a>
            )}
          </div>
        </div>

        <SolarPaymentSystem
          orbits={orbits}
          centerGateway={centerGateway}
        />
      </div>
    </section>
  );
};

export default PaymentMethodsSection;