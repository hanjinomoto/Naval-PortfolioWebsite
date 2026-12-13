"use client";

import { useEffect, useRef, type ReactNode } from "react";

const WIDE_QUERY = "(min-width: 1024px)";
/** Narrowest print width a page is set at. */
const MIN_PRINT = 820;
/** Widest print width tried; a wider page reflows shorter. */
const MAX_PRINT = 2000;
const PRINT_STEP = 40;
const MAX_ZOOM = 1;

type FrontSpreadProps = {
  left: ReactNode;
  right: ReactNode;
  /** The colophon, set at the foot of the left page on wide screens. */
  foot?: ReactNode;
};

/**
 * The front page as an open newspaper (wide screens): masthead and lead story
 * on the left page, the issue's panels on the right. The spread fills the
 * whole window: each page is laid out at the narrowest print width that,
 * scaled to fill half the window's width, still fits its height (a wider page
 * reflows shorter). Only a window too short for that leaves desk showing at
 * the sides. A story opens full size in the reader. Below 1024px the pages
 * simply stack at normal size.
 */
export function FrontSpread({ left, right, foot }: FrontSpreadProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spread = ref.current;
    const desk = spread?.parentElement;
    if (!spread || !desk) return;
    const mq = window.matchMedia(WIDE_QUERY);
    let frame = 0;

    const fit = () => {
      frame = 0;
      spread.style.removeProperty("min-height");
      if (!mq.matches) {
        spread.style.removeProperty("--front-zoom");
        spread.style.removeProperty("--front-print");
        return;
      }
      const cs = getComputedStyle(desk);
      const availW =
        (desk.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) / 2;
      const availH = window.innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);

      // Measure print widths at zoom 1, narrowest first. The first that fills
      // the width and still fits the height wins (narrowest = largest text);
      // failing that, keep whichever scales largest within the height.
      spread.style.setProperty("--front-zoom", "1");
      const heightAt = (w: number) => {
        spread.style.setProperty("--front-print", `${w}px`);
        return spread.getBoundingClientRect().height;
      };
      let best = { w: MIN_PRINT, z: 0 };
      for (let w = Math.max(MIN_PRINT, Math.floor(availW)); w <= MAX_PRINT; w += PRINT_STEP) {
        const z = Math.min(MAX_ZOOM, availW / w);
        const h = heightAt(w);
        if (h * z <= availH * 0.985) {
          best = { w, z };
          break;
        }
        const fit = Math.min(z, availH / h);
        if (fit > best.z + 0.005) best = { w, z: fit };
      }
      spread.style.setProperty("--front-print", `${best.w}px`);
      // Scaled text does not shrink exactly in proportion: correct against the
      // height actually laid out until the spread fits.
      let z = best.z;
      for (let i = 0; i < 4; i++) {
        spread.style.setProperty("--front-zoom", z.toFixed(4));
        const h = spread.getBoundingClientRect().height;
        if (h <= availH) break;
        z = z * (availH / h) - 0.002;
      }
      // Pages run the full height of the window; the panels stretch to meet it.
      spread.style.minHeight = `${Math.floor(availH)}px`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit);
    };

    fit();
    // Fonts arriving change line lengths, and so page heights.
    document.fonts?.ready.then(schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(desk);
    window.addEventListener("resize", schedule);
    mq.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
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
      {foot ? (
        <div className="zoom-page front-foot" data-side="left">
          {foot}
        </div>
      ) : null}
    </div>
  );
}
