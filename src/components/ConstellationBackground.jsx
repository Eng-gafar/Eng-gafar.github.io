import { useEffect, useRef } from 'react';

export const ConstellationBackground = ({ theme, palette }) => {
  const canvasRef = useRef(null);
  const { starNodeRgb, starLineRgb } = palette;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isDark = theme === 'dark';
    const nodeColor = starNodeRgb;
    const lineColor = starLineRgb;
    const nodeAlphaScale = isDark ? 0.56 : 0.34;
    const lineAlphaScale = isDark ? 0.24 : 0.14;

    // Balanced autonomous particle density for silky 60fps
    const area = width * height;
    const count = isCoarsePointer
      ? Math.min(Math.max(Math.floor(area / 42000), 18), 30)
      : Math.min(Math.max(Math.floor(area / 24000), 34), 68);
    const maxDist = 155;
    const maxDistSq = maxDist * maxDist;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.5 + 0.9,
      pulse: Math.random() * Math.PI * 2,
    }));

    window.addEventListener('resize', resize, { passive: true });

    let rafId = null;
    let isVisible = !document.hidden;

    // Purely autonomous drift — unaffected by mouse or scroll
    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.pulse += 0.016;

          if (n.x < -12) n.x = width + 12;
          else if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          else if (n.y > height + 12) n.y = -12;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * lineAlphaScale;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        const twinkle = 0.75 + Math.sin(n.pulse) * 0.25;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, ${(nodeAlphaScale * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced && isVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (!isVisible && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (isVisible && !prefersReduced && rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    render();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [theme, starNodeRgb, starLineRgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
};
