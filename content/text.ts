export type Lang = "en" | "vi";

/** A plain string reads the same in both languages. */
export type Text = string | { en: string; vi: string };

/** Words in both languages: l("Hello", "Xin chào"). */
export const l = (en: string, vi: string): Text => ({ en, vi });

export const pick = (text: Text, lang: Lang) => (typeof text === "string" ? text : text[lang]);

/** English version, used for keys, page titles and link previews. */
export const en = (text: Text) => pick(text, "en");
