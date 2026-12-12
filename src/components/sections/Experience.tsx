import { portfolio, type Experience as ExperienceEntry } from "@/content/portfolio";
import { COORDINATION_KICKER } from "@/content/house";
import { Kicker } from "@/components/ui/Kicker";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CATEGORY_LABEL: Record<ExperienceEntry["category"], string> = {
  event: "Stage Management",
  // The CV lists these under "Work Experience" without saying they were paid employment.
  work: "Work Experience",
  immersion: "Work Immersion",
};

/** True when the CV highlights for an entry mention coordinating with others. */
function involvesCoordination(entry: ExperienceEntry): boolean {
  return entry.highlights.some((h) => /coordinat/i.test(h));
}

/** Experience as a dispatch timeline (design-spec §3.15). */
export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeader
        sectionId="experience"
        headingId="experience-title"
        title="Experience"
        deck="Dispatches from the field: work, events and immersion."
      />

      <ol className="divide-y divide-rule-soft border-y border-rule-soft">
        {portfolio.experience.map((entry) => (
          <li key={entry.id}>
            <article
              aria-labelledby={`exp-${entry.id}`}
              className="grid grid-cols-1 gap-x-8 gap-y-3 border-l-2 border-rule-soft py-6 pl-4 @pg-sm:grid-cols-6 @pg-sm:border-l-0 @pg-sm:pl-0 @pg-lg:grid-cols-12 @pg-lg:py-8"
            >
              {/* Dateline */}
              <div className="@pg-sm:col-span-2 @pg-lg:col-span-3">
                <p className="kicker tabular text-ink-faded">
                  {entry.date ? (
                    entry.date
                  ) : (
                    <span className="font-normal italic text-ink-faded [font-variant-caps:normal] tracking-normal">
                      [CONFIRM DATE]
                    </span>
                  )}
                </p>
                {entry.location ? (
                  <p className="text-small italic text-ink-faded">{entry.location}</p>
                ) : null}
                {entry.organization ? (
                  <p className="mt-1 font-semibold leading-snug text-ink">{entry.organization}</p>
                ) : null}
              </div>

              {/* Body, with the timeline spine on its left edge */}
              <div className="relative @pg-sm:col-span-4 @pg-sm:border-l @pg-sm:border-rule-soft @pg-sm:pl-8 @pg-lg:col-span-9">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[4px] hidden h-[7px] w-[7px] rotate-45 bg-gilt @pg-sm:block"
                />
                <Kicker>{CATEGORY_LABEL[entry.category]}</Kicker>
                {involvesCoordination(entry) ? (
                  <p className="kicker mt-1 flex items-center gap-2 text-[0.8125rem] text-gilt-ink">
                    <span aria-hidden="true" className="inline-block h-px w-4 bg-house-antique" />
                    {COORDINATION_KICKER}
                  </p>
                ) : null}
                <h3 id={`exp-${entry.id}`} className="headline mt-1 text-headline-sm">
                  {entry.role}
                </h3>
                {entry.highlights.length > 0 ? (
                  <ul className="en-dash-list mt-3 measure">
                    {entry.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 italic text-ink-faded">Details to be added.</p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
