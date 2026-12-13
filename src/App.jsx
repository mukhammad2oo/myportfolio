import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './hooks/useLanguage';
import { ParticleStage } from './components/ParticleStage';
import { IntroOverlay } from './components/IntroOverlay';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { IntroSection } from './sections/IntroSection';
import { ServicesSection } from './sections/ServicesSection';
import { ToolboxSection } from './sections/ToolboxSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CrmDemoSection } from './sections/CrmDemoSection';
import { TerminalSection } from './sections/TerminalSection';
import { ProcessSection } from './sections/ProcessSection';
import { MarqueeCtaSection } from './sections/MarqueeCtaSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

function PortfolioShell() {
  const [scatterActive, setScatterActive] = useState(false);
  const [selectedService, setSelectedService] = useState('websiteDevelopment');

  // Butter-smooth inertia scrolling via Lenis
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <IntroOverlay />
      <CustomCursor isHolding={scatterActive} />
      <ParticleStage scatterActive={scatterActive} />
      <Navbar />

      <main className="relative z-10">
        <HeroSection
          isScattering={scatterActive}
          onScatterChange={setScatterActive}
        />
        <IntroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ToolboxSection />
        <ProjectsSection />
        <CrmDemoSection />
        <TerminalSection />
        <ProcessSection />
        <MarqueeCtaSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <FooterSection />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
