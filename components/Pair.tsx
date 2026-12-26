"use client";

import { useRef } from "react";
import type { Area, Figure, Side } from "@/content/site";
import { l } from "@/content/text";
import { Icon } from "./Icon";
import { useText } from "./Lang";
import { Shot } from "./Shot";

// The window every screen was captured in. `focus` and `marks` are given in its pixels.
const W = 1440;
const H = 828;
const pct = (n: number) => `${n * 100}%`;

function Cut({ side, ratio, alt }: { side: Side; ratio: number; alt: string }) {
  const [x, y, w] = side.focus!;
  const h = w / ratio;
  const place = ([mx, my, mw, mh]: Area) => ({ left: pct((mx - x) / w), top: pct((my - y) / h), width: pct(mw / w), height: pct(mh / h) });
  return (
    <span className="cut" style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={side.image} alt={alt} loading="lazy" style={place([0, 0, W, H])} />
      {side.marks?.map((m) => <i key={m.join()} style={place(m)} />)}
    </span>
  );
}

/** Two pictures to compare. Cut ones open the full screens when pressed. */
export function Pair({ pair, ratio = W / H, title, stack, same }: Pick<Figure, "pair" | "ratio" | "title" | "stack" | "same">) {
  const t = useText();
  const full = useRef<HTMLDialogElement>(null);
  if (!pair) return null;
  const cut = pair.some((x) => x.focus);
  const open = () => full.current?.showModal();

  return (
    <>
      {title && <h3 className="pair-title">{t(title)}</h3>}
      <div className="pair" data-stack={stack || !cut || undefined} data-same={same || !cut || undefined}>
        {pair.map((x, i) => (
          <div className="pair-side" key={x.image}>
            <p className="pair-label">{cut && !same && <Icon name={i ? "check" : "cross"} />}{t(x.label)}</p>
            {x.say && <p className="pair-say">{t(x.say)}</p>}
            {x.focus ? (
              <button className="pair-open" onClick={open}><Cut side={x} ratio={ratio} alt={t(x.alt)} /></button>
            ) : (
              <Shot image={x.image} alt={x.alt} ratio={x.ratio ?? ratio} />
            )}
          </div>
        ))}
      </div>
      {cut && (
        <>
          <button className="pair-more" onClick={open}><Icon name="expand" />{t(l("See both full screens", "Xem cả hai màn đầy đủ"))}</button>
          <dialog ref={full} className="full" aria-label={title && t(title)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
            <div className="full-in">
              <button className="full-close" onClick={() => full.current?.close()} aria-label={t(l("Close", "Đóng"))}><Icon name="cross" /></button>
              {pair.map((x) => (
                <figure key={x.image}><figcaption>{t(x.label)}</figcaption><Shot image={x.image} alt={x.alt} ratio={W / H} /></figure>
              ))}
            </div>
          </dialog>
        </>
      )}
    </>
  );
}
