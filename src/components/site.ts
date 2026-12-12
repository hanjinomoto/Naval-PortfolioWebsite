import { portfolio } from "@/content/portfolio";

/** Publication chrome (not personal content). */
export const PUBLICATION = {
  name: "The Naval Chronicle",
  tagline: "A True & Faithful Record of Studies, Service & Stagecraft",
} as const;

export type SectionMeta = { id: string; letter: string; label: string; page: number };

/** Section order, letters and decorative page numbers (design-spec §3.14). */
export const SECTIONS: SectionMeta[] = [
  { id: "front-page", letter: "A", label: "Front Page", page: 1 },
  { id: "about", letter: "B", label: "About Me", page: 2 },
  { id: "education", letter: "C", label: "Education", page: 3 },
  { id: "skills", letter: "D", label: "Skills", page: 4 },
  { id: "experience", letter: "E", label: "Experience", page: 5 },
  { id: "organizations", letter: "F", label: "Organizations", page: 6 },
  { id: "projects", letter: "G", label: "Projects", page: 7 },
  { id: "achievements", letter: "H", label: "Achievements", page: 8 },
  { id: "contact", letter: "I", label: "Contact", page: 9 },
];

/** Sections that open in the zoom reader (everything but the front page). */
export const READER_SECTIONS: SectionMeta[] = SECTIONS.filter((s) => s.id !== "front-page");

export function sectionMeta(id: string): SectionMeta {
  const meta = SECTIONS.find((s) => s.id === id);
  if (!meta) throw new Error(`Unknown section id: ${id}`);
  return meta;
}

/** "Jertz Avryll M. Naval" -> "J · A · N" (middle initials ending in "." are skipped). */
export const EMBLEM_INITIALS = portfolio.person.fullName
  .split(/\s+/)
  .filter((word) => word.length > 0 && !word.endsWith("."))
  .map((word) => word.charAt(0).toUpperCase())
  .join(" · ");

/** Build year, rendered statically at export time. */
export const EDITION_YEAR = new Date().getFullYear();

/** Last-updated date: the build date, baked into the static export. */
const BUILD_DATE = new Date();
export const LAST_UPDATED = {
  iso: [
    BUILD_DATE.getFullYear(),
    String(BUILD_DATE.getMonth() + 1).padStart(2, "0"),
    String(BUILD_DATE.getDate()).padStart(2, "0"),
  ].join("-"),
  label: BUILD_DATE.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
} as const;

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
