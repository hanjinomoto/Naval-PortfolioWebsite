import { HOUSE_SEAL_MOTTO } from "@/content/house";
import { cn } from "@/components/site";
import { HufflepuffEmblem } from "./HufflepuffEmblem";

/**
 * Masthead house seal (intro-design-spec §B.3): a ruled roundel with the
 * motto set around the rim and the two-tone emblem in the centre. Decorative.
 */
export function HouseSeal({ uid, className }: { uid: string; className?: string }) {
  const arcId = `${uid}-arc`;
  return (
    <div
      className={cn("relative shrink-0 place-items-center -rotate-6", className)}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" focusable="false">
        <circle cx="32" cy="32" r="31" fill="none" stroke="#493727" strokeWidth="1" />
        <circle cx="32" cy="32" r="23.5" fill="none" stroke="#493727" strokeWidth="0.6" />
        <path
          id={arcId}
          d="M32 6.75 a25.25 25.25 0 1 1 0 50.5 a25.25 25.25 0 1 1 0 -50.5"
          fill="none"
          stroke="none"
        />
        <text
          fill="#493727"
          fontSize="6.5"
          fontWeight="600"
          className="font-serif"
          style={{ fontVariantNumeric: "lining-nums" }}
        >
          <textPath href={`#${arcId}`} textLength="156" lengthAdjust="spacing">
            {HOUSE_SEAL_MOTTO}
          </textPath>
        </text>
      </svg>
      <HufflepuffEmblem uid={`${uid}-emblem`} variant="duo" simplified className="relative h-[55%] w-[46%]" />
    </div>
  );
}
