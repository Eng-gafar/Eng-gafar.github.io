import { motion } from 'framer-motion';
import { Compass, PenTool, Terminal, Rocket } from 'lucide-react';
import {
  VIEWPORT_CONFIG,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from '../utils/motion';

const stepIcons = [Compass, PenTool, Terminal, Rocket];

export const Workflow = ({ content }) => {
  return (
    <section
      id="workflow"
      className="relative py-24 sm:py-32 bg-[var(--bg-surface-alt)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-4">
            <span className="h-px w-8 bg-gold-base/70" />
            <span>{content.workflow.eyebrow}</span>
            <span className="h-px w-8 bg-gold-base/70" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-4">
            {content.workflow.title}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {content.workflow.subtitle}
          </p>
        </motion.div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Connecting golden line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 inset-x-10 h-px bg-gradient-to-r from-transparent via-gold-base/45 to-transparent"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
          >
            {content.workflow.steps.map((step, index) => {
              const Icon = stepIcons[index] || Compass;
              return (
                <motion.div
                  key={step.number}
                  variants={staggerItem}
                  className="surface-card rounded-3xl p-7 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden"
                >
                  {/* Soft hover glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -end-12 w-32 h-32 rounded-full bg-gold-base/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="h-12 w-12 rounded-2xl bg-gold-base/12 border border-gold-base/30 text-[var(--gold-accent)] flex items-center justify-center group-hover:bg-gold-base group-hover:text-charcoal-base transition-colors duration-350">
                        <Icon size={20} />
                      </span>
                      <span className="text-3xl font-extrabold text-gold-base/25 group-hover:text-gold-base/55 transition-colors duration-300 tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <span className="inline-block text-[11px] font-semibold text-[var(--gold-accent)]">
                      {step.deliverable}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
