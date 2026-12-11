import React, { useState, useEffect } from 'react';
import inforisenBrandImg from '../../../assets/Inforisen.png';

// Replace these demo imports with your actual social icon files from ../../../assets/social/
import facebookSocialImg from '../../../assets/facebook.png';
import instagramSocialImg from '../../../assets/instagram.png';
import linkedinSocialImg from '../../../assets/linkedin.png';
import xSocialImg from '../../../assets/X.png';
import tiktokSocialImg from '../../../assets/tiktok.png';
import telegramSocialImg from '../../../assets/telegram.png';

const SOCIAL_LINKS = [
  { id: 'facebook', name: 'Facebook', href: '#facebook', icon: facebookSocialImg },
  { id: 'instagram', name: 'Instagram', href: '#instagram', icon: instagramSocialImg },
  { id: 'linkedin', name: 'LinkedIn', href: '#linkedin', icon: linkedinSocialImg },
  { id: 'x', name: 'X (Twitter)', href: '#x', icon: xSocialImg },
  { id: 'tiktok', name: 'TikTok', href: '#tiktok', icon: tiktokSocialImg },
  { id: 'telegram', name: 'Telegram', href: '#telegram', icon: telegramSocialImg },
];

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Sign Up', href: '#signup' },
];

const HELP_LINKS = [
  { label: 'API', href: '#api' },
  { label: 'Payment Method', href: '#payment-method' },
  { label: 'Blog', href: '#blogs' },
  { label: 'Tutorial Video', href: '#tutorial-video' },
];

const OUR_SERVICES_LINKS = [
  { label: 'Facebook SMM Panel', href: '#service-facebook' },
  { label: 'Youtube SMM Channel', href: '#service-youtube' },
  { label: 'TikTok SMM Channel', href: '#service-tiktok' },
  { label: 'X(Twitter) SMM Channel', href: '#service-x' },
  { label: 'Telegram SMM Channel', href: '#service-telegram' },
  { label: 'Spotify SMM Channel', href: '#service-spotify' },
];

const SERVICE_AREA_LINKS = [
  { label: 'SMM Panel BD', href: '#area-bd' },
  { label: 'SMM Panel UK', href: '#area-uk' },
  { label: 'SMM Panel India', href: '#area-india' },
  { label: 'SMM Panel Indonesia', href: '#area-indonesia' },
  { label: 'SMM Panel Thailand', href: '#area-thailand' },
  { label: 'SMM Panel Pakistan', href: '#area-pakistan' },
];

const FooterSection = ({
  brandLogo = inforisenBrandImg,
  description = 'We are the World’s best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.',
  addressLines = ['Daffodil Smart City, Birulia, Savar,', 'Dhaka-1216, Bangladesh'],
  email = 'info@inforisen.com',
  socialLinks = SOCIAL_LINKS,
  quickLinks = QUICK_LINKS,
  helpLinks = HELP_LINKS,
  serviceLinks = OUR_SERVICES_LINKS,
  areaLinks = SERVICE_AREA_LINKS,
  copyrightText = '© Copyright 2026 inforisen | Made by Nayan with ❤️',
  privacyHref = '#privacy-policy',
  termsHref = '#terms-and-conditions',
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

  return (
    <footer
      id="footer"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white pt-14 sm:pt-16 pb-8 overflow-hidden border-t border-zinc-200/80 dark:border-white/[0.06] transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden dark:block absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[260px] rounded-full bg-[#e05204]/12 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-b from-orange-50/45 via-zinc-50 to-amber-50/40 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-7 pb-9 sm:pb-10 border-b border-orange-500/35 dark:border-[#c97e4a]/45 transition-colors duration-300">
          <div className="max-w-sm text-left">
            <a href="#home" className="inline-flex items-center mb-3.5 select-none">
              {brandLogo ? (
                <img
                  src={brandLogo}
                  alt="Inforisen"
                  className="h-8 sm:h-9 md:h-10 w-auto object-contain dark:brightness-100 brightness-50 contrast-150 transition-all duration-300"
                />
              ) : (
                <span className="geist-mono text-2xl sm:text-3xl font-semibold tracking-wider text-[#F88841]">
                  Inforisen
                </span>
              )}
            </a>

            <p className="geist text-xs leading-[1.65] text-zinc-600 dark:text-zinc-300/80 transition-colors duration-300">
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <span className="geist text-xs font-medium text-[#e05204] dark:text-[#F88841] mb-3 transition-colors duration-300">
              Follow Us On Social Media
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.name}
                  title={item.name}
                  className="group w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-white dark:bg-[#14110f] border border-orange-500/35 dark:border-[#c97e4a]/45 hover:border-[#F88841] flex items-center justify-center p-1.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5"
                >
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-full h-full object-contain rounded-[3px] select-none transition-transform duration-200 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 py-10 sm:py-12 text-left">
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-2.5 transition-colors duration-300">
                Address
              </h3>
              <p className="geist text-xs leading-[1.65] text-zinc-600 dark:text-zinc-300/85 transition-colors duration-300">
                {addressLines.map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    {idx < addressLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div>
              <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-2 transition-colors duration-300">
                Email
              </h3>
              <a
                href={`mailto:${email}`}
                className="geist text-xs text-zinc-600 dark:text-zinc-300/85 hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
              >
                {email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-3 transition-colors duration-300">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="geist text-xs text-zinc-600 dark:text-zinc-300/85 hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-3 transition-colors duration-300">
              Help
            </h3>
            <ul className="space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="geist text-xs text-zinc-600 dark:text-zinc-300/85 hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-3 transition-colors duration-300">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="geist text-xs text-zinc-600 dark:text-zinc-300/85 hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="geist text-xs sm:text-[13px] font-medium text-[#e05204] dark:text-[#F88841] mb-3 transition-colors duration-300">
              Service Area
            </h3>
            <ul className="space-y-2.5">
              {areaLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="geist text-xs text-zinc-600 dark:text-zinc-300/85 hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left transition-colors duration-300">
          <p className="geist text-[11px] text-zinc-500 dark:text-zinc-400/80 transition-colors duration-300">
            {copyrightText}
          </p>

          <div className="flex items-center gap-5 text-[11px] text-zinc-500 dark:text-zinc-400/80">
            <a
              href={privacyHref}
              className="geist hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href={termsHref}
              className="geist hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;