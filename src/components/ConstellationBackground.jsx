import { useEffect, useRef } from 'react';

export const ConstellationBackground = ({ theme, palette }) => {
  const canvasRef = useRef(null);
  const { starNodeRgb, starLineRgb } = palette;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1 : 1.35);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1 : 1.35);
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
    const nodeAlphaScale = isDark ? 0.42 : 0.28;
    const lineAlphaScale = isDark ? 0.16 : 0.1;

    // Lightweight particle count for buttery 60fps across screen sizes
    const area = width * height;
    const count = isCoarsePointer
      ? Math.min(Math.max(Math.floor(area / 48000), 14), 24)
      : Math.min(Math.max(Math.floor(area / 32000), 26), 56);
    const maxDist = 140;
    const mouseDist = 165;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.8,
      pulse: Math.random() * Math.PI * 2,
    }));

    const mouse = { x: -9999, y: -9999, active: false };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (!isCoarsePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    let rafId = null;
    let isVisible = !document.hidden;

    const render = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.pulse += 0.015;

          // Gentle wrap around viewport edges
          if (n.x < -10) n.x = width + 10;
          else if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          else if (n.y > height + 10) n.y = -10;

          // Gentle cursor drift interaction
          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseDist * mouseDist && distSq > 16) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / mouseDist) * 0.012;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
        }

        // Draw delicate connecting lines between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * lineAlphaScale;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Connect nearby nodes to mouse pointer gently
        if (mouse.active) {
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < mouseDist * mouseDist) {
            const mDist = Math.sqrt(mDistSq);
            const alpha = (1 - mDist / mouseDist) * (lineAlphaScale * 1.9);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Draw a soft, theme-colored signal node
        const twinkle = 0.78 + Math.sin(n.pulse) * 0.22;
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
      if (!isCoarsePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [theme, starNodeRgb, starLineRgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};
