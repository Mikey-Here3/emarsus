'use client';

import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utilities/cn';

const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·- ';

/**
 * 1. Split Flap — European departure-board flipping tiles for each character.
 * Renders the target text immediately on SSR (zero blank state), then performs a crisp mechanical flip on mount / value change.
 */
export function SplitFlapText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const upper = text.toUpperCase();
  const [displayed, setDisplayed] = useState(upper);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(upper);
      return;
    }

    let step = 0;
    const totalSteps = 10;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= totalSteps) {
        setDisplayed(upper);
        window.clearInterval(timer);
        return;
      }
      const next = upper
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || ch === '·') return ch;
          const revealAt = Math.floor((idx / Math.max(1, upper.length)) * (totalSteps - 2)) + 2;
          if (step >= revealAt) return ch;
          return FLAP_CHARS[(idx * 7 + step * 5) % (FLAP_CHARS.length - 1)] ?? ch;
        })
        .join('');
      setDisplayed(next);
    }, 48);

    return () => window.clearInterval(timer);
  }, [upper]);

  return (
    <span
      aria-label={text}
      className={cn('inline-flex flex-wrap items-center gap-[3px] font-mono', className)}
    >
      {displayed.split('').map((ch, idx) =>
        ch === ' ' ? (
          <span key={idx} className="w-2" aria-hidden="true" />
        ) : (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-flex h-7 min-w-[22px] items-center justify-center overflow-hidden rounded-[5px] border border-[#172B4D]/20 bg-[#172B4D] px-1 text-[12px] font-semibold tracking-wider text-white shadow-[inset_0_-1px_0_rgba(255,255,255,0.12)]"
          >
            <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/35" />
            <span className="relative z-10">{ch}</span>
          </span>
        ),
      )}
    </span>
  );
}

/**
 * 2. Typewriter — Smoothly types out and cycles through phrases one by one with a blinking cursor.
 * Renders the first phrase immediately on SSR so there is zero blank state before hydration.
 */
export function TypewriterText({
  phrases,
  typingSpeed = 58,
  deletingSpeed = 32,
  pauseMs = 1900,
  className,
}: {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(phrases[0] ?? '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || phrases.length === 0) {
      setText(phrases[0] ?? '');
      return;
    }

    const current = phrases[phraseIdx % phrases.length] ?? '';
    let timeoutId: number;

    if (!deleting && text === current) {
      timeoutId = window.setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === '') {
      setDeleting(false);
      setPhraseIdx((idx) => (idx + 1) % phrases.length);
      return;
    } else {
      timeoutId = window.setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, Math.max(0, prev.length - 1)) : current.slice(0, prev.length + 1),
          );
        },
        deleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [text, deleting, phraseIdx, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={cn('inline-flex items-baseline', className)}>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2.5px] translate-y-[0.1em] animate-pulse bg-[#003399]"
      />
    </span>
  );
}

/**
 * 4. Mask Rise — Words rise smoothly out of a clip-path mask on mount.
 * Defaults to visible on SSR so text is never stuck invisible.
 */
export function MaskRiseText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [entered, setEntered] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    setEntered(false);
    const raf = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(raf);
  }, [text]);

  const words = text.split(' ');

  return (
    <span className={cn('inline', className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <span
            style={{
              transitionDelay: `${idx * 45}ms`,
              transform: entered ? 'translateY(0%)' : 'translateY(105%)',
            }}
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {word}
          </span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

/**
 * 8. Marker Highlight — Clean European Yellow (#FFCC00) highlighter swipe behind key copy.
 */
export function MarkerHighlight({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn('relative inline-block px-1 sm:whitespace-nowrap', className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-[0.08em] left-0 h-[0.38em] rounded-sm bg-[#FFCC00]/65 transition-all duration-500"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

/**
 * 10. Rotating Word — Smoothly cycles through short student-focused phrases.
 */
export function RotatingWord({
  words,
  intervalMs = 2800,
  className,
}: {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span className={cn('inline-block transition-all duration-300', className)}>
      {words[index]}
    </span>
  );
}

/**
 * 15. Squiggle Underline — Clean wavy SVG underline intro.
 */
export function SquiggleUnderline({
  children,
  color = '#286C59',
  className,
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span className={cn('relative inline-block pb-1', className)}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[7px] w-full"
      >
        <path
          d="M2 8 Q 22 2, 45 7 T 90 6 T 135 7 T 178 5"
          fill="none"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * 18. Strike and Replace — Crosses out an old friction point and highlights the verified solution.
 */
export function StrikeAndReplace({
  oldWord,
  newWord,
  className,
}: {
  oldWord: string;
  newWord: string;
  className?: string;
}) {
  return (
    <span className={cn('inline-flex flex-wrap items-baseline gap-2', className)}>
      <span className="text-muted line-through decoration-[#003399]/60 decoration-2">{oldWord}</span>
      <span className="font-semibold text-[#286C59]">{newWord}</span>
    </span>
  );
}

/**
 * Magnetic Button — Subtle pointer-tracking pull on desktop; normal tap on touch.
 */
export function MagneticButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(e: MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-5, Math.min(5, dy)),
    });
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={cn('transition-transform duration-200 ease-out cursor-pointer', className)}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Cursor Spotlight Surface — Soft radial spotlight following the cursor inside a card.
 */
export function SpotlightSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={cn('relative overflow-hidden', className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(0, 51, 153, 0.06), transparent 60%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
