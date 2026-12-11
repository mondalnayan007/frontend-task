import React, { useState, useEffect } from 'react';
import paymentBgImg from '../../../assets/payments/bg.png';
import paymentTileBgImg from '../../../assets/payments/bg.png';
import payStationLogo from '../../../assets/payments/pay.png';
import epsLogo from '../../../assets/payments/eps.png';

// Demo asset imports — replace with your actual payment method image paths from ../../../assets/
import visaImg from '../../../assets/payments/visa.png';
import mastercardImg from '../../../assets/payments/mastercard.png';
import amexImg from '../../../assets/payments/amex.png';
import unionpayImg from '../../../assets/payments/unionpay.png';
import bkashImg from '../../../assets/payments/bkash.png';
import nagadImg from '../../../assets/payments/nagad.png';
import rocketImg from '../../../assets/payments/rocket.png';
import upayImg from '../../../assets/payments/upay.png';
import okImg from '../../../assets/payments/ok.png';
import tapImg from '../../../assets/payments/tap.png';
import islamicWalletImg from '../../../assets/payments/islamic-wallet.png';
import cellfinImg from '../../../assets/payments/cellfin.png';
import mtbImg from '../../../assets/payments/mtb.png';
import citytouchImg from '../../../assets/payments/citytouch.png';
import dmoneyImg from '../../../assets/payments/dmoney.png';
import mcashImg from '../../../assets/payments/mcash.png';
// import bankTransferImg from '../../../assets/payments/bank-transfer.png';
import meghnaPayImg from '../../../assets/payments/meghna-pay.png';

const PAY_STATION_METHODS = [
  { id: 'ps-visa', name: 'VISA', image: visaImg },
  { id: 'ps-mastercard', name: 'Mastercard', image: mastercardImg },
  { id: 'ps-amex', name: 'American Express', image: amexImg },
  { id: 'ps-unionpay', name: 'UnionPay', image: unionpayImg },
  { id: 'ps-bkash', name: 'bKash', image: bkashImg },
  { id: 'ps-nagad', name: 'Nagad', image: nagadImg },
  { id: 'ps-rocket', name: 'Rocket', image: rocketImg },
  { id: 'ps-upay', name: 'Upay', image: upayImg },
  { id: 'ps-ok', name: 'OK Wallet', image: okImg },
  { id: 'ps-tap', name: 'Tap', image: tapImg },
  { id: 'ps-islamic-wallet', name: 'Islamic Wallet', image: islamicWalletImg },
  { id: 'ps-cellfin', name: 'CellFin', image: cellfinImg },
  { id: 'ps-mtb', name: 'MTB', image: mtbImg },
  { id: 'ps-citytouch', name: 'Citytouch', image: citytouchImg },
  { id: 'ps-dmoney', name: 'Dmoney', image: dmoneyImg },
  { id: 'ps-mcash', name: 'MCash', image: mcashImg },
];

const EPS_METHODS = [
  { id: 'eps-visa', name: 'VISA', image: visaImg },
  { id: 'eps-mastercard', name: 'Mastercard', image: mastercardImg },
  { id: 'eps-amex', name: 'American Express', image: amexImg },
  // { id: 'eps-bank', name: 'Bank Transfer', image: bankTransferImg },
  { id: 'eps-unionpay', name: 'UnionPay', image: unionpayImg },
  { id: 'eps-rocket', name: 'Rocket', image: rocketImg },
  { id: 'eps-ok', name: 'OK Wallet', image: okImg },
  { id: 'eps-bkash', name: 'bKash', image: bkashImg },
  { id: 'eps-tap', name: 'Tap', image: tapImg },
  { id: 'eps-meghnapay', name: 'Meghna Pay', image: meghnaPayImg },
  { id: 'eps-nagad', name: 'Nagad', image: nagadImg },
  { id: 'eps-mcash', name: 'MCash', image: mcashImg },
  { id: 'eps-upay', name: 'Upay', image: upayImg },
  { id: 'eps-cellfin', name: 'CellFin', image: cellfinImg },
];

const MethodTile = ({ method, tileBg }) => {
  return (
    <div
      title={method.name}
      className="group relative h-14 sm:h-[62px] rounded-lg px-3 py-2 flex items-center justify-center bg-zinc-900/90 dark:bg-[#090706]/90 border border-orange-500/35 dark:border-[#b97343]/40 hover:border-[#e05204] dark:hover:border-[#F88841] shadow-[0_8px_22px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.7)] transition-all duration-300 select-none overflow-hidden"
    >
      {tileBg && (
        <img
          src={tileBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-80 dark:opacity-95 transition-opacity duration-300"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35"
      />

      {method.image ? (
        <img
          src={method.image}
          alt={method.name}
          className="relative z-10 max-h-8 sm:max-h-9 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="relative z-10 geist text-[11px] font-medium text-white truncate">
          {method.name}
        </span>
      )}
    </div>
  );
};

const GatewayBlock = ({
  prefixLabel,
  logoSrc,
  logoAlt,
  logoClassName,
  methods,
  gridClassName,
  tileBg,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2.5 pl-2 sm:pl-3 mb-2.5">
        <span className="geist text-xs sm:text-[13px] font-medium text-zinc-800 dark:text-white transition-colors duration-300">
          {prefixLabel}
        </span>
        {logoSrc && (
          <img
            src={logoSrc}
            alt={logoAlt}
            className={logoClassName}
          />
        )}
      </div>

      <div className="rounded-2xl p-3.5 sm:p-5 lg:p-6 bg-white/60 dark:bg-[#080706]/55 backdrop-blur-xs border border-orange-500/45 dark:border-[#b97343]/50 shadow-[0_14px_36px_rgba(0,0,0,0.06)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-colors duration-300">
        <div className={`grid gap-2.5 sm:gap-3.5 ${gridClassName}`}>
          {methods.map((method) => (
            <MethodTile key={method.id} method={method} tileBg={tileBg} />
          ))}
        </div>
      </div>
    </div>
  );
};

const PaymentGatewaysSection = ({
  payStationMethods = PAY_STATION_METHODS,
  epsMethods = EPS_METHODS,
  tileBg = paymentTileBgImg,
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
    <section
      id="payment-gateways"
      data-theme={isDark ? 'dark' : 'light'}
      className="relative w-full bg-zinc-50 dark:bg-[#050505] text-zinc-900 dark:text-white py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <img
        src={paymentBgImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden dark:block absolute inset-0 w-full h-full object-cover object-center opacity-95 transition-opacity duration-300"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none dark:hidden absolute inset-0 bg-gradient-to-b from-orange-50/45 via-zinc-50 to-orange-50/45 transition-colors duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <GatewayBlock
          prefixLabel="Verified by"
          logoSrc={payStationLogo}
          logoAlt="Pay Station"
          logoClassName="h-6 sm:h-7 w-auto object-contain select-none dark:invert dark:hue-rotate-180"
          methods={payStationMethods}
          gridClassName="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
          tileBg={tileBg}
        />

        <GatewayBlock
          prefixLabel="Pay With"
          logoSrc={epsLogo}
          logoAlt="EPS Easy Payment System"
          logoClassName="h-6 sm:h-7 w-auto object-contain select-none"
          methods={epsMethods}
          gridClassName="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
          tileBg={tileBg}
        />
      </div>
    </section>
  );
};

export default PaymentGatewaysSection;