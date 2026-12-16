'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ScrollTriggerSectionProps {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  yOffset?: number;
  duration?: number;
  id?: string;
}

/**
 * Advanced GSAP ScrollTrigger section reveal with scale + vertical glide stagger
 * and automatic React 19 StrictMode cleanup via gsap.context().
 */
export function ScrollTriggerSection({
  children,
  className,
  staggerSelector = '[data-scroll-item]',
  yOffset = 34,
  duration = 0.85,
  id,
}: ScrollTriggerSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll(staggerSelector);
      const targets = items.length > 0 ? items : [el];

      gsap.fromTo(
        targets,
        { opacity: 0, y: yOffset, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          stagger: items.length > 0 ? 0.09 : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        },
      );

      // Optional scrubbed progress line or crisp Swiss hairline draw (`[data-scroll-line]`, `[data-draw-line]`)
      const line = el.querySelector('[data-scroll-line]');
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.8,
            },
          },
        );
      }

      const drawLines = el.querySelectorAll('[data-draw-line]');
      if (drawLines.length > 0) {
        gsap.fromTo(
          drawLines,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [staggerSelector, yOffset, duration]);

  return (
    <section ref={sectionRef} id={id} className={className}>
      {children}
    </section>
  );
}

interface ScrollParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speed?: number; // positive moves down slightly, negative floats upward on scroll
}

/**
 * GSAP ScrollTrigger scrubbed parallax wrapper for editorial imagery and architectural cards.
 */
export function ScrollParallaxLayer({
  children,
  className,
  speed = -36,
}: ScrollParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ScrollMaskedHeadingProps {
  children: ReactNode;
  className?: string;
}

/**
 * Editorial masked headline reveal that glides out of a clean overflow clip on scroll.
 */
export function ScrollMaskedHeading({ children, className }: ScrollMaskedHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const inner = el.querySelector('[data-mask-inner]');
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <div data-mask-inner>{children}</div>
    </div>
  );
}
