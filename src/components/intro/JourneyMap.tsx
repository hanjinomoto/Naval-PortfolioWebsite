"use client";

import { HufflepuffEmblem } from "@/components/ui/HufflepuffEmblem";
import { cn } from "@/components/site";
import { DESTINATIONS, type Destination } from "./destinations";
import { Footprints } from "./Footprints";

/**
 * "A Journey Into My World": an original fortress map (the intro's take on a
 * Marauder's Map). One inline SVG, viewBox 1000x640, with HTML destination
 * buttons laid over it (intro-design-spec §A.6).
 */

const WALL = "M150 90 H850 V250 H960 V350 H850 V590 H150 V350 H40 V250 H150 Z";
const CORRIDORS = [
  "M330 170 H470 V240",
  "M670 170 H530 V240",
  "M350 445 H440 V360",
  "M650 450 H560 V360",
  "M500 470 V360",
  "M580 300 H835",
];
const GARDEN_PATHS = ["M40 610 C150 570 180 480 230 445", "M960 30 C930 80 900 120 890 245"];
const TURRETS: Array<[number, number]> = [
  [150, 90],
  [850, 90],
  [150, 590],
  [850, 590],
];
const PAWS: Array<[number, number, number]> = [
  [610, 560, -20],
  [180, 320, 15],
  [820, 140, -35],
];

const HEX_R = 9;
const HEX_W = Math.sqrt(3) * HEX_R;
function hex(cx: number, cy: number): string {
  const h = HEX_W / 2;
  return `M${cx} ${cy - HEX_R} L${cx + h} ${cy - HEX_R / 2} L${cx + h} ${cy + HEX_R / 2} L${cx} ${cy + HEX_R} L${cx - h} ${cy + HEX_R / 2} L${cx - h} ${cy - HEX_R / 2} Z`;
}
const HEX_PATH = [hex(HEX_W / 2, HEX_R), hex(0, HEX_R * 2.5), hex(HEX_W, HEX_R * 2.5)].join(" ");

/** Rough IM Fell SC advance widths (em) to keep room names inside their rooms. */
function fitSize(text: string, room: number, max = 17): number {
  let em = 0;
  for (const ch of text) em += ch === " " ? 0.26 : ch === ch.toUpperCase() ? 0.68 : 0.5;
  return Math.min(max, Math.floor((room - 14) / em));
}

function starPoints(cx: number, cy: number, angleDeg: number, tip: number, base: number): string {
  const a = (angleDeg * Math.PI) / 180;
  const l = a - Math.PI / 4;
  const r = a + Math.PI / 4;
  const pts = [
    [cx, cy],
    [cx + Math.cos(l) * base, cy + Math.sin(l) * base],
    [cx + Math.cos(a) * tip, cy + Math.sin(a) * tip],
    [cx + Math.cos(r) * base, cy + Math.sin(r) * base],
  ];
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

function Compass() {
  const cx = 95;
  const cy = 520;
  const labels: Array<[string, number, number]> = [
    ["N", cx, cy - 62],
    ["S", cx, cy + 74],
    ["W", cx - 68, cy + 5],
    ["E", cx + 70, cy + 5],
  ];
  return (
    <g className="map-compass" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r="56" className="map-thin" />
      <circle cx={cx} cy={cy} r="48" className="map-thin" />
      {[45, 135, 225, 315].map((deg) => (
        <polygon key={deg} points={starPoints(cx, cy, deg - 90, 24, 6)} className="map-star-short" />
      ))}
      {[0, 90, 180, 270].map((deg) => (
        <polygon key={deg} points={starPoints(cx, cy, deg - 90, 46, 8)} className="map-star-long" />
      ))}
      {/* Tiny badger mask */}
      <circle cx={cx} cy={cy} r="8" className="map-mask-ring" />
      <path
        d={`M${cx} ${cy - 5} C${cx + 4} ${cy - 5} ${cx + 5.5} ${cy - 1} ${cx + 5} ${cy + 2} C${cx + 4} ${cy + 5} ${cx + 1.5} ${cy + 6} ${cx} ${cy + 6} C${cx - 1.5} ${cy + 6} ${cx - 4} ${cy + 5} ${cx - 5} ${cy + 2} C${cx - 5.5} ${cy - 1} ${cx - 4} ${cy - 5} ${cx} ${cy - 5} Z`}
        className="map-mask-head"
      />
      <path
        d={`M${cx - 3.2} ${cy - 3.6} L${cx - 0.8} ${cy + 4} M${cx + 3.2} ${cy - 3.6} L${cx + 0.8} ${cy + 4}`}
        className="map-mask-stripes"
      />
      <circle cx={cx} cy={cy + 5} r="1" className="map-fill" />
      {labels.map(([t, x, y]) => (
        <text key={t} x={x} y={y} textAnchor="middle" className="map-sc" fontSize="14">
          {t}
        </text>
      ))}
    </g>
  );
}

function Paw({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} className="map-paw">
      <ellipse cx="0" cy="3" rx="4" ry="3.3" />
      <circle cx="-4.6" cy="-2" r="1.5" />
      <circle cx="-1.6" cy="-4.8" r="1.5" />
      <circle cx="1.6" cy="-4.8" r="1.5" />
      <circle cx="4.6" cy="-2" r="1.5" />
    </g>
  );
}

function RoomLabel({ d }: { d: Destination }) {
  const s = d.shape;
  if (s.kind === "circle") {
    // Two lines so the name stays inside the round tower.
    const [first, ...rest] = d.room.split(" ");
    const second = rest.pop() ?? "";
    const line1 = [first, ...rest].join(" ");
    return (
      <text x={s.cx} y={s.cy - 32} textAnchor="middle" className="map-sc map-room-name" fontSize="13">
        <tspan x={s.cx}>{line1}</tspan>
        <tspan x={s.cx} dy="14">
          {second}
        </tspan>
      </text>
    );
  }
  return (
    <text
      x={s.x + s.w / 2}
      y={s.y + 22}
      textAnchor="middle"
      className="map-sc map-room-name"
      fontSize={fitSize(d.room, s.w)}
    >
      {d.room}
    </text>
  );
}

type JourneyMapProps = {
  /** Draw-in progress (0 hidden … 5 footprints walking). */
  step: number;
  still: boolean;
  compact: boolean;
  active: string | null;
  onActive: (id: string | null) => void;
  onSelect: (d: Destination) => void;
  exitFrom: { x: number; y: number } | null;
  /** Closed or leaving: footprints stop. */
  footprintsRunning: boolean;
  /** False when the Index of Destinations is the keyboard route (tablet/touch). */
  markersFocusable?: boolean;
};

export function JourneyMap({
  step,
  still,
  compact,
  active,
  onActive,
  onSelect,
  exitFrom,
  footprintsRunning,
  markersFocusable = true,
}: JourneyMapProps) {
  const at = (n: number) => still || step >= n;
  const interactive = at(4) && !compact && !exitFrom;

  return (
    <div
      className={cn(
        "map-frame",
        at(1) && "is-drawn",
        at(2) && "has-names",
        at(3) && "has-compass",
        at(4) && "has-markers",
        still && "is-still",
      )}
    >
      <svg viewBox="0 0 1000 640" className="map-svg" aria-hidden="true" focusable="false">
        <defs>
          <pattern
            id="intro-hex"
            width={HEX_W.toFixed(3)}
            height={HEX_R * 3}
            patternUnits="userSpaceOnUse"
          >
            <path d={HEX_PATH} fill="none" stroke="#493727" strokeWidth=".6" />
          </pattern>
        </defs>

        {/* Garden paths */}
        <g className="map-detail">
          {GARDEN_PATHS.map((d) => (
            <path key={d} d={d} className="map-dashed" />
          ))}
        </g>

        {/* Curtain wall (hollow double line) */}
        <path d={WALL} pathLength={1} className="map-draw map-wall-outer" />
        <path d={WALL} pathLength={1} className="map-draw map-wall-inner" />

        {/* Corridors */}
        {CORRIDORS.map((d) => (
          <path key={`o${d}`} d={d} pathLength={1} className="map-draw map-corr-outer" />
        ))}
        {CORRIDORS.map((d) => (
          <path key={`i${d}`} d={d} pathLength={1} className="map-draw map-corr-inner" />
        ))}

        {/* Turrets */}
        {TURRETS.map(([x, y]) => (
          <g key={`${x}-${y}`} className="map-fade">
            <circle cx={x} cy={y} r="22" className="map-turret" />
            <circle cx={x} cy={y} r="14" className="map-turret-dots" />
          </g>
        ))}

        {/* Stair hatching */}
        <g className="map-fade map-detail">
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`s1${i}`} x1="465" x2="475" y1={192 + i * 4} y2={192 + i * 4} className="map-thin" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`s2${i}`} x1={692 + i * 4} x2={692 + i * 4} y1="295" y2="305" className="map-thin" />
          ))}
        </g>

        {/* Honeycomb floor of the Hearth Room */}
        <rect x="420" y="240" width="160" height="120" fill="url(#intro-hex)" className="map-hex" />

        {/* Rooms */}
        {DESTINATIONS.map((d) => {
          const s = d.shape;
          return (
            <g key={d.id} className="room" data-room={d.id} data-active={active === d.id ? "" : undefined}>
              {s.kind === "rect" ? (
                <rect x={s.x} y={s.y} width={s.w} height={s.h} pathLength={1} className="map-draw room-shape" />
              ) : (
                <circle cx={s.cx} cy={s.cy} r={s.r} pathLength={1} className="map-draw room-shape" />
              )}
              <RoomLabel d={d} />
            </g>
          );
        })}

        {/* Paw prints */}
        <g className="map-fade">
          {PAWS.map(([x, y, r]) => (
            <Paw key={`${x}-${y}`} x={x} y={y} rot={r} />
          ))}
        </g>

        <Compass />

        {/* Title cartouche */}
        <g className="map-fade">
          <rect x="340" y="18" width="320" height="52" className="map-cartouche" />
          <path
            d="M340 18 C322 18 316 34 326 41 C334 46 343 39 337 33 C333 29 327 32 329 37 M340 70 C328 70 323 62 329 56"
            className="map-thin"
          />
          <path
            d="M660 18 C678 18 684 34 674 41 C666 46 657 39 663 33 C667 29 673 32 671 37 M660 70 C672 70 677 62 671 56"
            className="map-thin"
          />
          <text x="500" y="46" textAnchor="middle" className="map-sc" fontSize="22">
            A Journey Into My World
          </text>
          <text x="500" y="62" textAnchor="middle" className="map-italic" fontSize="12">
            Being a faithful map of one student&rsquo;s whereabouts
          </text>
        </g>

        {/* Decorative labels */}
        <g className="map-names map-deco">
          <text x="330" y="560" textAnchor="middle" className="map-italic" fontSize="14">
            Honey Cellar
          </text>
          <text x="600" y="215" textAnchor="middle" className="map-italic" fontSize="14">
            Lantern Stair
          </text>
          <text x="204" y="540" textAnchor="middle" className="map-italic" fontSize="14" transform="rotate(-50 204 540)">
            Greenhouse Walk
          </text>
          {!compact ? (
            <>
              <text x="210" y="625" textAnchor="middle" className="map-italic" fontSize="14" transform="rotate(-2 210 625)">
                Keep to the path; mind the creaky step
              </text>
              <text x="640" y="620" textAnchor="middle" className="map-italic" fontSize="14" transform="rotate(-3 640 620)">
                Kindness opens most doors
              </text>
              <text x="900" y="610" textAnchor="middle" className="map-italic" fontSize="14" transform="rotate(-4 900 610)">
                Mischief managed? Not yet.
              </text>
            </>
          ) : null}
        </g>

        <Footprints
          running={footprintsRunning && at(5)}
          still={still}
          compact={compact}
          exitFrom={exitFrom}
        />
      </svg>

      {/* Emblems laid over the map (HTML, so the shared component can be reused) */}
      <div className="map-emblems map-fade" aria-hidden="true">
        <span className="map-emblem" style={{ left: "30%", top: "6.9%", width: "2.4%" }}>
          <HufflepuffEmblem uid="map-cart-l" variant="duo" simplified className="h-auto w-full" />
        </span>
        <span className="map-emblem" style={{ left: "70%", top: "6.9%", width: "2.4%" }}>
          <HufflepuffEmblem uid="map-cart-r" variant="duo" simplified className="h-auto w-full" />
        </span>
        {/* Above the keep door, between the two north corridors */}
        <span className="map-emblem" style={{ left: "50%", top: "34.4%", width: "3%" }}>
          <HufflepuffEmblem uid="map-keep" variant="duo" simplified className="h-auto w-full" />
        </span>
      </div>

      {/* Destination markers */}
      {compact ? (
        <div className="map-markers" aria-hidden="true">
          {DESTINATIONS.map((d, i) => (
            <span
              key={d.id}
              className="marker-item"
              style={{ left: `${d.marker.x / 10}%`, top: `${d.marker.y / 6.4}%`, animationDelay: `${i * 60}ms` }}
            >
              <span className="marker marker-static">
                <span className="marker-dot marker-dot-num">{i + 1}</span>
              </span>
            </span>
          ))}
        </div>
      ) : (
        <nav
          aria-label="Map destinations"
          aria-hidden={markersFocusable ? undefined : true}
          className="map-markers"
        >
          <ul>
            {DESTINATIONS.map((d, i) => (
              <li
                key={d.id}
                className="marker-item"
                style={{ left: `${d.marker.x / 10}%`, top: `${d.marker.y / 6.4}%`, animationDelay: `${i * 60}ms` }}
              >
                <button
                  type="button"
                  className="marker"
                  data-active={active === d.id ? "" : undefined}
                  aria-label={`${d.label}. ${d.room}: ${d.annotation}.`}
                  tabIndex={interactive && markersFocusable ? 0 : -1}
                  disabled={!interactive && !exitFrom ? true : undefined}
                  onClick={() => onSelect(d)}
                  onMouseEnter={() => onActive(d.id)}
                  onMouseLeave={() => onActive(null)}
                  onFocus={() => onActive(d.id)}
                  onBlur={() => onActive(null)}
                >
                  <span className="marker-dot" aria-hidden="true" />
                  <span className="marker-label" aria-hidden="true">
                    {d.label}
                  </span>
                  <span className="marker-note" aria-hidden="true">
                    {d.annotation}
                  </span>
                  {!still ? (
                    <>
                      <Sparkle className="sparkle s1" />
                      <Sparkle className="sparkle s2" />
                      <Sparkle className="sparkle s3" />
                    </>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 10 10" className={className} aria-hidden="true" focusable="false">
      <path d="M5 0 L6.2 3.8 L10 5 L6.2 6.2 L5 10 L3.8 6.2 L0 5 L3.8 3.8 Z" />
    </svg>
  );
}

type LedgerProps = {
  title: string;
  active: string | null;
  onActive: (id: string | null) => void;
  onSelect: (d: Destination) => void;
  disabled: boolean;
  className?: string;
};

/** "Index of Destinations": large, ordered touch targets (tablet, touch, mobile). */
export function Ledger({ title, active, onActive, onSelect, disabled, className }: LedgerProps) {
  return (
    <nav aria-label={title} className={cn("ledger", className)}>
      <p className="ledger-title" aria-hidden="true">
        {title}
      </p>
      <ol>
        {DESTINATIONS.map((d, i) => (
          <li key={d.id}>
            <button
              type="button"
              className="ledger-row"
              data-active={active === d.id ? "" : undefined}
              disabled={disabled}
              onClick={() => onSelect(d)}
              onMouseEnter={() => onActive(d.id)}
              onMouseLeave={() => onActive(null)}
              onFocus={() => onActive(d.id)}
              onBlur={() => onActive(null)}
            >
              <span className="ledger-num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="ledger-text">
                <span className="ledger-label">{d.label}</span>
                <span className="ledger-note">{d.annotation}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
