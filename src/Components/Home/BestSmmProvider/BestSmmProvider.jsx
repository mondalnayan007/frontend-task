import React from 'react';

const countryData = [
  {
    id: 'usa',
    title: 'Best SMM Panel in the USA',
    description:
      'YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.',
    side: 'left',
  },
  {
    id: 'india',
    title: 'Best SMM Panel in India',
    description:
      'Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India’s fast-growing creator and business market.',
    side: 'right',
  },
  {
    id: 'bangladesh',
    title: 'Best SMM Panel in Bangladesh',
    description:
      'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.',
    side: 'left',
  },
  {
    id: 'uk',
    title: 'Best SMM Panel in the UK',
    description:
      'Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.',
    side: 'right',
  },
];


const USAFlag = () => (
  <img className='h-[40%] w-[20%]' src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" alt="" />
);

const IndiaFlag = () => (
   <img className='h-[40%] w-[20%]' src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/250px-Flag_of_India.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt="" />
);

const BangladeshFlag = () => (
   <img className='h-[40%] w-[20%]' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Flag_of_Bangladesh.svg/250px-Flag_of_Bangladesh.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail" alt="" />
);

const UKFlag = () => (
  <img className='h-[40%] w-[20%]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZfg88yf-7dtde-fvssPPmyfu0_a_YvlhCXXyR2OOuuaVwPEftms_SATYH3Bg&s=10" alt="" />
);

export default function BestSmmProviderSection() {
  return (
    <section
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-500 font-['Plus_Jakarta_Sans',sans-serif] bg-[#FAF7F5] dark:bg-[#0D0B0A]"
    >
      {/* Light Mode Background Image (best-ssm-bg.png) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100 dark:opacity-0 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundImage: "url('/best-ssm-bg.png')" }}
      />

      {/* Dark Mode Exact Ambient Radial Glows matching reference image */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 0% 42%, rgba(163, 73, 24, 0.34) 0%, rgba(13, 11, 10, 0) 48%), radial-gradient(circle at 100% 62%, rgba(163, 73, 24, 0.32) 0%, rgba(13, 11, 10, 0) 48%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Header Section */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          {/* 4-Star Decorative Sparkle Row */}
          <div className="flex items-center gap-2 mb-3 text-neutral-800 dark:text-white">
            <span className="text-[8px] opacity-70">✦</span>
            <span className="text-[11px] opacity-90">✦</span>
            <span className="text-[17px] leading-none">✦</span>
            <span className="text-[11px] opacity-90">✦</span>
            <span className="text-[8px] opacity-70">✦</span>
          </div>

          {/* Pill Badge */}
          <div className="px-4 py-1.5 rounded-md border border-[#E57C35]/40 bg-[#E57C35]/10 dark:bg-[#1E1510]/90 mb-4">
            <span className="text-xs sm:text-[13px] font-medium tracking-wide text-[#D96B27] dark:text-[#F37B35]">
              SMM Panel Provider
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-4xl md:text-[40px] font-bold tracking-tight text-neutral-900 dark:text-white leading-tight">
            Best SMM Panel Provider{' '}
            <span className="text-[#E86F2C] dark:text-[#F5793B]">By Countries</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-3.5 max-w-xl text-xs sm:text-sm text-neutral-600 dark:text-[#B3B0AD] leading-relaxed">
            The best SMM panel provider by country varies based on specific needs and preferences,
            <br className="hidden sm:block" /> but several stand out in key regions
          </p>
        </div>

        {/* Center Timeline & Cards Container */}
        <div className="relative">
          {/* Vertical Spine Line (Desktop Center / Mobile Left) */}
          <div
            className="hidden md:block absolute left-1/2 top-16 bottom-16 w-[2px] -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, #F5793B 0%, #C8C18E 45%, #F5793B 100%)',
            }}
          />

          {/* Mobile Vertical Line */}
          <div
            className="md:hidden absolute left-4 top-8 bottom-8 w-[2px]"
            style={{
              background:
                'linear-gradient(180deg, #F5793B 0%, #C8C18E 50%, #F5793B 100%)',
            }}
          />

          <div className="space-y-12 md:space-y-6">
            {countryData.map((item, index) => {
              const isLeft = item.side === 'left';

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  } ${index !== 0 ? 'md:-mt-8' : ''}`}
                >
                  {/* Mobile Timeline Dot */}
                  <div className="md:hidden absolute left-4 top-8 w-3.5 h-3.5 rounded-full bg-[#F5793B] -translate-x-1/2 ring-4 ring-[#F5793B]/20 z-20" />

                  {/* Desktop Center Node + Dotted Arrow Connector */}
                  <div
                    className={`hidden md:flex items-center absolute left-1/2 -translate-x-1/2 z-20 ${
                      isLeft ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Orange Circle Node */}
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F5793B] shadow-[0_0_12px_rgba(245,121,59,0.85)]" />

                    {/* Dotted Connector Line + Tiny Triangle Arrow */}
                    <div
                      className={`flex items-center ${
                        isLeft ? 'mr-0.5 flex-row-reverse' : 'ml-0.5 flex-row'
                      }`}
                    >
                      <div className="w-12 border-t border-dotted border-[#D4B872] dark:border-[#C5B378]" />
                      <span
                        className={`w-0 h-0 border-y-[3.5px] border-y-transparent ${
                          isLeft
                            ? 'border-r-[5px] border-r-[#D4B872] dark:border-r-[#C5B378]'
                            : 'border-l-[5px] border-l-[#D4B872] dark:border-l-[#C5B378]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Card + Outer L-Bracket Frame Wrapper */}
                  <div
                    className={`relative w-full pl-10 md:pl-0 md:w-[calc(50%-62px)] ${
                      isLeft ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    {/* Outer Fading Gradient C-Bracket Frame (Exact match to reference) */}
                    <div
                      className={`hidden md:block absolute -top-3 -bottom-3 w-[140px] pointer-events-none ${
                        isLeft
                          ? 'right-0 rounded-r-2xl border-t-2 border-r-2 border-b-2 border-[#C7B37A]/80 dark:border-[#C7B37A]/75'
                          : 'left-0 rounded-l-2xl border-t-2 border-l-2 border-b-2 border-[#C7B37A]/80 dark:border-[#C7B37A]/75'
                      }`}
                      style={{
                        WebkitMaskImage: isLeft
                          ? 'linear-gradient(to left, black 35%, transparent 100%)'
                          : 'linear-gradient(to right, black 35%, transparent 100%)',
                        maskImage: isLeft
                          ? 'linear-gradient(to left, black 35%, transparent 100%)'
                          : 'linear-gradient(to right, black 35%, transparent 100%)',
                      }}
                    />

                    {/* Main Country Card */}
                    <div
                      className={`relative z-10 p-6 sm:p-8 backdrop-blur-md transition-all duration-300
                        bg-white/80 dark:bg-[#141211]/95
                        border border-[#E59A54]/45 dark:border-[#8C5B32]/55
                        shadow-[0_10px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_12px_35px_rgba(0,0,0,0.45)]
                        ${
                          isLeft
                            ? 'rounded-xl md:rounded-r-xl md:rounded-l-none'
                            : 'rounded-xl md:rounded-l-xl md:rounded-r-none'
                        }`}
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-[#E26A28] dark:text-[#F5793B] mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-[1.65] text-neutral-700 dark:text-[#C9C6C3]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

     
        <div className="mt-16 md:mt-24 flex justify-center">
          <div className="w-full max-w-3xl rounded-xl px-6 py-7 sm:px-8 sm:py-8 text-center backdrop-blur-md transition-colors duration-300 bg-white/80 dark:bg-[#171311]/90 border border-[#E59A54]/30 dark:border-white/[0.06] shadow-sm">
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-700 dark:text-[#D5D2CF] mb-6">
              These providers excel in their respective countries by offering tailored solutions,
              understanding local dynamics, and delivering results that meet the unique needs of
              businesses and individuals in the{' '}
              <span className="font-semibold text-[#E26A28] dark:text-[#F5793B]">
                UK, USA, India, and Bangladesh.
              </span>
            </p>

            {/* Flags Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <USAFlag />
              <IndiaFlag />
              <BangladeshFlag />
              <UKFlag />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}