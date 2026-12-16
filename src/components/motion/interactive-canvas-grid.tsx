'use client';

import { useEffect, useRef } from 'react';

interface LiquidParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'blue' | 'red';
}

/**
 * Interactive architectural canvas boxes background.
 * Hovering the cursor gently illuminates neighboring grid boxes and spawns
 * soft liquid-spreading particles that diffuse organically across the canvas.
 */
export function InteractiveCanvasGrid({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const CELL = 56;
    let width = 0;
    let height = 0;
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };
    const cellGlow = new Map<string, number>();
    const particles: LiquidParticle[] = [];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;

        if (!prefersReduced) {
          // Activate neighboring grid boxes
          const cx = Math.floor(x / CELL);
          const cy = Math.floor(y / CELL);
          for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
              const key = `${cx + dx},${cy + dy}`;
              const dist = Math.hypot(dx, dy);
              const boost = Math.max(0.25, 1 - dist * 0.45);
              cellGlow.set(key, Math.min(1, (cellGlow.get(key) ?? 0) + boost * 0.55));
            }
          }

          // Spawn 2 soft liquid-spreading particles
          for (let i = 0; i < 2; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.6 + Math.random() * 1.4;
            particles.push({
              x,
              y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              radius: 10 + Math.random() * 18,
              alpha: 0.24,
              hue: Math.random() > 0.35 ? 'blue' : 'red',
            });
          }
          if (particles.length > 55) {
            particles.splice(0, particles.length - 55);
          }
        }
      } else {
        mouse.active = false;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural grid boxes
      ctx.strokeStyle = 'rgba(11, 15, 20, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += CELL) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += CELL) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // 2. Decay & draw illuminated grid cells
      for (const [key, val] of cellGlow.entries()) {
        const nextVal = val * 0.94;
        if (nextVal < 0.015) {
          cellGlow.delete(key);
          continue;
        }
        cellGlow.set(key, nextVal);
        const [gx, gy] = key.split(',').map(Number);
        if (gx === undefined || gy === undefined) continue;
        ctx.fillStyle = `rgba(230, 240, 248, ${nextVal * 0.85})`;
        ctx.fillRect(gx * CELL + 1, gy * CELL + 1, CELL - 2, CELL - 2);
        ctx.strokeStyle = `rgba(230, 57, 70, ${nextVal * 0.22})`;
        ctx.strokeRect(gx * CELL + 0.5, gy * CELL + 0.5, CELL - 1, CELL - 1);
      }

      // 3. Soft liquid-spreading cursor particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.radius += 0.65;
        p.alpha *= 0.94;

        if (p.alpha < 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        if (p.hue === 'red') {
          grad.addColorStop(0, `rgba(230, 57, 70, ${p.alpha * 0.7})`);
          grad.addColorStop(1, 'rgba(230, 57, 70, 0)');
        } else {
          grad.addColorStop(0, `rgba(56, 139, 214, ${p.alpha * 0.65})`);
          grad.addColorStop(1, 'rgba(56, 139, 214, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
