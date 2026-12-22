'use client';

import { useEffect, useRef } from 'react';

/**
 * Subtle Curl-Noise Flow-Field + Fine Architectural Canvas Texture + Soft God Rays.
 * Light-theme tuned for Warm Ivory (#F6F4EC) & European Blue (#003399) with zero visual clutter
 * and automatic `prefers-reduced-motion` pause.
 */
export function CanvasCurlBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let pointerX = -999;
    let pointerY = -999;

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 97) % 1200,
      y: (i * 53) % 600,
      vx: 0,
      vy: 0,
      hue: i % 3 === 0 ? 'rgba(0, 51, 153, 0.14)' : i % 3 === 1 ? 'rgba(40, 108, 89, 0.13)' : 'rgba(23, 43, 77, 0.09)',
      r: 1.4 + (i % 3) * 0.7,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.004;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(23, 43, 77, 0.035)';
      ctx.lineWidth = 1;
      const step = 72;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Smooth curl-noise vector flow particles
      for (const p of particles) {
        const angle =
          Math.sin(p.x * 0.0045 + t) * Math.cos(p.y * 0.0045 - t * 0.8) * Math.PI * 2;
        p.vx = p.vx * 0.92 + Math.cos(angle) * 0.09;
        p.vy = p.vy * 0.92 + Math.sin(angle) * 0.09;

        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          p.vx += (dx / dist) * 0.16;
          p.vy += (dy / dist) * 0.16;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {/* Soft Volumetric God Rays (Pure CSS — Warm Sunlight + European Blue Ambient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background:
            'radial-gradient(65% 55% at 85% 0%, rgba(255, 204, 0, 0.13) 0%, transparent 65%), radial-gradient(55% 60% at 10% 10%, rgba(0, 51, 153, 0.07) 0%, transparent 65%)',
        }}
      />
    </>
  );
}
