"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/components/site";

type Phase = "static" | "hidden" | "shown";

/**
 * Restrained entrance transition (design-spec §6.2). Content is visible
 * without JS; the hidden state is only applied after hydration, only when
 * motion is allowed, and only for content still below the fold.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setPhase("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(phase !== "static" && "reveal", className)}
      data-reveal={phase === "hidden" ? "hidden" : undefined}
    >
      {children}
    </div>
  );
}
