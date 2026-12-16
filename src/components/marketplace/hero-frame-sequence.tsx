'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarCheck2, Home, Search, UserPlus } from 'lucide-react';
import { useLanguage } from '@/modules/i18n/language-context';

const TOTAL_FRAMES = 120;
const frameSrc = (index: number) =>
  `/hero-frames/frame_${String(Math.min(TOTAL_FRAMES, Math.max(1, index))).padStart(4, '0')}.webp`;

/**
 * Full-bleed 120-frame scroll-scrubbed hero:
 * - Renders `frame_0001.webp` immediately via <img> so there is NEVER a blank black void on first paint.
 * - Headline, CTAs, and 4 high-contrast steps are visible immediately (never stuck at opacity 0).
 * - Scrolling smoothly scrubs frames 1 -> 120 on the canvas overlay using passive scroll listeners.
 */
export function HeroFrameSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useLanguage();

  const translatedSteps = [
    { num: '01', label: t.step1Title, desc: t.step1Desc, icon: UserPlus, href: '/register' },
    { num: '02', label: t.step2Title, desc: t.step2Desc, icon: Search, href: '/accommodation' },
    { num: '03', label: t.step3Title, desc: t.step3Desc, icon: CalendarCheck2, href: '/how-it-works' },
    { num: '04', label: t.step4Title, desc: t.step4Desc, icon: Home, href: '/guarantee' },
  ];

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawFrame = (frameIndex: number) => {
      const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndex)));
      currentFrameRef.current = clamped;

      let img = framesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const prev = framesRef.current[clamped - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = framesRef.current[clamped + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawH = targetW / imgRatio;
        offsetY = (targetH - drawH) / 2;
      } else {
        drawW = targetH * imgRatio;
        offsetX = (targetW - drawW) / 2;
      }

      ctx2d.clearRect(0, 0, targetW, targetH);
      ctx2d.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const loadSingleFrame = (idx: number, onLoad?: () => void) => {
      if (framesRef.current[idx]) return;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = frameSrc(idx + 1);
      img.onload = () => {
        framesRef.current[idx] = img;
        onLoad?.();
      };
      framesRef.current[idx] = img;
    };

    if (prefersReduced) {
      loadSingleFrame(0, () => drawFrame(0));
      return;
    }

    loadSingleFrame(0, () => drawFrame(0));
    for (let i = 6; i < TOTAL_FRAMES; i += 6) {
      loadSingleFrame(i);
    }

    const fillTimer = window.setTimeout(() => {
      for (let i = 0; i < TOTAL_FRAMES; i += 2) {
        loadSingleFrame(i);
      }
    }, 400);

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const rect = container.getBoundingClientRect();
        const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        drawFrame(progress * (TOTAL_FRAMES - 1));
        setActiveStep(Math.min(3, Math.floor(progress * 4)));
      });
    };

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(fillTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Kwartier Warsaw Showcase"
      className="relative h-[165vh] w-full bg-[#1C1916]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Immediate SSR First-Frame Visual Backdrop — never a blank black void */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-frames/frame_0001.webp"
          alt="Verified Warsaw student living interior"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Scroll-Scrubbed 120-Frame Canvas Overlay */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Balanced Editorial Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0D0B]/60 via-[#0E0D0B]/35 to-[#0E0D0B]/75"
        />

        {/* Centered Editorial Headline + CTAs + 4 Steps (Always Visible) */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-between px-4 pt-28 pb-8 sm:px-8 sm:pt-32 sm:pb-10">
          <div className="my-auto text-center">
            <h1 className="mx-auto max-w-5xl font-heading text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-[64px] lg:text-[82px]">
              {t.heroLine1}{' '}
              <span className="font-editorial font-normal italic text-[#FFD8B8]">
                {t.heroLine2}
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/90 sm:text-[18px]">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/accommodation"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[14px] font-semibold text-obsidian shadow-lg transition-all hover:bg-[#FFD8B8]"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
              <Link
                href="/landlords"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/12 px-7 text-[14px] font-semibold text-white backdrop-blur-md transition-all hover:bg-white/22"
              >
                <span>{t.heroSecondaryCta}</span>
              </Link>
            </div>
          </div>

          {/* Bottom 4 Frosted-Glass Steps */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {translatedSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;
              return (
                <Link
                  key={step.num}
                  href={step.href}
                  className={`group rounded-2xl border p-4 text-left backdrop-blur-md transition-all ${
                    isActive
                      ? 'border-white/50 bg-[#141210]/75 shadow-lg'
                      : 'border-white/20 bg-[#141210]/55 hover:border-white/40 hover:bg-[#141210]/75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/12 text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#FFD8B8]">
                      {step.num}
                    </span>
                  </div>
                  <p className="mt-3 text-[14px] font-semibold text-white">{step.label}</p>
                  <p className="mt-0.5 text-[12px] text-white/75">{step.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
