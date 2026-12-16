'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline architectural scroll progress bar powered by Framer Motion spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-primary"
    />
  );
}
