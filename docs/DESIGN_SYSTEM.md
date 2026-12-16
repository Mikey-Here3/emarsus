# Design System — Kwartier Architectural European Living

## Palette (`src/app/globals.css`)
- **Primary (`#f05a37`)**: Terracotta-coral accent used sparingly for primary CTAs, active indicators, and search triggers.
- **Canvas (`#faf8f5`) & Neutral (`#ffffff`)**: Warm porcelain canvas with crisp white architectural cards.
- **Obsidian (`#111315`)**: Deep ink & high-contrast editorial bands (landlord showcase, footer, primary pills).
- **Surface (`#f4f1ec`), Sage (`#e4efea`), Info (`#e6f0f7`)**: Tonal warmth and soft sectioning.
- **Outline (`#e2ddd5`), Secondary (`#5c5f66`), Muted (`#76787e`)**: Hairline dividers and calm hierarchy.

## Navigation & Motion
- **Adaptive Floating Header**: Morphs on scroll into a centered glassmorphic pill (`backdrop-blur-md`) with Framer Motion `layoutId` sliding pill hover indicators.
- **GSAP ScrollTrigger Engine**: Staggered scale/glide section cascades (`ScrollTriggerSection`), scrubbed parallax imagery (`ScrollParallaxLayer`), masked headline reveals (`ScrollMaskedHeading`), and scrubbed timeline progress bars (`[data-scroll-line]`).
- **Framer Motion**: Top hairline `ScrollProgressBar`, cubic-spline `[0.22, 1, 0.36, 1]` entrances, `SplineCard` hover lift, and `AnimatePresence` FAQ accordions — all respecting `prefers-reduced-motion`.
