"use client";

import { useEffect, useRef, useState } from "react";
import type { Graphic as GraphicName } from "@/content/site";
import { l, type Text } from "@/content/text";
import { T, useText } from "./Lang";

type Run = { run: boolean };

/** Minutes from 15:40 one day to 10:42 the next, and the part that was really worked (until 17:30). */
const RAN = 19 * 60 + 2;
const WORKED = 110;
const clock = (min: number) => `${Math.floor(min / 60)}:${String(Math.round(min % 60)).padStart(2, "0")}`;

/** The forgotten timer: it counts to 19:02, then all but the first 1:50 fades. */
function Forgotten({ run }: Run) {
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = count.current;
    if (!run || !el) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 2200);
      el.textContent = clock(Math.floor(RAN * p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = clock(RAN);
    };
  }, [run]);

  return (
    <div className="gone" style={{ "--worked": `${(WORKED / RAN) * 100}%` } as React.CSSProperties}>
      <div className="gone-numbers">
        <p><span ref={count} className="gone-big">{clock(RAN)}</span><T text={l("on the timer", "trên đồng hồ")} /></p>
        <p className="gone-real"><span className="gone-big">{clock(WORKED)}</span><T text={l("really worked", "thật sự làm")} /></p>
      </div>
      <div className="gone-track"><i className="gone-ran" /><i className="gone-worked" /></div>
      <div className="gone-times">
        <span>15:40</span><span>17:30</span><span><T text={l("10:42 next day", "10:42 hôm sau")} /></span>
      </div>
    </div>
  );
}

/** Feature cards in each module, from section 3 of CONTEXT.md in the people-desk repo. They add up to 82. */
const modules: { name: Text; cards: number; told?: boolean }[] = [
  { name: l("Overview", "Tổng quan"), cards: 6 },
  { name: l("Projects & time", "Dự án & ghi giờ"), cards: 8, told: true },
  { name: l("Reports & invoices", "Báo cáo & hóa đơn"), cards: 5 },
  { name: l("Calendar & leave", "Lịch & nghỉ phép"), cards: 9 },
  { name: l("Surveys & feedback", "Khảo sát & phản hồi"), cards: 8 },
  { name: l("Hiring", "Tuyển dụng"), cards: 17, told: true },
  { name: l("Admin", "Quản trị"), cards: 17 },
  { name: l("Outside the menu", "Ngoài menu"), cards: 12 },
];
/** Steady scatter: the same card always starts from the same place. */
const from = (n: number, spread: number) => (((Math.sin(n) * 43758.5453) % 1) * spread).toFixed(1);

function Cards() {
  return (
    <ul className="cards">
      {modules.map((m, i) => (
        <li key={i} data-told={m.told}>
          <p><T text={m.name} /> <span>{m.cards}</span></p>
          <div>
            {Array.from({ length: m.cards }, (_, k) => {
              const n = i * 20 + k + 1;
              return <i key={k} style={{ "--x": `${from(n, 38)}cqw`, "--y": `${from(n + 0.5, 90)}px`, "--r": `${from(n + 0.7, 70)}deg`, "--d": `${(n % 11) * 45}ms` } as React.CSSProperties} />;
            })}
          </div>
        </li>
      ))}
    </ul>
  );
}

const stops = [l("Final decision", "Quyết định cuối"), "Offer", l("Hired", "Đã tuyển")];

/** One person's way from the final decision to being hired, before and after. */
function Path() {
  return (
    <div className="path">
      {[
        { kind: "skip", name: l("First version", "Bản đầu"), note: l("Always 0", "Luôn bằng 0") },
        { kind: "wait", name: l("Now", "Bây giờ"), note: l("Sent, waiting for an answer", "Đã gửi, chờ trả lời") },
      ].map((row) => (
        <div key={row.kind} className="path-row" data-kind={row.kind}>
          <p><T text={row.name} /></p>
          <ol>
            {stops.map((s, i) => (
              <li key={i}><i /><span><T text={s} /></span>{i === 1 && <em><T text={row.note} /></em>}</li>
            ))}
          </ol>
          <b aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

const graphics = { forgotten: Forgotten, cards: Cards, path: Path } satisfies Record<GraphicName, React.ComponentType<Run>>;

/** A drawn animation. It plays once when it comes into view; without motion it simply shows its last frame. */
export function Graphic({ name, alt }: { name: GraphicName; alt?: Text }) {
  const t = useText();
  const ref = useRef<HTMLDivElement>(null);
  // "wait" holds the first frame, "run" plays, undefined shows the last frame.
  const [state, setState] = useState<"wait" | "run">();
  const [turn, setTurn] = useState(0);
  const Drawing = graphics[name];

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        setState(e.isIntersecting ? "run" : "wait");
        if (e.isIntersecting) seen.disconnect();
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className="graphic" data-state={state}>
      <div key={turn} role={alt ? "group" : undefined} aria-label={alt && t(alt)}><Drawing run={state === "run"} /></div>
      {state === "run" && (
        <button className="graphic-again" onClick={() => setTurn(turn + 1)}><T text={l("Replay", "Xem lại")} /></button>
      )}
    </div>
  );
}
