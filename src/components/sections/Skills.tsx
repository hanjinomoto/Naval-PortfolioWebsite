import { portfolio } from "@/content/portfolio";
import { SKILLS_DECK } from "@/content/house";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Decorative flavour names shown beside the factual category labels. */
const FLAVOUR: Record<string, string> = {
  "tools-software": "Tools of the Trade",
  technical: "Engines & Ledgers",
  professional: "Stage & Society",
  "communication-languages": "Letters & Tongues",
  "social-media": "Town Criers",
};

/** Skills as newspaper classifieds: no ratings, bars or percentages (design-spec §3.16). */
export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeader
        sectionId="skills"
        headingId="skills-title"
        title="Skills"
        deck={SKILLS_DECK}
      />

      <div className="border border-ink">
        <p
          className="headline bg-ink px-4 py-2 text-center text-[1.5rem] leading-tight text-house-gold @pg-sm:text-[1.75rem]"
        >
          Classifieds: Skills &amp; Competencies
        </p>
        <div className="gap-8 p-5 @pg-sm:columns-2 @pg-sm:p-6 @pg-lg:columns-3 @pg-xl:columns-4 [column-rule:1px_solid_var(--color-rule-soft)]">
          {portfolio.skills.map((group) => (
            <div key={group.id} className="mb-6 break-inside-avoid border-b border-rule-soft pb-5 last:border-b-0">
              <h3 className="headline text-headline-sm">
                {FLAVOUR[group.id] ? (
                  <>
                    <span className="block text-gilt-ink text-[1rem] tracking-[0.06em]">
                      {FLAVOUR[group.id]}:
                    </span>{" "}
                    {group.title}
                  </>
                ) : (
                  group.title
                )}
              </h3>
              <ul className="mt-2 text-small leading-relaxed">
                {group.items.map((item, i) => (
                  <li key={item} className="inline">
                    {/* Spaces around the separator give the line a break point on narrow screens. */}
                    {i > 0 ? (
                      <>
                        {" "}
                        <span aria-hidden="true" className="px-0.5 text-[0.6em] align-middle text-house-antique">
                          ■
                        </span>{" "}
                      </>
                    ) : null}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="break-inside-avoid text-small italic text-ink-faded">
            Inquire: Box I, Owl Post.{" "}
            <a href="#contact" className="link-ink tap-inline not-italic">
              Send word
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}
