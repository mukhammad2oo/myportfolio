import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Rich built-in visual website preview inside the macOS browser frame
 * when no custom screenshot file exists yet.
 */
function ProjectVisualMockup({ project }) {
  if (project.theme === 'studio') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#101014] via-[#17171d] to-[#09090b] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-zinc-400">
          <span className="font-semibold text-white tracking-widest">APERTURE.</span>
          <div className="flex gap-3">
            <span>Gallery</span>
            <span>Gear</span>
            <span>Contact</span>
          </div>
        </div>
        <div className="my-auto grid grid-cols-12 gap-3 items-center py-3">
          <div className="col-span-7 space-y-2">
            <span className="inline-block rounded-full bg-[#FF2E22]/20 px-2.5 py-0.5 text-[9px] font-mono-code text-[#FF2E22]">
              VISUAL STUDIO
            </span>
            <p className="font-display text-2xl sm:text-3xl leading-none text-white">
              CAPTURING LIGHT &amp; MOTION
            </p>
            <p className="text-[10px] text-zinc-400 leading-relaxed">
              Editorial photography portfolio &amp; minimalist digital gallery experience.
            </p>
          </div>
          <div className="col-span-5 grid grid-cols-2 gap-2">
            <div className="aspect-[3/4] rounded-lg bg-gradient-to-b from-zinc-700/60 to-zinc-900 border border-white/10" />
            <div className="aspect-[3/4] rounded-lg bg-gradient-to-b from-[#FF2E22]/35 to-zinc-900 border border-[#FF2E22]/25 translate-y-2" />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[9px] text-zinc-500 font-mono-code">
          <span>ISO 400 · f/1.8 · 1/250s</span>
          <span className="text-white">01 / 05</span>
        </div>
      </div>
    );
  }

  if (project.theme === 'food') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#19120c] via-[#120d0a] to-[#08080a] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code text-amber-300/80">
          <span className="font-bold text-white tracking-wider">FASTFOOD N7</span>
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-amber-300">OPEN 24/7</span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          {['Double Burger', 'Crispy Fries', 'Combo Box'].map((item, i) => (
            <div
              key={item}
              className="rounded-xl border border-amber-500/15 bg-white/[0.04] p-2.5 flex flex-col justify-between"
            >
              <div
                className="h-14 rounded-lg mb-2"
                style={{
                  background:
                    i === 0
                      ? 'linear-gradient(135deg, rgba(245,158,11,0.4), rgba(239,68,68,0.25))'
                      : i === 1
                      ? 'linear-gradient(135deg, rgba(251,191,36,0.35), rgba(180,83,9,0.2))'
                      : 'linear-gradient(135deg, rgba(239,68,68,0.35), rgba(245,158,11,0.2))',
                }}
              />
              <p className="text-[10px] font-semibold text-white truncate">{item}</p>
              <p className="text-[9px] text-amber-400 font-mono-code mt-0.5">
                {i === 0 ? '38,000 UZS' : i === 1 ? '18,000 UZS' : '54,000 UZS'}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[9px] text-zinc-400 font-mono-code border-t border-white/10 pt-2">
          <span>Digital Menu · Instant Cart</span>
          <span className="text-amber-400">Fast Delivery →</span>
        </div>
      </div>
    );
  }

  if (project.theme === 'commerce') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0c1220] via-[#0b0e17] to-[#07080d] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code">
          <span className="font-bold text-white tracking-wider">MT MARKET</span>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="rounded bg-blue-500/20 px-2 py-0.5 text-blue-300">React Store</span>
          </div>
        </div>
        <div className="my-auto grid grid-cols-12 gap-3 py-3">
          <div className="col-span-5 rounded-xl border border-blue-400/20 bg-gradient-to-b from-blue-500/20 to-transparent p-3 flex flex-col justify-between">
            <span className="text-[9px] text-blue-300 font-mono-code">NEW SEASON</span>
            <p className="font-display text-xl text-white leading-tight mt-2">
              MODERN TECH &amp; GEAR
            </p>
            <span className="mt-3 inline-block w-fit rounded-full bg-blue-500 px-2.5 py-0.5 text-[9px] font-semibold text-white">
              Shop now
            </span>
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex flex-col justify-between"
              >
                <div className="h-8 rounded bg-white/[0.06] mb-1.5" />
                <div className="h-1.5 w-3/4 rounded bg-white/25" />
                <div className="h-1.5 w-1/2 rounded bg-blue-400/50 mt-1" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono-code border-t border-white/10 pt-2">
          <span>Responsive Catalog · Tailwind CSS</span>
          <span className="text-blue-400">Live on Netlify</span>
        </div>
      </div>
    );
  }

  if (project.theme === 'pizza') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#1d0b0a] via-[#130808] to-[#080708] p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono-code">
          <span className="font-bold text-white tracking-wider">PIZZA SHOP</span>
          <span className="rounded-full bg-[#FF2E22]/25 px-2.5 py-0.5 text-[#FF2E22]">HOT &amp; FRESH</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-4 py-3">
          <div className="space-y-2 max-w-[58%]">
            <p className="font-display text-2xl sm:text-3xl leading-none text-white">
              WOOD-FIRED CRAFT PIZZA
            </p>
            <p className="text-[10px] text-zinc-400">
              Interactive size selector, crust options &amp; instant cart experience built in React.
            </p>
            <div className="flex gap-1.5 pt-1">
              {['26cm', '30cm', '35cm'].map((sz, i) => (
                <span
                  key={sz}
                  className={`rounded-full px-2 py-0.5 text-[9px] font-mono-code ${
                    i === 1
                      ? 'bg-[#FF2E22] text-white'
                      : 'border border-white/15 text-zinc-400'
                  }`}
                >
                  {sz}
                </span>
              ))}
            </div>
          </div>
          <div className="relative h-28 w-28 shrink-0 rounded-full border-2 border-[#FF2E22]/40 bg-gradient-to-br from-amber-500/35 via-[#FF2E22]/40 to-amber-900/30 flex items-center justify-center shadow-[0_0_30px_rgba(255,46,34,0.25)]">
            <div className="h-20 w-20 rounded-full border border-dashed border-amber-300/40" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono-code border-t border-white/10 pt-2">
          <span>React Storefront UI</span>
          <span className="text-[#FF2E22]">Live on Vercel</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#091c16] via-[#0a1312] to-[#07090a] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] font-mono-code">
        <span className="font-bold text-white tracking-wider">SMART BOLALAR</span>
        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300">EDUCATION</span>
      </div>
      <div className="my-auto grid grid-cols-12 gap-3 py-3 items-center">
        <div className="col-span-7 space-y-2">
          <p className="font-display text-2xl sm:text-3xl leading-none text-white">
            LEARN PLAY &amp; GROW
          </p>
          <p className="text-[10px] text-zinc-400">
            Interactive learning modules, mental arithmetic, and bright student-friendly UX.
          </p>
        </div>
        <div className="col-span-5 space-y-2">
          {['Logic & Math', 'Creative IT', 'Languages'].map((track) => (
            <div
              key={track}
              className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-medium text-emerald-200"
            >
              {track}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono-code border-t border-white/10 pt-2">
        <span>Children Education Platform</span>
        <span className="text-emerald-400">Live on Netlify</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, t }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [showLiveIframe, setShowLiveIframe] = useState(false);
  const info = t.projects.items[project.id];
  const reversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Browser Mockup Frame */}
      <div className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="group relative rounded-2xl border border-white/[0.1] bg-[#0B0B0F] shadow-[0_30px_90px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-white/20">
          {/* macOS browser bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="mx-3 flex max-w-[260px] flex-1 items-center justify-center rounded-md border border-white/[0.07] bg-black/50 px-3 py-1 font-mono-code text-[10px] text-zinc-400 truncate">
              {project.domain}
            </div>
            <button
              type="button"
              onClick={() => setShowLiveIframe((v) => !v)}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-zinc-300 transition-colors hover:border-[#FF2E22]/50 hover:text-white cursor-pointer"
              title={showLiveIframe ? t.projects.previewCard : t.projects.previewLive}
            >
              {showLiveIframe ? <Layers className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
              <span className="hidden sm:inline">
                {showLiveIframe ? t.projects.previewCard : t.projects.previewLive}
              </span>
            </button>
          </div>

          {/* Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-2xl bg-[#070709]">
            {showLiveIframe ? (
              <iframe
                src={project.url}
                title={project.title}
                loading="lazy"
                className="h-full w-full border-0 bg-white"
              />
            ) : !imgFailed ? (
              <img
                src={project.imagePath}
                alt={project.title}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <ProjectVisualMockup project={project} />
            )}
          </div>
        </div>

        {/* Signature floating red badge at bottom corner (from 00:23, 00:28, 00:31) */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -bottom-3.5 right-5 inline-flex items-center gap-1.5 rounded-full bg-[#FF2E22] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_8px_28px_rgba(255,46,34,0.55)] transition-transform hover:scale-105"
        >
          <span>{t.projects.liveBadge}</span>
        </a>
      </div>

      {/* Editorial Project Details */}
      <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <p className="font-mono-code text-xs font-medium tracking-wider text-[#FF2E22]">
          {project.number} · {info.category}
        </p>
        <h3 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
          {info.desc}
        </p>

        {/* Tech stack pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Visit live site pill */}
        <div className="mt-7">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C0C10]/85 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-[#FF2E22] hover:bg-[#FF2E22] hover:shadow-[0_0_28px_rgba(255,46,34,0.45)]"
          >
            <span>{t.projects.visitBtn}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="work" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-16 sm:mb-20"
        >
          {t.projects.title}
        </motion.h2>

        <div className="space-y-24 sm:space-y-32">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
