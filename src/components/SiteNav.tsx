"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { PUBLICATION, SECTIONS, cn } from "@/components/site";
import { replayIntro } from "@/components/intro/introBus";

const PANEL_ID = "mobile-sections";

/** Sticky section navigation with a mobile "Sections" menu (design-spec §3.2). */
export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Highlight the section currently in the reading band.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Fade in the compact title once the masthead has scrolled away.
  useEffect(() => {
    const masthead = document.getElementById("masthead");
    if (!masthead || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting));
    io.observe(masthead);
    return () => io.disconnect();
  }, []);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile panel when the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-40 border-b-2 border-ink bg-paper-aged"
      onBlur={(e) => {
        // Close the dropdown when focus moves outside the nav (Tab past the
        // last link, or a click elsewhere) so it never covers the focused element.
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="page-container relative flex h-14 items-center justify-between lg:h-16 lg:justify-center">
        {/* Compact title: always on mobile/tablet; fades in on wide desktop. */}
        <a
          href="#front-page"
          className={cn(
            "headline inline-flex min-h-11 items-center text-[1.25rem] leading-none text-ink transition-opacity duration-200 lg:hidden",
          )}
        >
          {PUBLICATION.name}
        </a>
        <a
          href="#front-page"
          tabIndex={compact ? undefined : -1}
          aria-hidden={compact ? undefined : true}
          className={cn(
            "headline absolute left-12 hidden min-h-11 items-center text-[1.25rem] leading-none text-ink transition-opacity duration-200 xl:inline-flex",
            compact ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {PUBLICATION.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center lg:flex">
          {SECTIONS.map((s, i) => (
            <Fragment key={s.id}>
              {i > 0 ? (
                <li aria-hidden="true" className="px-1.5 text-gilt xl:px-2">
                  ·
                </li>
              ) : null}
              <li>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "kicker inline-flex min-h-11 items-center px-1 text-ink tracking-[0.06em] transition-colors duration-200 xl:tracking-[0.12em]",
                    "underline-offset-[6px] hover:text-gilt-ink hover:underline hover:decoration-1",
                    "aria-[current=true]:font-bold aria-[current=true]:underline aria-[current=true]:decoration-2 aria-[current=true]:decoration-ink",
                  )}
                >
                  {s.label}
                </a>
              </li>
            </Fragment>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          ref={buttonRef}
          type="button"
          className="btn-secondary min-h-11 gap-2 px-3 lg:hidden"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          Sections
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id={PANEL_ID}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100vh-3.5rem)] overflow-y-auto supports-[height:100dvh]:max-h-[calc(100dvh-3.5rem)] border-b-2 border-ink bg-paper-fresh shadow-lg lg:hidden"
      >
        <ul className="page-container">
          {SECTIONS.map((s) => (
            <li key={s.id} className="border-b border-rule-soft last:border-b-0">
              <a
                href={`#${s.id}`}
                onClick={closeMenu}
                aria-current={active === s.id ? "true" : undefined}
                className="flex min-h-12 items-center gap-4 text-ink aria-[current=true]:font-bold aria-[current=true]:underline aria-[current=true]:underline-offset-[6px]"
              >
                <span aria-hidden="true" className="headline w-5 text-[1.25rem] text-gilt-ink">
                  {s.letter}
                </span>
                <span className="kicker">{s.label}</span>
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                replayIntro();
              }}
              className="flex min-h-12 w-full cursor-pointer items-center gap-4 text-left text-ink hover:text-gilt-ink"
            >
              <span aria-hidden="true" className="headline w-5 text-[1.25rem] text-gilt-ink">
                ✦
              </span>
              <span className="kicker">Replay the intro</span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
