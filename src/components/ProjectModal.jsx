import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Code2, Sparkles, CheckCircle2 } from 'lucide-react';
import { EASE_LUXURY } from '../utils/motion';

export const ProjectModal = ({ project, isOpen, onClose, lang, content }) => {
  const modalCopy = content.projects.modal;
  const closeButtonRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = document.querySelector('[role="dialog"]');
    openerRef.current = document.activeElement;
    closeButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const focusable = dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
      openerRef.current = null;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          aria-describedby="project-modal-description"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Surface */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.36, ease: EASE_LUXURY }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={modalCopy.close}
              ref={closeButtonRef}
              className="absolute top-4 end-4 z-20 h-10 w-10 rounded-full bg-charcoal-base/80 hover:bg-gold-base text-white hover:text-charcoal-base border border-white/15 flex items-center justify-center backdrop-blur-md transition-all duration-300 cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Hero Image */}
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-charcoal-base">
              <img
                src={project.image}
                alt={project.title[lang]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-black/25 to-transparent" />
              <div className="absolute bottom-5 inset-x-6 sm:inset-x-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold-base text-charcoal-base mb-3">
                  <Sparkles size={12} />
                  {content.projects.categories[project.category]}
                </span>
                <h3 id="project-modal-title" className="text-2xl sm:text-4xl font-bold text-white drop-shadow-sm">
                  {project.title[lang]}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Metadata row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-[var(--border-subtle)]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    {modalCopy.client}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {project.client[lang]}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    {modalCopy.role}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {project.role[lang]}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    {modalCopy.year}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {project.year}
                  </p>
                </div>
              </div>

              <p id="project-modal-description" className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {project.desc[lang]}
              </p>

              {/* Case Study Blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60">
                  <h4 className="text-sm font-bold text-[var(--gold-accent)] mb-2">
                    {modalCopy.challenge}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.challenge[lang]}
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60">
                  <h4 className="text-sm font-bold text-[var(--gold-accent)] mb-2">
                    {modalCopy.solution}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Impact Strip */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-gold-base/10 border border-gold-base/30">
                <CheckCircle2 size={20} className="text-[var(--gold-accent)] shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[var(--gold-accent)]">
                    {modalCopy.impact}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {project.impact[lang]}
                  </p>
                </div>
              </div>

              {/* Tech stack + Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                    {modalCopy.techStack}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-base hover:bg-gold-soft text-charcoal-base text-sm font-bold transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span>{modalCopy.livePreview}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-base hover:bg-gold-soft text-charcoal-base text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>{modalCopy.close}</span>
                    </button>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-subtle)] hover:border-gold-base/50 text-[var(--text-primary)] text-sm font-semibold transition-colors"
                    >
                      <Code2 size={16} />
                      <span>{modalCopy.sourceCode}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
