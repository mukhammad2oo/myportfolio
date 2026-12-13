import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Instagram, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';

export function ContactSection({ selectedService }) {
  const { t } = useLanguage();
  const [projectType, setProjectType] = useState('websiteDevelopment');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(null);
  const [copied, setCopied] = useState(false);

  // Sync external service selection from "What I can do" rows
  useEffect(() => {
    if (!selectedService) return;
    const matched = t.contact.options.find((o) => o.id === selectedService);
    if (matched) {
      setProjectType(matched.id);
    } else if (selectedService === 'adminPanelDevelopment' || selectedService === 'responsiveWebDesign') {
      setProjectType('fullStackDevelopment');
    } else if (selectedService === 'microsoftOfficeTraining') {
      setProjectType('itMentoring');
    }
  }, [selectedService, t.contact.options]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setPrepared(null);

    if (name.trim().length < 2) {
      setError(t.contact.form.errName);
      return;
    }
    if (email.trim().length < 3) {
      setError(t.contact.form.errEmail);
      return;
    }
    if (message.trim().length < 8) {
      setError(t.contact.form.errMessage);
      return;
    }

    const chosenLabel =
      t.contact.options.find((o) => o.id === projectType)?.title || projectType;

    const fullText = [
      `Salom Erkinov Muxammadnosir!`,
      `Ism: ${name.trim()}`,
      `Aloqa: ${email.trim()}`,
      `Yo'nalish: ${chosenLabel}`,
      `Xabar: ${message.trim()}`,
    ].join('\n');

    setPrepared({
      text: fullText,
      telegramUrl: `${PROFILE.contacts.telegram}?text=${encodeURIComponent(fullText)}`,
      mailtoUrl: `${PROFILE.contacts.emailHref}?subject=${encodeURIComponent(
        `Portfolio Inquiry — ${chosenLabel}`
      )}&body=${encodeURIComponent(fullText)}`,
    });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback not needed
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Stacked giant heading + selectable project cards (00:52 - 00:55) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.94] tracking-tight text-white">
              {t.contact.titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                  {i < t.contact.titleLines.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
              {t.contact.subtitle}
            </p>

            {/* Selectable service cards */}
            <div className="mt-8 space-y-2.5">
              {t.contact.options.map((opt) => {
                const active = projectType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProjectType(opt.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? 'border-[#FF2E22] bg-[#190909]/85 shadow-[0_0_24px_rgba(255,46,34,0.2)]'
                        : 'border-white/[0.08] bg-[#0B0B0F]/75 hover:border-white/20'
                    }`}
                  >
                    <p className="text-sm font-semibold text-white">{opt.title}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{opt.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Direct social & phone pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              <a
                href={PROFILE.contacts.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0B0F]/80 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-[#FF2E22] hover:text-white"
              >
                <Send className="h-3.5 w-3.5 text-[#FF2E22]" />
                <span>{PROFILE.contacts.telegramHandle}</span>
              </a>
              <a
                href={PROFILE.contacts.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0B0F]/80 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-[#FF2E22] hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF2E22]" />
                <span>{PROFILE.contacts.phone}</span>
              </a>
              <a
                href={PROFILE.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0B0F]/80 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-[#FF2E22] hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[#FF2E22]" />
                <span>{PROFILE.contacts.githubHandle}</span>
              </a>
              <a
                href={PROFILE.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0B0F]/80 px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-[#FF2E22] hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-[#FF2E22]" />
                <span>{PROFILE.contacts.instagramHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Dark Glass Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/[0.1] bg-[#09090D]/90 p-6 sm:p-9 shadow-[0_30px_100px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.form.namePh}
                    className="w-full rounded-xl border border-white/[0.09] bg-[#050507] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF2E22] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPh}
                    className="w-full rounded-xl border border-white/[0.09] bg-[#050507] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF2E22] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs font-medium text-zinc-400">
                  {t.contact.form.type}
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.09] bg-[#050507] px-4 py-3 text-sm text-white transition-colors focus:border-[#FF2E22] focus:outline-none"
                >
                  {t.contact.options.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#0B0B0F] text-white">
                      {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs font-medium text-zinc-400">
                  {t.contact.form.message}
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePh}
                  className="w-full resize-none rounded-xl border border-white/[0.09] bg-[#050507] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF2E22] focus:outline-none"
                />
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-[#FF2E22]/40 bg-[#FF2E22]/10 px-4 py-2.5 text-xs text-[#ff867f]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF2E22] px-6 py-4 text-sm font-semibold text-white shadow-[0_0_32px_rgba(255,46,34,0.42)] transition-all hover:bg-[#ff4237] hover:shadow-[0_0_44px_rgba(255,46,34,0.6)] cursor-pointer"
              >
                <span>{t.contact.form.submit}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Instant dispatch actions once validated */}
              {prepared && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-4"
                >
                  <p className="text-sm font-semibold text-emerald-300">
                    {t.contact.form.readyTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">{t.contact.form.readyDesc}</p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    <a
                      href={prepared.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2E22] px-4 py-2 text-xs font-semibold text-white hover:bg-[#ff4237]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{t.contact.form.sendTelegram}</span>
                    </a>
                    <a
                      href={prepared.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/15"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>{t.contact.form.sendEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copied ? t.contact.form.copied : t.contact.form.copy}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
