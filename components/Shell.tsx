"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { l } from "@/content/text";
import { AskPanel } from "./AskPanel";
import { LangSwitch, useText } from "./Lang";

const links = [
  { href: "/", label: l("Work", "Dự án") },
  { href: "/fun/", label: l("Fun", "Vui") },
  { href: "/notes/", label: l("Notes", "Ghi chú") },
  { href: "/about/", label: l("About", "Về tôi") },
];

const clean = (path: string) => path.replace(/\/+$/, "") || "/";

export function Shell({ children }: { children: React.ReactNode }) {
  const t = useText();
  const path = clean(usePathname());
  const [asking, setAsking] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const inProject = path.startsWith("/projects/");

  const close = () => {
    setAsking(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!asking) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [asking]);

  return (
    <div className="shell" data-asking={asking || undefined}>
      <a className="skip" href="#main">{t(l("Skip to content", "Đến nội dung chính"))}</a>
      <div className="veil" aria-hidden="true" />

      {!inProject && (
        <>
          <header className="top">
            <Link className="top-name" href="/">
              <picture>
                <source media="(max-width: 760px)" srcSet="/brand/mark.svg" width="398" height="328" />
                <img src="/brand/logo-main.svg" alt={site.name} width="2456" height="328" />
              </picture>
            </Link>
            <p className="top-tagline">{t(site.tagline)}</p>
          </header>
          <nav className="side" aria-label={t(l("Main", "Menu chính"))}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={clean(link.href) === path ? "page" : undefined}>
                {t(link.label)}
              </Link>
            ))}
          </nav>
        </>
      )}

      <LangSwitch />
      <button ref={trigger} className="ask-open" aria-label={t(l("Ask a question", "Đặt câu hỏi"))} aria-expanded={asking} onClick={() => setAsking(!asking)}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="M10 2v5M10 13v5M2 10h5M13 10h5M4.6 4.6l2.6 2.6M12.8 12.8l2.6 2.6M15.4 4.6l-2.6 2.6M7.2 12.8l-2.6 2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>

      <main id="main" key={path}>{children}</main>
      {asking && <AskPanel onClose={close} />}
    </div>
  );
}
