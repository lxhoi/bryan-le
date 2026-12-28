"use client";

import type { Figure, Screen } from "@/content/site";
import { useText } from "./Lang";

type Props = Pick<Figure, "image" | "ratio" | "alt"> & Pick<Screen, "marks" | "crop"> & {
  /** Shape of the frame as width / height, to show only the `crop` of the picture. */
  close?: number;
};

const pc = (n: number) => `${n * 100}%`;

/** A picture at its own shape, or a close-up of one part of it. Marks are drawn on top, so the picture file stays as it is. */
export function Shot({ image, ratio = 1, alt, marks, crop, close }: Props) {
  const t = useText();
  const [x, y, w] = (close && crop) || [0, 0, 1];
  // The picture is made larger than its frame and moved until the crop fills it.
  const size = close ? { width: pc(1 / w), aspectRatio: ratio, left: pc(-x / w), top: pc((-y * close) / (w * ratio)) } : { inset: 0 };
  return (
    <div className="shot" style={{ aspectRatio: close ?? ratio }}>
      <div className="shot-in" style={size}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt ? t(alt) : ""} loading="lazy" />
        {marks?.map(([left, top, width, height]) => (
          <i key={`${left} ${top}`} className="mark" style={{ left: pc(left), top: pc(top), width: pc(width), height: pc(height) }} />
        ))}
      </div>
    </div>
  );
}
