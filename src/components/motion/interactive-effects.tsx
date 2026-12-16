'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { GraduationCap, Landmark, MapPin, TrainFront } from 'lucide-react';
import { SPLINE_EASE } from '@/components/motion/motion-provider';
import { cn } from '@/lib/utilities/cn';

/**
 * Cursor Spotlight + Subtle 3D Perspective Tilt Card.
 * Tracks pointer inside the card to cast a localized soft radial light
 * and applies restrained 3D tilt (max 3.5deg) with spring damping.
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className,
  dark = false,
  tilt = true,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const smoothX = useSpring(rotX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(rotY, { stiffness: 220, damping: 24 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: xPct, y: yPct, visible: true });

    if (tilt) {
      rotX.set(((yPct - 50) / 50) * -3.5);
      rotY.set(((xPct - 50) / 50) * 3.5);
    }
  }

  function handleLeave() {
    setSpot((s) => ({ ...s, visible: false }));
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        tilt
          ? {
              rotateX: smoothX,
              rotateY: smoothY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={cn(
        'relative overflow-hidden rounded-[24px] border transition-colors duration-300',
        dark
          ? 'border-neutral/15 bg-neutral/[0.04] hover:border-neutral/30'
          : 'border-outline bg-neutral hover:border-on-surface/50',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.visible ? 1 : 0,
          background: dark
            ? `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(230, 57, 70, 0.16), transparent 65%)`
            : `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(230, 240, 248, 0.95), transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Magnetic hover wrapper for high-emphasis CTA buttons.
 */
export function MagneticWrap({
  children,
  className,
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

export interface MarqueeItem {
  label: string;
  sublabel?: string;
  kind: 'university' | 'district' | 'transit' | 'city';
}

/**
 * Infinite smooth marquee strip with real university, transit, and landmark icons.
 */
export function InfiniteMarquee({ items }: { items: readonly MarqueeItem[] }) {
  return (
    <div className="relative overflow-hidden border-y border-outline bg-neutral py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-neutral to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-neutral to-transparent" />
      <div className="animate-marquee flex items-center gap-3.5">
        {[...items, ...items].map((item, idx) => {
          const Icon =
            item.kind === 'university'
              ? GraduationCap
              : item.kind === 'transit'
                ? TrainFront
                : item.kind === 'city'
                  ? Landmark
                  : MapPin;

          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-outline bg-neutral px-4 text-[13px] font-medium text-on-surface shadow-2xs"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-info text-obsidian">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="whitespace-nowrap">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Smooth viewport-triggered Count-Up metric in IBM Plex Mono.
 */
export function CountUpMetric({
  target,
  suffix = '',
  label,
  dark = false,
}: {
  target: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <div ref={ref}>
      <p
        className={`font-tech tabular-nums text-[32px] font-semibold sm:text-[38px] ${
          dark ? 'text-white' : 'text-on-surface'
        }`}
      >
        {value}
        {suffix}
      </p>
      <p className={`mt-1 text-[13px] ${dark ? 'text-neutral/65' : 'text-secondary'}`}>{label}</p>
    </div>
  );
}

/**
 * Geometric Clip-Path + Progressive Blur reveal for cards and showcase blocks.
 */
export function ClipPathReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)', clipPath: 'inset(6% 0% 0% 0% round 24px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: SPLINE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
