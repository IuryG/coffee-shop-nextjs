"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Section, Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { moment } from "@/lib/content";

type Offset = { x: number; y: number };

/** Scroll progress at which the photos have reached their final slots. */
const SPREAD_END = 0.82;

/**
 * Scroll-driven gallery: the six photos start stacked in the middle of the
 * stage and travel out to their grid slots as the pinned section scrolls.
 */
export function MomentGallery() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [offsets, setOffsets] = useState<Offset[]>([]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  /** Distance from each tile's centre to the centre of the stage. */
  const measure = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const gridBox = grid.getBoundingClientRect();
    const centerX = gridBox.left + gridBox.width / 2;
    const centerY = gridBox.top + gridBox.height / 2;

    setOffsets(
      itemRefs.current.map((item) => {
        if (!item) return { x: 0, y: 0 };
        const box = item.getBoundingClientRect();
        return {
          x: centerX - (box.left + box.width / 2),
          y: centerY - (box.top + box.height / 2),
        };
      }),
    );
  }, []);

  useEffect(() => {
    measure();
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const wordOpacity = useTransform(progress, [0, 0.3, 0.62], [0, 0, 1]);

  return (
    <Section id="moment">
      <Container className="flex flex-col items-center gap-16">
        <SectionHeading lines={moment.heading} />

        <div
          ref={trackRef}
          className={
            reduceMotion
              ? "relative w-full"
              : "relative w-full h-[calc(100svh+600px)] tb:h-[calc(100svh+900px)]"
          }
        >
          <div
            className={
              reduceMotion
                ? "relative flex w-full items-center"
                : "sticky top-0 flex h-svh w-full items-center"
            }
          >
            <div className="relative w-full">
              <ul
                ref={gridRef}
                className="grid w-full grid-cols-3 items-start gap-x-[6%] gap-y-[8%] tb:gap-x-[10.6%] tb:gap-y-[6%]"
              >
                {moment.gallery.map((photo, index) => (
                  <li
                    key={photo.src}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    /* The middle column sits lower, matching the reference. */
                    className={index % 3 === 1 ? "mt-[8.75%]" : undefined}
                  >
                    <GalleryTile
                      src={photo.src}
                      alt={photo.alt}
                      offset={offsets[index]}
                      progress={progress}
                      disabled={Boolean(reduceMotion)}
                    />
                  </li>
                ))}
              </ul>

              <motion.div
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                style={reduceMotion ? undefined : { opacity: wordOpacity }}
              >
                <Image
                  src={moment.word}
                  alt=""
                  aria-hidden="true"
                  width={1336}
                  height={616}
                  sizes="(max-width: 810px) 80vw, 601px"
                  className="w-[62%] max-w-[37.5625rem]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

type GalleryTileProps = {
  src: string;
  alt: string;
  offset?: Offset;
  progress: MotionValue<number>;
  disabled: boolean;
};

function GalleryTile({ src, alt, offset, progress, disabled }: GalleryTileProps) {
  // The spread completes before the pin releases, so the grid holds a beat.
  const x = useTransform(progress, [0, SPREAD_END], [offset?.x ?? 0, 0]);
  const y = useTransform(progress, [0, SPREAD_END], [offset?.y ?? 0, 0]);
  const scale = useTransform(progress, [0, SPREAD_END], [0.86, 1]);

  return (
    <motion.div
      className="overflow-hidden rounded-2xl"
      style={disabled ? undefined : { x, y, scale }}
    >
      <Image
        src={src}
        alt={alt}
        width={680}
        height={820}
        sizes="(max-width: 810px) 30vw, 336px"
        className="h-full w-full object-cover"
        style={{ aspectRatio: "680 / 820" }}
      />
    </motion.div>
  );
}
