import { portfolio } from "@/content/portfolio";
import { Kicker } from "@/components/ui/Kicker";
import { Ornament } from "@/components/ui/Ornament";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Education: "The Reading Room" library band with register entries (design-spec §4, row 4). */
export function Education() {
  return (
    <Section id="education" labelledBy="education-title" tone="dark">
      <Ornament tone="dark" className="mb-8" />
      <SectionHeader
        sectionId="education"
        headingId="education-title"
        title="Education"
        deck="The Reading Room: Academic Record"
        tone="dark"
      />

      <div className="grid grid-cols-1 gap-8 @pg-lg:grid-cols-2">
        {portfolio.education.map((entry) => (
          <article
            key={entry.id}
            aria-labelledby={`edu-${entry.id}`}
            className="border border-candle/40 bg-library-raised/60 p-6 @pg-sm:p-8"
          >
            {entry.level ? <Kicker tone="dark">{entry.level}</Kicker> : null}
            <h3 id={`edu-${entry.id}`} className="headline mt-2 text-headline-md text-parchment">
              {entry.school}
            </h3>
            {entry.unit ? <p className="mt-2 italic text-parchment/85">{entry.unit}</p> : null}

            <dl className="mt-5 divide-y divide-candle/25 border-y border-candle/25 text-small">
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-2">
                <dt className="kicker text-candle">Program</dt>
                <dd>
                  {entry.degree}
                  {entry.specialization ? (
                    <span className="block italic text-parchment/85">
                      Specialization: {entry.specialization}
                    </span>
                  ) : null}
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-3 py-2">
                <dt className="kicker text-candle">Term</dt>
                <dd className="tabular">
                  {entry.start} – {entry.end}
                </dd>
              </div>
              {entry.location ? (
                <div className="grid grid-cols-[7rem_1fr] gap-3 py-2">
                  <dt className="kicker text-candle">Location</dt>
                  <dd>{entry.location}</dd>
                </div>
              ) : null}
              {entry.honors ? (
                <div className="grid grid-cols-[7rem_1fr] gap-3 py-2">
                  <dt className="kicker text-candle">Honors</dt>
                  <dd className="font-semibold">{entry.honors}</dd>
                </div>
              ) : null}
            </dl>

            {entry.notes && entry.notes.length > 0 ? (
              <ul className="en-dash-list mt-5 text-small">
                {entry.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
