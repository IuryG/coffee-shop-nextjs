"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_OUT, STAGGER } from "@/lib/motion";
import { faq } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <Section id="faq">
      <div className="mx-auto flex w-full max-w-[51.25rem] flex-col items-center gap-12">
        <SectionHeading lines={faq.heading} />

        <ul className="flex w-full flex-col gap-4">
          {faq.items.map((item, index) => (
            <li key={item.question}>
              <Reveal y={16} duration={0.6} delay={index * STAGGER.card} amount={0.1}>
                <FaqItem
                  id={`${baseId}-${index}`}
                  question={item.question}
                  answer={item.answer}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

type FaqItemProps = {
  id: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
};

function FaqItem({ id, question, answer, open, onToggle }: FaqItemProps) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.4;

  return (
    <div className="rounded-lg bg-sand p-6">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-6 text-left"
        >
          <span className="font-heading text-xl leading-[1.3] text-brown lg:text-2xl dt:text-[1.75rem]">
            {question}
          </span>
          <motion.span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center text-brown"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration, ease: EASE_OUT }}
          >
            <ArrowDown />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration, ease: EASE_OUT }}
          >
            <p className="pt-6 font-body text-lg leading-[1.3] text-brown">{answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ArrowDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 1v14M8 15l5-5M8 15l-5-5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
