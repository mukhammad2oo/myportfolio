import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GLOBE_SKILLS, TOOLBOX_CARDS } from '../data/skills';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Interactive 3D Fibonacci-Sphere Tag Globe matching 00:17 - 00:21 in the reference video.
 * Supports smooth auto-spin + mouse/touch drag with inertia.
 */
function TagGlobe({ dragHint }) {
  const containerRef = useRef(null);
  const rotRef = useRef({ rx: 0.15, ry: 0.3, vx: 0.0022, vy: 0.0055, dragging: false, lx: 0, ly: 0 });
  const [rendered, setRendered] = useState([]);

  // Distribute tags evenly on unit sphere using golden angle
  const basePoints = useMemo(() => {
    const n = GLOBE_SKILLS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return GLOBE_SKILLS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...skill,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const st = rotRef.current;
      if (!st.dragging) {
        st.ry += st.vy;
        st.rx += st.vx;
        // Gently decay inertia back to gentle auto-spin
        st.vy += (0.005 - st.vy) * 0.03;
        st.vx += (0.0014 - st.vx) * 0.03;
      }

      const cosX = Math.cos(st.rx);
      const sinX = Math.sin(st.rx);
      const cosY = Math.cos(st.ry);
      const sinY = Math.sin(st.ry);

      const width = containerRef.current?.clientWidth || 440;
      const radius = Math.min(185, width * 0.39);
      const fov = 560;

      const projected = basePoints.map((pt, idx) => {
        // Rotate Y
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.x * sinY + pt.z * cosY;
        // Rotate X
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const px = x1 * radius;
        const py = y2 * radius;
        const pz = z2 * radius;
        const scale = fov / (fov - pz);
        const depthNorm = (z2 + 1) / 2; // 0 (back) -> 1 (front)

        return {
          idx,
          label: pt.label,
          highlight: pt.highlight,
          x: px * scale,
          y: py * scale,
          scale: Math.max(0.58, scale * 0.92),
          opacity: 0.22 + depthNorm * 0.78,
          zIndex: Math.round(depthNorm * 100),
          front: depthNorm > 0.62,
        };
      });

      setRendered(projected);
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [basePoints]);

  const onPointerDown = (e) => {
    rotRef.current.dragging = true;
    rotRef.current.lx = e.clientX;
    rotRef.current.ly = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    const st = rotRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lx;
    const dy = e.clientY - st.ly;
    st.lx = e.clientX;
    st.ly = e.clientY;
    st.ry += dx * 0.0075;
    st.rx -= dy * 0.0075;
    st.vy = dx * 0.0022;
    st.vx = -dy * 0.0022;
  };

  const onPointerUp = () => {
    rotRef.current.dragging = false;
  };

  return (
    <div
      ref={containerRef}
      data-interactive="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative mx-auto flex h-[380px] sm:h-[450px] w-full max-w-[520px] items-center justify-center select-none touch-none cursor-grab active:cursor-grabbing"
    >
      {/* Subtle radial glow behind globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#FF2E22]/10 blur-3xl"
      />

      {rendered.map((item) => (
        <span
          key={item.idx}
          className={`pointer-events-none absolute whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
            item.highlight
              ? 'bg-[#FF2E22] text-white font-semibold shadow-[0_0_24px_rgba(255,46,34,0.55)]'
              : item.front
              ? 'border border-white/15 bg-[#121217]/90 text-zinc-100'
              : 'border border-white/[0.06] bg-[#0B0B0E]/70 text-zinc-400'
          }`}
          style={{
            transform: `translate3d(${item.x}px, ${item.y}px, 0) scale(${item.scale})`,
            opacity: item.opacity,
            zIndex: item.zIndex,
          }}
        >
          {item.label}
        </span>
      ))}

      <span className="pointer-events-none absolute bottom-1 font-mono-code text-[11px] tracking-wider text-zinc-500">
        {dragHint}
      </span>
    </div>
  );
}

export function ToolboxSection() {
  const { t } = useLanguage();

  return (
    <section id="toolbox" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Heading + 2x2 dark cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white">
              {t.toolbox.title}
            </h2>
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
              {t.toolbox.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TOOLBOX_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="glass-card rounded-2xl p-5 transition-all duration-300 hover:border-[#FF2E22]/45 hover:bg-[#111116]/90"
                >
                  <h3 className="text-base font-semibold text-white">
                    {t.toolbox.cards[card.id].title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {card.items}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive 3D draggable tag globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <TagGlobe dragHint={t.toolbox.dragHint} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
