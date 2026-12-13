import { Map as MapIcon } from "lucide-react";
import { EDITION_YEAR, LAST_UPDATED, PUBLICATION } from "@/components/site";
import { portfolio } from "@/content/portfolio";
import { Emblem } from "@/components/ui/Emblem";
import { HouseSeal } from "@/components/ui/HouseSeal";
import { HufflepuffEmblem } from "@/components/ui/HufflepuffEmblem";
import { ReplayIntroButton } from "@/components/ui/ReplayIntroButton";

const titleWords = PUBLICATION.name.split(" ");
const titleHead = titleWords.slice(0, -1).join(" ");
const titleTail = titleWords[titleWords.length - 1];

const city =portfolio.person.location.split(",")[0]?.trim() ?? portfolio.person.location;

/** Newspaper masthead (design-spec §3.1). The <h1> lives in the front-page story. */
export function Masthead() {
  return (
    <header id="masthead" className="page-container pt-4 sm:pt-6 lg:pt-4">
      {/* Meta strip */}
      <div className="grid grid-cols-1 items-center border-y border-ink py-1.5 text-micro lg:py-0 text-ink-faded lg:grid-cols-3 [&>p]:mt-0">
        <p className="kicker hidden items-center gap-x-1.5 text-[0.8125rem] lg:flex">
          <span>Vol. I · No. 1</span>
          <span aria-hidden="true">·</span>
          <ReplayIntroButton className="kicker link-ink inline-flex min-h-11 cursor-pointer lg:min-h-9 items-center gap-1.5 text-[0.8125rem]">
            <MapIcon size={14} aria-hidden="true" />
            Replay the intro
          </ReplayIntroButton>
        </p>
        <p className="kicker flex items-center justify-center gap-1.5 text-center text-[0.8125rem] lg:border-x lg:border-rule-soft">
          <HufflepuffEmblem uid="mast-meta-emblem" variant="duo" simplified className="h-[14px] w-[12px]" />
          <span>
            {city} Edition · Portfolio Issue <span className="tabular">{EDITION_YEAR}</span>
          </span>
        </p>
        <p className="kicker text-center text-[0.8125rem] lg:text-right">
          Last Updated{" "}
          <time dateTime={LAST_UPDATED.iso} className="tabular">
            {LAST_UPDATED.label}
          </time>
        </p>
      </div>

      {/* Title row */}
      <div className="flex flex-col items-center py-4 sm:py-6 lg:flex-row lg:justify-center lg:gap-6 lg:py-3">
        <Emblem uid="mast-mobile" className="mb-2 h-10 w-10 text-ink lg:hidden" />
        <Emblem
          uid="mast-left"
          showInitials
          className="hidden h-28 w-28 text-ink lg:block"
        />
        <p className="masthead-title text-center text-ink">
          {/* Set as two lines, "The Naval / Chronicle", whatever the width. */}
          <span className="lg:whitespace-nowrap">{titleHead}</span> {titleTail}
        </p>
        <HouseSeal uid="mast-house" className="hidden h-28 w-28 lg:grid" />
      </div>

      {/* Tagline */}
      <p className="text-balance pb-4 text-center lg:pb-2.5 text-base italic text-ink-brown sm:text-deck">
        <span aria-hidden="true" className="text-house-antique">
          —❦—{" "}
        </span>
        {PUBLICATION.tagline}
        <span aria-hidden="true" className="text-house-antique">
          {" "}—❦—
        </span>
      </p>

      <span className="rule-double-house" aria-hidden="true" />
    </header>
  );
}
