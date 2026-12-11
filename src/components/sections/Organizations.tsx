import { portfolio } from "@/content/portfolio";
import { sectionMeta } from "@/components/site";
import { Kicker } from "@/components/ui/Kicker";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** Organizations: a "society page" feature per organisation (design-spec §4, row 7). */
export function Organizations() {
  return (
    <Section id="organizations" labelledBy="organizations-title">
      <SectionHeader
        sectionId="organizations"
        headingId="organizations-title"
        title="Organizations"
        deck="The Society Pages: leadership and involvement."
      />

      <div className="flex flex-col gap-12">
        {portfolio.organizations.map((org) => (
          <div key={org.id} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <article
              aria-labelledby={`org-${org.id}`}
              className="lg:col-span-7 lg:border-r lg:border-rule-soft lg:pr-8"
            >
              <Kicker dash>Society Pages</Kicker>
              <h3 id={`org-${org.id}`} className="headline mt-2 text-headline-md">
                {org.name}
              </h3>
              <p className="deck mt-3">
                {org.role}, {org.institution}
              </p>
              <ul className="en-dash-list mt-5 measure">
                {org.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-5 text-small italic text-ink-faded">
                See also stage-management work in{" "}
                <a href="#experience" className="link-ink not-italic">
                  Section {sectionMeta("experience").letter}, Experience
                </a>
                .
              </p>
            </article>

            <aside aria-label={`${org.name} at a glance`} className="flex flex-col gap-8 lg:col-span-5">
              <div className="clipping lg:motion-safe:rotate-[0.4deg]">
                <Kicker>At a Glance</Kicker>
                <dl className="mt-3 divide-y divide-rule-soft text-small">
                  <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2">
                    <dt className="kicker text-ink-faded">Role</dt>
                    <dd className="font-semibold">{org.role}</dd>
                  </div>
                  <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2">
                    <dt className="kicker text-ink-faded">Term</dt>
                    <dd className="tabular">{org.period}</dd>
                  </div>
                  <div className="grid grid-cols-[6.5rem_1fr] gap-3 py-2">
                    <dt className="kicker text-ink-faded">Institution</dt>
                    <dd>{org.institution}</dd>
                  </div>
                </dl>
              </div>
              {org.highlights[1] ? (
                <p className="border-y-2 border-ink py-5 text-center font-serif text-xl italic leading-snug text-ink-brown">
                  <span className="kicker mb-2 block not-italic text-gilt-ink">Highlight</span>
                  {org.highlights[1]}
                </p>
              ) : null}
            </aside>
          </div>
        ))}
      </div>
    </Section>
  );
}
