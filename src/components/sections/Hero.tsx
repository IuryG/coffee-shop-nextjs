"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_IN_OUT } from "@/lib/motion";
import { hero } from "@/lib/content";

/** The bean halves part like a curtain to uncover the hero. */
const SPLIT_DELAY = 0.2;
const SPLIT_DURATION = 2.2;

/** Cup placement inside the 1124 x 494 stage, expressed as percentages. */
const CUPS = [
  { src: hero.cups.side, width: "35.1%", ratio: "395 / 532", left: "18%", top: "76%", alt: "Copo de café para viagem" },
  { src: hero.cups.center, width: "37.9%", ratio: "426 / 592", left: "54%", top: "76%", alt: "Copo de café para viagem" },
  { src: hero.cups.side, width: "35.1%", ratio: "395 / 532", left: "82%", top: "75%", alt: "Copo de café para viagem" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const splitTransition = {
    duration: reduceMotion ? 0 : SPLIT_DURATION,
    delay: reduceMotion ? 0 : SPLIT_DELAY,
    ease: EASE_IN_OUT,
  };

  return (
    <header
      id="top"
      className="relative w-full overflow-hidden bg-brown pt-[3.75rem]"
    >
      <div className="relative h-[53.375rem] w-full tb:h-[60.75rem]">
        {/* Curved marquee band behind everything */}
        <Reveal
          trigger="mount"
          delay={reduceMotion ? 0 : 0.9}
          duration={1}
          y={0}
          blur={6}
          className="pointer-events-none absolute inset-x-0 top-[45%] h-[55%]"
        >
          <Image
            src={hero.band}
            alt=""
            aria-hidden="true"
            width={2048}
            height={658}
            priority
            className="h-full w-full object-cover"
          />
        </Reveal>

        {/* Headline. leading-[1.9]: Boldonse accents reach 1.565em above the
            baseline, so the reference's 1.5–1.7 collided once the copy
            became Portuguese. */}
        <div className="absolute inset-x-0 top-[18.7%] px-5 tb:px-[1.875rem]">
          <SplitReveal
            as="h1"
            lines={hero.title}
            by="word"
            trigger="mount"
            delay={reduceMotion ? 0 : 0.75}
            stagger={0.09}
            className="text-center font-display text-4xl leading-[1.9] text-cream tb:text-[4rem] dt:text-[5rem]"
          />
        </div>

        {/* Cup line-up */}
        <div className="absolute inset-x-0 top-[49.2%] flex h-[50.8%] justify-center">
          <div className="relative h-full w-full max-w-[70.25rem]">
            {CUPS.map((cup, index) => (
              <motion.div
                key={index}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ width: cup.width, left: cup.left, top: cup.top }}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.94 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 1.05 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={cup.src}
                  alt={cup.alt}
                  width={760}
                  height={1024}
                  priority={index === 1}
                  sizes="(max-width: 810px) 40vw, 430px"
                  className="w-full"
                  style={{ aspectRatio: cup.ratio }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Coffee bean curtain */}
        <motion.div
          className="pointer-events-none absolute top-0 left-0 z-20 h-full w-1/2"
          initial={{ x: "0%" }}
          animate={{ x: "-103%" }}
          transition={splitTransition}
        >
          <Image
            src={hero.bean.left}
            alt=""
            aria-hidden="true"
            width={849}
            height={1024}
            priority
            className="h-full w-full object-fill"
          />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute top-0 left-1/2 z-10 h-full w-1/2"
          initial={{ x: "0%" }}
          animate={{ x: "103%" }}
          transition={splitTransition}
        >
          <Image
            src={hero.bean.right}
            alt=""
            aria-hidden="true"
            width={849}
            height={1024}
            priority
            className="h-full w-full object-fill"
          />
        </motion.div>
      </div>
    </header>
  );
}
