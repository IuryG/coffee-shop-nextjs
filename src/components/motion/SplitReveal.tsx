"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  APPEAR_HIDDEN,
  APPEAR_VISIBLE,
  EASE_OUT,
  STAGGER,
} from "@/lib/motion";

/** Created once so the headline element never remounts between renders. */
const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
} as const;

type Piece = { text: string; order: number };
type Word = { pieces: Piece[]; trailingSpace: boolean };

/**
 * Pre-computes the reveal order so the render pass stays free of mutation.
 */
function buildLines(lines: string[], by: "char" | "word"): Word[][] {
  let order = 0;

  return lines.map((line) =>
    line.split(" ").map((word, wordIndex, words) => ({
      pieces: (by === "word" ? [word] : word.split("")).map((text) => ({
        text,
        order: order++,
      })),
      trailingSpace: wordIndex < words.length - 1,
    })),
  );
}

type SplitRevealProps = {
  /** One entry per rendered line. */
  lines: string[];
  as?: keyof typeof MOTION_TAGS;
  by?: "char" | "word";
  trigger?: "view" | "mount";
  delay?: number;
  duration?: number;
  stagger?: number;
  amount?: number;
  className?: string;
};

/**
 * Splits a headline into words or characters and reveals them one by one with
 * the site's blur-and-rise recipe. The full headline still reaches assistive
 * tech because the split pieces are hidden from the accessibility tree.
 */
export function SplitReveal({
  lines,
  as = "h2",
  by = "char",
  trigger = "view",
  delay = 0,
  duration = 0.7,
  stagger,
  amount = 0.4,
  className,
}: SplitRevealProps) {
  const reduceMotion = useReducedMotion();
  const step = stagger ?? (by === "char" ? STAGGER.char : STAGGER.word);
  const MotionTag = MOTION_TAGS[as];
  const model = buildLines(lines, by);

  const hidden = reduceMotion ? { opacity: 0 } : APPEAR_HIDDEN;
  const visible = reduceMotion ? { opacity: 1 } : APPEAR_VISIBLE;

  const activation =
    trigger === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: { once: true, amount } };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...activation}
      aria-label={lines.join(" ")}
    >
      {model.map((words, lineIndex) => (
        <span key={lineIndex} className="block" aria-hidden="true">
          {words.map((word, wordIndex) => (
            <span key={wordIndex} className="inline-block whitespace-pre">
              {word.pieces.map((piece) => (
                <motion.span
                  key={piece.order}
                  className="inline-block"
                  variants={{ hidden, visible }}
                  transition={{
                    duration: reduceMotion ? 0.2 : duration,
                    delay: reduceMotion ? 0 : delay + piece.order * step,
                    ease: EASE_OUT,
                  }}
                >
                  {piece.text}
                </motion.span>
              ))}
              {word.trailingSpace ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </MotionTag>
  );
}
