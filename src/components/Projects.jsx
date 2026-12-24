import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { EASE_LUXURY, VIEWPORT_CONFIG, fadeUpVariant } from '../utils/motion';

export const Projects = ({ content, lang, onSelectProject }) => {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const handleProjectTilt = (e) => {
    if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    card.dataset.tilting = 'true';
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 16}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 22}deg`);
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    card.style.setProperty('--image-x', `${(x - 0.5) * -12}px`);
    card.style.setProperty('--image-y', `${(y - 0.5) * -10}px`);
  };
  const resetProjectTilt = (e) => {
    const card = e.currentTarget;
    card.dataset.tilting = 'false';
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--image-x', '0px');
    card.style.setProperty('--image-y', '0px');
  };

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
        {/* Header */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-2xl mb-14"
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

        {/* Clean Template Grid (ready for duplicating project items in portfolioData.js) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {portfolioData.projectsList.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 56, scale: 0.94, rotateX: 9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.82,
                delay: Math.min(index * 0.11, 0.33),
                ease: EASE_LUXURY,
              }}
              style={{ transformPerspective: 1100, transformOrigin: '50% 100%' }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={project.title[lang]}
              className="project-reveal group cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <div
                onPointerMove={handleProjectTilt}
                onPointerLeave={resetProjectTilt}
                className="surface-card tilt-card project-tilt rounded-3xl overflow-hidden flex flex-col"
              >
              {/* Cover Image */}
              <div className="project-media relative aspect-[16/11] overflow-hidden bg-charcoal-light">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  loading="lazy"
                  className="project-image w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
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
                <div className="absolute bottom-4 end-4 flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 text-[#080b17] text-xs font-bold shadow-[0_10px_28px_-12px_rgba(121,101,255,.85)] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-350">
                  <span>{content.projects.viewProject}</span>
                  <ArrowIcon size={14} />
                </div>
              </div>

              {/* Card Body */}
              <div className="project-copy relative z-10 p-6 flex-1 flex flex-col justify-between">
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
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--bg-base)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
