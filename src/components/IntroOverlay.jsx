import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function IntroOverlay({ onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 950);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#4a0b08]"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(160, 22, 16, 0.85) 0%, rgba(56, 7, 6, 0.96) 55%, #090303 100%)',
          }}
        >
          <motion.div
            initial={{ scale: 1.08, opacity: 0, letterSpacing: '0.18em' }}
            animate={{ scale: 1, opacity: 1, letterSpacing: '0.02em' }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center px-6"
          >
            <p className="font-mono-code text-xs uppercase tracking-[0.35em] text-white/75 mb-3">
              ME // PORTFOLIO 2026
            </p>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase text-white/95">
              {PROFILE.displayHeroTitle}
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
