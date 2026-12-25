import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Compass, PenTool, Terminal, Rocket, Check, Layers, MousePointer2, Sparkles } from 'lucide-react';

const stepIcons = [Compass, PenTool, Terminal, Rocket];

const Scene = ({ step, index, reduceMotion }) => {
  const enter = reduceMotion ? { duration: 0.01 } : { duration: 0.38, ease: [0.22, 1, 0.36, 1] };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={index}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985, filter: 'blur(3px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -8, scale: 0.99, filter: 'blur(2px)' }}
        transition={enter}
        className="relative w-full max-w-xl"
        aria-live="polite"
      >
        <div className="rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[0_28px_90px_-35px_rgba(0,0,0,.55)] sm:p-7">
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2.5" dir="ltr">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-accent)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--gold-highlight)]" />
            </div>
            <span className="font-mono text-[10px] tracking-[.18em] text-[var(--text-muted)]" dir="ltr">JA — {step.number}</span>
          </div>

          {index === 0 && (
            <div className="grid min-h-56 grid-cols-[1fr_auto] items-center gap-5">
              <div className="space-y-3">
                <div className="h-2 w-16 rounded-full bg-[var(--gold-accent)]/80" />
                <div className="h-3 w-4/5 rounded-full bg-[var(--text-primary)]/75" />
                <div className="h-2 w-full rounded-full bg-[var(--text-primary)]/15" />
                <div className="h-2 w-3/4 rounded-full bg-[var(--text-primary)]/10" />
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--gold-accent)]/10 px-3 py-2 text-[10px] text-[var(--gold-highlight)]">
                  <MousePointer2 size={12} />
                  <span>{step.deliverable}</span>
                </div>
              </div>
              <div className="relative grid h-28 w-28 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--gold-accent)]/[.06] sm:h-36 sm:w-36">
                <span className="absolute inset-3 rounded-full border border-dashed border-[var(--gold-highlight)]/20" />
                <span className="absolute inset-7 rounded-full border border-[var(--gold-highlight)]/15" />
                <Compass size={36} strokeWidth={1.2} className="text-[var(--gold-highlight)]" />
                <span className="absolute -end-1 top-1/4 h-2 w-2 rounded-full bg-[var(--gold-highlight)] shadow-[0_0_16px_4px_rgba(197,165,104,.45)]" />
              </div>
            </div>
          )}

          {index === 1 && (
            <div className="min-h-56">
              <div className="mb-4 flex items-center justify-between">
                <div className="space-y-2"><div className="h-2 w-20 rounded-full bg-white/70" /><div className="h-2 w-32 rounded-full bg-white/15" /></div>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-strong)] bg-[var(--gold-accent)]/10 text-[var(--gold-highlight)]"><PenTool size={17} /></span>
              </div>
              <div className="grid grid-cols-[1.25fr_.75fr] gap-3">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3">
                  <div className="mb-3 h-20 rounded-xl bg-gradient-to-br from-[var(--gold-highlight)]/35 via-[var(--gold-accent)]/15 to-[var(--bg-surface-alt)]" />
                  <div className="mb-2 h-2 w-2/3 rounded-full bg-[var(--text-primary)]/65" />
                  <div className="h-2 w-full rounded-full bg-[var(--text-primary)]/10" />
                  <div className="mt-3 h-7 w-20 rounded-full bg-[var(--gold-accent)]/80" />
                </div>
                <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3">
                  <div className="flex gap-1.5"><i className="h-4 w-4 rounded-full bg-[var(--gold-accent)]" /><i className="h-4 w-4 rounded-full bg-[var(--gold-highlight)]/80" /><i className="h-4 w-4 rounded-full bg-[var(--text-muted)]/55" /></div>
                  <div className="h-2 rounded-full bg-[var(--text-primary)]/20" /><div className="h-2 w-4/5 rounded-full bg-[var(--text-primary)]/10" />
                  <div className="mt-4 flex h-12 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)]"><Layers size={17} className="text-[var(--text-muted)]" /></div>
                </div>
              </div>
              <p className="mt-3 truncate text-[10px] text-[var(--text-muted)]">{step.deliverable}</p>
            </div>
          )}

          {index === 2 && (
            <div className="min-h-56 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 sm:p-5" dir="ltr">
              <div className="mb-5 flex items-center gap-2 text-[10px] text-[var(--text-muted)]"><Terminal size={14} /><span>production / build</span><span className="ms-auto text-[var(--gold-highlight)]">● ready</span></div>
              <div className="space-y-3 font-mono text-[11px] sm:text-xs">
                <p className="text-[var(--gold-highlight)]"><span className="text-[var(--text-muted)]">01</span> const experience = {'{'}</p>
                <p className="ps-7 text-[var(--text-secondary)]"><span className="text-[var(--text-muted)]">02</span> responsive: true,</p>
                <p className="ps-7 text-[var(--text-secondary)]"><span className="text-[var(--text-muted)]">03</span> motion: <span className="text-[var(--gold-highlight)]">'intentional'</span>,</p>
                <p className="ps-7 text-[var(--text-secondary)]"><span className="text-[var(--text-muted)]">04</span> performance: <span className="text-[var(--gold-highlight)]">'fast'</span></p>
                <p className="text-[var(--gold-highlight)]"><span className="text-[var(--text-muted)]">05</span> {'}'};</p>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-[10px] text-[var(--text-secondary)]"><Check size={13} className="text-[var(--gold-highlight)]" />{step.deliverable}</div>
            </div>
          )}

          {index === 3 && (
            <div className="grid min-h-56 place-items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-6 text-center">
              <div>
                <div className="relative mx-auto mb-4 grid h-20 w-20 place-items-center rounded-[1.6rem] border border-[var(--border-strong)] bg-[var(--gold-accent)]/10 text-[var(--gold-highlight)] shadow-[0_0_55px_-14px_rgba(197,165,104,.4)]">
                  <Rocket size={34} strokeWidth={1.3} />
                  <span className="absolute -end-1 -top-1 h-4 w-4 rounded-full border-2 border-[var(--bg-surface-alt)] bg-[var(--gold-highlight)]" />
                </div>
                <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-[var(--text-primary)]"><Sparkles size={14} className="text-[var(--gold-highlight)]" />{step.title}</div>
                <p className="text-xs text-[var(--text-secondary)]">{step.deliverable}</p>
                <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true"><span className="h-1 w-10 rounded-full bg-[var(--gold-highlight)]/70" /><span className="h-1 w-6 rounded-full bg-[var(--gold-accent)]/45" /><span className="h-1 w-3 rounded-full bg-[var(--text-muted)]/45" /></div>
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-[var(--text-primary)]">{step.title}</span>
            <span className="shrink-0 font-mono text-xs text-[var(--gold-highlight)]" dir="ltr">{step.number} / 04</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export const Workflow = ({ content }) => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
      const nextIndex = Math.min(3, Math.floor(progress * 4));
      setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    }
  });

  const steps = content.workflow.steps;
  const activeStep = steps[activeIndex] || steps[0];
  const handleStepSelect = (index) => setActiveIndex(index);

  return (
    <section
      ref={sectionRef}
      id="workflow"
      className="relative bg-[var(--bg-surface-alt)] lg:min-h-[230svh]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-accent)]/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-center lg:py-8">
        <div className="mb-9 max-w-3xl lg:mb-10">
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold text-[var(--gold-accent)]">
            <span className="h-px w-8 bg-[var(--gold-accent)]/70" />
            <span>{content.workflow.eyebrow}</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-[1.2] tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {content.workflow.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {content.workflow.subtitle}
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative space-y-2" role="tablist" aria-label={content.workflow.eyebrow}>
              <div className="absolute bottom-5 top-5 start-[1.15rem] w-px bg-[var(--border-subtle)]" aria-hidden="true" />
              {steps.map((step, index) => {
                const Icon = stepIcons[index] || Compass;
                const selected = index === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    id={`workflow-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="workflow-panel"
                    onClick={() => handleStepSelect(index)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                        event.preventDefault();
                        const next = (index + 1) % steps.length;
                        handleStepSelect(next);
                        document.getElementById(`workflow-tab-${next}`)?.focus();
                      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                        event.preventDefault();
                        const next = (index - 1 + steps.length) % steps.length;
                        handleStepSelect(next);
                        document.getElementById(`workflow-tab-${next}`)?.focus();
                      }
                    }}
                    className={`group relative z-10 flex w-full items-center gap-4 rounded-2xl border p-3.5 text-start transition-[background-color,border-color,transform] duration-200 sm:p-4 ${selected ? 'workflow-step-active' : 'border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--gold-accent)]/[.025]'}`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ${selected ? 'border-[var(--border-strong)] bg-[var(--gold-accent)]/15 text-[var(--gold-highlight)]' : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'}`}>
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-semibold transition-colors ${selected ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>{step.title}</span>
                      <span className="mt-1 block truncate text-xs text-[var(--text-muted)]">{step.deliverable}</span>
                    </span>
                    <span className={`font-mono text-xs tabular-nums ${selected ? 'text-[var(--gold-highlight)]' : 'text-[var(--text-muted)]'}`} dir="ltr">{step.number}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div id="workflow-panel" role="tabpanel" aria-labelledby={`workflow-tab-${activeIndex}`} className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">{activeStep.title}</h3>
              <span className="text-xs text-[var(--text-muted)]" dir="ltr">{String(activeIndex + 1).padStart(2, '0')} / 04</span>
            </div>
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{activeStep.desc}</p>
            <Scene step={activeStep} index={activeIndex} reduceMotion={reduceMotion} />
          </div>
        </div>

        <div className="mt-8 hidden h-1 overflow-hidden rounded-full bg-[var(--border-subtle)] lg:block" aria-hidden="true">
          <motion.div className="h-full origin-start rounded-full bg-gradient-to-r from-[var(--gold-accent)] to-[var(--gold-highlight)]" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
};
