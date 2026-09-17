"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import {
  APPEAR_HIDDEN,
  APPEAR_VISIBLE,
  EASE_OUT,
  viewportOnce,
} from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** "view" fires when the element scrolls in, "mount" fires on page load. */
  trigger?: "view" | "mount";
  delay?: number;
  duration?: number;
  /** Vertical offset of the hidden state, in pixels. */
  y?: number;
  /** Blur radius of the hidden state, in pixels. */
  blur?: number;
  /** Scale of the hidden state. */
  scale?: number;
  /** How much of the element must be visible before firing. */
  amount?: number;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "initial" | "animate" | "whileInView" | "variants">;

/**
 * The single entrance primitive used across the page: fade + de-blur + rise.
 * Collapses to a plain fade when the visitor asks for reduced motion.
 */
export function Reveal({
  children,
  trigger = "view",
  delay = 0,
  duration = 0.7,
  y = 10,
  blur = 10,
  scale,
  amount = viewportOnce.amount,
  className,
  ...rest
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  const hidden = reduceMotion
    ? { opacity: 0 }
    : { ...APPEAR_HIDDEN, y, filter: `blur(${blur}px)`, ...(scale ? { scale } : {}) };

  const visible = reduceMotion
    ? { opacity: 1 }
    : { ...APPEAR_VISIBLE, ...(scale ? { scale: 1 } : {}) };

  const transition = reduceMotion
    ? { duration: 0.2, delay: 0 }
    : { duration, delay, ease: EASE_OUT };

  const activation =
    trigger === "mount"
      ? { animate: visible }
      : { whileInView: visible, viewport: { once: true, amount } };

  return (
    <motion.div
      className={className}
      initial={hidden}
      transition={transition}
      {...activation}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
