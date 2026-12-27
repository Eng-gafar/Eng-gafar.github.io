import { useEffect, useRef } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const fadeBetween = (progress, start, end) => clamp((progress - start) / (end - start));
const smoothBetween = (progress, start, end) => {
  const value = fadeBetween(progress, start, end);
  return value * value * (3 - 2 * value);
};

export const Hero = ({ content, lang }) => {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const backlight = stage.querySelector('.hero-backlight-motion');
    const portal = stage.querySelector('.hero-portal-motion');
    const portrait = stage.querySelector('.hero-portrait-motion');
    const fog = stage.querySelector('.hero-fog-motion');
    const fogPlanes = [...stage.querySelectorAll('.hero-fog-plane')];
    const copy = stage.querySelector('.hero-copy-motion');
    const chapterTwo = stage.querySelector('.hero-chapter-two-motion');
    const chapterTwoCaption = chapterTwo?.querySelector('.hero-title');
    const chapterTwoSub = chapterTwo?.querySelector('.hero-description');
    const cue = stage.querySelector('.hero-scroll-cue-motion');
    const about = document.getElementById('about');
    let currentProgress = 0;
    let targetProgress = 0;
    let stageStart = 0;
    let travel = 1;
    let frame = 0;

    const measureStage = () => {
      const rect = stage.getBoundingClientRect();
      stageStart = rect.top + window.scrollY;
      travel = Math.max(1, stage.offsetHeight - window.innerHeight);
    };

    const updateProgress = () => {
      targetProgress = clamp((window.scrollY - stageStart) / travel);
    };

    const paint = () => {
      currentProgress += (targetProgress - currentProgress) * 0.11;
      if (Math.abs(targetProgress - currentProgress) < 0.0005) currentProgress = targetProgress;

      const p = currentProgress;
      const portalProgress = clamp(p / 0.9);
      const portraitLiftProgress = smoothBetween(p, 0.12, 0.44);
      const portraitFadeProgress = fadeBetween(p, 0.44, 0.76);
      const fogProgress = fadeBetween(p, 0, 0.88);
      const chapterOneOut = smoothBetween(p, 0.16, 0.34);
      const chapterTwoIn = smoothBetween(p, 0.28, 0.44);
      const chapterTwoOut = smoothBetween(p, 0.58, 0.72);
      const captionIn = smoothBetween(p, 0.28, 0.42);
      const subIn = smoothBetween(p, 0.30, 0.44);
      const cueProgress = fadeBetween(p, 0, 0.16);
      const aboutProgress = smoothBetween(p, 0.72, 0.98);

      if (backlight) {
        const progress = fadeBetween(p, 0.56, 0.98);
        backlight.style.transform = `scale(${1 + 0.34 * p})`;
        backlight.style.opacity = String(1 - progress);
      }
      if (portal) {
        portal.style.transform = `translate3d(0, ${-18 * portalProgress}px, 0) scale(${1 + 0.28 * portalProgress})`;
        portal.style.opacity = String(1 - fadeBetween(p, 0.62, 0.96));
      }
      if (portrait) {
        portrait.style.transform = `translate3d(0, ${-108 * portraitLiftProgress}px, 0) scale(${1 - 0.11 * portraitFadeProgress})`;
        portrait.style.opacity = String(1 - portraitFadeProgress);
      }
      if (fog) {
        fog.style.transform = `translate3d(0, ${58 * fogProgress}px, 0) scale(${1 + 0.12 * fogProgress})`;
        fog.style.opacity = String(1 - 0.72 * fogProgress);
      }
      fogPlanes.forEach((plane, index) => {
        const horizontalOffset = index === 0 ? -24 : index === 2 ? 28 : 0;
        plane.style.transform = `translate3d(${horizontalOffset * fogProgress}px, 0, 0)`;
      });
      if (copy) {
        copy.style.transform = `translate3d(0, ${-42 * chapterOneOut}px, 0)`;
        copy.style.opacity = String(1 - chapterOneOut);
      }
      if (chapterTwo) {
        chapterTwo.style.opacity = String(chapterTwoIn * (1 - chapterTwoOut));
        chapterTwo.style.transform = `translate3d(0, ${(1 - chapterTwoIn) * 22 - chapterTwoOut * 28}px, 0)`;
      }
      if (chapterTwoCaption) {
        chapterTwoCaption.style.transform = `translate3d(0, ${(1 - captionIn) * 8}px, 0)`;
      }
      if (chapterTwoSub) {
        chapterTwoSub.style.transform = `translate3d(0, ${(1 - subIn) * 10}px, 0)`;
      }
      if (cue) {
        cue.style.transform = `translate3d(0, ${24 * cueProgress}px, 0)`;
        cue.style.opacity = String(1 - cueProgress);
      }
      if (about) {
        about.style.setProperty('--hero-about-reveal', String(aboutProgress));
        about.style.transform = `translate3d(0, ${44 * (1 - aboutProgress)}px, 0) scale(${0.985 + 0.015 * aboutProgress})`;
        about.style.opacity = String(aboutProgress);
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.0005) {
        frame = window.requestAnimationFrame(paint);
      } else {
        frame = 0;
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const handleScroll = () => {
      updateProgress();
      schedule();
    };

    const handleResize = () => {
      measureStage();
      updateProgress();
      schedule();
    };

    measureStage();
    updateProgress();
    if (about) about.dataset.heroTransition = 'true';
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    schedule();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (frame) window.cancelAnimationFrame(frame);
      if (chapterTwo) {
        chapterTwo.style.removeProperty('transform');
        chapterTwo.style.removeProperty('opacity');
      }
      if (about) {
        delete about.dataset.heroTransition;
        about.style.removeProperty('--hero-about-reveal');
        about.style.removeProperty('transform');
        about.style.removeProperty('opacity');
      }
    };
  }, []);

  return (
    <section ref={stageRef} id="top" className="hero-scroll-stage" aria-label={content.hero.name}>
      <div className="hero-sticky-viewport">
        <div className="hero-layer hero-base-layer" aria-hidden="true" />

        <div className="hero-layer hero-backlight-entry" aria-hidden="true">
          <div className="hero-backlight-motion" />
        </div>

        <div className="hero-layer hero-portal-entry" aria-hidden="true">
          <div className="hero-portal-motion">
            <div className="hero-portal-interior" />
          </div>
        </div>

        <div className="hero-layer hero-portrait-entry">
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

        <div className="hero-layer hero-fog-entry" aria-hidden="true">
          <div className="hero-fog-drift">
            <div className="hero-fog-motion">
              <div className="hero-fog-plane hero-fog-back" />
              <div className="hero-fog-plane hero-fog-mid" />
              <div className="hero-fog-plane hero-fog-front" />
            </div>
          </div>
        </div>

        <div className="hero-layer hero-copy-entry">
          <div className="hero-copy-motion" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <p className="hero-greeting">{content.hero.greeting}</p>
            <h1 className="gold-text-gradient">{content.hero.name}</h1>
          </div>
        </div>

        <div className="hero-layer hero-chapter-two-entry">
          <div className="hero-chapter-two-motion" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <p className="hero-title">{content.hero.title}</p>
            <p className="hero-description">{content.hero.subtitle}</p>
          </div>
        </div>

        <div className="hero-layer hero-cue-entry">
          <div className="hero-scroll-cue-motion" aria-hidden="true">
            <span className="hero-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
};
