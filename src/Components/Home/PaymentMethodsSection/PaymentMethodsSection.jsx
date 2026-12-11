import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

const PAYMENT_ORBITS = [
  {
    id: 'outer-orbit',
    rx: 465,
    ry: 138,
    duration: 44,
    direction: 'normal',
    nodes: [
      {
        id: 'visa',
        name: 'Visa',
        category: 'International Card',
        processing: 'Instant • 0% Extra Fee',
        minDeposit: '$5.00',
        logo: 'https://1000logos.net/wp-content/uploads/2017/06/VISA-Logo-2006.png',
      },
      {
        id: 'unionpay',
        name: 'UnionPay',
        category: 'Global Card Network',
        processing: 'Instant • Verified',
        minDeposit: '$5.00',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtD7rYCSp60hbcykSAIzqkbd5ADCG_bbX61jEXZiIp1w&s=10',
      },
      {
        id: 'upay',
        name: 'Upay',
        category: 'BD Mobile Banking',
        processing: 'Auto Instant Deposit',
        minDeposit: '$1.00',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Upay_logo.svg/1920px-Upay_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
      },
    ],
    dotsAngleDeg: [60, 180, 300],
  },
  {
    id: 'middle-orbit',
    rx: 345,
    ry: 102,
    duration: 32,
    direction: 'reverse',
    nodes: [
      {
        id: 'bkash',
        name: 'bKash',
        category: 'BD Mobile Banking',
        processing: 'Auto Instant • 24/7',
        minDeposit: '$1.00',
        logo: 'https://1000logos.net/wp-content/uploads/2021/02/Bkash-logo-500x333.png',
      },
      {
        id: 'nagad',
        name: 'Nagad',
        category: 'BD Mobile Banking',
        processing: 'Auto Instant • 24/7',
        minDeposit: '$1.00',
        logo: 'https://static.vecteezy.com/system/resources/previews/068/764/276/non_2x/nagan-logo-mobile-banking-app-icon-transparent-background-free-png.png',
      },
    ],
    dotsAngleDeg: [90, 270],
  },
  {
    id: 'inner-orbit',
    rx: 225,
    ry: 68,
    duration: 24,
    direction: 'normal',
    nodes: [
      {
        id: 'amex',
        name: 'American Express',
        category: 'International Card',
        processing: 'Instant • EPS Verified',
        minDeposit: '$5.00',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVO2LO5Eo-bpfsJ96os9ho9XKU59FCHwthhOjwM47ozA&s=10',
      },
      {
        id: 'mastercard',
        name: 'Mastercard',
        category: 'International Card',
        processing: 'Instant • 3D Secure',
        minDeposit: '$5.00',
        logo: 'https://1000logos.net/wp-content/uploads/2024/07/Mastercard-credit-card-Logo-500x281.png',
      },
      {
        id: 'dbbl',
        name: 'DBBL Nexus / Rocket',
        category: 'Local Bank & MFS',
        processing: 'Auto Instant • 24/7',
        minDeposit: '$1.00',
        logo: 'https://i.pinimg.com/474x/4c/45/0a/4c450ade83f30dc448a93f6748a8e41f.jpg',
      },
    ],
    dotsAngleDeg: [60, 180, 300],
  },
];

const CENTER_GATEWAY_NODE = {
  id: 'inforisen-hub',
  name: 'Inforisen Gateway Hub',
  subtitle: 'Pay Station & EPS Verified',
  x: 500,
  y: 235,
  logo: 'https://inforisen.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.14facbee.png&w=256&q=75',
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

const SolarPaymentSystem = ({ orbits, centerGateway, isDark }) => {
  const cx = 500;
  const cy = 235;
  const [elapsedSec, setElapsedSec] = useState(0);
  const [hoveredNodeId, setHoveredNodeId] = useState(null);
  const [pinnedNodeId, setPinnedNodeId] = useState(null);

  const activeNodeId = hoveredNodeId || pinnedNodeId;

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!hoveredNodeId) {
        setElapsedSec((prev) => prev + dt);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hoveredNodeId]);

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

  const computedNodes = [];
  orbits.forEach((orbit) => {
    const count = orbit.nodes.length;
    orbit.nodes.forEach((node, idx) => {
      const autoAngle =
        typeof node.angleDeg === 'number' &&
        orbit.nodes.filter((n) => n.angleDeg === node.angleDeg).length === 1
          ? node.angleDeg
          : (360 / count) * idx + 20;

      const pos = getPosition(
        orbit.rx,
        orbit.ry,
        autoAngle,
        orbit.duration,
        orbit.direction
      );

      computedNodes.push({
        ...node,
        orbitId: orbit.id,
        x: pos.x,
        y: pos.y,
      });
    });
  });

  const activeNode =
    computedNodes.find((item) => item.id === activeNodeId) || null;

  const buildBeamPath = (fromX, fromY, toX, toY) => {
    const midX = (fromX + toX) / 2;
    const midY = (fromY + toY) / 2 - 36;
    return `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`;
  };

  return (
    <div
      className="relative w-full max-w-[1080px] mx-auto mt-6 sm:mt-8 select-none"
      onClick={() => setPinnedNodeId(null)}
    >
      <style>{`
        @keyframes energyFlow {
          to {
            stroke-dashoffset: -36;
          }
        }
        @keyframes hubPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.65;
          }
          50% {
            transform: scale(1.18);
            opacity: 0.18;
          }
        }
        .animate-energy-beam {
          animation: energyFlow 0.9s linear infinite;
        }
        .animate-hub-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: hubPulse 2.6s ease-in-out infinite;
        }
      `}</style>

      {activeNode && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            left: `${Math.min(Math.max((activeNode.x / 1000) * 100, 18), 82)}%`,
            top: `${Math.max((activeNode.y / 430) * 100 - 16, 2)}%`,
          }}
          className="absolute z-30 -translate-x-1/2 -translate-y-full pointer-events-auto transition-all duration-150"
        >
          <div className="geist min-w-[205px] sm:min-w-[230px] rounded-xl px-3.5 py-2.5 bg-white/95 dark:bg-[#12100e]/95 backdrop-blur-md border border-orange-500/45 shadow-[0_14px_34px_rgba(245,102,20,0.28)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.85)] text-left">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs sm:text-[13px] font-semibold text-zinc-900 dark:text-white">
                {activeNode.name}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Connected
              </span>
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-300">
              {activeNode.category}
            </p>
            <div className="mt-1.5 pt-1.5 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>{activeNode.processing}</span>
              <span className="font-semibold text-[#e05204] dark:text-[#F88841]">
                Min {activeNode.minDeposit}
              </span>
            </div>
          </div>
          <div className="w-2.5 h-2.5 rotate-45 mx-auto -mt-1.5 bg-white dark:bg-[#12100e] border-r border-b border-orange-500/45" />
        </div>
      )}

      <svg
        viewBox="0 0 1000 430"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Animated payment methods solar system"
      >
        <defs>
          <radialGradient id="solarCoreGlowDark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F88841" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#E05204" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="solarCoreGlowLight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#F88841" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F4F4F5" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orbitDiscDark" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#26180E" stopOpacity="0.86" />
            <stop offset="72%" stopColor="#140D09" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#090706" stopOpacity="0.2" />
          </radialGradient>

          <radialGradient id="orbitDiscLight" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFE8D4" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#FFD8B8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFEFE2" stopOpacity="0.28" />
          </radialGradient>

          <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7A1A" />
            <stop offset="50%" stopColor="#FFD2A6" />
            <stop offset="100%" stopColor="#E05204" />
          </linearGradient>

          <filter id="nodeShadowDark" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="7"
              floodColor="#FFFFFF"
              floodOpacity="0.55"
            />
          </filter>

          <filter id="nodeShadowLight" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="8"
              floodColor="#E05204"
              floodOpacity="0.26"
            />
          </filter>

          <filter id="activeNodeHalo" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="11"
              floodColor="#FF6A00"
              floodOpacity="0.85"
            />
          </filter>

          <clipPath id="nodeLogoClip">
            <circle cx="0" cy="0" r="31" />
          </clipPath>

          <clipPath id="centerLogoClip">
            <circle cx="0" cy="0" r="36" />
          </clipPath>
        </defs>

        <ellipse
          cx={cx}
          cy={cy}
          rx="490"
          ry="158"
          fill={isDark ? 'url(#solarCoreGlowDark)' : 'url(#solarCoreGlowLight)'}
        />

        {[...orbits].reverse().map((orbit) => {
          const isOrbitHighlighted = activeNode?.orbitId === orbit.id;

          return (
            <g key={orbit.id}>
              <ellipse
                cx={cx}
                cy={cy}
                rx={orbit.rx}
                ry={orbit.ry}
                fill={isDark ? 'url(#orbitDiscDark)' : 'url(#orbitDiscLight)'}
              />
              <ellipse
                cx={cx}
                cy={cy}
                rx={orbit.rx}
                ry={orbit.ry}
                fill="none"
                stroke={isDark ? '#F88841' : '#E05204'}
                strokeOpacity={
                  isOrbitHighlighted ? (isDark ? 0.85 : 0.9) : isDark ? 0.34 : 0.52
                }
                strokeWidth={isOrbitHighlighted ? '2' : '1.4'}
              />
              <ellipse
                cx={cx}
                cy={cy}
                rx={orbit.rx}
                ry={orbit.ry}
                fill="none"
                stroke={isDark ? '#FFD8BE' : '#FF7A1A'}
                strokeOpacity={isDark ? 0.25 : 0.45}
                strokeWidth="1"
                strokeDasharray="4 10"
              />
            </g>
          );
        })}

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
              <g key={`${orbit.id}-dot-${idx}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  fill={isDark ? '#F88841' : '#E05204'}
                  opacity="0.28"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="3.6"
                  fill={isDark ? '#FFFFFF' : '#E05204'}
                />
              </g>
            );
          })
        )}

        {activeNode && (
          <g className="pointer-events-none">
            <path
              d={buildBeamPath(
                activeNode.x,
                activeNode.y,
                centerGateway.x,
                centerGateway.y
              )}
              fill="none"
              stroke="#FF6A00"
              strokeOpacity="0.28"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={buildBeamPath(
                activeNode.x,
                activeNode.y,
                centerGateway.x,
                centerGateway.y
              )}
              fill="none"
              stroke="url(#beamGradient)"
              strokeWidth="2.6"
              strokeDasharray="8 10"
              strokeLinecap="round"
              className="animate-energy-beam"
            />
            <circle
              cx={activeNode.x}
              cy={activeNode.y}
              r="45"
              fill="none"
              stroke="#FF7A1A"
              strokeWidth="1.8"
              strokeDasharray="5 5"
              opacity="0.85"
            />
          </g>
        )}

        <g
          transform={`translate(${centerGateway.x}, ${centerGateway.y})`}
          className="cursor-pointer"
        >
          <circle
            cx="0"
            cy="0"
            r="48"
            fill="none"
            stroke="#FF7A1A"
            strokeWidth="1.8"
            className="animate-hub-pulse"
          />
          <circle
            cx="0"
            cy="0"
            r="41"
            fill={isDark ? '#0F0D0C' : '#FFFFFF'}
            stroke="#FF7A1A"
            strokeWidth={activeNode ? '2.5' : '1.8'}
            filter={
              activeNode
                ? 'url(#activeNodeHalo)'
                : isDark
                  ? 'url(#nodeShadowDark)'
                  : 'url(#nodeShadowLight)'
            }
          />
          <g clipPath="url(#centerLogoClip)">
            <image
              href={centerGateway.logo}
              x="-29"
              y="-29"
              width="58"
              height="58"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {computedNodes.map((node) => {
          const isSelected = node.id === activeNodeId;

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y}) scale(${
                isSelected ? 1.12 : 1
              })`}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={(e) => {
                e.stopPropagation();
                setPinnedNodeId((prev) => (prev === node.id ? null : node.id));
              }}
              className="cursor-pointer transition-transform duration-200"
            >
              <circle
                cx="0"
                cy="0"
                r="38"
                fill="#FFFFFF"
                stroke={
                  isSelected
                    ? '#FF6A00'
                    : isDark
                      ? 'rgba(248,136,65,0.45)'
                      : 'rgba(224,82,4,0.45)'
                }
                strokeWidth={isSelected ? '2.5' : '1.5'}
                filter={
                  isSelected
                    ? 'url(#activeNodeHalo)'
                    : isDark
                      ? 'url(#nodeShadowDark)'
                      : 'url(#nodeShadowLight)'
                }
              />
              <g clipPath="url(#nodeLogoClip)">
                <image
                  href={node.logo}
                  x="-28"
                  y="-22"
                  width="56"
                  height="44"
                  preserveAspectRatio="xMidYMid meet"
                />
              </g>
            </g>
          );
        })}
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
      className="relative  bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16 overflow-hidden transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute top-14 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#ff6a00]/10 blur-[125px]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 ">
        <div className="flex flex-col items-center text-center ">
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
          isDark={isDark}
        />
      </div>
    </section>
  );
};

export default PaymentMethodsSection;