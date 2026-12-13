import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="process" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-12"
        >
          {t.process.title}
        </motion.h2>

        {/* 4 Process Cards matching 00:46 - 00:48 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((key, idx) => {
            const step = t.process.steps[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30, rotateX: 14 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card group rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2E22] hover:bg-[#130a0b]/90 hover:shadow-[0_0_32px_rgba(255,46,34,0.22)]"
              >
                <span className="font-display text-4xl sm:text-5xl text-[#FF2E22]">
                  {step.num}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Meta IT School Mentorship Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0B0F]/80 p-6 sm:p-7 backdrop-blur-md md:flex-row md:items-center md:justify-between"
        >
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#FF2E22]">
              {t.process.mentorBanner.badge}
            </span>
            <h3 className="mt-1.5 text-lg sm:text-xl font-semibold text-white">
              {t.process.mentorBanner.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400 max-w-2xl">
              {t.process.mentorBanner.desc}
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#FF2E22] hover:bg-[#FF2E22]"
          >
            Meta IT School →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
