import { Download, ZoomIn } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { FramedPhoto } from "@/components/ui/FramedPhoto";
import { Kicker } from "@/components/ui/Kicker";

/** Front page lead story. Holds the page's only <h1>; the section panels follow in FrontIndex. */
export function FrontPage() {
  const { person, cv } = portfolio;
  return (
    <section id="front-page" aria-labelledby="front-page-title" className="pt-6 pb-10 sm:pt-8 lg:pb-12">
      <div className="page-container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-6 lg:grid-cols-12">
          {/* Headline block */}
          <div className="sm:col-span-6 lg:col-span-7 lg:row-start-1">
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
          <div className="sm:col-span-3 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-rule-soft lg:pl-8">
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
                className="mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[360px]"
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
                className="mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[360px]"
              />
            )}
          </div>

          {/* Standfirst, byline, featured story, actions */}
          <div className="sm:col-span-3 lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <p className="deck">{person.intro}</p>

            <p className="kicker mt-5 border-y border-rule-soft py-2 text-ink-faded">
              Filed from {person.location}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#about" className="btn-primary">
                Read My Story
                <ZoomIn size={18} aria-hidden="true" />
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

        {/* The correspondent's aim, from the CV objective, as a pull quote. */}
        {person.objective ? (
          <figure className="mt-8 border-y-2 border-ink py-5 lg:mt-10">
            <figcaption className="kicker text-gilt-ink">The Correspondent&rsquo;s Aim</figcaption>
            <blockquote className="mt-2 text-deck italic leading-snug text-ink-brown lg:text-[1.625rem]">
              <p>&ldquo;{person.objective}&rdquo;</p>
            </blockquote>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
