"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * A single coffee bean, drawn rather than cropped so it stays crisp at any
 * size and can be tinted to sit on the wooden board.
 */
export function CoffeeBean({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 28"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="bean-body" cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#8a5630" />
          <stop offset="55%" stopColor="#5f381f" />
          <stop offset="100%" stopColor="#331a0d" />
        </radialGradient>
      </defs>
      <ellipse cx="20" cy="14" rx="19" ry="13" fill="url(#bean-body)" />
      <path
        d="M3.5 14c5-7 8.5 5 16.5 0s11.5 7 16.5 0"
        stroke="#2a1309"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="13"
        cy="7.5"
        rx="6"
        ry="2.6"
        fill="#ffffff"
        opacity="0.14"
        transform="rotate(-12 13 7.5)"
      />
    </svg>
  );
}

/** Position and size are percentages of the board, so they scale with it. */
type BeanSpot = {
  left: string;
  top: string;
  width: string;
  rotate: number;
  delay: number;
};

/**
 * Three extra beans placed only where the copy never reaches — the strip to the
 * right of the text and the band under it — so the board reads fuller without
 * crowding the quote.
 */
const SPOTS: BeanSpot[] = [
  { left: "82.5%", top: "34%", width: "4.4%", rotate: -24, delay: 0 },
  { left: "76%", top: "76%", width: "3.8%", rotate: 38, delay: 1.1 },
  { left: "52%", top: "9%", width: "3.4%", rotate: 12, delay: 2.2 },
];

export function ScatteredBeans() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 hidden tb:block" aria-hidden="true">
      {SPOTS.map((spot) => (
        <motion.div
          key={spot.left + spot.top}
          className="absolute"
          style={{ left: spot.left, top: spot.top, width: spot.width }}
          initial={{ rotate: spot.rotate }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -3, 0], rotate: [spot.rotate, spot.rotate + 4, spot.rotate] }
          }
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: spot.delay,
          }}
        >
          <CoffeeBean className="w-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]" />
        </motion.div>
      ))}
    </div>
  );
}
