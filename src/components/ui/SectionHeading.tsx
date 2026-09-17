import { SplitReveal } from "@/components/motion/SplitReveal";

type SectionHeadingProps = {
  lines: string[];
  className?: string;
  as?: "h2" | "h3";
  tone?: "dark" | "cream";
};

/**
 * Boldonse display heading revealed character by character, exactly like the
 * reference: 24px / 36px / 48px across the three breakpoints.
 */
export function SectionHeading({
  lines,
  className = "",
  as = "h2",
  tone = "dark",
}: SectionHeadingProps) {
  return (
    <SplitReveal
      as={as}
      lines={lines}
      by="char"
      className={`type-heading text-center ${
        tone === "cream" ? "text-cream" : "text-brown"
      } ${className}`}
    />
  );
}
