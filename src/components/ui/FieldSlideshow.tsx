"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Palette } from "lucide-react";
import { cn } from "@/components/site";
import type { Photo } from "@/content/portfolio";

type FieldSlideshowProps = {
  photos: Photo[];
  /** Names the slideshow for assistive technology, e.g. "Photographs: Work Immersion". */
  label: string;
};

/**
 * A framed plate of photographs beside one experience entry. Prints in aged
 * monochrome like the rest of the paper. Its controls sit in the picture:
 * progress dashes at the bottom centre (the long one is on show; each jumps
 * to its photograph),
 * the left and right of the picture to step back and forward, and a round
 * palette button for true colour. It changes only when asked (several sit on
 * one page, so none advances on its own); a single photograph shows only the
 * palette button.
 */
export function FieldSlideshow({ photos, label }: FieldSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [color, setColor] = useState(false);
  // Load the photograph on show and its neighbours; the rest wait their turn.
  const [seen, setSeen] = useState<Set<number>>(
    () => new Set([0, 1, photos.length - 1]),
  );

  const count = photos.length;
  if (!count) return null;
  const many = count > 1;
  const go = (i: number) => {
    const next = (i + count) % count;
    setIndex(next);
    setSeen(
      (s) =>
        new Set([...s, next, (next + 1) % count, (next - 1 + count) % count]),
    );
  };
  const photo = photos[index];

  return (
    <figure
      className="field-show m-0"
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={label}
    >
      <div className="photo-frame">
        <div className="field-stage" aria-live="polite">
          {photos.map((p, i) => (
            <div
              key={p.src}
              role={many ? "group" : undefined}
              aria-roledescription={many ? "slide" : undefined}
              aria-label={many ? `${i + 1} of ${count}` : undefined}
              aria-hidden={i !== index}
              className={cn(
                "field-slide",
                i === index && "is-active",
                color && "is-color",
              )}
            >
              {seen.has(i) ? (
                <>
                  {/* Soft, blurred copy fills the frame behind upright or square shots. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt=""
                    aria-hidden="true"
                    className="field-backdrop"
                    decoding="async"
                    loading="lazy"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    decoding="async"
                    loading="lazy"
                    className="field-img"
                  />
                </>
              ) : null}
            </div>
          ))}
          {many ? (
            <>
              {/* Tap the left or right of the photograph to step through. */}
              <button
                type="button"
                className="field-step"
                data-dir="prev"
                onClick={() => go(index - 1)}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="field-step"
                data-dir="next"
                onClick={() => go(index + 1)}
                aria-label="Next photograph"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              {/* Progress dashes: the photograph on show is the long one. */}
              <div
                className="field-dashes"
                role="group"
                aria-label="Choose a photograph"
              >
                {photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    className="field-dash"
                    onClick={() => go(i)}
                    aria-label={`Photograph ${i + 1} of ${count}`}
                    aria-current={i === index ? "true" : undefined}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>
            </>
          ) : null}
          <button
            type="button"
            className="field-tone"
            onClick={() => setColor((c) => !c)}
            aria-pressed={color}
            aria-label="Show in true color"
            title="Show in true color"
          >
            <Palette size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <figcaption className="mt-3 border-t border-ink pt-2 text-small italic text-ink-brown">
        <span className="kicker mr-1 not-italic text-ink">Pictured:</span>
        {photo.alt}.
      </figcaption>
    </figure>
  );
}
