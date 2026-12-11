import { EMBLEM_INITIALS, cn } from "@/components/site";

type EmblemProps = {
  /** Unique id prefix for the textPath (required when initials are shown). */
  uid: string;
  className?: string;
  /** Show the initials along the bottom arc. Use only when rendered at ≥48px. */
  showInitials?: boolean;
  /** Accessible title; omit for decorative use (aria-hidden). */
  title?: string;
};

const LONG_POINT = "M32 32 L29 27 L32 10 L35 27 Z";
const SHORT_POINT = "M32 32 L33.4 27.8 L40.5 23.5 L36.2 30.6 Z";

/**
 * The Compass-Quill roundel (design-spec §1.2): double ring, eight-point
 * compass star, a crossing quill and optional initials on the bottom arc.
 */
export function Emblem({ uid, className, showInitials = false, title }: EmblemProps) {
  const decorative = !title;
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      fill="none"
      stroke="currentColor"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <circle cx="32" cy="32" r="30" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="26" strokeWidth="0.75" />
      <g>
        {[0, 90, 180, 270].map((deg) => (
          <path
            key={`l${deg}`}
            d={LONG_POINT}
            fill="currentColor"
            strokeWidth="0.5"
            strokeLinejoin="round"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
        {[0, 90, 180, 270].map((deg) => (
          <path
            key={`s${deg}`}
            d={SHORT_POINT}
            strokeWidth="0.75"
            strokeLinejoin="round"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
      </g>
      {/* Quill: lower-left to upper-right */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 48 L49 15" strokeWidth="1" />
        <path
          d="M49 15 C43 17 36 23 31 30 C28 34 26 37 24.5 40 C30 38 35 34.5 39 30.5 C43.5 26 47 20.5 49 15 Z"
          strokeWidth="0.9"
        />
        <path d="M16 48 L13.5 50.5" strokeWidth="1.8" />
      </g>
      {showInitials ? (
        <>
          <path id={`${uid}-arc`} d="M2.8 32 A29.2 29.2 0 0 0 61.2 32" stroke="none" />
          <text
            fill="currentColor"
            stroke="none"
            fontSize="4.2"
            letterSpacing="2"
            fontFamily="Georgia, serif"
          >
            <textPath href={`#${uid}-arc`} startOffset="50%" textAnchor="middle">
              {EMBLEM_INITIALS}
            </textPath>
          </text>
        </>
      ) : null}
    </svg>
  );
}
