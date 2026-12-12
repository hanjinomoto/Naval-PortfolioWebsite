import { ArrowDown, Download } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { sectionMeta } from "@/components/site";
import { FramedPhoto } from "@/components/ui/FramedPhoto";
import { Kicker } from "@/components/ui/Kicker";

/** Front page lead story (design-spec §4, row 2). Holds the page's only <h1>. */
export function FrontPage() {
  const { person, cv, projects, education, experience, organizations } = portfolio;
  const featured = projects[0];
  const university = education[0];
  const latestDispatch = experience[0];
  const society = organizations[0];

  const teasers = [
    university && {
      href: "#education",
      kicker: `Section ${sectionMeta("education").letter} · Education`,
      title: university.school,
      line: university.specialization
        ? `${university.degree}, ${university.specialization}`
        : university.degree,
    },
    latestDispatch && {
      href: "#experience",
      kicker: `Section ${sectionMeta("experience").letter} · Experience`,
      title: latestDispatch.role,
      line: latestDispatch.organization ?? "",
    },
    society && {
      href: "#organizations",
      kicker: `Section ${sectionMeta("organizations").letter} · Organizations`,
      title: society.name,
      line: `${society.role}, ${society.period}`,
    },
  ].filter((t): t is { href: string; kicker: string; title: string; line: string } => Boolean(t));

  return (
    <section id="front-page" aria-labelledby="front-page-title" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pb-24">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-6 lg:grid-cols-12">
          {/* Headline block */}
          <div className="sm:col-span-6 lg:col-span-8 lg:row-start-1">
            <Kicker dash>Exclusive</Kicker>
            <h1
              id="front-page-title"
              className="headline headline-narrow mt-3 text-headline-xl text-ink"
            >
              {person.fullName}
            </h1>
            <p className="headline mt-3 text-headline-sm text-ink-brown">{person.headline}</p>
          </div>

          {/* Portrait */}
          <div className="sm:col-span-3 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-rule-soft lg:pl-8">
            {person.portrait ? (
              <FramedPhoto
                uid="portrait"
                src={person.portrait.src}
                alt={person.portrait.alt}
                width={600}
                height={600}
                eager
                leadIn="Pictured:"
                caption={`${person.fullName}, ${person.location}.`}
                className="mx-auto w-full max-w-[360px] sm:max-w-none"
              />
            ) : (
              <FramedPhoto
                uid="portrait"
                src={null}
                alt=""
                width={600}
                height={750}
                leadIn="Pictured:"
                caption={person.fullName}
                className="mx-auto w-full max-w-[360px] sm:max-w-none"
              />
            )}
          </div>

          {/* Standfirst, byline, featured story, actions */}
          <div className="sm:col-span-3 lg:col-span-8 lg:col-start-1 lg:row-start-2">
            <p className="deck">{person.intro}</p>

            <p className="kicker mt-5 border-y border-rule-soft py-2 text-ink-faded">
              Filed from {person.location}
            </p>

            {featured ? (
              <article aria-labelledby="featured-story-title" className="mt-6">
                <Kicker>Featured Story · {featured.period}</Kicker>
                <h2 id="featured-story-title" className="headline mt-2 text-headline-md">
                  {featured.title}
                  {featured.subtitle ? (
                    <span className="sr-only">: </span>
                  ) : null}
                  {featured.subtitle ? (
                    <span className="block text-headline-sm text-ink-brown">{featured.subtitle}</span>
                  ) : null}
                </h2>
                <p className="drop-cap measure mt-4">{featured.summary}</p>
                <p className="mt-3 text-small italic text-ink-faded">
                  Continued in{" "}
                  <a href="#projects" className="link-ink tap-inline not-italic">
                    Section {sectionMeta("projects").letter}, Projects
                  </a>
                  .
                </p>
              </article>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#about" className="btn-primary">
                Read My Story
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              {cv ? (
                <a href={cv.href} download={cv.fileName} className="btn-secondary">
                  <Download size={18} aria-hidden="true" />
                  Download CV <span className="sr-only">(PDF)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* In This Issue */}
        {teasers.length > 0 ? (
          <aside aria-labelledby="in-this-issue" className="mt-12 border-t-2 border-ink pt-3 lg:mt-16">
            <h2 id="in-this-issue" className="kicker text-ink-faded">
              In This Issue
            </h2>
            <ul className="mt-4 grid grid-cols-1 lg:grid-cols-3">
              {teasers.map((t, i) => (
                <li
                  key={t.href}
                  className={
                    i > 0
                      ? "mt-4 border-t border-rule-soft pt-4 lg:mt-0 lg:border-t-0 lg:border-l lg:px-8 lg:pt-0 lg:last:pr-0"
                      : "lg:pr-8"
                  }
                >
                  <p className="kicker text-gilt-ink">{t.kicker}</p>
                  <h3 className="headline mt-1 text-headline-sm">
                    <a href={t.href} className="tap-inline hover:text-gilt-ink hover:underline hover:decoration-1 hover:underline-offset-4">
                      {t.title}
                    </a>
                  </h3>
                  {t.line ? <p className="mt-1 text-small text-ink-brown">{t.line}</p> : null}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
