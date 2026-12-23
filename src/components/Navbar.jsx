import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sun, Moon, Menu, X, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { cn } from '../utils/cn';
import { EASE_LUXURY } from '../utils/motion';

export const Navbar = ({ lang, setLang, theme, toggleTheme, content, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'about', href: '#about', label: content.nav.about },
    { key: 'projects', href: '#projects', label: content.nav.projects },
    { key: 'workflow', href: '#workflow', label: content.nav.workflow },
    { key: 'contact', href: '#contact', label: content.nav.contact },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_LUXURY }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled ? 'glass-nav py-3 shadow-lg shadow-black/10' : 'py-5 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Monogram Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex items-center gap-3 shrink-0"
          aria-label="Jaafar Ghadeer Idris"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gold-base/40 bg-gold-base/10 text-[var(--gold-accent)] font-bold tracking-tight text-base transition-all duration-300 group-hover:bg-gold-base group-hover:text-charcoal-base group-hover:border-gold-base group-hover:shadow-[0_0_24px_rgba(212,175,55,0.35)]">
            J
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
              {isRtl ? 'جعفر ادريس' : 'Jaafar Idris'}
            </span>
            <span className="text-[11px] text-[var(--text-muted)] mt-1">
              {content.meta.roleShort}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className={cn(
            'hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 border transition-all duration-300',
            scrolled
              ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70'
              : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md'
          )}
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="px-4 py-2 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-gold-base/10 transition-colors duration-250"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme toggle */}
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

          {/* Language toggle */}
          <button
            type="button"
            onClick={() => setLang(isRtl ? 'en' : 'ar')}
            className="h-10 px-3.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-gold-base/50 text-[var(--text-primary)] flex items-center gap-2 text-xs font-semibold transition-all duration-300 group cursor-pointer"
          >
            <Globe
              size={15}
              className="text-[var(--gold-accent)] transition-transform duration-500 group-hover:rotate-180"
            />
            <span>{isRtl ? 'EN' : 'عربي'}</span>
          </button>

          {/* Primary CTA (Desktop) */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden md:inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-gold-base hover:bg-gold-soft text-charcoal-base text-xs font-bold transition-all duration-300 hover:shadow-[0_10px_30px_-8px_rgba(212,175,55,0.65)] hover:-translate-y-0.5"
          >
            <span>{content.nav.cta}</span>
            <ArrowIcon size={15} />
          </a>

          {/* Mobile Menu Toggle */}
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
            className="lg:hidden overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/95 backdrop-blur-xl mt-3"
          >
            <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-[var(--text-secondary)] hover:text-[var(--gold-accent)] hover:bg-gold-base/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold-base text-charcoal-base font-bold text-sm"
              >
                <span>{content.nav.cta}</span>
                <ArrowIcon size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
