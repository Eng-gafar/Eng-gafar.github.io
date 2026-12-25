import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'top', key: 'intro' },
  { id: 'about', key: 'about' },
  { id: 'services', key: 'services' },
  { id: 'skills', key: 'skills' },
  { id: 'workflow', key: 'workflow' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
];

export const JourneySignal = ({ content, onNavigate }) => {
  const [activeId, setActiveId] = useState('top');
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const elements = CHAPTERS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.1, 0.25, 0.5] }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const labelFor = (chapter) => {
    if (chapter.key === 'intro') return content.hero.greeting;
    if (chapter.key === 'workflow') return content.workflow.eyebrow;
    return content.nav[chapter.key];
  };

  return (
    <aside
      className="journey-rail fixed start-3 xl:start-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      aria-label={content.hero.scrollHint}
    >
      <div className="relative flex h-[min(48vh,390px)] min-h-[270px] w-12 items-stretch justify-center">
        <svg
          viewBox="0 0 32 600"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-y-0 start-1/2 h-full w-8 -translate-x-1/2 overflow-visible rtl:translate-x-1/2"
        >
          <path
            d="M16 0 C3 66 29 132 16 200 S29 332 16 400 S3 532 16 600"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <motion.path
            d="M16 0 C3 66 29 132 16 200 S29 332 16 400 S3 532 16 600"
            fill="none"
            stroke="url(#journey-signal-gradient)"
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
            style={{ pathLength: progress }}
          />
          <defs>
            <linearGradient id="journey-signal-gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--gold-highlight)" />
              <stop offset="54%" stopColor="var(--gold-accent)" />
              <stop offset="100%" stopColor="var(--gold-highlight)" />
            </linearGradient>
          </defs>
        </svg>

        <ol className="relative flex h-full w-full flex-col items-center justify-between" dir="ltr">
          {CHAPTERS.map((chapter, index) => {
            const active = activeId === chapter.id;
            return (
              <li key={chapter.id} className="relative flex h-7 w-7 items-center justify-center">
                <button
                  type="button"
                  onClick={() => onNavigate(`#${chapter.id}`)}
                  aria-label={labelFor(chapter)}
                  aria-current={active ? 'step' : undefined}
                  title={labelFor(chapter)}
                  className="journey-node group relative grid h-7 w-7 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-highlight)]"
                >
                  <span className={`absolute inset-1.5 rounded-full border transition-all duration-300 ${active ? 'scale-125 border-[var(--gold-highlight)] bg-[var(--gold-accent)]/25' : 'border-[var(--border-subtle)] bg-[var(--bg-base)] group-hover:border-[var(--gold-highlight)]'}`} />
                  <span className={`relative h-1.5 w-1.5 rounded-full transition-all duration-300 ${active ? 'scale-125 bg-[var(--gold-highlight)]' : 'bg-[var(--text-muted)] group-hover:bg-[var(--gold-highlight)]'}`} />
                  <span className="journey-tooltip pointer-events-none absolute start-8 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] opacity-0 shadow-xl backdrop-blur-md transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:translate-x-1 group-focus-visible:opacity-100">
                    <span className="me-2 font-mono text-[var(--gold-highlight)]" dir="ltr">0{index + 1}</span>
                    {labelFor(chapter)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
};
