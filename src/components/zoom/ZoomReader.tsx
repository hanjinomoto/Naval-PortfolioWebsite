"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { READER_SECTIONS, cn } from "@/components/site";

type ZoomReaderProps = {
  /** The newspaper front page (masthead, nav, lead story, section panels). */
  front: ReactNode;
  /** Full section articles, keyed by section id. */
  sections: Record<string, ReactNode>;
  footer: ReactNode;
};

type Rect = { left: number; top: number; width: number; height: number };

const OPEN_MS = 720;
const TURN_MS = 200;
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
const IDS = READER_SECTIONS.map((s) => s.id);
const isSection = (id: string) => IDS.includes(id);
/** Links to these close the reader and land on the front page. */
const FRONT_IDS = new Set(["front-page", "masthead", "main", "top"]);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hashId() {
  return decodeURIComponent(window.location.hash.slice(1));
}

function card(id: string) {
  return document.querySelector<HTMLElement>(`[data-zoom-card="${id}"]`);
}

function viewport() {
  return { w: document.documentElement.clientWidth, h: window.innerHeight };
}

function visibleEnough(r: DOMRect) {
  const { h } = viewport();
  return r.bottom > 40 && r.top < h - 40 && r.width > 0;
}

/**
 * The newspaper reader. The front page is an overview of the whole issue;
 * choosing a section zooms the "camera" into that section's panel until the
 * full article fills the screen. Back, Esc or the browser's back button zoom
 * out again. Without JavaScript the sections render as one long page below
 * the front page, so every link still works.
 */
export function ZoomReader({ front, sections, footer }: ZoomReaderProps) {
  const [enhanced, setEnhanced] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [shownId, setShownId] = useState<string | null>(null);
  const [settled, setSettled] = useState(false);

  const paperRef = useRef<HTMLDivElement>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pushed = useRef(false);
  const openRef = useRef<string | null>(null);
  openRef.current = openId;

  /* ------------------------------------------------------------- open */
  const open = useCallback((id: string, origin?: Element | null, push = true) => {
    const paper = paperRef.current;
    if (busy.current || !paper) return;
    const { w: vw, h: vh } = viewport();

    // Zoom from the section's panel when it is on screen, otherwise from the
    // element that was activated (e.g. a nav link), otherwise from the centre.
    let r: Rect = { left: vw * 0.3, top: vh * 0.3, width: vw * 0.4, height: vh * 0.4 };
    const panel = card(id)?.getBoundingClientRect();
    const from = origin?.getBoundingClientRect();
    if (panel && visibleEnough(panel)) r = panel;
    else if (from && visibleEnough(from)) r = from;

    if (push) {
      history.pushState({ zoom: id }, "", `#${id}`);
      pushed.current = true;
    }

    busy.current = true;
    flushSync(() => {
      setOpenId(id);
      setShownId(id);
      setSettled(false);
    });
    document.documentElement.classList.add("reading");
    const reader = readerRef.current!;
    const sheet = sheetRef.current!;
    reader.scrollTop = 0;
    sheet.focus({ preventScroll: true });

    const done = () => {
      setSettled(true);
      busy.current = false;
    };
    if (prefersReducedMotion()) return done();

    const s = vw / Math.max(r.width, 1);
    const pr = paper.getBoundingClientRect();
    paper.style.transformOrigin = `${r.left - pr.left}px ${r.top - pr.top}px`;
    const opts: KeyframeAnimationOptions = { duration: OPEN_MS, easing: EASE, fill: "forwards" };

    const anims = [
      paper.animate(
        [{ transform: "none" }, { transform: `translate(${-r.left}px, ${-r.top}px) scale(${s})` }],
        opts,
      ),
      reader.animate(
        [
          { clipPath: `inset(${r.top}px ${vw - r.left - r.width}px ${vh - r.top - r.height}px ${r.left}px)` },
          { clipPath: "inset(0px 0px 0px 0px)" },
        ],
        opts,
      ),
      sheet.animate(
        [
          { transformOrigin: "0 0", transform: `translate(${r.left}px, ${r.top}px) scale(${1 / s})`, opacity: 0 },
          { opacity: 0, offset: 0.2 },
          { opacity: 1, offset: 0.65 },
          { transformOrigin: "0 0", transform: "none", opacity: 1 },
        ],
        opts,
      ),
    ];
    anims[0].finished
      .then(() => {
        done();
        anims.forEach((a) => a.cancel());
        paper.style.transformOrigin = "";
      })
      .catch(() => done());
  }, []);

  /* ------------------------------------------------------------ close */
  const close = useCallback(() => {
    const id = openRef.current;
    const paper = paperRef.current;
    const reader = readerRef.current;
    const sheet = sheetRef.current;
    if (busy.current || !id || !paper || !reader || !sheet) return;
    busy.current = true;

    const target = card(id);
    const finish = () => {
      flushSync(() => {
        setOpenId(null);
        setSettled(false);
      });
      document.documentElement.classList.remove("reading");
      busy.current = false;
      target?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
    };

    // Reveal the front page (still hidden behind the reader) and make sure the
    // panel we zoom back to is on screen.
    flushSync(() => setSettled(false));
    const { w: vw, h: vh } = viewport();
    let r = target?.getBoundingClientRect();
    if (target && r && !visibleEnough(r)) {
      window.scrollTo({ top: window.scrollY + r.top - Math.max(80, (vh - r.height) / 2), behavior: "instant" });
      r = target.getBoundingClientRect();
    }
    if (!r || prefersReducedMotion()) return finish();

    const s = vw / Math.max(r.width, 1);
    const pr = paper.getBoundingClientRect();
    paper.style.transformOrigin = `${r.left - pr.left}px ${r.top - pr.top}px`;
    const opts: KeyframeAnimationOptions = { duration: OPEN_MS, easing: EASE, fill: "forwards" };
    const st = reader.scrollTop;

    const anims = [
      paper.animate(
        [{ transform: `translate(${-r.left}px, ${-r.top}px) scale(${s})` }, { transform: "none" }],
        opts,
      ),
      reader.animate(
        [
          { clipPath: "inset(0px 0px 0px 0px)" },
          { clipPath: `inset(${r.top}px ${vw - r.left - r.width}px ${vh - r.top - r.height}px ${r.left}px)` },
        ],
        opts,
      ),
      sheet.animate(
        [
          { transformOrigin: `0 ${st}px`, transform: "none", opacity: 1 },
          { opacity: 1, offset: 0.35 },
          { opacity: 0, offset: 0.8 },
          {
            transformOrigin: `0 ${st}px`,
            transform: `translate(${r.left}px, ${r.top}px) scale(${1 / s})`,
            opacity: 0,
          },
        ],
        opts,
      ),
    ];
    anims[0].finished
      .then(() => {
        finish();
        anims.forEach((a) => a.cancel());
        paper.style.transformOrigin = "";
      })
      .catch(() => finish());
  }, []);

  /* -------------------------------------------------------- turn page */
  const turn = useCallback((id: string) => {
    const from = openRef.current;
    const sheet = sheetRef.current;
    const reader = readerRef.current;
    if (busy.current || !from || from === id || !sheet || !reader) return;
    history.replaceState({ zoom: id }, "", `#${id}`);

    const swap = () => {
      flushSync(() => {
        setOpenId(id);
        setShownId(id);
      });
      reader.scrollTop = 0;
      sheet.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) return swap();

    busy.current = true;
    const dir = IDS.indexOf(id) > IDS.indexOf(from) ? 1 : -1;
    const out = sheet.animate(
      [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-40 * dir}px)` }],
      { duration: TURN_MS, easing: "ease-in", fill: "forwards" },
    );
    out.finished
      .then(() => {
        swap();
        out.cancel();
        return sheet.animate(
          [{ opacity: 0, transform: `translateX(${40 * dir}px)` }, { opacity: 1, transform: "none" }],
          { duration: TURN_MS + 80, easing: "ease-out" },
        ).finished;
      })
      .catch(() => undefined)
      .finally(() => {
        busy.current = false;
      });
  }, []);

  /** Close from the UI: unwind our own history entry so Back stays sensible. */
  const requestClose = useCallback(() => {
    if (busy.current) return;
    if (pushed.current) {
      pushed.current = false;
      history.back(); // popstate -> close()
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      close();
    }
  }, [close]);

  /* ---------------------------------------------------- wiring / sync */
  useEffect(() => {
    setEnhanced(true);
  }, []);

  useEffect(() => {
    if (!enhanced) return;

    // A deep link such as /#projects opens that section straight away.
    const initial = hashId();
    if (isSection(initial)) {
      window.scrollTo(0, 0);
      setOpenId(initial);
      setShownId(initial);
      setSettled(true);
      document.documentElement.classList.add("reading");
      requestAnimationFrame(() => sheetRef.current?.focus({ preventScroll: true }));
    }

    // Every in-page link to a section opens (or turns to) it in the reader.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!a) return;
      const id = decodeURIComponent((a.getAttribute("href") ?? "").slice(1));
      if (isSection(id)) {
        e.preventDefault();
        if (openRef.current) turn(id);
        else open(id, a);
      } else if (openRef.current && FRONT_IDS.has(id)) {
        e.preventDefault();
        requestClose();
      }
    };

    // Browser back/forward follows the hash.
    const onPop = () => {
      const id = hashId();
      if (isSection(id)) {
        if (!openRef.current) {
          pushed.current = false;
          open(id, null, false);
        } else if (openRef.current !== id) turn(id);
      } else if (openRef.current) {
        pushed.current = false;
        close();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) {
        e.preventDefault();
        requestClose();
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
    };
  }, [enhanced, open, close, turn, requestClose]);

  /* ----------------------------------------------------------- render */
  if (!enhanced) {
    return (
      <>
        <div>{front}</div>
        <div>
          {READER_SECTIONS.map((s) => (
            <div key={s.id}>{sections[s.id]}</div>
          ))}
        </div>
        {footer}
      </>
    );
  }

  const index = shownId ? IDS.indexOf(shownId) : -1;
  const meta = index >= 0 ? READER_SECTIONS[index] : null;
  const prev = index > 0 ? READER_SECTIONS[index - 1] : null;
  const next = index >= 0 && index < READER_SECTIONS.length - 1 ? READER_SECTIONS[index + 1] : null;

  return (
    <>
      <div
        ref={paperRef}
        className={cn("zoom-paper", openId && settled && "zoom-paper-hidden")}
        inert={openId ? true : undefined}
      >
        {front}
        {footer}
      </div>

      <div
        ref={readerRef}
        className="zoom-reader"
        hidden={!openId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={meta ? `${meta.id}-title` : undefined}
      >
        <div ref={sheetRef} className="zoom-sheet" tabIndex={-1}>
          <div className="zoom-bar">
            <div className="page-container flex h-14 items-center justify-between gap-2 lg:h-16">
              <button type="button" className="btn-secondary min-h-11 gap-2 px-3" onClick={requestClose}>
                <Newspaper size={18} aria-hidden="true" />
                <span>
                  Front page<span className="sr-only">: zoom back out to the whole issue</span>
                </span>
              </button>
              {meta ? (
                <p className="kicker hidden text-center text-ink-faded sm:block">
                  Section {meta.letter} · {meta.label} ·{" "}
                  <span className="tabular">Page {meta.page}</span>
                </p>
              ) : null}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="btn-secondary min-h-11 min-w-11 px-2"
                  disabled={!prev}
                  onClick={() => prev && turn(prev.id)}
                  aria-label={prev ? `Previous page: ${prev.label}` : "Previous page"}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-secondary min-h-11 min-w-11 px-2"
                  disabled={!next}
                  onClick={() => next && turn(next.id)}
                  aria-label={next ? `Next page: ${next.label}` : "Next page"}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {READER_SECTIONS.map((s) => (
            <div key={s.id} hidden={s.id !== shownId}>
              {sections[s.id]}
            </div>
          ))}

          <nav aria-label="Turn the page" className="page-container pb-12">
            <span className="rule-double" aria-hidden="true" />
            <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
              {prev ? (
                <button type="button" className="btn-secondary" onClick={() => turn(prev.id)}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  Page {prev.page}: {prev.label}
                </button>
              ) : (
                <button type="button" className="btn-secondary" onClick={requestClose}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  Back to the front page
                </button>
              )}
              {next ? (
                <button type="button" className="btn-primary" onClick={() => turn(next.id)}>
                  Continued on page {next.page}: {next.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn-primary" onClick={requestClose}>
                  Back to the front page
                  <Newspaper size={18} aria-hidden="true" />
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
