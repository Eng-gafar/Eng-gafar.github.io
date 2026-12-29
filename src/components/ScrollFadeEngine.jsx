import { useEffect } from 'react';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (t) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};

/**
 * Unified 60/120fps damped scroll choreography engine.
 * - Single requestAnimationFrame loop for the entire document (zero React re-renders).
 * - Only mutates GPU-composited properties: transform (translate3d) and opacity.
 * - Every [data-scroll-fade] block smoothly fades UP in from the bottom edge
 *   and fades UP out past the top edge (under the sticky navbar), reversing seamlessly on scroll up.
 * - Respects prefers-reduced-motion and automatically keeps elements near page bottom fully visible.
 */
export const ScrollFadeEngine = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = [...document.querySelectorAll('[data-scroll-fade]')];
    if (!nodes.length) return undefined;

    if (reducedMotion) {
      nodes.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return undefined;
    }

    const items = nodes.map((el) => {
      const distance = Number(el.dataset.scrollDistance) || 40;
      const isFooter = el.dataset.scrollFade === 'footer';
      const stagger = Number(el.dataset.scrollDelay) || 0;
      return {
        el,
        distance,
        isFooter,
        stagger,
        // Current damped visual values
        opacity: 1,
        y: 0,
        scale: 1,
        // Cached layout geometry (recomputed on resize / content change)
        top: 0,
        height: 0,
        initialized: false,
      };
    });

    let vh = window.innerHeight;
    let maxScroll = 1;
    let rafId = 0;
    let lastTime = 0;

    const measure = () => {
      vh = window.innerHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const scrollY = window.scrollY;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        // Measure layout position without being skewed by our own translateY transform
        const prevTransform = item.el.style.transform;
        item.el.style.transform = 'none';
        const rect = item.el.getBoundingClientRect();
        item.top = rect.top + scrollY;
        item.height = rect.height;
        item.el.style.transform = prevTransform;
      }
    };

    const computeTarget = (item, scrollY) => {
      const viewTop = item.top - scrollY;
      const viewBottom = viewTop + item.height;

      // Footer & elements at very bottom stay crisp when scrolled to bottom
      if (item.isFooter && scrollY >= maxScroll - 24) {
        return { opacity: 1, y: 0, scale: 1 };
      }

      // Entry zone: smoothly rises from bottom of viewport and reaches full clarity nicely above center
      const enterStart = vh * 1.0 - item.stagger * 14;
      const enterSpan = Math.max(170, Math.min(300, vh * 0.30));
      const enterRaw = (enterStart - viewTop) / enterSpan;
      const enterT = smoothstep(enterRaw);

      // Exit zone: visibly drifts upward and dissolves smoothly as the element nears the sticky navbar
      let exitT = 0;
      if (!item.isFooter) {
        const exitStart = Math.max(210, vh * 0.28);
        const exitSpan = Math.max(165, Math.min(260, vh * 0.25));
        const exitRaw = (exitStart - viewBottom) / exitSpan;
        exitT = smoothstep(exitRaw);
      }

      // Tall blocks straddling the middle reading band stay 100% crisp
      if (viewTop <= vh * 0.62 && viewBottom >= Math.max(210, vh * 0.28)) {
        return { opacity: 1, y: 0, scale: 1 };
      }

      const opacity = clamp(enterT * (1 - exitT));
      const y = (1 - enterT) * item.distance - exitT * (item.distance * 0.92);
      const scale = 0.972 + 0.028 * clamp(enterT * (1 - exitT * 0.7));

      return { opacity, y, scale };
    };

    const tick = (now) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential damping (silky at 60Hz, 120Hz, 144Hz)
      const factor = 1 - Math.exp(-10.5 * dt);
      const scrollY = window.scrollY;
      let needsAnotherFrame = false;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const target = computeTarget(item, scrollY);

        if (!item.initialized) {
          item.opacity = target.opacity;
          item.y = target.y;
          item.scale = target.scale;
          item.initialized = true;
        } else {
          item.opacity += (target.opacity - item.opacity) * factor;
          item.y += (target.y - item.y) * factor;
          item.scale += (target.scale - item.scale) * factor;

          if (Math.abs(target.opacity - item.opacity) < 0.002) item.opacity = target.opacity;
          else needsAnotherFrame = true;

          if (Math.abs(target.y - item.y) < 0.08) item.y = target.y;
          else needsAnotherFrame = true;

          if (Math.abs(target.scale - item.scale) < 0.0006) item.scale = target.scale;
          else needsAnotherFrame = true;
        }

        item.el.style.opacity = item.opacity.toFixed(3);
        item.el.style.transform = `translate3d(0, ${item.y.toFixed(2)}px, 0) scale(${item.scale.toFixed(4)})`;
        item.el.style.pointerEvents = item.opacity < 0.15 ? 'none' : '';
      }

      if (needsAnotherFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      measure();
      schedule();
    };

    // Re-measure once fonts/images finish laying out
    measure();
    schedule();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
            schedule();
          })
        : null;
    if (resizeObserver) resizeObserver.observe(document.body);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      items.forEach((item) => {
        item.el.style.removeProperty('opacity');
        item.el.style.removeProperty('transform');
        item.el.style.removeProperty('pointer-events');
      });
    };
  }, []);

  return null;
};
