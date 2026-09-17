"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_OUT } from "@/lib/motion";
import { footer } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer id="contact" className="relative bg-brown text-cream">
      {/* Curved flavour ribbon that spills over the section above */}
      <Image
        src={footer.band}
        alt=""
        aria-hidden="true"
        width={2048}
        height={703}
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 -top-9 w-full"
      />

      <div className="relative px-5 pt-[clamp(8.75rem,24vw,20.625rem)] pb-10 tb:px-[1.875rem]">
        <div className="mx-auto grid w-full max-w-[80rem] grid-cols-1 items-center gap-10 tb:grid-cols-[1fr_auto_1fr]">
          <FooterNav label="Páginas" links={footer.pages} className="tb:items-start" />

          <Reveal y={32} blur={8} duration={0.9} className="order-first tb:order-none">
            <Image
              src={footer.cup}
              alt="Copo de café com respingos"
              width={1240}
              height={828}
              sizes="(max-width: 810px) 70vw, 620px"
              className="mx-auto w-[70%] max-w-[38.75rem] tb:w-full"
            />
          </Reveal>

          <FooterNav
            label="Redes sociais"
            links={footer.socials}
            className="tb:items-end"
          />
        </div>

        <div className="mx-auto mt-14 flex w-full max-w-[80rem] flex-col items-center gap-4 font-heading text-base leading-[1.4] tb:flex-row tb:items-center tb:justify-between">
          <p className="text-cream/80">{footer.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {footer.legal.map((item) => (
              <FooterLink key={item.label} {...item} size="small" />
            ))}
          </div>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <Reveal
        y={40}
        blur={10}
        duration={1}
        className="relative mt-6 overflow-hidden px-5 tb:px-[1.875rem]"
      >
        <Image
          src={footer.wordmark}
          alt="Coffee"
          width={2048}
          height={584}
          sizes="100vw"
          className="w-full translate-y-[5%]"
        />
      </Reveal>
    </footer>
  );
}

type FooterNavProps = {
  label: string;
  links: { label: string; href: string }[];
  className?: string;
};

function FooterNav({ label, links, className = "" }: FooterNavProps) {
  return (
    <nav aria-label={label} className={`flex flex-col items-center ${className}`}>
      {links.map((link, index) => (
        <Reveal key={link.label} y={12} duration={0.5} delay={index * 0.05} amount={0.4}>
          <FooterLink {...link} />
        </Reveal>
      ))}
    </nav>
  );
}

function FooterLink({
  label,
  href,
  size = "default",
}: {
  label: string;
  href: string;
  size?: "default" | "small";
}) {
  const reduceMotion = useReducedMotion();
  const sizing =
    size === "small"
      ? "px-0 py-2 text-base"
      : "px-6 py-3 text-xl lg:text-2xl dt:text-[1.75rem]";

  return (
    <motion.a
      href={href}
      className={`flex min-h-[44px] items-center font-heading leading-[1.3] text-cream ${sizing}`}
      whileHover={reduceMotion ? undefined : { color: "#f9bd03", x: 2 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
    >
      {label}
    </motion.a>
  );
}
