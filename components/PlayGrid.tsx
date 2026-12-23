"use client";

import { useState } from "react";
import { play } from "@/content/site";
import { Art } from "./Art";

const categories = ["All", ...new Set(play.map((p) => p.category))];

export function PlayGrid() {
  const [active, setActive] = useState("All");
  const shown = play.filter((p) => active === "All" || p.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c} aria-pressed={c === active} onClick={() => setActive(c)}>{c}</button>
        ))}
      </div>
      <ul className="masonry" key={active}>
        {shown.map((p) => (
          <li key={p.title}>
            <Art name={p.art} image={p.image} ratio={p.ratio} />
            <h2>{p.title}</h2>
            <p>{p.note}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
