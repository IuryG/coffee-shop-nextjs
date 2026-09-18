"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { PillButton } from "@/components/ui/PillButton";
import { SiteNotice } from "@/components/ui/SiteNotice";
import { EASE_OUT } from "@/lib/motion";
import { nav } from "@/lib/content";

/** Past this scroll offset the reference site fades its navbar away. */
const HIDE_AFTER = 100;

export function Navbar() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    const shouldHide = value > HIDE_AFTER;
    setHidden(shouldHide);
    // The bar itself slides away on scroll, so the panel must not linger.
    if (shouldHide) setOpen(false);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 bg-brown"
      initial={false}
      animate={
        hidden && !open
          ? { opacity: 0, y: -70, pointerEvents: "none" as const }
          : { opacity: 1, y: 0, pointerEvents: "auto" as const }
      }
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT }}
    >
      {/* O aviso de portfólio mora dentro da barra: some com ela ao rolar, em
          vez de ficar cobrindo o conteúdo o resto da página inteira. */}
      <SiteNotice />
      <div className="px-5 py-4 tb:px-10 tb:py-6 dt:px-20">
        <div className="mx-auto flex w-full max-w-[75rem] items-center justify-between gap-4">
          <a href="#top" className="flex shrink-0 items-center" aria-label="Coffee — início">
            <Image
              src={nav.logo.src}
              alt={nav.logo.alt}
              width={nav.logo.width}
              height={nav.logo.height}
              priority
              className="h-10 w-auto tb:h-12"
            />
          </a>

          <nav className="hidden tb:flex tb:items-center tb:gap-[2.75rem]" aria-label="Principal">
            {nav.links.map((link) => (
              <NavLink key={link.label} {...link} />
            ))}
          </nav>

          <div className="hidden tb:block">
            <PillButton href={nav.cta.href} label={nav.cta.label} />
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-[44px] shrink-0 place-items-center tb:hidden"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden tb:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT }}
          >
            <div className="flex flex-col items-center gap-2 px-5 pb-6">
              {nav.links.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center font-heading text-lg leading-none text-cream"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : 0.06 * index,
                    ease: EASE_OUT,
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <PillButton
                href={nav.cta.href}
                label={nav.cta.label}
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, href }: { label: string; href: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      className="font-heading text-lg leading-none text-cream"
      whileHover={reduceMotion ? undefined : { color: "#f9bd03", y: -1 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
    >
      {label}
    </motion.a>
  );
}

/** Two bars that cross into an X — animated rather than swapped. */
function MenuIcon({ open }: { open: boolean }) {
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : 0.35, ease: EASE_OUT };

  return (
    <span className="relative block h-4 w-6" aria-hidden="true">
      <motion.span
        className="absolute left-0 block h-0.5 w-full rounded-full bg-cream"
        animate={open ? { top: 7, rotate: 45 } : { top: 1, rotate: 0 }}
        transition={transition}
      />
      <motion.span
        className="absolute left-0 block h-0.5 w-full rounded-full bg-cream"
        animate={open ? { top: 7, rotate: -45 } : { top: 13, rotate: 0 }}
        transition={transition}
      />
    </span>
  );
}
