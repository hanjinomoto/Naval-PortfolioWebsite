import { cn } from "@/components/site";

type HufflepuffEmblemProps = {
  /** Unique id prefix for the clip path (must be unique per rendered instance). */
  uid: string;
  /** "duo": charcoal and house gold; "mono": currentColor only. */
  variant?: "mono" | "duo";
  /** Outline, roundel and badger mask only: use below ~40px. */
  simplified?: boolean;
  /** Accessible title; omit for decorative use (aria-hidden). */
  title?: string;
  className?: string;
};

const SHIELD = "M10 8 H90 V58 C90 88 70 106 50 114 C30 106 10 88 10 58 Z";
const HEAD = "M50 41 C60 41 66 49 66 57 C66 67 58 75 50 77 C42 75 34 67 34 57 C34 49 40 41 50 41 Z";
const STRIPE_L = "M40 45 C44 51 46 61 48.5 71 L45.5 72 C41 63 38 53 37 47 Z";
const STRIPE_R = "M60 45 C56 51 54 61 51.5 71 L54.5 72 C59 63 62 53 63 47 Z";

/**
 * Original badger-on-shield house emblem (intro-design-spec §B.2). Deliberately
 * unlike the official crest: horizontal bars, opposite quarters, and a
 * front-facing badger mask in a central roundel.
 */
export function HufflepuffEmblem({
  uid,
  variant = "duo",
  simplified = false,
  title,
  className,
}: HufflepuffEmblemProps) {
  const duo = variant === "duo";
  const dark = duo ? "#1C1B18" : "currentColor";
  const gold = duo ? "#ECB939" : "transparent";
  const light = duo ? "#F2E8D5" : "transparent";
  const barFill = duo ? "#ECB939" : "currentColor";
  const darkField = duo ? "#1C1B18" : "transparent";
  const clipId = `${uid}-shield`;
  const decorative = !title;

  return (
    <svg
      viewBox="0 0 100 120"
      className={cn("shrink-0", className)}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <clipPath id={clipId}>
          <path d={SHIELD} />
        </clipPath>
      </defs>

      <path d={SHIELD} fill={gold} />

      {!simplified ? (
        <g clipPath={`url(#${clipId})`}>
          {/* Top-left and bottom-right: dark fields with horizontal bars */}
          <rect x="10" y="8" width="40" height="48" fill={darkField} />
          <rect x="50" y="56" width="40" height="58" fill={darkField} />
          {[15, 25, 35, 45].map((y) => (
            <rect key={`tl${y}`} x="10" y={y} width="40" height="5" fill={barFill} />
          ))}
          {[63, 73, 83, 93].map((y) => (
            <rect key={`br${y}`} x="50" y={y} width="40" height="5" fill={barFill} />
          ))}
          <path d="M50 8 V114 M10 56 H90" stroke={dark} strokeWidth="2" fill="none" />
        </g>
      ) : null}

      <path d={SHIELD} fill="none" stroke={dark} strokeWidth="3" strokeLinejoin="round" />

      {/* Roundel with badger mask */}
      <circle cx="50" cy="58" r="21" fill={duo ? light : "none"} stroke={dark} strokeWidth="2.5" />
      <path d={HEAD} fill={light} stroke={dark} strokeWidth="1.5" />
      <circle cx="38.5" cy="44" r="4" fill={dark} />
      <circle cx="61.5" cy="44" r="4" fill={dark} />
      <path d={STRIPE_L} fill={dark} />
      <path d={STRIPE_R} fill={dark} />
      <circle cx="43.5" cy="57" r="1.3" fill={duo ? light : "currentColor"} />
      <circle cx="56.5" cy="57" r="1.3" fill={duo ? light : "currentColor"} />
      <ellipse cx="50" cy="74" rx="3.2" ry="2.2" fill={dark} />
    </svg>
  );
}
