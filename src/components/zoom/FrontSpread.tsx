"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The width each page is set at before it is scaled to fit half the screen. */
const PRINT_WIDTH = 820;
const WIDE_QUERY = "(min-width: 1024px)";

type FrontSpreadProps = {
  left: ReactNode;
  right: ReactNode;
};

/**
 * The front page as an open newspaper (wide screens): masthead and lead story
 * on the left page, the issue's panels on the right. Each page is laid out at
 * print width and scaled down to fit, so the whole spread reads at a glance,
 * like the real thing; a story opens full size in the reader. Below 1024px
 * the pages simply stack at normal size.
 */
export function FrontSpread({ left, right }: FrontSpreadProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spread = ref.current;
    if (!spread) return;
    const mq = window.matchMedia(WIDE_QUERY);
    const fit = () => {
      if (!mq.matches) {
        spread.style.removeProperty("--front-zoom");
        return;
      }
      const page = spread.clientWidth / 2;
      const z = Math.min(1, Math.max(0.5, page / PRINT_WIDTH));
      spread.style.setProperty("--front-zoom", z.toFixed(3));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(spread);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, []);

  return (
    <div ref={ref} className="zoom-spread front-spread">
      <div className="zoom-page front-left" data-side="left">
        {left}
      </div>
      <div className="zoom-page front-right" data-side="right">
        {right}
      </div>
    </div>
  );
}
