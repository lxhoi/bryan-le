"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function Footer() {
  const [label, setLabel] = useState("Email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setLabel("Email copied");
      setTimeout(() => setLabel("Email"), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer className="foot">
      <span>© {site.name}</span>
      <button onClick={copy} aria-live="polite">{label}</button>
      {site.socials.filter((s) => s.url).map((s) => (
        <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
      ))}
    </footer>
  );
}
