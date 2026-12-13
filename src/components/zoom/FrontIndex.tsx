import type { ReactNode } from "react";
import { ZoomIn } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { cn, sectionMeta } from "@/components/site";

type PanelProps = {
  id: string;
  headline: string;
  className?: string;
  tone?: "light" | "dark";
  children: ReactNode;
};

/**
 * One article panel on the front page. The headline link is stretched over
 * the whole panel, so the panel is a single, clearly named target that the
 * zoom reader opens.
 */
function Panel({ id, headline, className, tone = "light", children }: PanelProps) {
  const meta = sectionMeta(id);
  const dark = tone === "dark";
  return (
    <article
      data-zoom-card={id}
      aria-labelledby={`panel-${id}`}
      className={cn("zoom-card", dark && "zoom-card-dark", className)}
    >
      <div className={cn("kicker flex justify-between gap-3", dark ? "text-candle" : "text-gilt-ink")}>
        <span>
          Section {meta.letter} · {meta.label}
        </span>
        <span aria-hidden="true" className="tabular">
          p. {meta.page}
        </span>
      </div>
      <h2
        id={`panel-${id}`}
        className={cn("headline mt-2 text-headline-sm", dark ? "text-parchment" : "text-ink")}
      >
        <a href={`#${id}`} className="zoom-card-link">
          {headline}
          <span className="sr-only">: open {meta.label}</span>
        </a>
      </h2>
      <div className={cn("mt-3 text-small", dark ? "text-parchment/85" : "text-ink-brown")}>{children}</div>
      <p
        aria-hidden="true"
        className={cn(
          "zoom-card-more kicker mt-4 flex items-center gap-1.5 border-t pt-2",
          dark ? "border-candle/40 text-candle" : "border-rule-soft text-ink-faded",
        )}
      >
        <ZoomIn size={14} />
        Continued on page {meta.page}
      </p>
    </article>
  );
}

function Lines({ items }: { items: { key: string; strong: string; rest?: string }[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((it) => (
        <li key={it.key}>
          <span className="font-semibold text-ink">{it.strong}</span>
          {it.rest ? <span>, {it.rest}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/** The issue at a glance: one panel per section, laid out as newspaper columns. */
export function FrontIndex() {
  const { person, education, skills, experience, organizations, projects, trainings, contact } = portfolio;
  const university = education[0];
  const honours = education.filter((e) => e.honors);
  const featured = projects[0];

  return (
    <section aria-labelledby="in-this-issue" className="page-container pb-12 lg:pb-16">
      <div className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3">
        <h2 id="in-this-issue" className="kicker text-ink">
          In This Issue
        </h2>
        <p className="kicker hidden text-ink-faded sm:block">Choose a story to read it in full</p>
      </div>

      <div className="zoom-grid mt-4">
        <Panel id="about" headline="A Profile of the Correspondent" className="lg:col-span-5">
          <p className="line-clamp-[9]">{person.about[0]}</p>
          {person.strengths.length ? (
            <p className="mt-2 italic">Strengths: {person.strengths.join(" · ")}</p>
          ) : null}
        </Panel>

        {university ? (
          <Panel id="education" headline={university.school} tone="dark" className="lg:col-span-3">
            <p>
              {university.degree}
              {university.specialization ? `, ${university.specialization}` : ""}
            </p>
            <p className="kicker tabular mt-2">
              {university.start} – {university.end}
            </p>
            {education.slice(1).map((e) => (
              <div key={e.id} className="mt-3 border-t border-candle/40 pt-3">
                <p className="font-semibold text-parchment">{e.school}</p>
                <p>
                  {e.degree}
                  {e.honors ? `, ${e.honors}` : ""}
                </p>
                <p className="kicker tabular mt-1">
                  {e.start} – {e.end}
                </p>
              </div>
            ))}
          </Panel>
        ) : null}

        <Panel id="skills" headline="Skills & Tools" className="lg:col-span-4">
          <Lines
            items={skills.map((g) => ({
              key: g.id,
              strong: g.title,
              rest: g.items.slice(0, 2).join(", ") + (g.items.length > 2 ? " …" : ""),
            }))}
          />
        </Panel>

        {experience[0] ? (
          <Panel id="experience" headline={experience[0].role} className="lg:col-span-4">
            <Lines
              items={experience.slice(0, 3).map((e) => ({
                key: e.id,
                strong: e.role,
                rest: e.organization ?? undefined,
              }))}
            />
          </Panel>
        ) : null}

        {organizations[0] ? (
          <Panel id="organizations" headline={organizations[0].name} className="lg:col-span-4">
            <Lines
              items={organizations.map((o) => ({ key: o.id, strong: o.role, rest: `${o.name}, ${o.period}` }))}
            />
            {organizations[0].highlights[0] ? (
              <p className="mt-2 line-clamp-5 italic">{organizations[0].highlights[0]}</p>
            ) : null}
          </Panel>
        ) : null}

        {featured ? (
          <Panel id="projects" headline={featured.title} className="lg:col-span-4">
            <p className="line-clamp-6">{featured.summary}</p>
            {projects.length > 1 ? (
              <p className="mt-2 italic">
                Also: {projects.slice(1).map((p) => p.title).join(" · ")}
              </p>
            ) : null}
          </Panel>
        ) : null}

        <Panel id="achievements" headline="Achievements & Seminars" className="lg:col-span-7">
          <Lines
            items={[
              ...honours.map((e) => ({ key: e.id, strong: e.honors ?? "", rest: e.school })),
              ...trainings.slice(0, 3).map((t) => ({ key: t.id, strong: t.title, rest: t.date })),
            ]}
          />
        </Panel>

        <Panel id="contact" headline="Owl Post" tone="dark" className="lg:col-span-5">
          <p>Correspondence welcome.</p>
          <ul className="mt-2 flex flex-col gap-1 break-anywhere">
            {contact.emails.map((e) => (
              <li key={e.address}>
                <span className="kicker text-candle">{e.label}:</span> {e.address}
              </li>
            ))}
            {contact.linkedin ? (
              <li>
                <span className="kicker text-candle">LinkedIn:</span> profile on file
              </li>
            ) : null}
          </ul>
        </Panel>
      </div>
    </section>
  );
}
