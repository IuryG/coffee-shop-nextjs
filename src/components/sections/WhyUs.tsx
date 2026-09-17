"use client";

import Image from "next/image";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { STAGGER } from "@/lib/motion";
import { whyUs } from "@/lib/content";

export function WhyUs() {
  return (
    <Section
      id="why"
      padding="pt-[3.75rem] pb-20 tb:pt-20 tb:pb-[12.5rem]"
      className="overflow-hidden bg-brown"
    >
      <Image
        src={whyUs.background}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover"
      />

      <Container className="relative z-10 flex flex-col items-center gap-[3.75rem] tb:gap-[6.25rem]">
        <SectionHeading lines={whyUs.heading} tone="cream" />

        <div className="grid w-full grid-cols-1 items-stretch gap-8 tb:grid-cols-[380fr_432fr_380fr] tb:gap-11">
          <FeatureColumn items={whyUs.left} startIndex={0} />

          <Reveal y={40} blur={8} duration={0.9} className="self-center">
            <Image
              src={whyUs.cup}
              alt="Copo de café com o padrão da casa"
              width={737}
              height={1024}
              sizes="(max-width: 810px) 92vw, 432px"
              className="mx-auto w-full max-w-[27rem]"
              style={{ aspectRatio: "432 / 600" }}
            />
          </Reveal>

          <FeatureColumn items={whyUs.right} startIndex={2} className="tb:mt-6" />
        </div>
      </Container>
    </Section>
  );
}

type FeatureColumnProps = {
  items: { title: string; body: string }[];
  startIndex: number;
  className?: string;
};

function FeatureColumn({ items, startIndex, className = "" }: FeatureColumnProps) {
  return (
    <div className={`flex flex-col justify-between gap-8 ${className}`}>
      {items.map((item, index) => (
        <Reveal
          key={item.title}
          y={24}
          delay={(startIndex + index) * STAGGER.card}
          className="rounded-2xl bg-brown-deep p-8"
        >
          <h3 className="font-heading text-xl leading-[1.3] text-cream lg:text-2xl dt:text-[1.75rem]">
            {item.title}
          </h3>
          <p className="mt-4 font-body text-lg leading-[1.3] text-cream">{item.body}</p>
        </Reveal>
      ))}
    </div>
  );
}
