import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_IDS } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function ServicesSection({ onSelectService }) {
  const { t } = useLanguage();

  const handleClick = (id) => {
    onSelectService?.(id);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-12 sm:mb-14"
        >
          {t.services.title}
        </motion.h2>

        <div className="border-t border-white/[0.1]">
          {SERVICE_IDS.map((svc, idx) => {
            const content = t.services.items[svc.id];
            return (
              <motion.button
                key={svc.id}
                type="button"
                onClick={() => handleClick(svc.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group relative flex w-full flex-col gap-3 border-b border-white/[0.1] px-4 py-6 sm:px-7 sm:py-8 text-left transition-all duration-200 hover:bg-white md:flex-row md:items-center md:justify-between cursor-pointer"
              >
                {/* Left: index + bold condensed title */}
                <div className="flex items-baseline gap-5 sm:gap-8 md:w-[48%]">
                  <span className="font-mono-code text-xs font-semibold text-[#FF2E22]">
                    {svc.num}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white transition-colors duration-200 group-hover:text-[#050505]">
                    {content.title}
                  </span>
                </div>

                {/* Right: description + diagonal arrow */}
                <div className="flex items-center justify-between gap-6 pl-9 md:w-[50%] md:pl-0">
                  <p className="max-w-md text-xs sm:text-sm leading-relaxed text-zinc-400 transition-colors duration-200 group-hover:text-zinc-700">
                    {content.desc}
                  </p>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#050505]" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
