import { cn } from "@/components/site";
import { Emblem } from "./Emblem";

type FramedPhotoProps = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /** Small-caps lead-in, e.g. "Pictured:" */
  leadIn: string;
  caption: string;
  eager?: boolean;
  className?: string;
  uid: string;
};

/** Matted, double-framed photograph with caption (design-spec §3.9). */
export function FramedPhoto({
  src,
  alt,
  width,
  height,
  leadIn,
  caption,
  eager = false,
  className,
  uid,
}: FramedPhotoProps) {
  return (
    <figure className={cn("m-0", className)}>
      <div className="photo-frame">
        <div className="aspect-[4/5] overflow-hidden bg-paper-aged">
          {src ? (
            // Static export: images are served as-is, so a plain <img> is used.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : undefined}
              decoding="async"
              className="object-[50%_20%]"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-ink-brown">
              <Emblem uid={uid} className="h-16 w-16 text-gilt" showInitials />
              <span className="italic">Photograph forthcoming</span>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-4 border-t border-ink pt-2 text-small italic text-ink-brown">
        <span className="kicker mr-1 not-italic text-ink">{leadIn}</span> {caption}
      </figcaption>
    </figure>
  );
}
