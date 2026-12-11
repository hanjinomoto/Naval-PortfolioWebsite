import { portfolio } from "@/content/portfolio";
import { sectionMeta } from "@/components/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectFeature } from "./ProjectFeature";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Projects (design-spec §4, row 8). */
export function Projects() {
  const letter = sectionMeta("projects").letter;
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeader
        sectionId="projects"
        headingId="projects-title"
        title="Projects"
        deck="Works in progress and on the record."
      />
      <div className="flex flex-col gap-16">
        {portfolio.projects.map((project, i) => (
          <ProjectFeature
            key={project.id}
            project={project}
            plate={ROMAN[i] ?? String(i + 1)}
            continuedLabel={`${letter}${i + 2}`}
            featured={i === 0}
          />
        ))}
      </div>
    </Section>
  );
}
