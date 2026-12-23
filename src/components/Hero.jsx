import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ArrowUpLeft, Sparkles } from 'lucide-react';
import { EASE_LUXURY } from '../utils/motion';

export const Hero = ({ content, lang, onNavigate }) => {
  const sectionRef = useRef(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-[var(--bg-base)]"
    >
      {/* Architectural Grid Backdrop */}
      <div className="absolute inset-0 grid-backdrop pointer-events-none opacity-65" />

      {/* Ambient Golden Parallax Orbs */}
      <motion.div
        style={{ y: orbTopY }}
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -top-36 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[780px] h-[780px] rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: orbBottomY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -end-40 w-[440px] h-[440px] rounded-full bg-gold-soft/10 blur-[110px]"
      />

      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] aspect-square rounded-full border border-gold-base/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-[min(70vw,540px)] aspect-square rounded-full border border-gold-base/[0.08]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center"
      >
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold-base/30 bg-gold-base/[0.07] backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-base opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-base" />
          </span>
          <span className="text-xs sm:text-sm font-medium text-[var(--gold-accent)] tracking-wide">
            {content.hero.badge}
          </span>
          <Sparkles size={14} className="text-[var(--gold-accent)] hidden sm:inline" />
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_LUXURY }}
          className="text-sm sm:text-base font-medium text-[var(--text-muted)] mb-3 tracking-wide"
        >
          {content.hero.greeting}
        </motion.p>

        {/* Display Name */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: EASE_LUXURY }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.15] text-[var(--text-primary)] mb-5"
        >
          <span className="gold-text-gradient">{content.hero.name}</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.34, ease: EASE_LUXURY }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--text-primary)]/90 mb-5"
        >
          {content.hero.title}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.42, ease: EASE_LUXURY }}
          className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed font-normal mb-10"
        >
          {content.hero.subtitle}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE_LUXURY }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#projects');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-base hover:bg-gold-soft text-charcoal-base font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_18px_40px_-14px_rgba(212,175,55,0.65)] hover:-translate-y-1"
          >
            <span>{content.hero.primaryCta}</span>
            <ArrowIcon size={18} />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#contact');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-gold-base/55 hover:bg-gold-base/10 text-[var(--text-primary)] font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
          >
            <span>{content.hero.secondaryCta}</span>
          </a>
        </motion.div>

        {/* Metrics Row */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.62, ease: EASE_LUXURY }}
          className="max-w-3xl mx-auto grid grid-cols-3 divide-x divide-[var(--border-subtle)] rtl:divide-x-reverse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 backdrop-blur-xl py-5 px-3 sm:px-6"
        >
          {content.hero.stats.map((stat, idx) => (
            <div key={idx} className="px-2 sm:px-4">
              <div className="text-2xl sm:text-3xl font-bold gold-text-gradient tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('#about');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mt-12 flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--gold-accent)] transition-colors group"
      >
        <span className="text-[11px] font-medium tracking-widest uppercase">
          {content.hero.scrollHint}
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] group-hover:border-gold-base/50 transition-colors"
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  );
};
