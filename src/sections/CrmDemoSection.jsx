import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Cpu, Database, MessageSquare, Play, RotateCcw, Send } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const STEP_ICONS = [MessageSquare, Cpu, Database, Send, BarChart3];
const TAG_COLORS = {
  '[web]': 'text-emerald-400',
  '[api]': 'text-[#FF2E22]',
  '[mysql]': 'text-sky-400',
  '[bot]': 'text-amber-400',
  '[admin]': 'text-purple-400',
};

export function CrmDemoSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timersRef = useRef([]);
  const intervalRef = useRef(null);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  const runDemo = () => {
    clearAllTimers();
    setRunning(true);
    setCompleted(false);
    setActiveStep(0);
    setLogs([]);
    setElapsed(0);

    const start = performance.now();
    intervalRef.current = setInterval(() => {
      const sec = Math.min(4.2, (performance.now() - start) / 1000);
      setElapsed(sec);
    }, 60);

    const steps = t.demo.steps;
    steps.forEach((step, idx) => {
      const delay = idx * 840;
      const timer = setTimeout(() => {
        setActiveStep(idx);
        setLogs((prev) => [...prev, { tag: step.logTag, text: step.logText }]);
      }, delay);
      timersRef.current.push(timer);
    });

    const endTimer = setTimeout(() => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setElapsed(4.2);
      setRunning(false);
      setCompleted(true);
    }, 4200);
    timersRef.current.push(endTimer);
  };

  return (
    <section id="demo" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white">
            {t.demo.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
            {t.demo.subtitle}
          </p>
        </motion.div>

        {/* 5 Sequential Flow Cards (matching 00:34 - 00:39) */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {t.demo.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx] || Cpu;
            const isCurrent = activeStep === idx;
            const isDone = activeStep > idx || completed;

            return (
              <div
                key={step.id}
                className={`relative rounded-2xl border p-5 transition-all duration-300 backdrop-blur-md ${
                  isCurrent
                    ? 'border-[#FF2E22] bg-[#190909]/90 shadow-[0_0_32px_rgba(255,46,34,0.28)] -translate-y-0.5'
                    : isDone
                    ? 'border-[#FF2E22]/35 bg-[#100b0c]/85'
                    : 'border-white/[0.08] bg-[#0B0B0E]/80'
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                    isCurrent
                      ? 'border-[#FF2E22] bg-[#FF2E22] text-white'
                      : isDone
                      ? 'border-[#FF2E22]/40 bg-[#FF2E22]/15 text-[#FF2E22]'
                      : 'border-white/10 bg-white/[0.04] text-zinc-400'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Live Log Console + Big Stopwatch & Red Run Button */}
        <div className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.09] bg-[#09090C]/90 p-5 sm:p-7 backdrop-blur-xl lg:grid-cols-12 lg:items-center">
          {/* Left: Live log output */}
          <div className="lg:col-span-8 min-h-[168px] font-mono-code text-xs sm:text-[13px] leading-relaxed">
            {logs.length === 0 ? (
              <p className="text-zinc-500">{t.demo.idleText}</p>
            ) : (
              <div className="space-y-2.5">
                {logs.map((entry, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-wrap gap-2"
                  >
                    <span className={`font-semibold ${TAG_COLORS[entry.tag] || 'text-[#FF2E22]'}`}>
                      {entry.tag}
                    </span>
                    <span className="text-zinc-200">{entry.text}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Giant live timer + Run button */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/[0.08] lg:pl-7 flex flex-col items-start">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl sm:text-6xl tabular-nums text-white">
                {elapsed.toFixed(1)}
              </span>
              <span className="font-mono-code text-base text-zinc-400">sec</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              {t.demo.metricCaption}
            </p>

            <button
              type="button"
              onClick={runDemo}
              disabled={running}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF2E22] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,46,34,0.42)] transition-all hover:bg-[#ff4237] disabled:opacity-65 cursor-pointer"
            >
              <span>
                {running
                  ? t.demo.runningBtn
                  : completed
                  ? t.demo.runAgainBtn
                  : t.demo.runBtn}
              </span>
              {completed ? (
                <RotateCcw className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
            </button>

            <span className="mt-3 text-[11px] text-zinc-500">{t.demo.sampleNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
