"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

type PillButtonProps = {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
};

/**
 * The yellow pill used for RESERVATION, EXPLORE MENU and GET DIRECTIONS.
 * 44px min height keeps it a comfortable touch target on phones.
 */
export function PillButton({ href, label, className = "", onClick }: PillButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-full bg-gold px-5 pt-3 pb-2.5 font-heading text-base leading-none text-brown ${className}`}
      whileHover={reduceMotion ? undefined : { scale: 1.05 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {label}
    </motion.a>
  );
}
