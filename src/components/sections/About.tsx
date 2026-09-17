"use client";

import Image from "next/image";
import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { APPEAR_HIDDEN, APPEAR_VISIBLE, EASE_OUT } from "@/lib/motion";
import { about, type AboutPart } from "@/lib/content";

/** Letters sweep in fast enough that the whole sentence lands in ~1.3s. */
const CHAR_STAGGER = 0.012;

type Piece = { char: string; order: number };
type Token =
  | { kind: "word"; pieces: Piece[] }
  | { kind: "image"; src: string; order: number };

/**
 * Splits the paragraph into whole words, each carrying its own letters.
 * Grouping matters: every letter is an inline-block, so without a word
 * wrapper the browser would happily break a line between any two of them.
 */
function toTokens(parts: AboutPart[]): Token[] {
  const tokens: Token[] = [];
  let order = 0;

  for (const part of parts) {
    if (part.type === "image") {
      tokens.push({ kind: "image", src: part.src, order: order++ });
      continue;
    }

    for (const word of part.value.split(" ")) {
      if (!word) continue;
      tokens.push({
        kind: "word",
        pieces: word.split("").map((char) => ({ char, order: order++ })),
      });
    }
  }

  return tokens;
}

export function About() {
  const reduceMotion = useReducedMotion();
  const tokens = toTokens(about.parts);

  const hidden = reduceMotion ? { opacity: 0 } : APPEAR_HIDDEN;
  const visible = reduceMotion ? { opacity: 1 } : APPEAR_VISIBLE;
  const step = (order: number) => (reduceMotion ? 0 : order * CHAR_STAGGER);
  const duration = reduceMotion ? 0.2 : 0.7;

  return (
    <Section id="about" padding="pt-20 pb-[3.75rem] tb:pt-[7.5rem] tb:pb-[6.25rem]">
      <div className="mx-auto flex w-full max-w-[60rem] flex-col items-center">
        {/* leading-[2.05] rather than the 1.9 used on headings: this is the only
            Boldonse block long enough to stack a comma directly over an accent
            ("COFFEE," above "GRÃOS"), which at 1.9 left only 0.165em of air. */}
        <motion.p
          className="text-center font-display text-2xl leading-[2.05] text-brown tb:text-4xl dt:text-5xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          aria-label={about.parts
            .filter((part): part is Extract<AboutPart, { type: "text" }> => part.type === "text")
            .map((part) => part.value)
            .join(" ")}
        >
          {tokens.map((token, index) => (
            <Fragment key={index}>
              {index > 0 ? " " : null}
              {token.kind === "image" ? (
                <motion.span
                  aria-hidden="true"
                  className="mx-[0.12em] hidden h-[1.8em] w-[3.75em] shrink-0 overflow-hidden rounded-full align-middle tb:inline-block"
                  variants={{ hidden, visible }}
                  transition={{ duration, delay: step(token.order), ease: EASE_OUT }}
                >
                  <Image
                    src={token.src}
                    alt=""
                    width={512}
                    height={245}
                    className="h-full w-full object-cover"
                  />
                </motion.span>
              ) : (
                <span aria-hidden="true" className="inline-block">
                  {token.pieces.map((piece) => (
                    <motion.span
                      key={piece.order}
                      className="inline-block"
                      variants={{ hidden, visible }}
                      transition={{ duration, delay: step(piece.order), ease: EASE_OUT }}
                    >
                      {piece.char}
                    </motion.span>
                  ))}
                </span>
              )}
            </Fragment>
          ))}
        </motion.p>

        <Reveal
          y={40}
          blur={8}
          duration={0.9}
          className="mt-[3.75rem] w-full max-w-[41.875rem] tb:mt-[7.5rem] tb:w-[70%]"
        >
          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={1024}
            height={886}
            sizes="(max-width: 810px) 92vw, 670px"
            className="h-full w-full object-cover"
            style={{ aspectRatio: "670 / 580" }}
          />
        </Reveal>
      </div>
    </Section>
  );
}
