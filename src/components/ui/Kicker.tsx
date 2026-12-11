import type { ReactNode } from "react";
import { cn } from "@/components/site";

type KickerProps = {
  children: ReactNode;
  className?: string;
  /** Leading 24px rule dash. */
  dash?: boolean;
  tone?: "light" | "dark";
};

/** Small-caps article label (design-spec §3.3). Rendered as <p>, never a heading. */
export function Kicker({ children, className, dash = false, tone = "light" }: KickerProps) {
  return (
    <p
      className={cn(
        "kicker flex items-center gap-2",
        tone === "dark" ? "text-candle" : "text-gilt-ink",
        className,
      )}
    >
      {dash ? (
        <span
          aria-hidden="true"
          className={cn("inline-block h-px w-6", tone === "dark" ? "bg-candle" : "bg-ink")}
        />
      ) : null}
      <span>{children}</span>
    </p>
  );
}
