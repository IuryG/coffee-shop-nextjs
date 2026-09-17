import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Overrides the default 60/100px vertical rhythm. */
  padding?: string;
};

/** Page section wrapper: mirrors the reference 20px / 30px side gutters. */
export function Section({ id, children, className = "", padding }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full px-5 tb:px-[1.875rem] ${padding ?? "py-[3.75rem] tb:py-[6.25rem]"} ${className}`}
    >
      {children}
    </section>
  );
}

/** Centered content column, capped at the reference 1280px. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[80rem] ${className}`}>{children}</div>
  );
}
