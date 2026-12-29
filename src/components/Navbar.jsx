import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sun, Moon, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';
import { EASE_LUXURY } from '../lib/motion';
import { portfolioConfig } from '../data/portfolioConfig';

export const Navbar = ({ lang, setLang, theme, toggleTheme, content, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [activeKey, setActiveKey] = useState('about');
  const isRtl = lang === 'ar';

  const navItems = useMemo(
    () => [
      { key: 'about', href: '#about', label: content.nav.about },
      { key: 'services', href: '#services', label: content.nav.services },
      { key: 'skills', href: '#skills', label: content.nav.skills },
      { key: 'projects', href: '#projects', label: content.nav.projects },
      { key: 'contact', href: '#contact', label: content.nav.contact },
    ],
    [content.nav]
  );

  useEffect(() => {
    const getLayoutTop = (el) => {
      let top = 0;
      let node = el;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      return top;
    };

    const sections = navItems
      .map((item) => ({ key: item.key, element: document.querySelector(item.href) }))
      .filter(({ element }) => element);

    if (!sections.length) return undefined;

    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      // Pin final nav item cleanly when at the bottom of the page
      if (maxScroll > 0 && scrollY >= maxScroll - 40) {
        setActiveKey(sections[sections.length - 1].key);
        return;
      }

      // Deterministic probe line in the natural upper-middle reading zone below the fixed navbar
      const probeY = scrollY + Math.min(260, vh * 0.34);
      let current = sections[0].key;

      for (let i = 0; i < sections.length; i++) {
        const top = getLayoutTop(sections[i].element);
        if (top <= probeY) {
          current = sections[i].key;
        } else {
          break;
        }
      }

      setActiveKey((prev) => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [navItems]);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    if (item.key) setActiveKey(item.key);
    onNavigate(item.href);
  };

  const indicatorKey = hoveredKey ?? activeKey;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_LUXURY }}
      className="glass-nav fixed inset-x-0 top-0 z-50 py-3 shadow-lg shadow-black/15"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Compact mark: the hero already introduces the portfolio owner. */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, { href: '#top' })}
          className="group flex items-center shrink-0"
          aria-label={isRtl ? 'العودة إلى بداية الصفحة' : 'Back to top'}
        >
          <span className="relative flex h-10 min-w-10 items-center justify-center rounded-xl border border-gold-base/35 bg-gold-base/10 px-2 text-[var(--gold-accent)] font-bold text-sm tracking-tight transition-colors duration-300 group-hover:bg-gold-base group-hover:text-charcoal-base">
            {portfolioConfig.brand.initials}
          </span>
        </a>

        {/* Center Navigation Pill (5 links + smooth golden layoutId border) */}
        <nav
          onMouseLeave={() => setHoveredKey(null)}
          className="navbar-links-center hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-2.5 py-2 shadow-lg shadow-black/10 transition-all duration-300 lg:flex"
        >
          {navItems.map((item) => {
            const isHighlighted = indicatorKey === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                onMouseEnter={() => setHoveredKey(item.key)}
                onClick={(e) => handleLinkClick(e, item)}
                className={cn(
                  'relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-250',
                  isHighlighted
                    ? 'text-[var(--gold-accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navPillBorder"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-gold-base/55 bg-gold-base/[0.09]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Controls: Theme + Language only */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? (isRtl ? 'تفعيل المظهر الفاتح' : 'Switch to light mode') : (isRtl ? 'تفعيل المظهر الداكن' : 'Switch to dark mode')}
            className="h-10 w-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-gold-base/50 text-[var(--text-secondary)] hover:text-[var(--gold-accent)] flex items-center justify-center transition-all duration-300 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.22 }}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setLang(isRtl ? 'en' : 'ar')}
            className="h-10 px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-gold-base/50 text-[var(--text-primary)] flex items-center gap-2 text-xs font-semibold transition-all duration-300 group cursor-pointer"
          >
            <Globe
              size={15}
              className="text-[var(--gold-accent)] transition-transform duration-500 group-hover:rotate-180"
            />
            <span>{isRtl ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={isRtl ? 'تبديل قائمة التنقل' : 'Toggle navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden h-10 w-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)] flex items-center justify-center hover:border-gold-base/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            className="lg:hidden overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/95 backdrop-blur-md mt-3"
          >
            <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-base font-medium transition-colors border',
                    activeKey === item.key
                      ? 'text-[var(--gold-accent)] border-gold-base/40 bg-gold-base/10'
                      : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--gold-accent)] hover:bg-gold-base/10'
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
