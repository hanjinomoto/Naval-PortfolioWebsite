"use client";

import { SkipForward, Volume2, VolumeX } from "lucide-react";

type IntroControlsProps = {
  soundOn: boolean;
  onToggleSound: () => void;
  onSkip: () => void;
};

/** Always-visible Skip intro + Sound toggle (intro-design-spec §A.8). */
export function IntroControls({ soundOn, onToggleSound, onSkip }: IntroControlsProps) {
  return (
    <div className="intro-controls">
      <button
        type="button"
        className="intro-control"
        aria-pressed={soundOn}
        onClick={onToggleSound}
      >
        {soundOn ? (
          <Volume2 size={16} aria-hidden="true" focusable="false" />
        ) : (
          <VolumeX size={16} aria-hidden="true" focusable="false" />
        )}
        <span className="sr-only">Sound</span>
        <span aria-hidden="true">{soundOn ? "Sound on" : "Sound off"}</span>
      </button>
      <button type="button" className="intro-control" onClick={onSkip}>
        <SkipForward size={16} aria-hidden="true" focusable="false" />
        <span>Skip intro</span>
      </button>
    </div>
  );
}
