import { Fragment } from "react";
import { portfolio } from "@/content/portfolio";
import { houseNotes } from "@/content/house";
import { HufflepuffEmblem } from "@/components/ui/HufflepuffEmblem";
import { Kicker } from "@/components/ui/Kicker";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/** About Me: editorial feature with fact box and highlight sidebar (design-spec §4, row 3). */
export function About() {
  const { person, education, organizations } = portfolio;
  const university = education[0];
  const society = organizations[0];

  const facts: { label: string; value: string }[] = [
    { label: "Name", value: person.fullName },
    ...(university
      ? [
          {
            label: "Program",
            value: university.specialization
              ? `${university.degree} (${university.specialization})`
              : university.degree,
          },
          { label: "University", value: university.school },
        ]
      : []),
    { label: "City", value: person.location },
  ];

  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeader
        sectionId="about"
        headingId="about-title"
        title="About Me"
        deck="A profile of the correspondent: studies, service and stagecraft."
      />

      <div className="grid grid-cols-1 gap-10 @pg-lg:grid-cols-12 @pg-lg:gap-8">
        {/* Feature article */}
        <article aria-labelledby="about-article-title" className="@pg-lg:col-span-8 @pg-lg:border-r @pg-lg:border-rule-soft @pg-lg:pr-8">
          <Kicker dash>Profile</Kicker>
          <h3 id="about-article-title" className="headline mt-2 text-headline-md">
            {person.headline}
          </h3>
          <p className="kicker mt-3 border-y border-rule-soft py-2 text-ink-faded">{person.status}</p>
          <div className="col-text mt-5">
            {person.about.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "drop-cap" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        {/* Sidebar: follows the article in reading order on every viewport. */}
        <aside aria-label="About at a glance" className="flex flex-col gap-8 @pg-sm:grid @pg-sm:grid-cols-2 @pg-lg:col-span-4 @pg-lg:flex">
          <div className="clipping @pg-sm:self-start">
            <Kicker>Fact Box</Kicker>
            <dl className="mt-3 divide-y divide-rule-soft text-small">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2">
                  <dt className="kicker text-ink-faded">{f.label}</dt>
                  <dd className="text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="border-y-2 border-ink py-5 text-center">
            <span aria-hidden="true" className="block font-serif text-5xl leading-none text-gilt">
              &ldquo;
            </span>
            <blockquote className="mt-1 font-serif text-xl italic leading-snug text-ink @pg-sm:text-[1.5rem]">
              <p>{person.objective}</p>
            </blockquote>
            <figcaption className="kicker mt-3 text-ink-faded">Career objective, from the CV</figcaption>
          </figure>

          {society ? (
            <p className="border-l-2 border-gilt pl-4 font-serif text-lg italic text-ink-brown @pg-sm:col-span-2 @pg-lg:col-span-1">
              <span className="kicker mb-1 block not-italic text-gilt-ink">Highlight</span>
              {society.role}, {society.name}
            </p>
          ) : null}

          <div className="@pg-sm:col-span-2 @pg-sm:grid @pg-sm:grid-cols-2 @pg-sm:gap-x-8 @pg-lg:col-span-1 @pg-lg:block">
            <Kicker className="@pg-sm:col-span-2">Off the Record</Kicker>
            {person.interests.length > 0 ? (
              <div>
                <h4 className="headline mt-1 text-headline-sm">Interests</h4>
                <ul className="en-dash-list mt-2 text-small">
                  {person.interests.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <h4 className="headline mt-5 text-headline-sm @pg-sm:mt-1 @pg-lg:mt-5">Strengths</h4>
              <ul className="en-dash-list mt-2 text-small">
                {person.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* House notes: "A Heart of Dedication" (intro-design-spec §B.3) */}
      <article
        aria-labelledby="about-house-title"
        className="mt-12 grid grid-cols-1 gap-6 border-t border-rule-soft pt-10 @pg-lg:mt-16 @pg-lg:grid-cols-12 @pg-lg:gap-8 @pg-lg:pt-12"
      >
        <div className="flex items-center gap-4 @pg-lg:col-span-3 @pg-lg:flex-col @pg-lg:items-start @pg-lg:gap-3">
          <HufflepuffEmblem
            uid="about-house-emblem"
            variant="duo"
            className="h-16 w-[54px] @pg-lg:h-24 @pg-lg:w-20"
          />
          <Kicker dash>{houseNotes.kicker}</Kicker>
        </div>

        <div className="@pg-lg:col-span-9">
          <h3 id="about-house-title" className="headline text-headline-md">
            {houseNotes.title}
          </h3>
          <p className="deck mt-3">{houseNotes.deck}</p>
          <div className="col-text mt-5 border-l-2 border-house-antique pl-5 @pg-sm:pl-6">
            {houseNotes.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <ul className="kicker mt-6 text-gilt-ink" aria-label={houseNotes.valuesLabel}>
            {houseNotes.values.map((value, i) => (
              <Fragment key={value}>
                <li className="inline">
                  {i > 0 ? (
                    <span aria-hidden="true" className="px-2 text-[0.6em] align-middle text-house-antique">
                      ■
                    </span>
                  ) : null}
                  {value}
                </li>{" "}
              </Fragment>
            ))}
          </ul>
        </div>
      </article>
    </Section>
  );
}
