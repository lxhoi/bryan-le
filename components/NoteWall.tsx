"use client";

import { useEffect, useState } from "react";
import { notes, type Note } from "@/content/site";
import { en, l } from "@/content/text";
import { useText } from "./Lang";

// Visitor notes are kept in the visitor's own browser. To show them to
// everyone, swap `load` and `save` for calls to a backend.
const KEY = "visitor-notes";

const load = (): Note[] => {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const save = (value: Note[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked; the note then lasts until the page is closed.
  }
};

export function NoteWall() {
  const t = useText();
  const [mine, setMine] = useState<Note[]>([]);
  const [writing, setWriting] = useState(false);

  useEffect(() => setMine(load()), []);

  const update = (next: Note[]) => {
    setMine(next);
    save(next);
  };

  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = String(data.get("text")).trim();
    if (!text) return;
    update([{ text, from: String(data.get("from")).trim() || l("Anonymous", "Ẩn danh") }, ...mine]);
    setWriting(false);
  };

  return (
    <ul className="masonry notes">
      <li>
        {writing ? (
          <form className="note" onSubmit={add} onKeyDown={(e) => e.key === "Escape" && setWriting(false)}>
            <textarea name="text" aria-label={t(l("Your note", "Ghi chú của bạn"))} placeholder={t(l("Write a note", "Viết ghi chú"))} maxLength={180} rows={3} required autoFocus />
            <input name="from" aria-label={t(l("Your name", "Tên của bạn"))} placeholder={t(l("Your name", "Tên của bạn"))} maxLength={40} />
            <p className="note-hint">{t(l("Only visible in this browser.", "Chỉ hiện trong trình duyệt này."))}</p>
            <div className="note-actions">
              <button className="primary">{t(l("Add note", "Thêm"))}</button>
              <button type="button" onClick={() => setWriting(false)}>{t(l("Cancel", "Hủy"))}</button>
            </div>
          </form>
        ) : (
          <button className="note-new" onClick={() => setWriting(true)}>+ {t(l("New note", "Ghi chú mới"))}</button>
        )}
      </li>
      {mine.map((n, i) => (
        <li key={`mine-${mine.length - i}`}>
          <div className="note note-mine">
            <p>{t(n.text)}</p>
            <div className="note-foot">
              <span>{t(n.from)}</span>
              <button aria-label={`${t(l("Delete note", "Xóa ghi chú"))}: ${t(n.text)}`} onClick={() => update(mine.filter((_, j) => j !== i))}>{t(l("Delete", "Xóa"))}</button>
            </div>
          </div>
        </li>
      ))}
      {notes.map((n) => (
        <li key={en(n.text)}>
          <div className="note">
            <p>{t(n.text)}</p>
            <div className="note-foot"><span>{t(n.from)}</span></div>
          </div>
        </li>
      ))}
    </ul>
  );
}
