import { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { portfolioData } from './data/portfolioData';
import { portfolioConfig } from './data/portfolioConfig';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Workflow } from './components/Workflow';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ConstellationBackground } from './components/ConstellationBackground';
import { JourneySignal } from './components/JourneySignal';

function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('jgi-lang') || 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('jgi-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const lenisRef = useRef(null);
  const content = portfolioData[lang];
  const palette = portfolioConfig.themes[theme];
  const themeStyle = {
    '--bg-base': palette.bgBase,
    '--bg-surface': palette.bgSurface,
    '--bg-surface-alt': palette.bgSurfaceAlt,
    '--bg-glass': palette.bgGlass,
    '--border-subtle': palette.borderSubtle,
    '--border-strong': palette.borderStrong,
    '--text-primary': palette.textPrimary,
    '--text-secondary': palette.textSecondary,
    '--text-muted': palette.textMuted,
    '--gold-accent': palette.accent,
    '--gold-highlight': palette.accentSoft,
    '--glow-opacity': palette.glowOpacity,
    '--color-gold-base': palette.accent,
    '--color-gold-soft': palette.accentSoft,
  };

  // Sync HTML language, direction, and fonts
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem('jgi-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync dark/light mode class
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', portfolioConfig.themes[theme].bgBase);
    }
    try {
      localStorage.setItem('jgi-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Weighted Lenis smooth scrolling with clean teardown
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll while case-study modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current.start();
      document.body.style.overflow = '';
    }
  }, [selectedProject]);

  const handleNavigate = useCallback((target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target === '#top' ? 0 : target, {
        offset: target === '#top' ? 0 : -40,
        duration: window.matchMedia('(pointer: coarse)').matches ? 0.55 : 1,
      });
      return;
    }
    if (target === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={themeStyle}
        className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] selection:bg-gold-base/30"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <ConstellationBackground theme={theme} palette={palette} />
        <JourneySignal content={content} onNavigate={handleNavigate} />

        <div className="relative z-10 xl:ps-20">
          <Navbar
            lang={lang}
            setLang={setLang}
            theme={theme}
            toggleTheme={toggleTheme}
            content={content}
            onNavigate={handleNavigate}
          />

          <main>
            <Hero content={content} lang={lang} onNavigate={handleNavigate} />
            <About content={content} lang={lang} />
            <Workflow content={content} />
            <Projects
              content={content}
              lang={lang}
              onSelectProject={setSelectedProject}
            />
            <Contact content={content} />
          </main>

          <Footer content={content} lang={lang} onNavigate={handleNavigate} />
        </div>

        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          lang={lang}
          content={content}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
