import { ArrowDown, ArrowUpRight, ArrowUpLeft, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

export const Hero = ({ content, lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const navigate = (event, target) => {
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <section id="top" className="hero-stage relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-12 pt-28 sm:px-8">
      <div aria-hidden="true" className="hero-atmosphere" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="hero-copy order-2 text-center lg:order-1 lg:col-span-7 lg:text-start">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold-base/35 bg-[var(--bg-surface)]/70 px-4 py-2 backdrop-blur-sm">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-base opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-gold-base" /></span>
            <span className="text-xs font-semibold tracking-wide text-[var(--gold-accent)] sm:text-sm">{content.hero.badge}</span>
            <Sparkles size={14} className="text-[var(--gold-accent)]" />
          </div>
          <p className="mb-2 text-sm font-medium tracking-wide text-[var(--text-muted)] sm:text-base">{content.hero.greeting}</p>
          <h1 className="mb-4 text-4xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl xl:text-7xl"><span className="gold-text-gradient">{content.hero.name}</span></h1>
          <p className="mb-5 text-xl font-semibold text-[var(--text-primary)]/95 sm:text-2xl">{content.hero.title}</p>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg lg:mx-0">{content.hero.subtitle}</p>
          <div className="mb-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#projects" onClick={(event) => navigate(event, '#projects')} className="gold-cta-shadow inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-base px-7 py-3.5 text-sm font-bold text-charcoal-base transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto sm:text-base"><span>{content.hero.primaryCta}</span><ArrowIcon size={18} /></a>
            <a href="#contact" onClick={(event) => navigate(event, '#contact')} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/65 px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-gold-base/70 hover:bg-[var(--bg-surface-alt)] sm:w-auto sm:text-base">{content.hero.secondaryCta}</a>
          </div>
          <div className="mx-auto grid max-w-lg grid-cols-3 divide-x divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2 py-4 backdrop-blur-sm rtl:divide-x-reverse lg:mx-0">
            {content.hero.stats.map((stat, index) => <div key={`${stat.label}-${index}`} className="px-2 text-center sm:px-3"><div className="gold-text-gradient text-xl font-bold tabular-nums sm:text-2xl">{stat.value}</div><div className="mt-0.5 text-[11px] text-[var(--text-muted)] sm:text-xs">{stat.label}</div></div>)}
          </div>
        </div>
        <div className="hero-portrait-column order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="hero-portrait-shell">
            <div className="hero-portrait-inner">
              <img src={portfolioConfig.brand.portrait} alt={portfolioConfig.brand.portraitAlt[lang]} width="864" height="1152" fetchPriority="high" decoding="async" className="hero-portrait-image" />
              <div className="hero-portrait-caption" aria-hidden="true"><span className="hero-caption-dot" /><span>{content.hero.greeting}</span></div>
            </div>
            <span className="hero-arc-label" aria-hidden="true">{portfolioConfig.brand.initials}</span>
          </div>
        </div>
      </div>
      <a href="#about" onClick={(event) => navigate(event, '#about')} className="hero-scroll-cue relative z-10 mt-9 flex flex-col items-center gap-2 self-center text-[var(--text-muted)] transition-colors hover:text-[var(--gold-accent)]"><span className="text-[10px] font-semibold uppercase tracking-[0.22em]">{content.hero.scrollHint}</span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)]"><ArrowDown size={15} /></span></a>
    </section>
  );
};
