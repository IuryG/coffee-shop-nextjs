"use client";

import { motion } from "motion/react";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PillButton } from "@/components/ui/PillButton";
import { ZoomImage } from "@/components/ui/ZoomImage";
import { STAGGER } from "@/lib/motion";
import { menu } from "@/lib/content";

export function MenuSection() {
  return (
    <Section id="menu">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading lines={menu.heading} />

        <ul className="grid w-full grid-cols-1 gap-6 tb:grid-cols-2 lg:grid-cols-3">
          {menu.items.map((item, index) => (
            <MenuCard key={item.name} {...item} index={index} />
          ))}
        </ul>

        <Reveal y={16} duration={0.6}>
          <PillButton href={menu.cta.href} label={menu.cta.label} />
        </Reveal>
      </Container>
    </Section>
  );
}

type MenuCardProps = {
  name: string;
  price: string;
  image: string;
  index: number;
};

function MenuCard({ name, price, image, index }: MenuCardProps) {
  return (
    <li className="h-full">
      <Reveal y={24} delay={(index % 3) * STAGGER.card} className="h-full">
        <motion.div
          className="flex h-full flex-col items-center gap-[1.375rem] rounded-2xl bg-sand px-6 pb-[1.875rem]"
          initial="rest"
          animate="rest"
          whileHover="hover"
        >
          <ZoomImage
            src={image}
            alt={name}
            width={681}
            height={1024}
            sizes="(max-width: 810px) 70vw, (max-width: 1200px) 34vw, 266px"
            className="aspect-[266/400] w-[73%] max-w-[16.625rem]"
            imageClassName="object-fill"
          />
          <div className="flex w-full items-center justify-between gap-4">
            <h3 className="font-heading text-xl leading-[1.3] text-brown lg:text-2xl dt:text-[1.75rem]">
              {name}
            </h3>
            <p className="font-heading text-xl leading-[1.3] text-brown lg:text-2xl dt:text-[1.75rem]">
              {price}
            </p>
          </div>
        </motion.div>
      </Reveal>
    </li>
  );
}
