import type { Transition, Variants } from "motion/react";

/** Easing curves matched to the reference site's perceived rhythm. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/**
 * The reference site reveals everything with the same recipe:
 * opacity 0.001 -> 1, blur(10px) -> blur(0), translateY(10px) -> 0.
 */
export const APPEAR_HIDDEN = {
  opacity: 0.001,
  filter: "blur(10px)",
  y: 10,
} as const;

export const APPEAR_VISIBLE = {
  opacity: 1,
  filter: "blur(0px)",
  y: 0,
} as const;

export const appearTransition: Transition = {
  duration: 0.7,
  ease: EASE_OUT,
};

export const appearVariants: Variants = {
  hidden: APPEAR_HIDDEN,
  visible: { ...APPEAR_VISIBLE, transition: appearTransition },
};

/** Reduced-motion fallback: the same end state, reached without movement. */
export const staticVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

/** Shared viewport trigger so every section fires at the same point. */
export const viewportOnce = { once: true, amount: 0.25 } as const;

/** Per-item stagger steps, in seconds. */
export const STAGGER = {
  char: 0.028,
  word: 0.06,
  line: 0.12,
  card: 0.08,
} as const;
