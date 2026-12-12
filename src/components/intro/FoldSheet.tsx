"use client";

import type { ReactNode, Ref } from "react";
import { HufflepuffEmblem } from "@/components/ui/HufflepuffEmblem";
import { cn } from "@/components/site";

type FoldSheetProps = {
  sheetRef: Ref<HTMLDivElement>;
  /** Mobile variant: three rows, no columns. */
  compact: boolean;
  /** The folded packet has been opened (unfold running or done). */
  opened: boolean;
  /** Leaving step (0 none, 1 tilt, 2 ink sinks, 3 cover, 4 fade). */
  leave: number;
  /** Mouse convenience: clicking the packet triggers the swear button. */
  onPacketClick: () => void;
  children?: ReactNode;
};

function Panel({ pos }: { pos: "l" | "c" | "r" }) {
  return (
    <div className={`p p-${pos}`}>
      <div className="face" />
      {pos !== "c" ? <div className="back" /> : <div className="back back-c" />}
    </div>
  );
}

function Seal() {
  const half = (side: "l" | "r") => (
    <span className={`seal-half seal-${side}`} aria-hidden="true">
      <span className="seal-wax">
        <span className="seal-ring" />
        <HufflepuffEmblem uid={`intro-seal-${side}`} variant="mono" simplified className="seal-emblem" />
      </span>
    </span>
  );
  return (
    <span className="seal" aria-hidden="true">
      {half("l")}
      {half("r")}
    </span>
  );
}

/**
 * The parchment sheet, folded into a packet and unfolded in CSS 3D
 * (intro-design-spec §A.4). Panels carry only paper texture and crease shading;
 * the opened content is rendered once, in a layer above them.
 */
export function FoldSheet({ sheetRef, compact, opened, leave, onPacketClick, children }: FoldSheetProps) {
  return (
    <div className="fold-stage">
      <div className={cn("sheet-shadow", opened && "is-open")} aria-hidden="true" />
      <div
        ref={sheetRef}
        className={cn(
          "sheet",
          compact ? "sheet-m" : "sheet-d",
          opened && "is-open",
          leave >= 1 && "is-tilted",
          leave >= 3 && "is-covering",
        )}
      >
        {compact ? (
          <>
            <div className="row row-top" aria-hidden="true">
              <Panel pos="c" />
            </div>
            <div className="row row-mid" aria-hidden="true">
              <Panel pos="c" />
            </div>
            <div className="row row-bottom" aria-hidden="true">
              <Panel pos="c" />
            </div>
          </>
        ) : (
          <>
            <div className="row row-top" aria-hidden="true">
              <Panel pos="l" />
              <Panel pos="c" />
              <Panel pos="r" />
            </div>
            <div className="row row-bottom" aria-hidden="true">
              <Panel pos="l" />
              <Panel pos="c" />
              <Panel pos="r" />
            </div>
          </>
        )}

        <div className="sheet-creases" aria-hidden="true" />

        <div className="sheet-content">{children}</div>

        {/* The packet's visible face, twine and wax seal (discovery only) */}
        <div className="packet" aria-hidden="true" onClick={opened ? undefined : onPacketClick}>
          <span className="packet-thick packet-thick-2" />
          <span className="packet-thick packet-thick-1" />
          <span className="packet-face">
            <span className="packet-inscription">For the curious traveller</span>
          </span>
          <span className="twine twine-l" />
          <span className="twine twine-r" />
          <Seal />
        </div>

        <div className="sheet-cover" aria-hidden="true" />
      </div>
    </div>
  );
}
