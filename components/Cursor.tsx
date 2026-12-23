"use client";

import { useEffect, useRef } from "react";

const PRESSABLE = "a, button, summary, label, [role='button']";
const TYPABLE = "input, textarea";

/** Round pointer for mouse users. Touch screens and text fields keep the system one. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    const root = document.documentElement;

    const hide = () => {
      delete el.dataset.on;
      delete root.dataset.cursor;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return hide();
      const target = e.target instanceof Element ? e.target : null;
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      root.dataset.cursor = "round";
      el.toggleAttribute("data-on", !target?.closest(TYPABLE));
      el.toggleAttribute("data-over", !!target?.closest(PRESSABLE));
    };

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", hide);
      hide();
    };
  }, []);

  return <div ref={dot} className="cursor" aria-hidden="true" />;
}
