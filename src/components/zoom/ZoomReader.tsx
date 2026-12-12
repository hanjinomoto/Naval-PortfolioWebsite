"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { READER_SECTIONS, cn } from "@/components/site";
import { ZOOM_OPEN_EVENT } from "@/components/intro/introBus";

type ZoomReaderProps = {
  /** The newspaper front page (masthead, nav, lead story, section panels). */
  front: ReactNode;
  /** Full section articles, keyed by section id. */
  sections: Record<string, ReactNode>;
  footer: ReactNode;
};

type Rect = { left: number; top: number; width: number; height: number };

const OPEN_MS = 720;
const TURN_MS = 820;
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
const TURN_EASE = "cubic-bezier(0.45, 0.05, 0.3, 1)";
const IDS = READER_SECTIONS.map((s) => s.id);
const isSection = (id: string) => IDS.includes(id);
/** Two-page spreads from this width up; one page at a time below it. */
const WIDE_QUERY = "(min-width: 1024px)";

/** The page(s) on show when `id` is open: its spread on wide screens. */
function pagesFor(id: string, wide: boolean): string[] {
  const i = IDS.indexOf(id);
  if (i < 0) return [];
  if (!wide) return [id];
  const start = i - (i % 2);
  return IDS.slice(start, start + 2);
}

function metaOf(id: string) {
  return READER_SECTIONS.find((s) => s.id === id)!;
}

/** "Pages 2–3: About Me & Education" or "Page 2: About Me". */
function pagesLabel(ids: string[]) {
  const m = ids.map(metaOf);
  if (m.length === 1) return `Page ${m[0].page}: ${m[0].label}`;
  return `Pages ${m[0].page}–${m[m.length - 1].page}: ${m.map((x) => x.label).join(" & ")}`;
}

type Box = { left: number; top: number; width: number; height: number };

/**
 * A still copy of a page's visible part, for the turning leaf. Videos are
 * replaced by a canvas holding their current frame, ids are removed so the
 * copy never clashes with the live page.
 */
function snapshot(page: HTMLElement, box: Box): HTMLDivElement {
  const r = page.getBoundingClientRect();
  const face = document.createElement("div");
  face.className = "zoom-turn-face";
  const copy = page.cloneNode(true) as HTMLElement;
  copy.removeAttribute("hidden");
  copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  copy.style.top = `${r.top - box.top}px`;
  copy.style.width = `${r.width}px`;

  const live = page.querySelectorAll("video");
  copy.querySelectorAll("video").forEach((v, i) => {
    const src = live[i];
    const c = document.createElement("canvas");
    c.width = src?.videoWidth || 16;
    c.height = src?.videoHeight || 9;
    c.className = v.className;
    try {
      if (src) c.getContext("2d")?.drawImage(src, 0, 0, c.width, c.height);
    } catch {
      /* frame not ready: the canvas stays the frame's dark ground */
    }
    v.replaceWith(c);
  });

  const shade = document.createElement("div");
  shade.className = "zoom-leaf-shade";
  face.append(copy, shade);
  return face;
}

function place(el: HTMLElement, b: Box) {
  Object.assign(el.style, {
    left: `${b.left}px`,
    top: `${b.top}px`,
    width: `${b.width}px`,
    height: `${b.height}px`,
  });
}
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
  const [wide, setWide] = useState(false);

  const paperRef = useRef<HTMLDivElement>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const wideRef = useRef(false);
  wideRef.current = wide;
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);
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
  /**
   * Turn to the page holding `id`. A snapshot of the current page is lifted
   * as a leaf and turned over in 3D, revealing the new page underneath; on a
   * two-page spread the leaf's back carries the new left (or right) page and
   * lands on it, the way a newspaper sheet turns.
   */
  const turn = useCallback((id: string) => {
    const from = openRef.current;
    const sheet = sheetRef.current;
    const reader = readerRef.current;
    const spread = spreadRef.current;
    if (busy.current || !from || from === id || !sheet || !reader || !spread) return;
    history.replaceState({ zoom: id }, "", `#${id}`);

    const isWide = wideRef.current;
    const before = pagesFor(from, isWide);
    const after = pagesFor(id, isWide);
    const swap = () => {
      flushSync(() => {
        setOpenId(id);
        setShownId(id);
      });
      reader.scrollTop = 0;
      sheet.focus({ preventScroll: true });
    };

    // Already on this spread (e.g. a link to the facing page): nothing turns.
    if (before.join() === after.join()) {
      flushSync(() => {
        setOpenId(id);
        setShownId(id);
      });
      return;
    }
    if (prefersReducedMotion()) return swap();

    const pageEl = (pid: string) => spread.querySelector<HTMLElement>(`[data-page="${pid}"]`);
    const forward = IDS.indexOf(id) > IDS.indexOf(from);
    const top = Math.max(0, barRef.current?.getBoundingClientRect().bottom ?? 0);
    const vh = window.innerHeight;
    const boxOf = (el: HTMLElement): Box => {
      const r = el.getBoundingClientRect();
      const t = Math.max(r.top, top);
      return { left: r.left, top: t, width: r.width, height: Math.max(0, Math.min(r.bottom, vh) - t) };
    };

    busy.current = true;
    const layer = document.createElement("div");
    layer.className = "zoom-turn";
    layer.setAttribute("aria-hidden", "true");
    layer.inert = true;
    layer.style.clipPath = `inset(${top}px 0px 0px 0px)`; // never over the toolbar
    const leaf = document.createElement("div");
    leaf.className = "zoom-leaf";

    const anims: Animation[] = [];
    const opts: KeyframeAnimationOptions = { duration: TURN_MS, easing: TURN_EASE, fill: "forwards" };
    const shadeOf = (face: HTMLElement) => face.querySelector<HTMLElement>(".zoom-leaf-shade")!;

    if (isWide && before.length === 2) {
      // The page that turns is the right one going forward, the left one going back.
      const [oldL, oldR] = before.map(pageEl) as HTMLElement[];
      const moving = forward ? oldR : oldL;
      const staying = forward ? oldL : oldR;
      const leafBox = boxOf(moving);
      const stayBox = boxOf(staying);

      const under = snapshot(staying, stayBox);
      place(under, stayBox);
      const front = snapshot(moving, leafBox);
      front.dataset.face = "front";

      swap();

      // Back of the leaf: the new page it lands on, on the other side.
      const landing = pageEl(forward ? after[0] : after[1]);
      place(leaf, leafBox);
      leaf.append(front);
      if (landing) {
        const back = snapshot(landing, leafBox);
        back.dataset.face = "back";
        leaf.append(back);
        anims.push(shadeOf(back).animate([{ opacity: 0.7 }, { opacity: 0.7, offset: 0.5 }, { opacity: 0 }], opts));
      }
      layer.append(under, leaf);
      reader.append(layer);

      leaf.style.transformOrigin = forward ? "left center" : "right center";
      anims.push(
        leaf.animate(
          [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${forward ? -180 : 180}deg)` }],
          opts,
        ),
        shadeOf(front).animate([{ opacity: 0 }, { opacity: 0.75, offset: 0.5 }, { opacity: 0.75 }], opts),
      );
    } else {
      // One page at a time: forward lifts the old page away to the left;
      // back lays the earlier page down over it from the left.
      const old = pageEl(before[0]);
      if (!old) {
        busy.current = false;
        return swap();
      }
      const box = boxOf(old);
      place(leaf, box);
      leaf.style.transformOrigin = "left center";

      if (forward) {
        const front = snapshot(old, box);
        leaf.append(front);
        swap();
        layer.append(leaf);
        reader.append(layer);
        anims.push(
          leaf.animate(
            [
              { transform: "rotateY(0deg)", opacity: 1 },
              { opacity: 1, offset: 0.6 },
              { transform: "rotateY(-105deg)", opacity: 0 },
            ],
            opts,
          ),
          shadeOf(front).animate([{ opacity: 0 }, { opacity: 0.8 }], opts),
        );
      } else {
        const under = snapshot(old, box);
        place(under, box);
        swap();
        const incoming = pageEl(after[0]);
        if (!incoming) {
          busy.current = false;
          return;
        }
        const face = snapshot(incoming, box);
        leaf.append(face);
        layer.append(under, leaf);
        reader.append(layer);
        anims.push(
          leaf.animate(
            [
              { transform: "rotateY(-105deg)", opacity: 0 },
              { opacity: 1, offset: 0.4 },
              { transform: "rotateY(0deg)", opacity: 1 },
            ],
            opts,
          ),
          shadeOf(face).animate([{ opacity: 0.8 }, { opacity: 0 }], opts),
        );
      }
    }

    Promise.all(anims.map((a) => a.finished))
      .catch(() => undefined)
      .finally(() => {
        layer.remove();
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
    const mq = window.matchMedia(WIDE_QUERY);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /** The neighbouring page or spread, for the turn controls. */
  const neighbour = useCallback((step: 1 | -1): string | null => {
    const id = openRef.current;
    if (!id) return null;
    const pages = pagesFor(id, wideRef.current);
    const i = step === 1 ? IDS.indexOf(pages[pages.length - 1]) + 1 : IDS.indexOf(pages[0]) - 1;
    return IDS[i] ?? null;
  }, []);

  const turnBy = useCallback(
    (step: 1 | -1) => {
      const target = neighbour(step);
      if (target) turn(target);
    },
    [neighbour, turn],
  );

  /* Swipe left/right on touch screens turns the page. */
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = e.touches.length === 1 && t ? { x: t.clientX, y: t.clientY, t: Date.now() } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - start.t < 700) {
      turnBy(dx < 0 ? 1 : -1);
    }
  };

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
      if (!openRef.current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      // Arrow keys turn the page, except while typing or using a control
      // that needs them.
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const el = e.target as HTMLElement | null;
        if (el?.closest("input, textarea, select, video, [contenteditable=''], [contenteditable='true']")) return;
        e.preventDefault();
        turnBy(e.key === "ArrowRight" ? 1 : -1);
      }
    };

    // The opening map hands over a destination: open it at once (the intro's
    // own exit animation covers the change), with a history entry for Back.
    const onIntroOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!isSection(id) || openRef.current) return;
      history.pushState({ zoom: id }, "", `#${id}`);
      pushed.current = true;
      setOpenId(id);
      setShownId(id);
      setSettled(true);
      document.documentElement.classList.add("reading");
      requestAnimationFrame(() => sheetRef.current?.focus({ preventScroll: true }));
    };

    document.addEventListener("click", onClick);
    window.addEventListener(ZOOM_OPEN_EVENT, onIntroOpen);
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(ZOOM_OPEN_EVENT, onIntroOpen);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
    };
  }, [enhanced, open, close, turn, turnBy, requestClose]);

  /* ----------------------------------------------------------- render */
  if (!enhanced) {
    return (
      <>
        <div>{front}</div>
        <div>
          {READER_SECTIONS.map((s) => (
            <div key={s.id} className="zoom-page">
              {sections[s.id]}
            </div>
          ))}
        </div>
        {footer}
      </>
    );
  }

  const pages = shownId ? pagesFor(shownId, wide) : [];
  const prevId = shownId ? (IDS[IDS.indexOf(pages[0]) - 1] ?? null) : null;
  const nextId = shownId ? (IDS[IDS.indexOf(pages[pages.length - 1]) + 1] ?? null) : null;
  const prevPages = prevId ? pagesFor(prevId, wide) : null;
  const nextPages = nextId ? pagesFor(nextId, wide) : null;
  const here = pages.length ? pagesLabel(pages) : "";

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
        aria-label={here || undefined}
      >
        <div ref={sheetRef} className="zoom-sheet" tabIndex={-1}>
          <div ref={barRef} className="zoom-bar">
            <div className="page-container flex h-14 items-center justify-between gap-2 lg:h-16">
              <button type="button" className="btn-secondary min-h-11 gap-2 px-3" onClick={requestClose}>
                <Newspaper size={18} aria-hidden="true" />
                <span>
                  Front page<span className="sr-only">: zoom back out to the whole issue</span>
                </span>
              </button>
              {pages.length ? (
                <p className="kicker hidden text-center text-ink-faded sm:block" aria-live="polite">
                  {here}
                </p>
              ) : null}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="btn-secondary min-h-11 min-w-11 px-2"
                  disabled={!prevPages}
                  onClick={() => turnBy(-1)}
                  aria-label={prevPages ? `Turn back to ${pagesLabel(prevPages)}` : "Previous page"}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-secondary min-h-11 min-w-11 px-2"
                  disabled={!nextPages}
                  onClick={() => turnBy(1)}
                  aria-label={nextPages ? `Turn to ${pagesLabel(nextPages)}` : "Next page"}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="zoom-desk" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div ref={spreadRef} className="zoom-spread">
              {READER_SECTIONS.map((s) => {
                const shown = pages.includes(s.id);
                const side = wide && shown ? (pages[0] === s.id ? "left" : "right") : undefined;
                return (
                  <div key={s.id} className="zoom-page" data-page={s.id} data-side={side} hidden={!shown}>
                    {sections[s.id]}
                    <p className="zoom-folio kicker text-ink-faded" aria-hidden="true">
                      <span className="tabular">Page {s.page}</span>
                      <span>
                        The Naval Chronicle · Section {s.letter}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {wide ? (
            <>
              <button
                type="button"
                className="zoom-edge"
                data-dir="prev"
                disabled={!prevPages}
                onClick={() => turnBy(-1)}
                aria-label={prevPages ? `Turn back to ${pagesLabel(prevPages)}` : "Previous page"}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="zoom-edge"
                data-dir="next"
                disabled={!nextPages}
                onClick={() => turnBy(1)}
                aria-label={nextPages ? `Turn to ${pagesLabel(nextPages)}` : "Next page"}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          ) : null}

          <nav aria-label="Turn the page" className="page-container pt-8 pb-12">
            <span className="rule-double" aria-hidden="true" />
            <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
              {prevPages ? (
                <button type="button" className="btn-secondary" onClick={() => turnBy(-1)}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  {pagesLabel(prevPages)}
                </button>
              ) : (
                <button type="button" className="btn-secondary" onClick={requestClose}>
                  <ArrowLeft size={18} aria-hidden="true" />
                  Back to the front page
                </button>
              )}
              {nextPages ? (
                <button type="button" className="btn-primary" onClick={() => turnBy(1)}>
                  Continued on {pagesLabel(nextPages)}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn-primary" onClick={requestClose}>
                  Back to the front page
                  <Newspaper size={18} aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-4 hidden text-center text-small italic text-ink-faded lg:block">
              Tip: use the ← and → keys, or the tabs at the edges, to turn the page.
            </p>
            <p className="mt-4 text-center text-small italic text-ink-faded lg:hidden">
              Tip: swipe left or right to turn the page.
            </p>
          </nav>
        </div>
      </div>
    </>
  );
}
