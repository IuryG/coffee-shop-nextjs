"use client";

import { motion } from "motion/react";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PillButton } from "@/components/ui/PillButton";
import { ZoomImage } from "@/components/ui/ZoomImage";
import { STAGGER } from "@/lib/motion";
import { branches } from "@/lib/content";

export function Branches() {
  return (
    <Section id="branch">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading lines={branches.heading} />

        <ul className="grid w-full grid-cols-1 gap-6 tb:grid-cols-2">
          {branches.items.map((branch, index) => (
            <li key={branch.name} className="h-full">
              <Reveal y={24} delay={index * STAGGER.card} className="h-full">
                <motion.article
                  className="flex h-full flex-col gap-8 rounded-2xl bg-sand p-4"
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                >
                  <ZoomImage
                    src={branch.image}
                    alt={branch.name}
                    width={1024}
                    height={683}
                    sizes="(max-width: 810px) 92vw, 596px"
                    className="aspect-[596/392] rounded-2xl"
                    imageClassName="object-cover"
                  />

                  <div className="flex flex-col gap-8 px-4 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-6">
                      <h3 className="font-heading text-xl leading-[1.3] text-brown lg:text-2xl dt:text-[1.75rem]">
                        {branch.name}
                      </h3>
                      <PillButton href={branch.href} label="GET DIRECTIONS" />
                    </div>

                    <div className="grid grid-cols-2 border-t border-brown/10 pt-6">
                      <address className="not-italic">
                        {branch.address.map((line) => (
                          <p
                            key={line}
                            className="font-heading text-base leading-[1.4] text-brown"
                          >
                            {line}
                          </p>
                        ))}
                      </address>
                      <div className="border-l border-brown/10 pl-6 text-right">
                        {branch.hours.map((line) => (
                          <p
                            key={line}
                            className="font-heading text-base leading-[1.4] text-brown"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
