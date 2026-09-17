"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Inherits the "hover" variant from the card that wraps it, so hovering
 * anywhere on a card pushes its artwork to 1.1x — the reference behaviour.
 */
export const zoomVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.1 },
};

type ZoomImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function ZoomImage({
  src,
  alt,
  width,
  height,
  className = "",
  imageClassName = "",
  sizes,
  priority,
}: ZoomImageProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        variants={zoomVariants}
        transition={{ duration: 0.55, ease: EASE_OUT }}
        className="h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={`h-full w-full ${imageClassName}`}
        />
      </motion.div>
    </div>
  );
}
