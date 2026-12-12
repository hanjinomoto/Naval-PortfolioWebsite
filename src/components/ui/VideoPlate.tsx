"use client";

import { useEffect, useRef, useState } from "react";
import { Palette, Pause, Play } from "lucide-react";

type VideoPlateProps = {
  src: string;
  /** Accessible description of what the video shows. */
  label: string;
};

/**
 * Framed, muted demo video in the publication's aged-print treatment.
 * A palette button reveals true color; a pause button stops the loop.
 * Plays only while on screen, and never auto-plays under reduced motion.
 */
export function VideoPlate({ src, label }: VideoPlateProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inColor, setInColor] = useState(false);
  const [paused, setPaused] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) userPaused.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => setPaused(true));
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => setPaused(true));
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <div className="photo-frame relative">
      <video
        ref={videoRef}
        // "#t=0.1" makes mobile Safari paint the first frame before playback.
        src={`${src}#t=0.1`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className={`plate-video aspect-video${inColor ? " is-color" : ""}`}
      />

      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          type="button"
          className="plate-control"
          onClick={togglePlay}
          aria-label={paused ? "Play video" : "Pause video"}
        >
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="plate-control"
          onClick={() => setInColor((v) => !v)}
          aria-pressed={inColor}
          aria-label="Show in true color"
          title={inColor ? "Return to print tone" : "Show in true color"}
        >
          <Palette size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
