import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { EXPERIENCE_STATS } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

function CountUp({ target, suffix = '+' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl tracking-tight text-white">
      {val}
      <span className="text-[#FF2E22]">{suffix}</span>
    </span>
  );
}

export function IntroSection() {
  const { t } = useLanguage();

  return (
    <section id="intro" className="relative z-10 py-24 sm:py-36 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left massive title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-tight text-white">
              {t.intro.title}
            </h2>
          </motion.div>

          {/* Right copy + stat glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.42] text-zinc-100">
              {t.intro.lead}
            </p>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-2xl">
              {t.intro.body}
            </p>

            {/* Dark glass stat cards (like 00:11 - 00:12) */}
            <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {EXPERIENCE_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="glass-card group rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:border-[#FF2E22]/50 hover:bg-[#111116]/90"
                >
                  <CountUp target={stat.value} suffix={stat.suffix} />
                  <p className="mt-2.5 text-xs leading-snug text-zinc-400">
                    {t.intro.stats[stat.id]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
