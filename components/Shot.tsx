"use client";

import type { Figure } from "@/content/site";
import { useText } from "./Lang";

/** A picture at its own shape. */
export function Shot({ image, ratio, alt }: Pick<Figure, "image" | "ratio" | "alt">) {
  const t = useText();
  return (
    <div className="shot" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt ? t(alt) : ""} loading="lazy" />
    </div>
  );
}
