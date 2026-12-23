"use client";

import { useEffect, useRef, useState } from "react";
import { ask, contacts } from "@/content/site";
import { en, l } from "@/content/text";
import { useText } from "./Lang";

export function AskPanel({ onClose }: { onClose: () => void }) {
  const t = useText();
  const [asked, setAsked] = useState<number[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const left = ask.questions.map((_, i) => i).filter((i) => !asked.includes(i));

  useEffect(() => closeButton.current?.focus(), []);
  useEffect(() => {
    if (asked.length) end.current?.scrollIntoView({ block: "end" });
  }, [asked]);

  return (
    <aside className="ask" aria-label={t(ask.title)}>
      <div className="ask-head">
        <h2>{t(ask.title)}</h2>
        <button ref={closeButton} aria-label={t(l("Close", "Đóng"))} onClick={onClose}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="ask-body">
        <div aria-live="polite" className="ask-log">
          {asked.map((i) => (
            <div key={i} className="ask-pair">
              <p className="ask-q">{t(ask.questions[i].q)}</p>
              <p>{t(ask.questions[i].a)}</p>
            </div>
          ))}
        </div>
        {asked.length === 0 && <p className="serif ask-greeting">{t(ask.greeting)}</p>}
        <ul>
          {left.map((i) => (
            <li key={i}>
              <button
                onClick={() => {
                  setAsked([...asked, i]);
                  // The clicked button goes away, so keep focus inside the panel.
                  closeButton.current?.focus();
                }}
              >
                <span aria-hidden="true">↳</span> {t(ask.questions[i].q)}
              </button>
            </li>
          ))}
        </ul>
        <div className="ask-mail">
          <p>{t(l("Something else? Get in touch:", "Muốn hỏi thêm? Liên hệ mình:"))}</p>
          {contacts.map((c) => (
            <a key={en(c.label)} href={c.url} {...(c.url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{t(c.label)}</a>
          ))}
        </div>
        <div ref={end} />
      </div>
    </aside>
  );
}
