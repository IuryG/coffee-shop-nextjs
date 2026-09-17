"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ScatteredBeans } from "@/components/ui/CoffeeBean";
import { EASE_OUT } from "@/lib/motion";
import { testimonials } from "@/lib/content";

const INTERVAL = 5000;

export function Testimonials() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.items.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  const active = testimonials.items[index];

  return (
    <Section id="testimonials">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading lines={testimonials.heading} />

        <Reveal y={32} blur={8} duration={0.9} className="w-full">
          <div
            className="relative mx-auto w-full max-w-[80rem]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            role="group"
            aria-roledescription="carrossel"
            aria-label="O que dizem nossos clientes"
          >
            <Splash src={testimonials.splashLeft} className="left-0" />
            <Splash src={testimonials.splashRight} className="right-0" />

            <div className="@container relative z-10 mx-auto w-full max-w-[56.875rem] tb:aspect-[910/498]">
              <Image
                src={testimonials.board}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 810px) 100vw, 910px"
                className="object-fill tb:object-contain"
              />

              <ScatteredBeans />

              {/*
                From tablet up the copy is pinned to the board's recessed inner
                panel (measured on the reference: 19.1% / 10.4% / 60.4% / 68.3%),
                and every size is in `cqw` so the text tracks the board as it
                scales. Below that the board stretches to fit the copy instead.
              */}
              <div className="relative z-10 flex flex-col px-[16%] py-[14%] tb:absolute tb:top-[10.4%] tb:left-[19.1%] tb:h-[68.3%] tb:w-[60.4%] tb:justify-between tb:p-0">
                <QuoteMark className="w-7 shrink-0 text-gold tb:w-[10.2%]" />

                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={active.name}
                    className="mt-5 flex flex-col justify-between tb:mt-[8.7%] tb:flex-1"
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 14, filter: "blur(8px)" }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, filter: "blur(0px)" }
                    }
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, filter: "blur(8px)" }
                    }
                    transition={{ duration: reduceMotion ? 0.2 : 0.55, ease: EASE_OUT }}
                  >
                    <p className="font-heading text-sm leading-[1.4] text-cream tb:text-[2.2cqw]">
                      {active.quote}
                    </p>
                    <footer className="mt-6 flex flex-col gap-1 tb:mt-0">
                      <cite className="font-heading text-sm not-italic leading-[1.4] text-cream tb:text-[2.2cqw]">
                        {active.name}
                      </cite>
                      <span className="font-heading text-xs leading-[1.4] text-cream/70 tb:text-[1.76cqw]">
                        {active.role}
                      </span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Opening quote slab pair, matching the reference's 56 x 44 gold mark. */
function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 44"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 0h14L14 44H0z" />
      <path d="M36 0h14l-8 44H28z" />
    </svg>
  );
}

function Splash({ src, className }: { src: string; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={1276}
      height={1672}
      sizes="(max-width: 810px) 34vw, 320px"
      className={`pointer-events-none absolute top-[6%] z-0 w-[28%] max-w-[20rem] tb:w-[25%] ${className}`}
    />
  );
}
