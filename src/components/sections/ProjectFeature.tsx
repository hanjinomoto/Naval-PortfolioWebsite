"use client";

import { useId, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { Project } from "@/content/portfolio";
import { Emblem } from "@/components/ui/Emblem";
import { Kicker } from "@/components/ui/Kicker";
import { VideoPlate } from "@/components/ui/VideoPlate";

type ProjectFeatureProps = {
  project: Project;
  /** Plate number in Roman numerals, e.g. "I". */
  plate: string;
  continuedLabel: string;
  featured?: boolean;
};

/** Feature article with an accessible expand/collapse for details (design-spec §3.17). */
export function ProjectFeature({ project, plate, continuedLabel, featured = false }: ProjectFeatureProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const titleId = `project-${project.id}`;

  return (
    <article aria-labelledby={titleId} className="grid grid-cols-1 gap-8 @pg-lg:grid-cols-12">
      {/* Plate: image if supplied, otherwise a typographic panel */}
      <figure className="m-0 w-full @pg-sm:mx-auto @pg-sm:max-w-[480px] @pg-lg:col-span-5 @pg-lg:mx-0 @pg-lg:max-w-none">
        {project.video ? (
          <VideoPlate src={project.video} label={`Demo recording of ${project.title}`} />
        ) : project.image ? (
          <div className="photo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={800}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3]"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-ink bg-paper-aged outline outline-1 outline-offset-4 outline-rule-soft"
          >
            <Emblem
              uid={`plate-${project.id}`}
              className="absolute h-[85%] w-[85%] text-ink opacity-[0.08]"
            />
            <span className="relative flex flex-col items-center px-4 text-center">
              <span className="headline text-[clamp(5rem,16vw,10rem)] leading-[0.85] text-ink">
                {project.title.charAt(0)}
              </span>
              <span className="headline mt-2 border-t border-ink pt-1 text-headline-sm tracking-[0.2em] text-ink-brown">
                {project.title}
              </span>
            </span>
          </div>
        )}
        <figcaption className="mt-4 border-t border-ink pt-2 text-small italic text-ink-brown">
          <span className="kicker mr-1 not-italic text-ink">Plate {plate}:</span> {project.title}.
        </figcaption>
      </figure>

      {/* Article text */}
      <div className="@pg-lg:col-span-7">
        {featured ? <span className="ribbon">Featured Project</span> : null}
        <Kicker dash className="mt-4">
          {project.category} · <span className="tabular">{project.period}</span>
        </Kicker>
        <h3 id={titleId} className="headline mt-2 text-headline-lg">
          {project.title}
        </h3>
        {project.subtitle ? <p className="deck mt-3">{project.subtitle}</p> : null}
        <p className="kicker mt-4 border-y border-rule-soft py-2 text-ink-faded">
          Role: {project.role}
          {project.client ? <> · Client: {project.client}</> : null}
        </p>
        <p className="drop-cap measure mt-5">{project.summary}</p>

        <button
          type="button"
          className="btn-secondary mt-6 w-full @pg-sm:w-auto"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fold the page" : `Continued on page ${continuedLabel}`}
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={open ? "rotate-180 transition-transform duration-200" : "transition-transform duration-200"}
          />
        </button>

        <div id={panelId} hidden={!open} className="mt-6 border-t-2 border-ink pt-5">
          <h4 className="headline text-headline-sm">Contributions</h4>
          <ul className="en-dash-list mt-2 measure">
            {project.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          {project.technologies.length > 0 ? (
            <>
              <h4 className="headline mt-6 text-headline-sm">Technologies</h4>
              <p className="mt-2">{project.technologies.join(" · ")}</p>
            </>
          ) : null}

          {project.links.length > 0 ? (
            <>
              <h4 className="headline mt-6 text-headline-sm">Links</h4>
              <ul className="mt-2 flex flex-wrap gap-4">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-ink inline-flex min-h-11 items-center gap-1"
                    >
                      {link.label}
                      <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}
