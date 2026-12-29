import { useEffect, useRef } from 'react';
import { ArrowDownLeft, ArrowDownRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const range = (p, start, end) => clamp((p - start) / (end - start));
const smoothstep = (p, start, end) => {
  const t = range(p, start, end);
  return t * t * (3 - 2 * t);
};

const MARQUEE_ITEMS_AR = [
  'هندسة واجهات أمامية',
  'تصميم تجارب المستخدم',
  'موشن تفاعلي سلس',
  'أنظمة تصميم قابلة للتوسع',
  'أداء فائق السرعة',
  'دعم العربية والإنجليزية',
];

const MARQUEE_ITEMS_EN = [
  'FRONTEND ENGINEERING',
  'UI/UX EXPERIENCE DESIGN',
  '60FPS INTERACTIVE MOTION',
  'SCALABLE DESIGN SYSTEMS',
  'HIGH PERFORMANCE WEB',
  'RTL & LTR PRECISION',
];

export const Hero = ({ content, lang, onNavigate }) => {
  const stageRef = useRef(null);
  const isRtl = lang === 'ar';

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    // Every animated node here has NO CSS fill-mode animation, so inline transforms/opacity always respond 100%!
    const badge = stage.querySelector('.hero-scroll-badge');
    const greeting = stage.querySelector('.hero-scroll-greeting');
    const displayName = stage.querySelector('.hero-scroll-name');
    const roleTitle = stage.querySelector('.hero-scroll-role');
    const description = stage.querySelector('.hero-scroll-desc');
    const actionsRow = stage.querySelector('.hero-scroll-actions');
    const statsRow = stage.querySelector('.hero-scroll-stats');
    const portraitMotion = stage.querySelector('.hero-portrait-motion');
    const circle = stage.querySelector('.hero-portrait-circle');
    const orbit = stage.querySelector('.hero-portrait-orbit');
    const halo = stage.querySelector('.hero-portrait-halo');
    const cue = stage.querySelector('.hero-scroll-cue');

    let currentP = 0;
    let targetP = 0;
    let stageTop = 0;
    let travel = 1;
    let rafId = 0;
    let lastTime = 0;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      travel = Math.max(1, stage.offsetHeight - window.innerHeight);
    };

    const updateTarget = () => {
      targetP = clamp((window.scrollY - stageTop) / travel);
    };

    const paint = (now) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent damping matching ScrollFadeEngine for unified 60/120/144Hz feel
      const factor = 1 - Math.exp(-10.5 * dt);
      currentP += (targetP - currentP) * factor;
      if (Math.abs(targetP - currentP) < 0.0003) currentP = targetP;

      const p = currentP;

      // Staggered kinetic fade-out upward for EVERY text element in the Hero copy column
      const badgeOut = smoothstep(p, 0.06, 0.42);
      const greetOut = smoothstep(p, 0.10, 0.46);
      const nameOut = smoothstep(p, 0.16, 0.56);
      const roleOut = smoothstep(p, 0.22, 0.64);
      const descOut = smoothstep(p, 0.28, 0.72);
      const actionsOut = smoothstep(p, 0.36, 0.80);
      const statsOut = smoothstep(p, 0.44, 0.90);

      // Expanding & fading circle centered behind portrait
      const circleExpand = smoothstep(p, 0.0, 0.88);
      const portraitExit = smoothstep(p, 0.28, 0.96);
      const cueFade = smoothstep(p, 0.0, 0.15);

      if (badge) {
        badge.style.transform = `translate3d(0, ${-44 * badgeOut}px, 0)`;
        badge.style.opacity = String(1 - badgeOut);
      }
      if (greeting) {
        greeting.style.transform = `translate3d(0, ${-48 * greetOut}px, 0)`;
        greeting.style.opacity = String(1 - greetOut);
      }
      if (displayName) {
        displayName.style.transform = `translate3d(0, ${-64 * nameOut}px, 0) scale(${1 - 0.04 * nameOut})`;
        displayName.style.opacity = String(1 - nameOut);
      }
      if (roleTitle) {
        roleTitle.style.transform = `translate3d(0, ${-56 * roleOut}px, 0)`;
        roleTitle.style.opacity = String(1 - roleOut);
      }
      if (description) {
        description.style.transform = `translate3d(0, ${-50 * descOut}px, 0)`;
        description.style.opacity = String(1 - descOut);
      }
      if (actionsRow) {
        actionsRow.style.transform = `translate3d(0, ${-42 * actionsOut}px, 0)`;
        actionsRow.style.opacity = String(1 - actionsOut);
      }
      if (statsRow) {
        statsRow.style.transform = `translate3d(0, ${-36 * statsOut}px, 0)`;
        statsRow.style.opacity = String(1 - statsOut);
      }

      // Circle expands generously outward while fading smoothly away
      if (circle) {
        circle.style.transform = `scale(${1 + 1.45 * circleExpand})`;
        circle.style.opacity = String(1 - smoothstep(p, 0.15, 0.88));
      }
      if (orbit) {
        orbit.style.transform = `rotate(${p * 72}deg) scale(${1 + 1.05 * circleExpand})`;
        orbit.style.opacity = String(0.72 * (1 - smoothstep(p, 0.12, 0.85)));
      }
      if (halo) {
        halo.style.transform = `scale(${1 + 1.2 * circleExpand})`;
        halo.style.opacity = String(1 - smoothstep(p, 0.18, 0.92));
      }

      // Portrait lifts smoothly upward and fades gracefully with the text
      if (portraitMotion) {
        portraitMotion.style.transform = `translate3d(0, ${-68 * portraitExit}px, 0) scale(${1 + 0.06 * smoothstep(p, 0, 0.6)})`;
        portraitMotion.style.opacity = String(1 - portraitExit);
      }

      if (cue) {
        cue.style.opacity = String(1 - cueFade);
        cue.style.transform = `translate3d(0, ${14 * cueFade}px, 0)`;
      }

      if (Math.abs(targetP - currentP) >= 0.0003) {
        rafId = window.requestAnimationFrame(paint);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(paint);
    };

    const handleScroll = () => {
      updateTarget();
      schedule();
    };

    const handleResize = () => {
      measure();
      updateTarget();
      schedule();
    };

    measure();
    updateTarget();
    currentP = targetP;

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    schedule();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleAction = (e, target) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(target);
      return;
    }
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const PrimaryIcon = isRtl ? ArrowUpLeft : ArrowUpRight;
  const SecondaryIcon = isRtl ? ArrowDownLeft : ArrowDownRight;
  const marqueeItems = isRtl ? MARQUEE_ITEMS_AR : MARQUEE_ITEMS_EN;

  return (
    <section
      ref={stageRef}
      id="top"
      className="hero-scroll-stage"
      aria-label={content.hero.name}
    >
      <div className="hero-sticky-viewport">
        {/* Soft transparent studio ambient tint (lets autonomous ConstellationBackground shine through) */}
        <div className="hero-bg-tint" aria-hidden="true" />

        <div className="hero-container" dir={isRtl ? 'rtl' : 'ltr'}>
          {/* Copy Column — mount animation is on wrapper; scroll fade/translate lives on inner nodes */}
          <div className="hero-copy-entrance">
            <div className="hero-copy-col">
              <div className="hero-scroll-node hero-scroll-badge">
                <div className="hero-badge-pill">
                  <span className="hero-badge-dot" aria-hidden="true" />
                  <span>{content.hero.badge}</span>
                </div>
              </div>

              <div className="hero-scroll-node hero-scroll-greeting">
                <p className="hero-greeting">{content.hero.greeting}</p>
              </div>

              <div className="hero-scroll-node hero-scroll-name">
                <h1 className="hero-display-name">{content.hero.name}</h1>
              </div>

              <div className="hero-scroll-node hero-scroll-role">
                <h2 className="hero-role-title">{content.hero.title}</h2>
              </div>

              <div className="hero-scroll-node hero-scroll-desc">
                <p className="hero-description">{content.hero.subtitle}</p>
              </div>

              <div className="hero-scroll-node hero-scroll-actions">
                <div className="hero-actions-row">
                  <a
                    href="#projects"
                    onClick={(e) => handleAction(e, '#projects')}
                    className="hero-btn-primary"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <PrimaryIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => handleAction(e, '#contact')}
                    className="hero-btn-secondary"
                  >
                    <span>{content.hero.secondaryCta}</span>
                    <SecondaryIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {content.hero.stats?.length > 0 && (
                <div className="hero-scroll-node hero-scroll-stats">
                  <div className="hero-stats-row">
                    {content.hero.stats.map((stat) => (
                      <div key={stat.label} className="hero-stat-item">
                        <span className="hero-stat-value" dir="ltr">{stat.value}</span>
                        <span className="hero-stat-label">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Portrait Column — optically centered inside expanding golden circle (NO box!) */}
          <div className="hero-visual-col">
            <div className="hero-portrait-stage">
              <div className="hero-portrait-halo" aria-hidden="true" />
              <div className="hero-portrait-circle" aria-hidden="true" />
              <div className="hero-portrait-orbit" aria-hidden="true" />

              <div className="hero-portrait-motion">
                <img
                  src="./jaafar-portrait-transparent.png"
                  alt={portfolioConfig.brand.portraitAlt[lang]}
                  width="864"
                  height="1152"
                  fetchPriority="high"
                  decoding="async"
                  className="hero-portrait-image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Autonomous Infinite Marquee Ribbon (completely independent of scroll) */}
        <div className="hero-marquee-wrap" aria-hidden="true" dir="ltr">
          <div className="hero-marquee-auto-track">
            <div className="hero-marquee-group">
              {marqueeItems.map((item, idx) => (
                <span key={`a-${idx}`} className="hero-marquee-item" dir={isRtl ? 'rtl' : 'ltr'}>
                  <span>{item}</span>
                  <span className="hero-marquee-dot">✦</span>
                </span>
              ))}
            </div>
            <div className="hero-marquee-group" aria-hidden="true">
              {marqueeItems.map((item, idx) => (
                <span key={`b-${idx}`} className="hero-marquee-item" dir={isRtl ? 'rtl' : 'ltr'}>
                  <span>{item}</span>
                  <span className="hero-marquee-dot">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="hero-scroll-cue" aria-hidden="true">
          <span className="hero-scroll-label">{content.hero.scrollHint}</span>
          <span className="hero-scroll-track">
            <span className="hero-scroll-line" />
          </span>
        </div>
      </div>
    </section>
  );
};
