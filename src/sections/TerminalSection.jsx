import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

function renderLineWithLinks(line) {
  const urlMatch = line.match(/(https?:\/\/[^\s]+)/);
  if (!urlMatch) return line;
  const url = urlMatch[1];
  const parts = line.split(url);
  return (
    <>
      {parts[0]}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#FF2E22] underline decoration-[#FF2E22]/50 underline-offset-4 hover:text-white"
      >
        {url}
      </a>
      {parts[1]}
    </>
  );
}

export function TerminalSection() {
  const { t, lang } = useLanguage();
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  // Reset welcome message cleanly when language switches
  useEffect(() => {
    setHistory([{ type: 'system', lines: [t.terminal.welcome] }]);
  }, [lang, t.terminal.welcome]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistIdx(-1);

    if (cmd === 'clear') {
      setHistory([{ type: 'system', lines: [t.terminal.welcome] }]);
      setInput('');
      return;
    }

    const output = t.terminal.commands[cmd] || [t.terminal.commands.unknown];
    setHistory((prev) => [
      ...prev,
      { type: 'command', cmd },
      { type: 'output', lines: output },
    ]);
    setInput('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(cmdHistory.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <section id="terminal" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white">
            {t.terminal.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">{t.terminal.subtitle}</p>
        </motion.div>

        {/* Sleek macOS Terminal Window (matching 00:41 - 00:44) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          onClick={() => inputRef.current?.focus()}
          className="mt-8 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#07070A]/92 shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0D0D12] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="font-mono-code text-xs text-zinc-500">
              {t.terminal.windowTitle}
            </span>
            <div className="w-10" />
          </div>

          {/* Output scroll area */}
          <div
            ref={bodyRef}
            className="h-[290px] sm:h-[330px] overflow-y-auto p-5 sm:p-7 font-mono-code text-xs sm:text-sm leading-relaxed space-y-3"
          >
            {history.map((item, i) => {
              if (item.type === 'system') {
                return (
                  <div key={i} className="text-zinc-400">
                    {item.lines.map((l, j) => (
                      <p key={j}>{l}</p>
                    ))}
                  </div>
                );
              }
              if (item.type === 'command') {
                return (
                  <p key={i} className="pt-1">
                    <span className="text-[#FF2E22] font-semibold">{t.terminal.prompt}</span>{' '}
                    <span className="text-white">{item.cmd}</span>
                  </p>
                );
              }
              return (
                <div key={i} className="space-y-1 text-zinc-300 pl-2 border-l border-white/10">
                  {item.lines.map((l, j) => (
                    <p key={j} className="whitespace-pre-wrap break-words">
                      {renderLineWithLinks(l)}
                    </p>
                  ))}
                </div>
              );
            })}

            {/* Live prompt input */}
            <div className="flex items-center gap-2 pt-1">
              <span className="shrink-0 text-[#FF2E22] font-semibold">{t.terminal.prompt}</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t.terminal.placeholder}
                aria-label="Terminal command input"
                autoComplete="off"
                spellCheck="false"
                className="w-full bg-transparent text-white placeholder-zinc-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Quick command chips footer */}
          <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] bg-[#0B0B0F]/90 px-5 py-3.5">
            {t.terminal.chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  execute(chip);
                }}
                className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono-code text-xs text-zinc-300 transition-all hover:border-[#FF2E22]/60 hover:bg-[#FF2E22]/15 hover:text-white cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
