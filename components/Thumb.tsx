"use client";

import { useEffect, useRef } from "react";

/** The silent, looping film on a project card. It plays only while on screen, and stays on its poster if the visitor asks for less motion. */
export function Thumb({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const update = () => {
      if (seen && !calm.matches) el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        update();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    calm.addEventListener("change", update);
    return () => {
      observer.disconnect();
      calm.removeEventListener("change", update);
    };
  }, []);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
