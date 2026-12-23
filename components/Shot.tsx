"use client";

import type { Figure } from "@/content/site";
import { useText } from "./Lang";

/** A screenshot or GIF at its own shape. People who ask for less motion get the still picture. */
export function Shot({ image, still, ratio, alt }: Pick<Figure, "image" | "still" | "ratio" | "alt">) {
  const t = useText();
  return (
    <picture className="shot" style={{ aspectRatio: ratio }}>
      {still && <source media="(prefers-reduced-motion: reduce)" srcSet={still} />}
      <img src={image} alt={alt ? t(alt) : ""} loading="lazy" />
    </picture>
  );
}
