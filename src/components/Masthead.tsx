import { EDITION_YEAR, LAST_UPDATED, PUBLICATION } from "@/components/site";
import { portfolio } from "@/content/portfolio";
import { Emblem } from "@/components/ui/Emblem";

const city = portfolio.person.location.split(",")[0]?.trim() ?? portfolio.person.location;

/** Newspaper masthead (design-spec §3.1). The <h1> lives in the front-page story. */
export function Masthead() {
  return (
    <header id="masthead" className="page-container pt-4 sm:pt-6">
      {/* Meta strip */}
      <div className="grid grid-cols-1 items-center border-y border-ink py-1.5 text-micro text-ink-faded lg:grid-cols-3 [&>p]:mt-0">
        <p className="kicker hidden text-[0.8125rem] lg:block">Vol. I · No. 1</p>
        <p className="kicker text-center text-[0.8125rem] lg:border-x lg:border-rule-soft">
          {city} Edition · Portfolio Issue <span className="tabular">{EDITION_YEAR}</span>
        </p>
        <p className="kicker text-center text-[0.8125rem] lg:text-right">
          Last Updated{" "}
          <time dateTime={LAST_UPDATED.iso} className="tabular">
            {LAST_UPDATED.label}
          </time>
        </p>
      </div>

      {/* Title row */}
      <div className="flex flex-col items-center py-4 sm:py-6 lg:flex-row lg:justify-center lg:gap-8 xl:gap-12">
        <Emblem uid="mast-mobile" className="mb-2 h-10 w-10 text-ink lg:hidden" />
        <Emblem
          uid="mast-left"
          showInitials
          className="hidden h-14 w-14 text-ink lg:block xl:h-[72px] xl:w-[72px]"
        />
        <p className="masthead-title text-center text-ink">{PUBLICATION.name}</p>
        <Emblem
          uid="mast-right"
          showInitials
          className="hidden h-14 w-14 text-ink lg:block xl:h-[72px] xl:w-[72px]"
        />
      </div>

      {/* Tagline */}
      <p className="pb-4 text-center text-base italic text-ink-brown sm:text-deck">
        <span aria-hidden="true" className="text-gilt">
          —❦—{" "}
        </span>
        {PUBLICATION.tagline}
        <span aria-hidden="true" className="text-gilt">
          {" "}—❦—
        </span>
      </p>

      <span className="rule-double" aria-hidden="true" />
    </header>
  );
}
