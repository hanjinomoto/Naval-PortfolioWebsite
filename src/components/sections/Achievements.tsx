import { portfolio, type Training } from "@/content/portfolio";
import { cn } from "@/components/site";
import { Kicker } from "@/components/ui/Kicker";
import { RecognitionSeal } from "@/components/ui/RecognitionSeal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

const KIND_LABEL: Record<Training["kind"], string> = {
  forum: "Forum",
  seminar: "Seminar",
  symposium: "Symposium",
  secretariat: "Secretariat",
  workshop: "Workshop",
  training: "Training",
};

/** Asymmetric 12-col collage spans and alternating tilts (desktop only, motion-safe). */
const LAYOUT = [
  "@pg-lg:col-span-5 @pg-lg:motion-safe:-rotate-[0.6deg]",
  "@pg-lg:col-span-7 @pg-lg:motion-safe:rotate-[0.4deg]",
  "@pg-lg:col-span-7 @pg-lg:motion-safe:rotate-[0.4deg]",
  "@pg-lg:col-span-5 @pg-lg:motion-safe:-rotate-[0.6deg]",
  "@pg-lg:col-span-6 @pg-lg:col-start-4 @pg-lg:motion-safe:-rotate-[0.4deg]",
];

type Clip = {
  key: string;
  kicker: string;
  title: string;
  issuer: string;
  date: string;
  stamp?: string;
};

/** Achievements & Seminars as clippings (design-spec §3.18). */
export function Achievements() {
  const honours: Clip[] = portfolio.education
    .filter((e) => Boolean(e.honors))
    .map((e) => ({
      key: `honours-${e.id}`,
      kicker: "Academic Honors",
      title: e.honors ?? "",
      issuer: `${e.degree}, ${e.school}`,
      date: `${e.start} – ${e.end}`,
      stamp: "Honors",
    }));

  const trainings: Clip[] = portfolio.trainings.map((t) => ({
    key: t.id,
    kicker: KIND_LABEL[t.kind],
    title: t.title,
    issuer: t.institution ? `${t.organizer}, ${t.institution}` : t.organizer,
    date: t.date,
  }));

  const clips = [...honours, ...trainings];

  return (
    <Section id="achievements" labelledBy="achievements-title">
      <SectionHeader
        sectionId="achievements"
        headingId="achievements-title"
        title="Achievements & Seminars"
        deck="Clippings from the archive: honours, forums and seminars attended."
      />

      <ul className="grid grid-cols-1 gap-8 @pg-sm:grid-cols-2 @pg-lg:grid-cols-12 @pg-lg:gap-10">
        {clips.map((clip, i) => (
          <li
            key={clip.key}
            className={cn("clipping", !clip.stamp && "clip-corner-gold", LAYOUT[i % LAYOUT.length])}
          >
            <article aria-labelledby={`clip-${clip.key}`}>
              {/* Gold recognition seal replaces the red stamp (intro-design-spec §B.3). */}
              {clip.stamp ? <RecognitionSeal label={clip.stamp} /> : null}
              <Kicker className={clip.stamp ? "pr-14" : undefined}>{clip.kicker}</Kicker>
              <h3 id={`clip-${clip.key}`} className={cn("headline mt-2 text-headline-sm", clip.stamp && "pr-12")}>
                {clip.title}
              </h3>
              <p className="mt-2 text-small text-ink-brown">{clip.issuer}</p>
              <p className="kicker tabular mt-3 border-t border-rule-soft pt-2 text-ink-faded">
                {clip.date}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
