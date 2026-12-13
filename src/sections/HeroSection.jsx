import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function HeroSection({ onScatterChange, isScattering }) {
  const { t } = useLanguage();

  const startScatter = () => onScatterChange(true);
  const stopScatter = () => onScatterChange(false);

  return (
    <section id="home" className="relative z-10 flex min-h-screen flex-col justify-between pt-24 pb-0">
      {/* Interactive hold zone over the 3D particle portrait */}
      <div
        onPointerDown={startScatter}
        onPointerUp={stopScatter}
        onPointerLeave={stopScatter}
        onPointerCancel={stopScatter}
        data-interactive="true"
        className="relative flex flex-1 flex-col items-center justify-center px-4 sm:px-8 select-none cursor-grab active:cursor-grabbing"
      >
        {/* Monumental full-width condensed display name spanning over the 3D portrait */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative w-full max-w-[1380px] text-center mt-16 sm:mt-20"
        >
          <p className="font-mono-code text-[11px] sm:text-xs uppercase tracking-[0.42em] text-zinc-400 mb-1 sm:mb-2">
            {PROFILE.firstName} · {PROFILE.workplace.toUpperCase()}
          </p>
          <h1
            className="font-display uppercase leading-[0.88] tracking-[0.015em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
            style={{ fontSize: 'clamp(3.15rem, 11.4vw, 11.8rem)' }}
          >
            {PROFILE.displayHeroTitle}
          </h1>
        </motion.div>

        {/* Bottom editorial info bar (exact layout from reference video) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="mt-auto w-full max-w-[1340px] pt-10 pb-10 sm:pb-14"
        >
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            {/* Left copy */}
            <div className="max-w-md pointer-events-none">
              <p className="font-mono-code text-[11px] tracking-wider text-zinc-500 mb-1.5">
                {t.hero.portfolioTag}
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                {t.hero.rolePrefix}{' '}
                <span className="text-[#FF2E22]">&amp;</span>{' '}
                {t.hero.roleSuffix}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {t.hero.description}
              </p>
              <p
                className={`mt-4 text-[11px] font-mono-code transition-colors ${
                  isScattering ? 'text-[#FF2E22]' : 'text-zinc-500'
                }`}
              >
                {t.hero.hint}
              </p>
            </div>

            {/* Right CTA buttons */}
            <div
              className="flex flex-wrap items-center gap-3 pointer-events-auto"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[#FF2E22] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,46,34,0.38)] transition-all hover:bg-[#ff4237] hover:shadow-[0_0_40px_rgba(255,46,34,0.58)]"
              >
                <span>{t.hero.viewWork}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0D]/75 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.08]"
              >
                <span>{t.hero.startProject}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Crossing Diagonal Crimson Ticker Tapes (signature transition at 00:09) */}
      <div className="relative w-full overflow-hidden py-10 sm:py-12 select-none">
        {/* Back darker crimson tape tilted opposite */}
        <div className="pointer-events-none absolute inset-x-[-6%] top-1/2 -translate-y-1/2 rotate-[1.8deg] bg-[#4c0d0a] border-y border-[#FF2E22]/30 py-3 opacity-80">
          <div className="animate-marquee-right flex items-center gap-8 whitespace-nowrap">
            {[...t.hero.tickerBottom, ...t.hero.tickerBottom, ...t.hero.tickerBottom, ...t.hero.tickerBottom].map(
              (item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-8 font-display text-lg sm:text-2xl uppercase tracking-wider text-white/55"
                >
                  <span>{item}</span>
                  <span className="h-2 w-2 rounded-full bg-[#FF2E22]/70" />
                </span>
              )
            )}
          </div>
        </div>

        {/* Front vibrant bright red tape */}
        <div className="relative -mx-[6%] -rotate-[1.6deg] bg-[#E8281E] py-3.5 shadow-[0_12px_40px_rgba(232,40,30,0.45)]">
          <div className="animate-marquee-left-fast flex items-center gap-8 whitespace-nowrap">
            {[...t.hero.tickerTop, ...t.hero.tickerTop, ...t.hero.tickerTop, ...t.hero.tickerTop].map(
              (item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-8 font-display text-xl sm:text-3xl uppercase tracking-wide text-white"
                >
                  <span>{item}</span>
                  <span className="h-2 w-2 rounded-full bg-white/80" />
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
