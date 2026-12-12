/**
 * Synthesised intro sound cues (intro-design-spec §A.8). Web Audio only, no
 * assets. The AudioContext is created lazily, and only from a user gesture
 * (turning sound on, or the swear click when sound was left on). Nothing ever
 * plays while sound is off.
 */

export const SOUND_PREF_KEY = "intro-sound";

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = false;
const live = new Set<AudioScheduledSourceNode>();
const timers = new Set<number>();
/** Disconnect callbacks for effect graphs (chime delay) that outlive their sources. */
const graphs = new Set<() => void>();

export function readSoundPref(): boolean {
  try {
    return window.localStorage.getItem(SOUND_PREF_KEY) === "on";
  } catch {
    return false;
  }
}

export function writeSoundPref(on: boolean): void {
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, on ? "on" : "off");
  } catch {
    /* storage unavailable: preference is per page load only */
  }
}

function ensureContext(): AudioContext | null {
  if (ctx) return ctx;
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const compressor = ctx.createDynamicsCompressor();
  compressor.connect(ctx.destination);
  master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(compressor);
  return ctx;
}

/** Turn sound on or off. Call `setSoundEnabled(true)` only from a user gesture. */
export function setSoundEnabled(on: boolean): void {
  enabled = on;
  if (on) {
    const c = ensureContext();
    if (c && c.state === "suspended") void c.resume();
  } else {
    stopAllSound();
  }
}

/** Stop every scheduled or playing node and pending cue timer. */
export function stopAllSound(): void {
  timers.forEach((id) => window.clearTimeout(id));
  timers.clear();
  live.forEach((node) => {
    try {
      node.stop();
    } catch {
      /* already stopped */
    }
  });
  live.clear();
  graphs.forEach((teardown) => teardown());
  graphs.clear();
}

/** Intro closed: stop everything and let the audio device idle. */
export function suspendSound(): void {
  stopAllSound();
  if (ctx && ctx.state === "running") void ctx.suspend();
}

function ready(): { c: AudioContext; out: GainNode } | null {
  if (!enabled || !ctx || !master) return null;
  // Never queue sound on a context the browser has not allowed to start.
  if (ctx.state !== "running") return null;
  return { c: ctx, out: master };
}

function track(node: AudioScheduledSourceNode): void {
  live.add(node);
  node.onended = () => live.delete(node);
}

function noiseBuffer(c: AudioContext, seconds: number): AudioBuffer {
  const length = Math.max(1, Math.floor(c.sampleRate * seconds));
  const buffer = c.createBuffer(1, length, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Seal crack: 40ms white-noise burst through a 1200Hz lowpass. */
export function playCrack(): void {
  const a = ready();
  if (!a) return;
  const { c, out } = a;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 0.06);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1200;
  const g = c.createGain();
  g.gain.setValueAtTime(0.08, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  src.connect(lp).connect(g).connect(out);
  track(src);
  src.start(t);
  src.stop(t + 0.06);
}

/** Paper rustle: 600ms bandpassed noise with seven random micro-bursts. */
export function playRustle(level = 1): void {
  const a = ready();
  if (!a) return;
  const { c, out } = a;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 0.6);
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 3000;
  bp.Q.value = 0.8;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  for (let i = 0; i < 7; i++) {
    const start = t + (i / 7) * 0.52 + rand(0, 0.03);
    const dur = rand(0.02, 0.06);
    const peak = rand(0.03, 0.06) * level;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(peak, start + dur * 0.3);
    g.gain.linearRampToValueAtTime(0, start + dur);
  }
  src.connect(bp).connect(g).connect(out);
  track(src);
  src.start(t);
  src.stop(t + 0.6);
}

function scratchOnce(): void {
  const a = ready();
  if (!a) return;
  const { c, out } = a;
  const t = c.currentTime;
  const dur = rand(0.07, 0.12);
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, dur);
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 2800;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 5000;
  bp.Q.value = 2;
  const g = c.createGain();
  const peak = rand(0.02, 0.03);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + dur * 0.25);
  g.gain.linearRampToValueAtTime(0, t + dur);
  src.connect(hp).connect(bp).connect(g).connect(out);
  track(src);
  src.start(t);
  src.stop(t + dur);
}

/** Quill scratches every 180–320ms for `ms` while a line writes. */
export function playQuill(ms: number): void {
  if (!ready()) return;
  let elapsed = 0;
  const tick = () => {
    scratchOnce();
    const next = rand(180, 320);
    elapsed += next;
    if (elapsed >= ms) return;
    const id = window.setTimeout(() => {
      timers.delete(id);
      tick();
    }, next);
    timers.add(id);
  };
  tick();
}

/** Chime: three staggered sines with a short feedback delay. */
export function playChime(): void {
  const a = ready();
  if (!a) return;
  const { c, out } = a;
  const t = c.currentTime;
  const dry = c.createGain();
  dry.gain.value = 1;
  const delay = c.createDelay(1);
  delay.delayTime.value = 0.22;
  const feedback = c.createGain();
  feedback.gain.value = 0.25;
  const wet = c.createGain();
  wet.gain.value = 0.3;
  dry.connect(out);
  dry.connect(delay);
  delay.connect(feedback).connect(delay);
  delay.connect(wet).connect(out);

  [1046.5, 1318.5, 1568].forEach((freq, i) => {
    const start = t + i * 0.08;
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(0.05, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);
    osc.connect(g).connect(dry);
    track(osc);
    osc.start(start);
    osc.stop(start + 1.85);
  });

  // Let the delay tail ring out, then detach the graph. stopAllSound() also
  // runs the teardown, so the graph is released even when the timer is cleared.
  const teardown = () => {
    graphs.delete(teardown);
    dry.disconnect();
    delay.disconnect();
    feedback.disconnect();
    wet.disconnect();
  };
  graphs.add(teardown);
  const id = window.setTimeout(() => {
    timers.delete(id);
    teardown();
  }, 3200);
  timers.add(id);
}
