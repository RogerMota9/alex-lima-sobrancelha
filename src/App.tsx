/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CurtainIntro } from './components/CurtainIntro';
import { CustomCursor } from './components/CustomCursor';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MarqueeBand } from './components/MarqueeBand';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((href: string) => {
    if (href === '#topo') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    scrollToTarget('#topo');
  }, [scrollToTarget]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#16181d]">
        <CurtainIntro />
        <CustomCursor />
        <Header onNavigate={scrollToTarget} />

        <main>
          <HeroSection onNavigate={scrollToTarget} />
          <MarqueeBand />
          <ServicesSection />
          <HowItWorksSection />
          <AboutSection />
          <FaqSection />
          <ContactSection />
          <FinalCtaSection />
        </main>

        <Footer onNavigate={scrollToTarget} />
        <FloatingActions onScrollTop={scrollToTop} />
      </div>
    </MotionConfig>
  );
}
