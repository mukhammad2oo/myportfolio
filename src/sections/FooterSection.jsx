import React from 'react';
import { PROFILE } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function FooterSection() {
  const { t, lang, setLang, languages } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] pt-14 pb-10 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-[1340px]">
        {/* Top row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl tracking-wide text-white">
              {PROFILE.firstName} {PROFILE.lastName}
            </p>
            <p className="mt-1 text-xs text-zinc-400">{t.footer.role}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <a href="#intro" className="transition-colors hover:text-white">
              {t.nav.about}
            </a>
            <a href="#services" className="transition-colors hover:text-white">
              {t.nav.services}
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              {t.nav.work}
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              {t.nav.contact}
            </a>
          </div>
        </div>

        {/* Giant subtle outlined watermark spanning width (matching 00:56 - 00:58) */}
        <div className="pointer-events-none select-none my-8 sm:my-12 text-center">
          <p
            className="font-display uppercase leading-[0.86] tracking-[0.02em] text-stroke-footer"
            style={{ fontSize: 'clamp(3.2rem, 11.8vw, 12.2rem)' }}
          >
            {t.footer.watermark}
          </p>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <p>{t.footer.copyright}</p>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.contacts.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Telegram
            </a>
            <a
              href={PROFILE.contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.contacts.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <span className="text-white/15">|</span>
            <div className="flex items-center gap-1.5">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`cursor-pointer px-1.5 py-0.5 rounded transition-colors ${
                    lang === l.code ? 'text-[#FF2E22] font-semibold' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
