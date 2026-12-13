import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

export function MarqueeCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 overflow-hidden py-24 sm:py-32 select-none">
      {/* 3 stacked giant horizontal kinetic marquee rows (exact match to 00:48 - 00:51) */}
      <div className="space-y-1 sm:space-y-2 leading-[0.88]">
        {/* Row 1: Outlined dim gray */}
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-left font-display uppercase text-stroke-subtle" style={{ fontSize: 'clamp(4rem, 11vw, 10.5rem)' }}>
            <span>{t.marqueeCta.row1.repeat(4)}</span>
            <span>{t.marqueeCta.row1.repeat(4)}</span>
          </div>
        </div>

        {/* Row 2: Solid vivid red */}
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-right font-display uppercase text-[#FF2E22]" style={{ fontSize: 'clamp(4rem, 11vw, 10.5rem)' }}>
            <span>{t.marqueeCta.row2.repeat(4)}</span>
            <span>{t.marqueeCta.row2.repeat(4)}</span>
          </div>
        </div>

        {/* Row 3: Outlined dim gray */}
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-left font-display uppercase text-stroke-subtle" style={{ fontSize: 'clamp(4rem, 11vw, 10.5rem)' }}>
            <span>{t.marqueeCta.row3.repeat(4)}</span>
            <span>{t.marqueeCta.row3.repeat(4)}</span>
          </div>
        </div>
      </div>

      {/* Centered Rotating Circular Badge + Red Core CTA Button */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <a
          href="#contact"
          className="pointer-events-auto group relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105"
        >
          {/* Dark subtle backdrop blur behind ring */}
          <div className="absolute inset-2 rounded-full bg-[#050505]/70 backdrop-blur-md border border-white/10" />

          {/* Rotating circular SVG typography */}
          <svg
            viewBox="0 0 200 200"
            className="animate-spin-slow relative h-full w-full p-2"
            aria-hidden="true"
          >
            <defs>
              <path
                id="ctaCirclePath"
                d="M 100, 100 m -76, 0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
              />
            </defs>
            <text
              fill="rgba(255,255,255,0.82)"
              fontSize="11.2"
              fontWeight="600"
              letterSpacing="3.4"
              className="font-mono-code uppercase"
            >
              <textPath href="#ctaCirclePath" startOffset="0%">
                {t.marqueeCta.ringText}
              </textPath>
            </text>
          </svg>

          {/* Center solid red circle button */}
          <span className="absolute flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full bg-[#FF2E22] text-center text-sm sm:text-base font-semibold leading-tight text-white shadow-[0_0_45px_rgba(255,46,34,0.65)] transition-all duration-300 group-hover:bg-[#ff4237] group-hover:scale-105">
            <span>{t.marqueeCta.buttonLine1}</span>
            <span>{t.marqueeCta.buttonLine2}</span>
          </span>
        </a>
      </div>
    </section>
  );
}
