"use client";

import { useState } from "react";
import { play } from "@/content/site";
import { en, l } from "@/content/text";
import { Art } from "./Art";
import { useText } from "./Lang";

const ALL = l("All", "Tất cả");
const categories = [...new Map([ALL, ...play.map((p) => p.category)].map((c) => [en(c), c])).values()];

export function PlayGrid() {
  const t = useText();
  const [active, setActive] = useState(en(ALL));
  const shown = play.filter((p) => active === en(ALL) || en(p.category) === active);

  return (
    <>
      <div className="filters" role="group" aria-label={t(l("Filter by category", "Lọc theo loại"))}>
        {categories.map((c) => (
          <button key={en(c)} aria-pressed={en(c) === active} onClick={() => setActive(en(c))}>{t(c)}</button>
        ))}
      </div>
      <ul className="masonry" key={active}>
        {shown.map((p) => (
          <li key={en(p.title)}>
            <Art name={p.art} image={p.image} ratio={p.ratio} />
            <h2>{t(p.title)}</h2>
            <p>{t(p.note)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
