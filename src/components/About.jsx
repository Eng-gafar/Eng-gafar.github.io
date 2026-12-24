import { motion } from 'framer-motion';
import {
  Palette,
  Code2,
  Sparkles,
  Smartphone,
  ShoppingBag,
  Gauge,
  MapPin,
  Layers,
  Award,
} from 'lucide-react';
import { SKILL_META } from './SkillIcons';
import {
  VIEWPORT_CONFIG,
  CARD_HOVER,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

const capabilityIcons = [
  Palette,
  Code2,
  Sparkles,
  Smartphone,
  ShoppingBag,
  Gauge,
];

// Lightweight GPU spotlight tracker (no React re-renders)
const handleCardSpotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const handleSkillTilt = (e) => {
  if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  card.dataset.tilting = 'true';
  card.style.setProperty('--tilt-x', `${(0.5 - y) * 14}deg`);
  card.style.setProperty('--tilt-y', `${(x - 0.5) * 22}deg`);
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  card.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const resetSkillTilt = (e) => {
  const card = e.currentTarget;
  card.dataset.tilting = 'false';
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
};

export const About = ({ content, lang }) => {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[var(--bg-surface-alt)]/55 overflow-hidden"
    >
      {/* Subtle section divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* About Intro + Philosophy & Visual Row */}
        <div>
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="max-w-3xl mb-14"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-4">
              <span className="h-px w-8 bg-gold-base/70" />
              <span>{content.about.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-5">
              {content.about.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {content.about.lead}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5 sm:gap-6"
          >
            {/* Philosophy / Main Bio Card */}
            <motion.div
              variants={staggerItem}
              whileHover={CARD_HOVER}
              onMouseMove={handleCardSpotlight}
              className="surface-card rounded-3xl p-7 sm:p-9 md:col-span-6 lg:col-span-7 flex flex-col justify-between relative group"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -end-20 w-64 h-64 rounded-full bg-gold-base/10 blur-3xl transition-opacity duration-500 group-hover:opacity-90 opacity-50"
              />
              <div className="relative z-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-base/10 border border-gold-base/25 text-[var(--gold-accent)] mb-6">
                  <Award size={22} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-4">
                  {content.about.bioCard.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed text-base sm:text-lg max-w-2xl">
                  {content.about.bioCard.body}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4">
                {content.about.highlights.map((item, i) => (
                  <div key={i}>
                    <div className="text-2xl sm:text-3xl font-bold gold-text-gradient tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 leading-snug">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Editorial Visual Card */}
            <motion.div
              variants={staggerItem}
              whileHover={CARD_HOVER}
              className="surface-card rounded-3xl overflow-hidden md:col-span-6 lg:col-span-5 relative group min-h-[340px]"
            >
              <img
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1400&auto=format&fit=crop"
                alt="Minimalist digital workspace"
                loading="lazy"
                className="w-full h-full object-cover grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-base via-charcoal-base/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-base/20 border border-gold-base/40 backdrop-blur-sm text-gold-soft text-xs font-semibold mb-2.5">
                  <Sparkles size={12} />
                  <span>{content.meta.availability}</span>
                </div>
                <p className="text-sm sm:text-base font-medium text-white/95 leading-snug">
                  {content.about.portraitCaption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Standalone Services Section (#services) — No outer container box */}
        <div id="services" className="scroll-mt-28">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-wrap items-end justify-between gap-4 mb-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-3">
                <span className="h-px w-8 bg-gold-base/70" />
                <span>{content.nav.services}</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {content.about.capabilitiesTitle}
              </h3>
            </div>
            <span className="text-xs font-semibold text-[var(--gold-accent)] bg-gold-base/10 px-3.5 py-1.5 rounded-full border border-gold-base/25 tabular-nums">
              0{content.about.capabilities.length}
            </span>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {content.about.capabilities.map((cap, idx) => {
              const Icon = capabilityIcons[idx] || Sparkles;
              return (
                <motion.article
                  key={idx}
                  variants={staggerItem}
                  className="h-full"
                >
                  <div
                    onPointerMove={handleSkillTilt}
                    onPointerLeave={resetSkillTilt}
                    className="surface-card tilt-card service-tilt h-full rounded-3xl p-7 sm:p-8 flex items-start gap-5 group/item"
                  >
                    <div className="service-icon relative z-10 h-12 w-12 shrink-0 rounded-2xl bg-gold-base/10 border border-gold-base/25 flex items-center justify-center text-[var(--gold-accent)] group-hover/item:bg-gold-base group-hover/item:text-charcoal-base transition-colors duration-300">
                      <Icon size={21} />
                    </div>
                    <div className="service-copy relative z-10 min-w-0">
                      <h4 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2 group-hover/item:text-[var(--gold-accent)] transition-colors duration-300">
                        {cap.title}
                      </h4>
                      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Standalone Skills / Technologies (#skills) — No outer container box */}
        <div id="skills" className="scroll-mt-28 space-y-10">
          <div>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="flex flex-wrap items-end justify-between gap-4 mb-8"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-3">
                  <span className="h-px w-8 bg-gold-base/70" />
                  <span>{content.nav.skills}</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-3">
                  <span className="h-10 w-10 rounded-xl bg-gold-base/10 border border-gold-base/25 flex items-center justify-center text-[var(--gold-accent)]">
                    <Layers size={19} />
                  </span>
                  <span>{content.about.stackTitle}</span>
                </h3>
              </div>
              <span className="text-xs font-semibold text-[var(--gold-accent)] bg-gold-base/10 px-3.5 py-1.5 rounded-full border border-gold-base/25 tabular-nums">
                0{content.about.stack.length}
              </span>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {content.about.stack.map((tech) => {
                const meta = SKILL_META[tech];
                const TechIcon = meta?.Icon;
                return (
                  <motion.div
                    key={tech}
                    variants={staggerItem}
                    className="h-full"
                  >
                    <div
                      onPointerMove={handleSkillTilt}
                      onPointerLeave={resetSkillTilt}
                      style={{ '--skill-rgb': meta?.rgb || '212, 175, 55' }}
                      className="skill-card h-full rounded-3xl p-5 sm:p-6 flex items-center gap-4 group cursor-default"
                    >
                      <div
                        className="skill-icon relative z-10 h-16 w-16 shrink-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/85 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{
                          boxShadow: `inset 0 0 24px -10px rgba(${meta?.rgb || '212, 175, 55'}, 0.32)`,
                        }}
                      >
                        {TechIcon && <TechIcon className="w-10 h-10" />}
                      </div>

                      <div className="skill-copy relative z-10 min-w-0">
                        <h4
                          dir="ltr"
                          className="text-lg font-bold text-[var(--text-primary)] leading-tight text-start"
                        >
                          {tech}
                        </h4>
                        {meta?.category && (
                          <span className="inline-block mt-1.5 text-xs font-medium text-[var(--text-muted)] tracking-wide">
                            {meta.category[lang]}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Upgraded Location & Availability Card (Homs, Syria) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            whileHover={CARD_HOVER}
            onMouseMove={handleCardSpotlight}
            className="surface-card rounded-3xl p-7 sm:p-9 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -end-16 w-56 h-56 rounded-full bg-gold-base/10 blur-3xl"
            />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <span className="h-14 w-14 shrink-0 rounded-2xl bg-gold-base/12 border border-gold-base/30 text-[var(--gold-accent)] flex items-center justify-center">
                  <MapPin size={24} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold-accent)] mb-1.5">
                    {content.about.locationCard.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight mb-1.5">
                    {content.about.locationCard.value}
                  </p>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                    {content.about.locationCard.note}
                  </p>
                </div>
              </div>

              {/* Subtle Live Availability Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-gold-base/30 bg-gold-base/[0.07] self-start sm:self-center shrink-0">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {content.meta.availability}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
