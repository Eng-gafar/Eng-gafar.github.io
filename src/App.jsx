'use client';

// oxlint-disable react/set-state-in-effect -- Load saved preferences after deterministic static prerender to prevent hydration mismatches.

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import { portfolioConfig } from './data/portfolioConfig';
import { Navbar } from './components/Navbar';
import { ConstellationBackground } from './components/ConstellationBackground';
import { ScrollFadeEngine } from './components/ScrollFadeEngine';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Workflow } from './components/Workflow';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

function App() {
  const [lang, setLang] = useState('ar');
  const [theme, setTheme] = useState('dark');
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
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

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('jgi-lang');
      const savedTheme = localStorage.getItem('jgi-theme');
      if (savedLang === 'ar' || savedLang === 'en') setLang(savedLang);
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
    } catch {
      // Keep the accessible Arabic/dark defaults when storage is unavailable.
    }
    setPreferencesReady(true);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (preferencesReady) {
      try {
        localStorage.setItem('jgi-lang', lang);
      } catch {
        // Language selection still works for this visit when storage is unavailable.
      }
    }
  }, [lang, preferencesReady]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', palette.bgBase);
    if (preferencesReady) {
      try {
        localStorage.setItem('jgi-theme', theme);
      } catch {
        // Theme selection still works for this visit when storage is unavailable.
      }
    }
  }, [theme, palette.bgBase, preferencesReady]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleNavigate = useCallback((target) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reducedMotion ? 'auto' : 'smooth';
    if (target === '#top') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    document.querySelector(target)?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={themeStyle}
        className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] selection:bg-gold-base/30"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <ConstellationBackground theme={theme} palette={palette} />
        <ScrollFadeEngine />
        <div className="relative z-10">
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
            <Projects content={content} lang={lang} onSelectProject={setSelectedProject} />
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
