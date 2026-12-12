"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { portfolio } from "@/content/portfolio";
import { HufflepuffEmblem } from "@/components/ui/HufflepuffEmblem";
import { cn } from "@/components/site";
import { FoldSheet } from "./FoldSheet";
import { InkText } from "./InkText";
import { IntroControls } from "./IntroControls";
import { INTRO_REPLAY_EVENT, INTRO_SEEN_KEY } from "./introBus";
import { JourneyMap, Ledger } from "./JourneyMap";
import { KEEP, type Destination } from "./destinations";
import { introFontVars } from "./fonts";
import {
  playChime,
  playCrack,
  playQuill,
  playRustle,
  readSoundPref,
  setSoundEnabled,
  stopAllSound,
  suspendSound,
  writeSoundPref,
} from "./sound";

/**
 * Opening experience: "A Journey Into My World" (intro-design-spec, Feature A).
 * In code only: this is the portfolio's take on the Marauder's Map.
 *
 * Phase state machine: discovery → unfolding → ink → house → map → leaving → closed.
 */

type Phase = "discovery" | "unfolding" | "ink" | "house" | "map" | "leaving" | "closed";
type Point = { x: number; y: number };

/** Presentation copy for the intro (owner to confirm; see spec §A.5, §A.9). */
const COPY = {
  swear: "I solemnly swear that I am up to no good.",
  presents: "Messrs. Moony, Wormtail, Padfoot, and Prongs are proud to present...",
  journey: "A new journey awaits.",
  whereabouts: "The map reveals the whereabouts of...",
  tagline:
    "An Information Systems student navigating the intersection of technology, business, creativity, and continuous learning.",
  house1:
    "Some journeys are guided by ambition. Others are shaped by loyalty, patience, and the courage to keep going.",
  house2: "Welcome to the world of a Hufflepuff.",
  revealed: "The map has revealed your destination.",
  enter: "Enter My World",
  showMap: "Show the map",
  ledger: "Index of Destinations",
} as const;

/** Step value meaning "everything shown at once" (reduced motion). */
const ALL = 99;

const DUST = [
  { x: "22%", y: "62%", d: "16s", delay: "-3s", dx: "18px", s: "2px" },
  { x: "31%", y: "38%", d: "20s", delay: "-11s", dx: "-14px", s: "3px" },
  { x: "40%", y: "74%", d: "14s", delay: "-6s", dx: "22px", s: "2px" },
  { x: "49%", y: "30%", d: "22s", delay: "-15s", dx: "-20px", s: "2px" },
  { x: "57%", y: "68%", d: "18s", delay: "-2s", dx: "12px", s: "3px" },
  { x: "65%", y: "44%", d: "15s", delay: "-9s", dx: "-24px", s: "2px" },
  { x: "73%", y: "58%", d: "21s", delay: "-13s", dx: "16px", s: "2px" },
  { x: "79%", y: "34%", d: "17s", delay: "-5s", dx: "-12px", s: "3px" },
];

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * The pre-paint gate in layout.tsx (INTRO_GATE_SCRIPT) is the single source of
 * truth: the intro opens on load only if that script marked <html>. If the
 * gate's failsafe already revealed the page (slow hydration), the intro stays
 * closed rather than covering a page the visitor is reading.
 */
function shouldShowOnLoad(): boolean {
  return document.documentElement.classList.contains("intro-pending");
}

/** Unhide the portfolio and jump (instantly) to the target, behind the overlay. */
function revealSite(target: string): void {
  const html = document.documentElement;
  html.classList.remove("intro-pending", "intro-open");
  const site = document.getElementById("site");
  site?.removeAttribute("inert");
  site?.removeAttribute("aria-hidden");
  const el = target === "front-page" ? null : document.getElementById(target);
  if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

/** Focus the target section's heading (programmatic, tabindex -1) or #main. */
function focusTarget(target: string): void {
  const section = document.getElementById(target);
  const headingId = section?.getAttribute("aria-labelledby");
  const heading = (headingId && document.getElementById(headingId)) || document.getElementById("main");
  if (!heading) return;
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
}

export function Intro() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  /** Tablet / touch: the Index of Destinations is the keyboard route, not the markers. */
  const [ledgerMode, setLedgerMode] = useState(false);
  /** Text for the single, always-mounted screen-reader live region. */
  const [announce, setAnnounce] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const [noProp, setNoProp] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [exitFrom, setExitFrom] = useState<Point | null>(null);
  const [leave, setLeave] = useState(0);
  /** Short exit (skip / reduced motion): 1 = veil fading in, 2 = overlay fading out. */
  const [veil, setVeil] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const swearRef = useRef<HTMLButtonElement>(null);
  const showMapRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const swore = useRef(false);
  const exiting = useRef(false);
  /** Control that opened a replay; focus returns there when the visitor skips. */
  const returnFocus = useRef<HTMLElement | null>(null);
  const skipped = useRef(false);
  const live = useRef({ reduced, compact, soundOn });
  live.current = { reduced, compact, soundOn };

  const open = phase !== "closed";

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const after = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const openIntro = useCallback(() => {
    clearTimers();
    stopAllSound();
    swore.current = false;
    exiting.current = false;
    skipped.current = false;
    setStep(0);
    setAnnounce("");
    setActive(null);
    setExitFrom(null);
    setLeave(0);
    setVeil(0);
    setRun((r) => r + 1);
    setPhase("discovery");
  }, [clearTimers]);

  const finish = useCallback(
    (target: string) => {
      clearTimers();
      suspendSound();
      revealSite(target);
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        /* storage unavailable */
      }
      setPhase("closed");
      const back = returnFocus.current;
      returnFocus.current = null;
      if (skipped.current && back?.isConnected) back.focus();
      else focusTarget(target);
    },
    [clearTimers],
  );

  /** Short exit: 300ms fade to parchment, then reveal behind it and fade out. */
  const fadeOut = useCallback(
    (target: string) => {
      setVeil(1);
      after(300, () => {
        revealSite(target);
        setVeil(2);
      });
      after(600, () => finish(target));
    },
    [after, finish],
  );

  const skip = useCallback(() => {
    if (exiting.current) return;
    exiting.current = true;
    skipped.current = true;
    clearTimers();
    stopAllSound();
    fadeOut("front-page");
  }, [clearTimers, fadeOut]);

  // ---- Mount: preferences, gating, replay ---------------------------------
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqCompact = window.matchMedia("(max-width: 639px)");
    const mqLedger = window.matchMedia("(max-width: 1023px), (hover: none)");
    const sync = () => {
      setReduced(mqReduced.matches);
      setCompact(mqCompact.matches);
      setLedgerMode(mqLedger.matches);
    };
    sync();
    mqReduced.addEventListener("change", sync);
    mqCompact.addEventListener("change", sync);
    mqLedger.addEventListener("change", sync);
    // Tells the pre-paint gate's failsafe that the intro has hydrated.
    (window as Window & { __introMounted?: boolean }).__introMounted = true;

    setSoundOn(readSoundPref());
    setNoProp(!(typeof CSS !== "undefined" && "registerProperty" in CSS));

    if (shouldShowOnLoad()) openIntro();
    else document.documentElement.classList.remove("intro-pending");

    const onReplay = () => {
      const from = document.activeElement;
      returnFocus.current = from instanceof HTMLElement && from !== document.body ? from : null;
      openIntro();
    };
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => {
      mqReduced.removeEventListener("change", sync);
      mqCompact.removeEventListener("change", sync);
      mqLedger.removeEventListener("change", sync);
      window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
      clearTimers();
      stopAllSound();
    };
  }, [openIntro, clearTimers]);

  // ---- While open: inert portfolio, locked scroll ---------------------------
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const site = document.getElementById("site");
    html.classList.add("intro-open");
    site?.setAttribute("inert", "");
    site?.setAttribute("aria-hidden", "true");
    return () => {
      html.classList.remove("intro-open", "intro-pending");
      site?.removeAttribute("inert");
      site?.removeAttribute("aria-hidden");
    };
    // `run` re-locks the page when a replay starts during a late exit stage.
  }, [open, run]);

  // ---- Keyboard: Esc = skip, Tab trapped inside the dialog -----------------
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      const root = rootRef.current;
      if (!root) return;
      if (e.key === "Escape") {
        e.preventDefault();
        skip();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden",
      );
      if (items.length === 0) {
        e.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const inside = current instanceof Node && root.contains(current);
      if (e.shiftKey && (current === first || current === root || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, skip]);

  // ---- Focus management per phase -----------------------------------------
  useEffect(() => {
    if (phase === "discovery") swearRef.current?.focus({ preventScroll: true });
  }, [phase, run]);

  useEffect(() => {
    if (reduced && phase === "ink" && step === ALL) showMapRef.current?.focus({ preventScroll: true });
  }, [reduced, phase, step]);

  // Reduced motion: after "Show the map", land on the first destination.
  useEffect(() => {
    if (!(reduced && phase === "map" && step === ALL)) return;
    const first = rootRef.current?.querySelector<HTMLElement>(
      ".marker[tabindex='0'], .ledger-row:not([disabled])",
    );
    const target =
      first && first.getClientRects().length > 0 ? first : rootRef.current;
    target?.focus({ preventScroll: true });
  }, [reduced, phase, step]);

  // ---- Screen-reader narration (one polite announcement per phase) ----------
  const ANNOUNCE_INK = `${COPY.presents} ${COPY.journey} ${COPY.whereabouts} ${portfolio.person.fullName}. ${COPY.tagline}`;
  const ANNOUNCE_HOUSE = `${COPY.house1} ${COPY.house2}`;
  const ANNOUNCE_MAP = `${COPY.revealed} Choose a destination, or ${COPY.enter}.`;

  // ---- Timeline -------------------------------------------------------------
  const startMap = useCallback(() => {
    setPhase("map");
    setStep(1);
    after(2200, () => setAnnounce(ANNOUNCE_MAP));
    playChime();
    after(500, () => setStep(2));
    after(600, () => setStep(3));
    after(900, () => setStep(4));
    after(1300, () => setStep(5));
    after(1400, () => setStep(6));
    after(2200, () => setStep(7));
  }, [after, ANNOUNCE_MAP]);

  const startInk = useCallback(() => {
    setPhase("ink");
    setStep(1);
    after(400, () => setAnnounce(ANNOUNCE_INK));
    playQuill(1500);
    after(1700, () => {
      setStep(2);
      playQuill(600);
    });
    after(2500, () => {
      setStep(3);
      playQuill(1000);
    });
    after(3700, () => {
      setStep(4);
      playQuill(1200);
    });
    after(4800, () => setStep(5));
    after(5300, () => setStep(6));
    after(7100, () => setStep(7));
    after(7500, () => {
      setPhase("house");
      setStep(1);
      setAnnounce(ANNOUNCE_HOUSE);
    });
    after(7800, () => {
      setStep(2);
      playQuill(1200);
    });
    after(9150, () => {
      setStep(3);
      playQuill(700);
    });
    after(10500, () => setStep(4));
    after(10850, startMap);
  }, [after, startMap, ANNOUNCE_INK, ANNOUNCE_HOUSE]);

  const swear = useCallback(() => {
    if (swore.current || exiting.current) return;
    swore.current = true;
    const { reduced: still, compact: small, soundOn: sound } = live.current;
    if (sound) setSoundEnabled(true);
    // The swear button is about to leave; keep focus inside the dialog.
    rootRef.current?.focus({ preventScroll: true });

    if (still) {
      setPhase("ink");
      setStep(ALL);
      after(100, () => setAnnounce(`${ANNOUNCE_INK} ${ANNOUNCE_HOUSE}`));
      return;
    }
    setPhase("unfolding");
    playCrack();
    after(small ? 300 : 350, () => playRustle(1));
    after(small ? 750 : 1100, () => playRustle(0.7));
    after(small ? 1500 : 1800, startInk);
  }, [after, startInk, ANNOUNCE_INK, ANNOUNCE_HOUSE]);

  const showMap = useCallback(() => {
    setPhase("map");
    setStep(ALL);
    setAnnounce(ANNOUNCE_MAP);
    playChime();
  }, [ANNOUNCE_MAP]);

  const goTo = useCallback(
    (target: string, from: Point) => {
      if (exiting.current) return;
      exiting.current = true;
      clearTimers();
      stopAllSound();
      if (live.current.reduced) {
        fadeOut(target);
        return;
      }
      const sheet = sheetRef.current;
      if (sheet) {
        const rect = sheet.getBoundingClientRect();
        const w = sheet.offsetWidth || rect.width;
        const h = sheet.offsetHeight || rect.height;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const scale = Math.max(vw / w, vh / h) * 1.05;
        sheet.style.setProperty("--cover-s", scale.toFixed(3));
        sheet.style.setProperty("--cover-x", `${(vw / 2 - (rect.left + rect.width / 2)).toFixed(1)}px`);
        sheet.style.setProperty("--cover-y", `${(vh / 2 - (rect.top + rect.height / 2)).toFixed(1)}px`);
      }
      setActive(null);
      setExitFrom(from);
      setPhase("leaving");
      setLeave(1);
      after(450, () => setLeave(2));
      after(700, () => setLeave(3));
      after(1300, () => {
        revealSite(target);
        setLeave(4);
      });
      after(1600, () => finish(target));
    },
    [after, clearTimers, fadeOut, finish],
  );

  const toggleSound = useCallback(() => {
    const next = !live.current.soundOn;
    setSoundOn(next);
    writeSoundPref(next);
    setSoundEnabled(next);
  }, []);

  const selectDestination = useCallback(
    (d: Destination) => goTo(d.target, d.marker),
    [goTo],
  );

  if (!open) return null;

  // ---- Render ---------------------------------------------------------------
  const opened = phase !== "discovery";
  const textPhase = phase === "ink" || phase === "house";
  const mapPhase = phase === "map" || phase === "leaving";
  const staticText = reduced && step === ALL;
  const at = (n: number) => step >= n;
  const mapStep = phase === "leaving" ? ALL : step;
  const showReveal = mapPhase && (reduced || at(6));
  const showEnter = mapPhase && (reduced || at(7));
  const ledgerDisabled = phase !== "map" || !(reduced || at(4));

  const revealed = showReveal ? (
    <InkText
      text={COPY.revealed}
      budget={800}
      still={reduced}
      className="revealed-line"
    />
  ) : (
    <p className="revealed-line" aria-hidden="true">
      &nbsp;
    </p>
  );

  const enterButton = (
    <button
      type="button"
      className={cn("enter-btn", showEnter && "is-shown")}
      onClick={() => goTo("front-page", KEEP)}
      disabled={!showEnter}
    >
      {COPY.enter}
    </button>
  );

  const ledger = (
    <Ledger
      title={COPY.ledger}
      active={active}
      onActive={setActive}
      onSelect={selectDestination}
      disabled={ledgerDisabled}
      className={cn(!compact && "ledger-tablet", (reduced || at(4)) && "is-shown")}
    />
  );

  const map = (
    <JourneyMap
      step={mapStep}
      still={reduced}
      compact={compact}
      active={active}
      onActive={setActive}
      onSelect={selectDestination}
      markersFocusable={!ledgerMode}
      exitFrom={exitFrom}
      footprintsRunning={phase === "map"}
    />
  );

  const inkLines = (
    <div className={cn("ink-group", !staticText && phase === "ink" && at(7) && "is-sinking")}>
      {(staticText || at(1)) && <InkText text={COPY.presents} budget={1500} still={staticText} />}
      {(staticText || at(2)) && <InkText text={COPY.journey} budget={600} still={staticText} />}
      {(staticText || at(3)) && <InkText text={COPY.whereabouts} budget={1000} still={staticText} />}
      {(staticText || at(4)) && (
        <InkText
          as="p"
          text={portfolio.person.fullName}
          budget={1200}
          still={staticText}
          className="ink-name"
        />
      )}
      {(staticText || at(5)) && (
        <svg viewBox="0 0 610 30" className="name-flourish" aria-hidden="true" focusable="false">
          <path d="M10 20 C120 6 260 30 390 14 S560 8 600 18" pathLength={1} />
        </svg>
      )}
      {(staticText || at(6)) && (
        <InkText text={COPY.tagline} budget={1200} mode="fade" still={staticText} className="ink-tagline" />
      )}
    </div>
  );

  const houseLines = (
    <div className={cn("ink-group house-group", !staticText && phase === "house" && at(4) && "is-sinking")}>
      {(staticText || at(1)) && (
        <span className="house-emblem">
          <HufflepuffEmblem uid="intro-house" variant="duo" className="h-full w-auto" />
        </span>
      )}
      {(staticText || at(2)) && <InkText text={COPY.house1} budget={1200} still={staticText} className="ink-house" />}
      {(staticText || at(3)) && (
        <>
          <InkText text={COPY.house2} budget={700} still={staticText} className="ink-welcome" />
          <span className="welcome-rule" aria-hidden="true" />
        </>
      )}
    </div>
  );

  let content: ReactNode = null;
  if (textPhase) {
    content = (
      <div className="text-stage">
        {staticText ? (
          <>
            {inkLines}
            {houseLines}
            <button ref={showMapRef} type="button" className="enter-btn is-shown show-map-btn" onClick={showMap}>
              {COPY.showMap}
            </button>
          </>
        ) : phase === "ink" ? (
          inkLines
        ) : (
          houseLines
        )}
      </div>
    );
  } else if (mapPhase) {
    content = compact ? (
      <div className="map-scroll">
        {map}
        {ledger}
        <div className="after-inline">
          {revealed}
          {enterButton}
        </div>
      </div>
    ) : (
      <div className="map-holder">{map}</div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={cn("intro-root", introFontVars, noProp && "no-prop")}
      role="dialog"
      aria-modal="true"
      aria-label="A journey into my world: introduction"
      tabIndex={-1}
      data-phase={phase}
      data-motion={reduced ? "reduced" : "full"}
      data-leave={leave}
      data-veil={veil}
    >
      {/* First in tab order; positioned fixed, so the visuals do not change. */}
      <IntroControls soundOn={soundOn} onToggleSound={toggleSound} onSkip={skip} />

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      <div className="intro-desk" aria-hidden="true">
        {phase === "discovery" && !reduced
          ? DUST.map((p, i) => (
              <span
                key={i}
                className="dust"
                style={
                  {
                    left: p.x,
                    top: p.y,
                    width: p.s,
                    height: p.s,
                    "--d": p.d,
                    "--x": p.dx,
                    animationDelay: p.delay,
                  } as CSSProperties
                }
              />
            ))
          : null}
      </div>

      <div className="intro-scroll">
        <div className="intro-column">
          <div className="intro-stage">
            <FoldSheet
              key={run}
              sheetRef={sheetRef}
              compact={compact}
              opened={opened}
              leave={leave}
              onPacketClick={swear}
            >
              {content}
            </FoldSheet>

            {phase === "discovery" ? (
              <button ref={swearRef} type="button" className="swear-btn" onClick={swear}>
                <span>{COPY.swear}</span>
                <svg viewBox="0 0 300 12" className="swear-flourish" aria-hidden="true" focusable="false" preserveAspectRatio="none">
                  <path d="M2 8 C60 2 110 11 150 6 S240 2 298 7" />
                </svg>
              </button>
            ) : null}
          </div>

          {!compact ? (
            <div className={cn("intro-after", mapPhase && "is-shown")} aria-hidden={mapPhase ? undefined : true}>
              {mapPhase ? (
                <>
                  {revealed}
                  {enterButton}
                  {ledger}
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="intro-veil" aria-hidden="true" />
    </div>
  );
}
