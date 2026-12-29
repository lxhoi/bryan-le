"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { l, type Text } from "@/content/text";
import { useText } from "./Lang";

/** Where you are, beside the logo. The project's name opens a list for jumping straight to another project. */
export function Crumbs({ slug, projects }: { slug: string; projects: { slug: string; title: Text }[] }) {
  const t = useText();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const here = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onLeave = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  if (!here) return null;

  return (
    <nav className="crumbs" aria-label={t(l("Breadcrumb", "Đường dẫn"))}>
      <ol>
        <li><Link href="/">{t(l("Work", "Dự án"))}</Link></li>
        <li ref={box}>
          <svg className="crumbs-next" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
          <button ref={trigger} aria-expanded={open} aria-controls="crumbs-list" onClick={() => setOpen(!open)}>
            <span className="crumbs-here">{t(here.title)}</span>
            <span className="sr">{t(l(", choose another project", ", chọn dự án khác"))}</span>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
          </button>
          <ul id="crumbs-list" hidden={!open}>
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}/`} aria-current={p === here ? "page" : undefined} onClick={() => setOpen(false)}>
                  {t(p.title)}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      </ol>
    </nav>
  );
}
