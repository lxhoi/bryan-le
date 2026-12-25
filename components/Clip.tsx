"use client";

import { useEffect, useRef, useState } from "react";
import type { Figure } from "@/content/site";
import { l } from "@/content/text";
import { useText } from "./Lang";

/** A silent, looping screen recording. It plays only while on screen, and waits for a press if the visitor asks for less motion. */
export function Clip({ video, image, ratio, alt }: Pick<Figure, "video" | "image" | "ratio" | "alt">) {
  const t = useText();
  const ref = useRef<HTMLVideoElement>(null);
  // Set once the visitor pauses, so scrolling back does not start it again.
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) el.pause();
        else if (!held.current) el.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    held.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className="clip" style={{ aspectRatio: ratio }}>
      <video
        ref={ref} src={video} poster={image} aria-label={alt ? t(alt) : undefined}
        muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button className="clip-toggle" onClick={toggle} aria-label={t(playing ? l("Pause video", "Dừng video") : l("Play video", "Phát video"))}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d={playing ? "M4 3h3v10H4zM9 3h3v10H9z" : "M4.5 2.5v11l9-5.5z"} fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}
