import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Globe, Sun, Moon, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';
import { EASE_LUXURY } from '../lib/motion';

export const Navbar = ({ lang, setLang, theme, toggleTheme, content, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [activeKey, setActiveKey] = useState('about');
  const isRtl = lang === 'ar';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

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
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.querySelector(navItems[i].href);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveKey(navItems[i].key);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled ? 'glass-nav py-3 shadow-lg shadow-black/15' : 'py-5 bg-transparent'
      )}
    >
      {/* Subtle GPU scroll-progress hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: isRtl ? '100% 50%' : '0% 50%' }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-violet-400/60 via-violet-300 to-cyan-200"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Monogram Logo + Slanted Name (no subtitle) */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, { href: '#top' })}
          className="group flex items-center gap-3 shrink-0"
          aria-label="Jaafar Ghadeer Idris"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gold-base/45 bg-gold-base/10 text-[var(--gold-accent)] font-bold italic text-base transition-all duration-300 group-hover:bg-gold-base group-hover:text-charcoal-base group-hover:border-gold-base group-hover:shadow-[0_0_24px_rgba(139,124,255,0.45)]">
            J
          </span>
          <span
            className="text-lg sm:text-[1.15rem] font-bold italic tracking-tight text-[var(--text-primary)] group-hover:text-[var(--gold-accent)] transition-colors duration-300"
            style={{ transform: isRtl ? 'skewX(-8deg)' : undefined }}
          >
            {isRtl ? 'جعفر ادريس' : 'Jaafar Idris'}
          </span>
        </a>

        {/* Center Navigation Pill (5 links + smooth golden layoutId border) */}
        <nav
          onMouseLeave={() => setHoveredKey(null)}
          className={cn(
            'hidden lg:flex items-center gap-1 rounded-full px-2.5 py-2 border transition-all duration-300',
            scrolled
              ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 shadow-lg shadow-black/10'
              : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md'
          )}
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
                    className="pointer-events-none absolute inset-0 rounded-full border border-gold-base/55 bg-gold-base/[0.09] shadow-[0_0_20px_-6px_rgba(139,124,255,0.4)]"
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
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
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
            aria-label="Toggle menu"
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
