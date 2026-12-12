"use client";

import type { ReactNode } from "react";
import { replayIntro } from "@/components/intro/introBus";

type ReplayIntroButtonProps = {
  className?: string;
  children: ReactNode;
};

/** Real <button> that re-opens the opening map (intro-design-spec §A.8). */
export function ReplayIntroButton({ className, children }: ReplayIntroButtonProps) {
  return (
    <button type="button" className={className} onClick={() => replayIntro()}>
      {children}
    </button>
  );
}
