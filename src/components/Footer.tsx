import { EDITION_YEAR, PUBLICATION } from "@/components/site";
import { portfolio } from "@/content/portfolio";

/** Colophon: one slim line closing the front page (design-spec §3.20). */
export function Footer() {
  const { fullName, location } = portfolio.person;
  return (
    <footer className="page-container pb-6 pt-4">
      <div className="flex flex-col items-center gap-1 border-t-2 border-ink pt-2 text-center text-ink-faded sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-6 sm:text-left [&>p]:mt-0">
        <p className="kicker">
          <span className="tabular">© {EDITION_YEAR}</span> {fullName}
        </p>
        <p className="text-small italic">
          {PUBLICATION.name} · {location} · Printed on the World Wide Web
        </p>
      </div>
    </footer>
  );
}
