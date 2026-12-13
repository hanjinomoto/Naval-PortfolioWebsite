"use client";

import { useEffect, useRef, type ReactNode } from "react";

const WIDE_QUERY = "(min-width: 1024px)";
/**
 * Print widths a page may be set at. A wider page reflows shorter, so when
 * the window is short and wide a wider setting lets the spread scale up more.
 */
const PRINT_WIDTHS = [820, 900, 980, 1060, 1140, 1240];
const MAX_ZOOM = 1;

type FrontSpreadProps = {
  left: ReactNode;
  right: ReactNode;
  /** The colophon, set at the foot of the left page on wide screens. */
  foot?: ReactNode;
};

/**
 * The front page as an open newspaper (wide screens): masthead and lead story
 * on the left page, the issue's panels on the right. Each page is laid out at
 * a print width and scaled so the whole spread fits the window, width and
 * height, like a real paper laid open on a desk; a story opens full size in
 * the reader. Below 1024px the pages simply stack at normal size.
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
      if (!mq.matches) {
        spread.style.removeProperty("--front-zoom");
        spread.style.removeProperty("--front-print");
        return;
      }
      const cs = getComputedStyle(desk);
      const availW =
        (desk.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) / 2;
      const availH = window.innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);

      // Measure each print width at zoom 1 and keep the one that scales largest.
      spread.style.setProperty("--front-zoom", "1");
      let best = { w: PRINT_WIDTHS[0], z: 0 };
      for (const w of PRINT_WIDTHS) {
        spread.style.setProperty("--front-print", `${w}px`);
        const h = spread.getBoundingClientRect().height;
        const z = Math.min(MAX_ZOOM, availW / w, availH / h);
        if (z > best.z + 0.005) best = { w, z };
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
