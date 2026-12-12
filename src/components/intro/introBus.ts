/**
 * Tiny contract between the portfolio and the opening experience
 * (intro-design-spec §0). The portfolio only ever calls `replayIntro()`.
 */
export const INTRO_REPLAY_EVENT = "intro:replay";
export const INTRO_SEEN_KEY = "intro-seen";
/** Intro -> zoom reader: open this section id (detail) without the zoom animation. */
export const ZOOM_OPEN_EVENT = "zoom:open";

export function replayIntro(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(INTRO_REPLAY_EVENT));
}
