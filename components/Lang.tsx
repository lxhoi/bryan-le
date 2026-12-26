"use client";

import { useEffect, useSyncExternalStore } from "react";
import { pick, type Lang, type Text } from "@/content/text";

const KEY = "lang";
const listeners = new Set<() => void>();
let current: Lang | undefined;

const read = (): Lang => {
  if (!current) {
    try {
      current = localStorage.getItem(KEY) === "vi" ? "vi" : "en";
    } catch {
      current = "en";
    }
  }
  return current;
};

const change = (lang: Lang) => {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is closed.
  }
  listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const useLang = () => useSyncExternalStore(subscribe, read, () => "en" as Lang);

/** Returns a function that picks the words for the visitor's language. */
export function useText() {
  const lang = useLang();
  return (text: Text) => pick(text, lang);
}

export function T({ text }: { text: Text }) {
  return <>{useText()(text)}</>;
}

/** Text where **double stars** mark the words to read first. */
export function Rich({ text }: { text: Text }) {
  return <>{useText()(text).split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

export function LangSwitch() {
  const lang = useLang();
  const other = lang === "en" ? "vi" : "en";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <button
      className="lang"
      lang={other}
      aria-label={other === "vi" ? "VI, chuyển sang tiếng Việt" : "EN, switch to English"}
      onClick={() => change(other)}
    >
      {(["vi", "en"] as const).map((x) => (
        <span key={x} data-active={x === lang || undefined}>{x.toUpperCase()}</span>
      ))}
    </button>
  );
}
