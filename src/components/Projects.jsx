import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { cn } from '../utils/cn';
import { EASE_LUXURY, VIEWPORT_CONFIG, fadeUpVariant } from '../utils/motion';

export const Projects = ({ content, lang, onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const filters = useMemo(
    () => [
      { id: 'all', label: content.projects.allFilter },
      { id: 'web', label: content.projects.categories.web },
      { id: 'uiux', label: content.projects.categories.uiux },
      { id: 'brand', label: content.projects.categories.brand },
    ],
    [content]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return portfolioData.projectsList;
    return portfolioData.projectsList.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[var(--bg-base)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-4">
              <span className="h-px w-8 bg-gold-base/70" />
              <span>{content.projects.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-4">
              {content.projects.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {content.projects.subtitle}
            </p>
          </motion.div>

          {/* Animated Category Filters */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.12}
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md self-start lg:self-end"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer',
                    isActive
                      ? 'text-charcoal-base'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gold-base shadow-md shadow-gold-base/30"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.62,
                  delay: Math.min(index * 0.08, 0.3),
                  ease: EASE_LUXURY,
                }}
                onClick={() => onSelectProject(project)}
                className="surface-card rounded-3xl overflow-hidden group cursor-pointer flex flex-col hover:-translate-y-1.5"
              >
                {/* Cover Image */}
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal-light">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-base/80 via-charcoal-base/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-400" />

                  {/* Top Badges */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-charcoal-base/75 text-gold-soft border border-gold-base/30 backdrop-blur-md">
                      {content.projects.categories[project.category]}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-charcoal-base/70 text-white/85 border border-white/15 backdrop-blur-md tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  {/* Hover Action Pill */}
                  <div className="absolute bottom-4 end-4 flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-base text-charcoal-base text-xs font-bold shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-350">
                    <span>{content.projects.viewProject}</span>
                    <ArrowIcon size={14} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--gold-accent)] transition-colors duration-300">
                        {project.title[lang]}
                      </h3>
                      <ArrowIcon
                        size={19}
                        className="shrink-0 mt-1 text-[var(--text-muted)] group-hover:text-[var(--gold-accent)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {project.desc[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--bg-base)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
