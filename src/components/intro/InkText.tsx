import type { CSSProperties, ElementType } from "react";
import { cn } from "@/components/site";

type InkTextProps = {
  text: string;
  /** Total writing budget for the line, in ms (intro-design-spec §A.5). */
  budget: number;
  /** "write": nib-edge mask per word. "fade": quicker word fade (tagline). */
  mode?: "write" | "fade";
  /** Render fully written, with no animation (reduced motion). */
  still?: boolean;
  as?: ElementType;
  className?: string;
};

type WordTiming = { word: string; dur: number; delay: number };

const MIN_WORD = 120;
const MAX_WORD = 520;
const OVERLAP = 0.75; // next word starts when the previous one is 75% done

/** Per-word durations (chars x msPerChar, clamped) fitted to the line budget. */
export function inkTimings(text: string, budget: number): WordTiming[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const chars = words.map((w) => w.length);
  const total = chars.reduce((a, b) => a + b, 0);
  const last = chars[chars.length - 1];
  // budget ~= OVERLAP * sum(all but last) + last  (before clamping)
  const msPerChar = budget / (OVERLAP * (total - last) + last);
  let t = 0;
  return words.map((word, i) => {
    const dur = Math.round(Math.min(MAX_WORD, Math.max(MIN_WORD, chars[i] * msPerChar)));
    const delay = Math.round(t);
    t += dur * OVERLAP;
    return { word, dur, delay };
  });
}

/**
 * A line of "handwritten" ink. Each word is its own span so wrapping never
 * breaks the effect; the line remains real, selectable DOM text.
 */
export function InkText({ text, budget, mode = "write", still = false, as, className }: InkTextProps) {
  const Tag = as ?? "p";
  if (still) {
    return <Tag className={cn("ink-line", className)}>{text}</Tag>;
  }

  if (mode === "fade") {
    const words = text.split(/\s+/).filter(Boolean);
    const stagger = Math.max(20, Math.min(50, (budget - 400) / Math.max(1, words.length - 1)));
    return (
      <Tag className={cn("ink-line", className)}>
        {words.map((word, i) => (
          <span key={i}>
            <span className="ink-fade" style={{ animationDelay: `${Math.round(i * stagger)}ms` }}>
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </Tag>
    );
  }

  const timings = inkTimings(text, budget);
  return (
    <Tag className={cn("ink-line", className)}>
      {timings.map(({ word, dur, delay }, i) => (
        <span key={i}>
          <span
            className="ink-w on"
            style={{ "--dur": `${dur}ms`, animationDelay: `${delay}ms, ${delay + dur}ms` } as CSSProperties}
          >
            {word}
          </span>
          {i < timings.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
