'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utilities/cn';

interface SplineEntranceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
}

/**
 * Hydration-safe entrance wrapper.
 * Never renders invisible `opacity: 0` HTML on SSR, preventing blank forms or stuck heroes.
 */
export function SplineEntrance({
  children,
  className,
  ...rest
}: SplineEntranceProps) {
  return (
    <div className={cn('transition-opacity duration-300', className)} {...rest}>
      {children}
    </div>
  );
}

interface SplineCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Restrained interactive card surface with smooth GPU hover elevation.
 */
export function SplineCard({ children, className, ...rest }: SplineCardProps) {
  return (
    <div
      className={cn(
        'transition-transform duration-300 ease-out hover:-translate-y-1',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
