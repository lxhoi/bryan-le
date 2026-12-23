"use client";

import { useEffect, useRef, useState } from "react";
import { ask, site } from "@/content/site";

export function AskPanel({ onClose }: { onClose: () => void }) {
  const [asked, setAsked] = useState<number[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const left = ask.questions.map((_, i) => i).filter((i) => !asked.includes(i));

  useEffect(() => closeButton.current?.focus(), []);
  useEffect(() => {
    if (asked.length) end.current?.scrollIntoView({ block: "end" });
  }, [asked]);

  return (
    <aside className="ask" aria-label={ask.title}>
      <div className="ask-head">
        <h2>{ask.title}</h2>
        <button ref={closeButton} aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="ask-body">
        <div aria-live="polite" className="ask-log">
          {asked.map((i) => (
            <div key={i} className="ask-pair">
              <p className="ask-q">{ask.questions[i].q}</p>
              <p>{ask.questions[i].a}</p>
            </div>
          ))}
        </div>
        {asked.length === 0 && <p className="serif ask-greeting">{ask.greeting}</p>}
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
                <span aria-hidden="true">↳</span> {ask.questions[i].q}
              </button>
            </li>
          ))}
        </ul>
        <p className="ask-mail">
          Something else? <a href={`mailto:${site.email}`}>Send an email</a>
        </p>
        <div ref={end} />
      </div>
    </aside>
  );
}
