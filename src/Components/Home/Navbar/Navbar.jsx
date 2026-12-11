import React, { useState, useEffect } from 'react';
import { Lock, X } from 'lucide-react';

const ThemeToggleButton = ({ isDark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle Theme"
      className="relative w-[76px] h-[38px] rounded-full overflow-hidden cursor-pointer select-none focus:outline-none shadow-inner transition-all duration-500 border border-black/10 dark:border-white/15"
    >
      <svg
        viewBox="0 0 160 80"
        className="absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="desertSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5CA7B" />
            <stop offset="55%" stopColor="#F8D896" />
            <stop offset="100%" stopColor="#E69D45" />
          </linearGradient>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D1E" />
            <stop offset="60%" stopColor="#17203F" />
            <stop offset="100%" stopColor="#263159" />
          </linearGradient>
        </defs>

        <g
          className={`transition-opacity duration-500 ${
            isDark ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <rect width="160" height="80" fill="url(#desertSky)" />
          <circle cx="84" cy="24" r="34" fill="#FFF2CE" opacity="0.55" />
          <circle cx="84" cy="24" r="23" fill="#FFF8E3" opacity="0.85" />

          <path
            d="M78 14 Q84 19 88 13 Q85 21 93 19 Q85 22 83 25 Q82 19 78 14 Z"
            fill="#DC8B2E"
          />
          <path
            d="M66 23 Q71 26 74 22 Q72 28 78 27 Q72 29 70 31 Q69 27 66 23 Z"
            fill="#DC8B2E"
          />

          <path
            d="M0 46 Q25 32 54 44 T108 42 T160 40 L160 80 L0 80 Z"
            fill="#EFC16B"
          />
          <path
            d="M0 54 Q38 42 74 52 T160 46 L160 80 L0 80 Z"
            fill="#E5AB4B"
          />
          <path
            d="M0 63 Q48 56 96 63 T160 58 L160 80 L0 80 Z"
            fill="#DA9332"
          />

          <ellipse cx="52" cy="74" rx="19" ry="2.2" fill="#B86E1E" opacity="0.6" />
          <g transform="translate(36, 47) scale(0.95)" fill="#361E19">
            <path d="M26 8 C28 8 30 10 30 12 C30 13 29 14 27 14 L25 14 C24 17 23 19 21 19 L19 19 C17 15 14 13 11 13 C8 13 6 16 4 19 L3 27 L5 27 L6 21 L8 21 L8 27 L10 27 L10 21 L17 21 L19 27 L21 27 L20 21 L22 21 L24 27 L26 27 L23 19 C25 17 26 14 26 11 L28 11 C29 11 30 10 30 9 C30 8 28 8 26 8 Z" />
          </g>
        </g>

        <g
          className={`transition-opacity duration-500 ${
            isDark ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <rect width="160" height="80" fill="url(#nightSky)" />
          <circle cx="95" cy="18" r="1.4" fill="#FFF" opacity="0.9" />
          <circle cx="118" cy="28" r="1.1" fill="#FFF" opacity="0.75" />
          <circle cx="136" cy="15" r="1.6" fill="#FFF" opacity="0.95" />
          <circle cx="108" cy="12" r="1" fill="#FFF" opacity="0.65" />
          <circle cx="144" cy="34" r="1.2" fill="#FFF" opacity="0.8" />
          <circle cx="78" cy="24" r="1" fill="#FFF" opacity="0.6" />

          <path
            d="M0 52 Q35 40 75 50 T160 45 L160 80 L0 80 Z"
            fill="#1D274D"
          />
          <path
            d="M0 62 Q52 54 104 62 T160 56 L160 80 L0 80 Z"
            fill="#121936"
          />
        </g>
      </svg>

      <span
        className={`relative z-10 w-[30px] h-[30px] rounded-full bg-white shadow-md flex items-center justify-center transition-transform duration-500 ease-out ${
          isDark ? 'translate-x-[40px]' : 'translate-x-[4px]'
        }`}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]">
            <circle cx="12" cy="12" r="5.5" fill="#E5A220" />
            <g stroke="#E5A220" strokeWidth="2.1" strokeLinecap="round">
              <line x1="12" y1="2" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="22" />
              <line x1="2" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="22" y2="12" />
              <line x1="4.9" y1="4.9" x2="6.3" y2="6.3" />
              <line x1="17.7" y1="17.7" x2="19.1" y2="19.1" />
              <line x1="19.1" y1="4.9" x2="17.7" y2="6.3" />
              <line x1="6.3" y1="17.7" x2="4.9" y2="19.1" />
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]">
            <path
              d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"
              fill="#1E293B"
            />
            <circle cx="16.5" cy="6.5" r="1.1" fill="#1E293B" />
          </svg>
        )}
      </span>
    </button>
  );
};

const Navbar = () => {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Service', href: '#service' },
    { name: 'API', href: '#api' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Blog', href: '#blog' },
  ];

  const handleGoHome = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const homeEl = document.querySelector('#home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-40 w-full transition-colors duration-300 border-b ${
          isDark
            ? 'bg-[#0a0a0a] text-white border-white/10'
            : 'bg-white text-zinc-900 border-zinc-200'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden relative w-9 h-9 flex flex-col justify-center items-center gap-1.5 rounded-lg focus:outline-none cursor-pointer"
            >
              <span
                className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                  isDark ? 'bg-white' : 'bg-zinc-900'
                } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                  isDark ? 'bg-white' : 'bg-zinc-900'
                } ${menuOpen ? 'opacity-0 -translate-x-2' : 'opacity-100'}`}
              />
              <span
                className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${
                  isDark ? 'bg-white' : 'bg-zinc-900'
                } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </button>

            <a
              href="#home"
              onClick={handleGoHome}
              className="inter text-xl sm:text-2xl font-bold tracking-tight select-none text-zinc-900 dark:text-white hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200 cursor-pointer"
            >
              Inforisen
            </a>
          </div>

          <ul className="geist hidden lg:flex items-center gap-8 text-[14px] font-bold">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`transition-colors duration-200 font-bold ${
                    isDark
                      ? 'text-zinc-200 hover:text-[#F88841]'
                      : 'text-zinc-800 hover:text-[#e05204]'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#signup"
              className={`geist flex items-center gap-2 text-sm font-bold transition-colors duration-200 ${
                isDark
                  ? 'text-zinc-200 hover:text-[#F88841]'
                  : 'text-zinc-800 hover:text-[#e05204]'
              }`}
            >
              <Lock className="w-4 h-4 stroke-[2.2]" />
              <span>Sign Up</span>
            </a>

            <ThemeToggleButton
              isDark={isDark}
              onToggle={() => setIsDark(!isDark)}
            />
          </div>
        </div>
      </nav>

      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      />

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[80vw] transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col justify-between p-6 shadow-2xl ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          isDark
            ? 'bg-[#0f0f0f] text-white border-r border-white/10'
            : 'bg-white text-zinc-900 border-r border-zinc-200'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-current/10">
            <a
              href="#home"
              onClick={handleGoHome}
              className="inter text-xl font-bold tracking-tight text-zinc-900 dark:text-white hover:text-[#e05204] dark:hover:text-[#F88841] transition-colors duration-200"
            >
              Inforisen
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close Drawer"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isDark
                  ? 'hover:bg-white/10 text-zinc-300 hover:text-[#F88841]'
                  : 'hover:bg-zinc-100 text-zinc-600 hover:text-[#e05204]'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="geist mt-6 flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <li
                key={link.name}
                style={{ transitionDelay: `${index * 40}ms` }}
                className={`transform transition-all duration-300 ${
                  menuOpen
                    ? 'translate-x-0 opacity-100'
                    : '-translate-x-4 opacity-0'
                }`}
              >
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-base font-bold transition-colors duration-200 ${
                    isDark
                      ? 'text-zinc-200 hover:bg-white/10 hover:text-[#F88841]'
                      : 'text-zinc-800 hover:bg-zinc-100 hover:text-[#e05204]'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-current/10">
          <a
            href="#signup"
            onClick={() => setMenuOpen(false)}
            className={`geist w-full py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-colors duration-200 ${
              isDark
                ? 'bg-white text-black hover:bg-[#F88841] hover:text-white'
                : 'bg-zinc-900 text-white hover:bg-[#e05204]'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Sign Up</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Navbar;