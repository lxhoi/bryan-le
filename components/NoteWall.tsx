"use client";

import { useEffect, useState } from "react";
import { notes, type Note } from "@/content/site";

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
    update([{ text, from: String(data.get("from")).trim() || "Anonymous" }, ...mine]);
    setWriting(false);
  };

  return (
    <ul className="masonry notes">
      <li>
        {writing ? (
          <form className="note" onSubmit={add} onKeyDown={(e) => e.key === "Escape" && setWriting(false)}>
            <textarea name="text" aria-label="Your note" placeholder="Write a note" maxLength={180} rows={3} required autoFocus />
            <input name="from" aria-label="Your name" placeholder="Your name" maxLength={40} />
            <p className="note-hint">Only visible in this browser.</p>
            <div className="note-actions">
              <button className="primary">Add note</button>
              <button type="button" onClick={() => setWriting(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <button className="note-new" onClick={() => setWriting(true)}>+ New note</button>
        )}
      </li>
      {mine.map((n, i) => (
        <li key={`mine-${mine.length - i}`}>
          <div className="note note-mine">
            <p>{n.text}</p>
            <div className="note-foot">
              <span>{n.from}</span>
              <button aria-label={`Delete note: ${n.text}`} onClick={() => update(mine.filter((_, j) => j !== i))}>Delete</button>
            </div>
          </div>
        </li>
      ))}
      {notes.map((n) => (
        <li key={n.text}>
          <div className="note">
            <p>{n.text}</p>
            <div className="note-foot"><span>{n.from}</span></div>
          </div>
        </li>
      ))}
    </ul>
  );
}
