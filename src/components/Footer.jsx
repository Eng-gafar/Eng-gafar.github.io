import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { portfolioConfig } from '../data/portfolioConfig';
import { VIEWPORT_CONFIG, fadeUpVariant } from '../lib/motion';

const SocialIcons = {
  facebook: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
    </svg>
  ),
  instagram: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  github: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.2-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .4 1 .4 2 .1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.8-4.6 5 .4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" />
    </svg>
  ),
  whatsapp: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.8z" />
      <path d="M9.4 8.7c-.2-.4-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3c-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.8 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3-1.5-.7c-.2-.1-.3-.1-.5.1l-.7.8c-.1.1-.3.2-.5.1s-1-.4-1.9-1.2a7 7 0 0 1-1.3-1.6c-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.7-1.6z" />
    </svg>
  ),
  linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.9 8.9V19H3.7V8.9h3.2zM5.3 4.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM20.3 19h-3.2v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V19h-3.2V8.9h3.1v1.4h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V19z" />
    </svg>
  ),
};

const socialLabels = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  github: 'GitHub',
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
};

export const Footer = ({ content, lang, onNavigate }) => {
  const isRtl = lang === 'ar';

  const links = [
    { href: '#about', label: content.nav.about },
    { href: '#services', label: content.nav.services },
    { href: '#skills', label: content.nav.skills },
    { href: '#projects', label: content.nav.projects },
    { href: '#contact', label: content.nav.contact },
  ];

  return (
    <footer className="relative bg-[var(--bg-surface-alt)] border-t border-[var(--border-subtle)] pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]"
        >
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-base/40 bg-gold-base/10 text-[var(--gold-accent)] font-bold text-lg">
                {portfolioConfig.brand.initials}
              </span>
              <div>
                <p className="text-lg font-bold text-[var(--text-primary)] leading-tight">
                  {isRtl ? 'جعفر غدير ادريس' : 'Jaafar Ghadeer Idris'}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {content.meta.location}
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              {content.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-accent)] mb-4">
              {content.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold-accent)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-accent)] mb-4">
              {content.footer.socialsTitle}
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(portfolioData.socials).map(([key, url]) => {
                const Icon = SocialIcons[key];
                const hasLink = Boolean(url && url !== '#');
                return hasLink ? (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={socialLabels[key]}
                    title={socialLabels[key]}
                    className="h-11 w-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-gold-base hover:text-charcoal-base hover:border-gold-base flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ) : (
                  <span
                    key={key}
                    aria-label={`${socialLabels[key]} (coming soon)`}
                    title={`${socialLabels[key]}`}
                    className="h-11 w-11 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--gold-accent)] hover:border-gold-base/45 flex items-center justify-center transition-all duration-300 cursor-default"
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            {content.footer.rights}
          </p>

          <button
            type="button"
            onClick={() => onNavigate('#top')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--gold-accent)] hover:border-gold-base/45 transition-all duration-300 cursor-pointer group"
          >
            <span>{content.footer.backToTop}</span>
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};
