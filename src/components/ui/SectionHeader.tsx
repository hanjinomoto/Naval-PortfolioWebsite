import { cn, sectionMeta } from "@/components/site";

type SectionHeaderProps = {
  sectionId: string;
  headingId: string;
  title: string;
  deck?: string;
  tone?: "light" | "dark";
};

/** Rule-medium, kicker row, <h2>, deck, rule-hair (design-spec §3.14). */
export function SectionHeader({ sectionId, headingId, title, deck, tone = "light" }: SectionHeaderProps) {
  const meta = sectionMeta(sectionId);
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "mb-8 border-t-2 border-b pt-3 pb-5 @pg-lg:mb-12",
        dark ? "border-t-candle border-b-candle/40" : "border-t-ink border-b-rule-soft",
      )}
    >
      <div className={cn("kicker flex justify-between", dark ? "text-candle" : "text-ink-faded")}>
        <span>Section {meta.letter}</span>
        <span aria-hidden="true" className="tabular">
          Page {meta.page}
        </span>
      </div>
      <h2
        id={headingId}
        className={cn("headline mt-3 text-headline-lg", dark ? "text-parchment" : "text-ink")}
      >
        {title}
      </h2>
      {deck ? (
        <p className={cn("deck mt-3", dark ? "text-parchment/85" : "")}>{deck}</p>
      ) : null}
    </div>
  );
}
