import { motion } from 'framer-motion';
import {
  Palette,
  Code2,
  Sparkles,
  Gauge,
  MapPin,
  Layers,
  Award,
} from 'lucide-react';
import {
  VIEWPORT_CONFIG,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from '../utils/motion';

const capabilityIcons = [Palette, Code2, Sparkles, Gauge];

export const About = ({ content }) => {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[var(--bg-surface-alt)] overflow-hidden"
    >
      {/* Subtle section divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-3xl mb-14 sm:mb-16"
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

        {/* Bento Grid */}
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
            className="surface-card rounded-3xl p-7 sm:p-9 md:col-span-6 lg:col-span-7 flex flex-col justify-between relative overflow-hidden group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -end-20 w-64 h-64 rounded-full bg-gold-base/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
            />
            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-base/12 border border-gold-base/25 text-[var(--gold-accent)] mb-6">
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-base/20 border border-gold-base/40 backdrop-blur-md text-gold-soft text-xs font-semibold mb-2.5">
                <Sparkles size={12} />
                <span>{content.meta.availability}</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-white/95 leading-snug">
                {content.about.portraitCaption}
              </p>
            </div>
          </motion.div>

          {/* Core Capabilities Card */}
          <motion.div
            variants={staggerItem}
            className="surface-card rounded-3xl p-7 sm:p-8 md:col-span-6 lg:col-span-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {content.about.capabilitiesTitle}
              </h3>
              <span className="text-xs font-semibold text-[var(--gold-accent)] bg-gold-base/10 px-3 py-1 rounded-full border border-gold-base/20">
                04
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {content.about.capabilities.map((cap, idx) => {
                const Icon = capabilityIcons[idx] || Sparkles;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/55 hover:border-gold-base/40 hover:-translate-y-0.5 transition-all duration-300 group/item"
                  >
                    <div className="h-10 w-10 rounded-xl bg-gold-base/10 border border-gold-base/25 flex items-center justify-center text-[var(--gold-accent)] mb-4 group-hover/item:bg-gold-base group-hover/item:text-charcoal-base transition-colors duration-300">
                      <Icon size={18} />
                    </div>
                    <h4 className="text-base font-bold text-[var(--text-primary)] mb-1.5">
                      {cap.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Stack + Location Column */}
          <motion.div
            variants={staggerItem}
            className="md:col-span-6 lg:col-span-4 flex flex-col gap-5 sm:gap-6"
          >
            {/* Stack Card */}
            <div className="surface-card rounded-3xl p-7 flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-10 w-10 rounded-xl bg-gold-base/10 border border-gold-base/25 flex items-center justify-center text-[var(--gold-accent)]">
                  <Layers size={18} />
                </span>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {content.about.stackTitle}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {content.about.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border-subtle)] bg-[var(--bg-base)]/70 text-[var(--text-secondary)] hover:border-gold-base/50 hover:text-[var(--gold-accent)] transition-colors duration-250"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Location Card */}
            <div className="surface-card rounded-3xl p-7 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -end-10 w-36 h-36 rounded-full bg-gold-base/15 blur-2xl"
              />
              <div className="relative z-10 flex items-start gap-4">
                <span className="h-11 w-11 shrink-0 rounded-xl bg-gold-base text-charcoal-base flex items-center justify-center shadow-lg shadow-gold-base/25">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-accent)] mb-1">
                    {content.about.locationCard.label}
                  </p>
                  <p className="text-xl font-bold text-[var(--text-primary)] mb-1.5">
                    {content.about.locationCard.value}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {content.about.locationCard.note}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
