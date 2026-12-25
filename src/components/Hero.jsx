import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ArrowUpLeft, Sparkles } from 'lucide-react';
import { EASE_LUXURY } from '../lib/motion';
import { portfolioConfig } from '../data/portfolioConfig';

export const Hero = ({ content, lang, onNavigate }) => {
  const sectionRef = useRef(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-14 overflow-hidden bg-transparent"
    >
      {/* Ambient Golden Parallax Orbs */}
      <motion.div
        style={{ y: orbTopY }}
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute -top-36 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[780px] h-[780px] rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: orbBottomY }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 -end-36 w-[440px] h-[440px] rounded-full bg-gold-soft/10 blur-[110px]"
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8"
      >
        {/* Strict 2-column split: Left = Text, Right = Portrait placeholder */}
        <div
          dir="ltr"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
        >
          {/* Left Column: Text Side */}
          <motion.div
            style={{ y: textY }}
            dir={isRtl ? 'rtl' : 'ltr'}
            className="hero-scroll-layer lg:col-span-7 text-center lg:text-start order-1 lg:order-1"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold-base/30 bg-gold-base/[0.07] backdrop-blur-sm mb-7"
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
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_LUXURY }}
              className="text-sm sm:text-base font-medium text-[var(--text-muted)] mb-2.5 tracking-wide"
            >
              {content.hero.greeting}
            </motion.p>

            {/* Display Name */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.22, ease: EASE_LUXURY }}
              className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.18] mb-4"
            >
              <span className="gold-text-gradient">{content.hero.name}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EASE_LUXURY }}
              className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]/90 mb-5"
            >
              {content.hero.title}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE_LUXURY }}
              className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9"
            >
              {content.hero.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: EASE_LUXURY }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#projects');
                }}
                className="gold-cta-shadow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold-base hover:bg-gold-soft text-charcoal-base font-bold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-gold-base/55 hover:bg-gold-base/10 text-[var(--text-primary)] font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
              >
                <span>{content.hero.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.56, ease: EASE_LUXURY }}
              className="max-w-lg mx-auto lg:mx-0 grid grid-cols-3 divide-x divide-[var(--border-subtle)] rtl:divide-x-reverse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 backdrop-blur-sm py-4 px-2"
            >
              {content.hero.stats.map((stat, idx) => (
                <div key={idx} className="px-2 sm:px-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold gold-text-gradient tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Portrait: keep source framing intact and let the frame provide the contrast. */}
          <motion.div
            style={{ y: frameY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE_LUXURY }}
            className="hero-scroll-layer lg:col-span-5 flex justify-center lg:justify-end order-2 lg:order-2"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[380px] group">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-gold-base/14 via-gold-soft/7 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -end-2 w-full h-full rounded-[2rem] border border-gold-base/22"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-[0_24px_70px_-42px_rgba(0,0,0,.72)]">
                <img
                  src={portfolioConfig.brand.portrait}
                  alt={portfolioConfig.brand.portraitAlt[lang]}
                  width="1400"
                  height="1867"
                  fetchPriority="high"
                  decoding="async"
                  className="block w-full aspect-[4/5] rounded-[1.5rem] object-cover object-center"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[1.5rem] bg-gradient-to-t from-[#070910]/18 via-transparent to-white/5" />
              </div>
            </div>
          </motion.div>
        </div>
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
        transition={{ delay: 0.85, duration: 0.6 }}
        className="relative z-10 mt-10 flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--gold-accent)] transition-colors group"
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
