import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function Navbar() {
  const { lang, setLang, languages, t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress((window.scrollY / max) * 100);
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Detect optional portrait image for circular avatar
  useEffect(() => {
    let active = true;
    const probe = (i = 0) => {
      if (!active || i >= PROFILE.portraitCandidates.length) return;
      const img = new Image();
      img.onload = () => {
        if (active) setAvatarUrl(PROFILE.portraitCandidates[i]);
      };
      img.onerror = () => probe(i + 1);
      img.src = PROFILE.portraitCandidates[i];
    };
    probe(0);
    return () => {
      active = false;
    };
  }, []);

  const navItems = [
    { href: '#intro', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#work', label: t.nav.work },
    { href: '#demo', label: t.nav.demo },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      {/* Top red scroll progress bar (signature detail from video) */}
      <div className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-[#FF2E22] transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            boxShadow: '0 0 10px rgba(255, 46, 34, 0.9)',
          }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.06] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1340px] items-center justify-between px-5 sm:px-8">
          {/* Left: Red-ringed circular avatar + bold condensed name */}
          <a href="#home" className="group flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#FF2E22] bg-[#160808] shadow-[0_0_16px_rgba(255,46,34,0.35)]">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-display text-sm tracking-wider text-white">ME</span>
              )}
            </div>
            <span className="font-display text-lg tracking-wide text-white transition-colors group-hover:text-[#FF2E22]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Center: Clean pill navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0B0B0E]/75 px-3 py-1.5 backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Language pill + Available dot + Work with me red pill */}
          <div className="hidden md:flex items-center gap-3">
            {/* Compact UZ/EN/RU switcher */}
            <div className="flex items-center rounded-full border border-white/[0.09] bg-[#0B0B0E]/80 p-0.5 text-[11px] font-medium">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                    lang === item.code
                      ? 'bg-white text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Available indicator */}
            <div className="hidden xl:flex items-center gap-2 text-xs text-zinc-400 pr-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t.meta.available}</span>
            </div>

            {/* Vibrant red CTA pill with circular arrow icon */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF2E22] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(255,46,34,0.35)] transition-all hover:bg-[#ff4237] hover:shadow-[0_0_32px_rgba(255,46,34,0.55)]"
            >
              <span>{t.meta.workWithMe}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex items-center rounded-full border border-white/10 bg-[#0B0B0E]/80 p-0.5 text-[10px]">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-full px-2 py-1 ${
                    lang === item.code ? 'bg-white text-black font-semibold' : 'text-zinc-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#0B0B0E]/80 text-white"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-3 mx-5 rounded-2xl border border-white/10 bg-[#0A0A0D]/95 p-5 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF2E22] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>{t.meta.workWithMe}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
