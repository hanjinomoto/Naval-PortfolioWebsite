import { cn } from "@/components/site";

const CX = 32;
const CY = 32;
const LOBES = 24;

/** 24-lobe scalloped rosette: valleys at r 27, scallop crests at r 30. */
function rosettePath(): string {
  const step = (Math.PI * 2) / LOBES;
  const pt = (r: number, a: number) =>
    `${(CX + r * Math.sin(a)).toFixed(2)} ${(CY - r * Math.cos(a)).toFixed(2)}`;
  let d = `M${pt(27, 0)}`;
  for (let i = 0; i < LOBES; i++) {
    // Control point at r 33 puts the curve's crest at ~r 30.
    d += ` Q${pt(33, (i + 0.5) * step)} ${pt(27, (i + 1) * step)}`;
  }
  return `${d} Z`;
}

const ROSETTE = rosettePath();

/**
 * Gold recognition seal (intro-design-spec §B.3 Achievements). Decorative:
 * the honour it marks is always stated in the clipping text as well.
 */
export function RecognitionSeal({ label, className }: { label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 78"
      className={cn("seal-recognition", className)}
      aria-hidden="true"
      focusable="false"
    >
      {/* Notched ribbon tails, behind the rosette */}
      <path d="M21 48 L31 52 L26 76 L21.5 70.5 L15 74 Z" fill="#1C1B18" />
      <path d="M43 48 L33 52 L38 76 L42.5 70.5 L49 74 Z" fill="#1C1B18" />
      <path d={ROSETTE} fill="#ECB939" stroke="#1C1B18" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx={CX} cy={CY} r="22" fill="none" stroke="#1C1B18" strokeWidth="0.8" />
      <text
        x={CX}
        y={CY + 3}
        textAnchor="middle"
        fill="#1C1B18"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.6"
        className="font-serif"
        style={{ fontVariantCaps: "all-small-caps" }}
      >
        {label}
      </text>
    </svg>
  );
}
