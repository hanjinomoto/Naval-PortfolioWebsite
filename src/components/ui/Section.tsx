import type { ReactNode } from "react";
import { cn } from "@/components/site";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  labelledBy: string;
  tone?: "light" | "dark";
  children: ReactNode;
  className?: string;
};

/** Page section shell: landmark, vertical rhythm, container, entrance reveal. */
export function Section({ id, labelledBy, tone = "light", children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-12 @pg-sm:py-16 @pg-lg:py-24", tone === "dark" && "band-library", className)}
    >
      <Reveal className="page-container">{children}</Reveal>
    </section>
  );
}
