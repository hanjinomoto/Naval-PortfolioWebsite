import { ArrowUp } from "lucide-react";
import { EDITION_YEAR, PUBLICATION } from "@/components/site";
import { portfolio } from "@/content/portfolio";

/** Colophon strip (design-spec §3.20). */
export function Footer() {
  const { fullName, location } = portfolio.person;
  return (
    <footer className="page-container pb-10 pt-12">
      <span className="rule-double" aria-hidden="true" />
      <div className="grid grid-cols-1 gap-3 border-b border-ink py-4 text-center text-small text-ink-faded sm:grid-cols-3 sm:items-center sm:gap-0 [&>p]:mt-0">
        <p className="kicker sm:text-left">
          <span className="tabular">© {EDITION_YEAR}</span> {fullName}
        </p>
        <p className="kicker sm:border-x sm:border-rule-soft sm:px-3">
          {PUBLICATION.name} · {location}
        </p>
        <p className="sm:text-right">
          <a
            href="#front-page"
            className="kicker link-ink inline-flex min-h-11 items-center gap-1"
          >
            Back to front page
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
      <p className="mt-4 text-center text-small italic text-ink-faded">
        Set in UnifrakturMaguntia, League Gothic and EB Garamond. Printed on the World Wide Web.
      </p>
    </footer>
  );
}
