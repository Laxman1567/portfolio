import { motion, MotionConfig, useAnimationControls } from 'framer-motion';
import { ReactNode, useEffect, useState } from 'react';
import { About } from './components/About';
import { ContactFooter } from './components/ContactFooter';
import { CursorEffect } from './components/CursorEffect';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { MotionBackground } from './components/MotionBackground';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';

function SlideSection({ pulse, children }: { pulse: number; children: ReactNode }) {
  const controls = useAnimationControls();

  useEffect(() => {
    if (!pulse) return;
    controls.set({ opacity: 0.15, x: -64 });
    controls.start({
      opacity: 1,
      x: 0,
      transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] },
    });
  }, [pulse, controls]);

  return (
    <motion.div initial={false} animate={controls}>
      {children}
    </motion.div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [navPulse, setNavPulse] = useState<Record<string, number>>({});

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      try {
        localStorage.setItem('laxman-portfolio-theme', 'dark');
      } catch {
        // Ignore storage restrictions
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('laxman-portfolio-theme', 'light');
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [isDark]);

  // Smooth scroll-spy tracking active navigation section
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setNavPulse((prev) => ({ ...prev, [sectionId]: (prev[sectionId] || 0) + 1 }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-dot-canvas relative min-h-screen overflow-x-clip text-slate-900 dark:text-[#f3f4f6] transition-colors duration-300">
        {/* Live looping motion-graphics video-style canvas background */}
        <MotionBackground isDark={isDark} />

        {/* Subtle darkening scrim for sharp text legibility over moving graphics */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-black/5 dark:bg-black/40"
        />

        {/* Custom spring cursor ring + click ripple effect */}
        <CursorEffect />

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <main className="relative z-10">
          <SlideSection pulse={navPulse.home || 0}>
            <Hero />
          </SlideSection>

          <SlideSection pulse={navPulse.about || 0}>
            <About />
          </SlideSection>

          <SlideSection pulse={navPulse.skills || 0}>
            <Skills />
          </SlideSection>

          <SlideSection pulse={navPulse.experience || 0}>
            <Experience />
          </SlideSection>

          <SlideSection pulse={navPulse.projects || 0}>
            <Projects />
          </SlideSection>

          <SlideSection pulse={navPulse.connect || 0}>
            <ContactFooter />
          </SlideSection>
        </main>
      </div>
    </MotionConfig>
  );
}
