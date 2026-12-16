'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Smooth editorial spline cubic-bezier easing used across Framer Motion transitions.
 */
export const SPLINE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: SPLINE_EASE }}
    >
      {children}
    </MotionConfig>
  );
}
