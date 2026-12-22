'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utilities/cn';

/**
 * Scroll-activated mask reveal:
 * - Renders visible by default on SSR (zero blank-screen risk).
 * - Smoothly animates upward from a clean clip-path mask as sections enter viewport.
 */
export function ScrollMaskReveal({
  children,
  className,
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      setVisible(false);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={cn(
        'transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Crossfade Icon with subtle blur transition (Doherty Threshold < 150ms feedback).
 */
export function BlurCrossfadeIcon({
  active,
  inactiveIcon,
  activeIcon,
  className,
}: {
  active: boolean;
  inactiveIcon: ReactNode;
  activeIcon: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn('relative inline-flex h-4 w-4 items-center justify-center', className)}>
      <span
        className={cn(
          'absolute inset-0 flex items-center justify-center transition-all duration-200',
          active ? 'scale-75 opacity-0 blur-[2px]' : 'scale-100 opacity-100 blur-0',
        )}
      >
        {inactiveIcon}
      </span>
      <span
        className={cn(
          'absolute inset-0 flex items-center justify-center transition-all duration-200',
          active ? 'scale-100 opacity-100 blur-0' : 'scale-75 opacity-0 blur-[2px]',
        )}
      >
        {activeIcon}
      </span>
    </span>
  );
}

/**
 * Subtle architectural corner registration ticks (quiet craft detail).
 */
export function CornerDetails({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-3', className)}>
      <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-[#172B4D]/18" />
      <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-[#172B4D]/18" />
      <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-[#172B4D]/18" />
      <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-[#172B4D]/18" />
    </div>
  );
}

/**
 * Clean Brand Mark — White house outline + European Yellow (#FFCC00) star (zero glow).
 */
export function ErasmusLogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 17.5L18 7L31 17.5V30.5C31 31.3 30.3 32 29.5 32H6.5C5.7 32 5 31.3 5 30.5V17.5Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M27 5L28.1 7.6L30.9 7.8L28.7 9.6L29.4 12.3L27 10.8L24.6 12.3L25.3 9.6L23.1 7.8L25.9 7.6L27 5Z"
        fill="#FFCC00"
      />
    </svg>
  );
}
