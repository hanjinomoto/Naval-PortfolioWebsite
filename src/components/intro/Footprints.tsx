"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Trails from intro-design-spec §A.6 (map units, viewBox 1000x640). */
export const TRAIL_A = "M40 610 C150 570 180 480 230 445 H440 V300 H835";
export const TRAIL_B = "M960 30 C930 80 900 120 890 245 V300 H580 V240 H530 V170 H735";

const STEP = 22; // units between footprints
const SIDE = 5; // alternate feet perpendicular to the path
const STAGGER = 260; // ms per step
const FOOT_LIFE = 2600; // ms each foot is visible
const PAUSE = 2500; // ms between loops

type Foot = { x: number; y: number; angle: number };

function Foot({ x, y, angle, style, className }: Foot & { style?: CSSProperties; className?: string }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`}>
      <g className={className} style={style}>
        <ellipse cx="0" cy="-3" rx="3.6" ry="5" />
        <circle cx="0" cy="6" r="2.6" />
      </g>
    </g>
  );
}

function sampleTrail(path: SVGPathElement): Foot[] {
  const len = path.getTotalLength();
  const feet: Foot[] = [];
  for (let d = 0, i = 0; d <= len; d += STEP, i++) {
    const p = path.getPointAtLength(d);
    const q = path.getPointAtLength(Math.min(len, d + 1));
    const p0 = d + 1 > len ? path.getPointAtLength(Math.max(0, d - 1)) : p;
    const dx = q.x - p0.x;
    const dy = q.y - p0.y;
    const theta = Math.atan2(dy, dx);
    const side = i % 2 === 0 ? -SIDE : SIDE;
    // Perpendicular offset; the foot shape points "up" (-y), so add 90deg.
    feet.push({
      x: p.x + Math.cos(theta + Math.PI / 2) * side,
      y: p.y + Math.sin(theta + Math.PI / 2) * side,
      angle: (theta * 180) / Math.PI + 90,
    });
  }
  return feet;
}

type TrailProps = {
  d: string;
  /** Delay before the first walk (ms). */
  startDelay: number;
  running: boolean;
  still: boolean;
};

/** One looping trail of golden footprints. */
function Trail({ d, startDelay, running, still }: TrailProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const [feet, setFeet] = useState<Foot[]>([]);
  const [cycle, setCycle] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (pathRef.current) setFeet(sampleTrail(pathRef.current));
  }, [d]);

  // Pause while the tab is hidden.
  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const active = running && visible && !still && feet.length > 0;

  useEffect(() => {
    if (!active) return;
    const first = cycle === 0 ? startDelay : 0;
    const total = first + (feet.length - 1) * STAGGER + FOOT_LIFE + PAUSE;
    const id = window.setTimeout(() => setCycle((c) => c + 1), total);
    return () => window.clearTimeout(id);
  }, [active, cycle, feet.length, startDelay]);

  const first = cycle === 0 ? startDelay : 0;

  return (
    <g>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      {still
        ? feet.map((f, i) => <Foot key={i} {...f} className="foot foot-still" />)
        : active
          ? feet.map((f, i) => (
              <Foot
                key={`${cycle}-${i}`}
                {...f}
                className="foot foot-walk"
                style={{ animationDelay: `${first + i * STAGGER}ms` }}
              />
            ))
          : null}
    </g>
  );
}

type FootprintsProps = {
  running: boolean;
  /** Reduced motion: trail A shown statically. */
  still: boolean;
  /** Mobile: trail B is dropped. */
  compact: boolean;
  /** Exit trail origin (map units) while leaving. */
  exitFrom: { x: number; y: number } | null;
};

/** Golden footprints walking the map (intro-design-spec §A.6, §A.7). */
export function Footprints({ running, still, compact, exitFrom }: FootprintsProps) {
  const exitFeet: Foot[] = [];
  if (exitFrom) {
    const startY = exitFrom.y + 18;
    const stride = (680 - startY) / 5;
    for (let i = 0; i < 6; i++) {
      exitFeet.push({ x: exitFrom.x + (i % 2 === 0 ? -SIDE : SIDE), y: startY + i * stride, angle: 180 });
    }
  }

  return (
    <g className="footprints" aria-hidden="true">
      <Trail d={TRAIL_A} startDelay={0} running={running && !exitFrom} still={still} />
      {!compact && !still ? (
        <Trail d={TRAIL_B} startDelay={3000} running={running && !exitFrom} still={false} />
      ) : null}
      {exitFeet.map((f, i) => (
        <Foot key={`exit-${i}`} {...f} className="foot foot-exit" style={{ animationDelay: `${i * 90}ms` }} />
      ))}
    </g>
  );
}
