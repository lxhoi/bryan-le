"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/content/site";

export function Contents({ sections }: { sections: Pick<Section, "id" | "label" | "child">[] }) {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter((s) => {
        const el = document.getElementById(s.id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.35;
      });
      setActive((atEnd ? sections.at(-1) : passed.at(-1) ?? sections[0])?.id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <nav className="side side-contents" aria-label="On this page">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} data-child={s.child || undefined} aria-current={s.id === active ? "location" : undefined}>
          {s.label}
        </a>
      ))}
    </nav>
  );
}
