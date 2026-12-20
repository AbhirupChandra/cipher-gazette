"use client";
import { useEffect, useId, useRef, useState } from "react";

/** A word the reader can tap for a one-line definition. */
export function Term({ of, children }: { of: { term: string; meaning: string }; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLSpanElement>(null);
  const note = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    // Keep the note inside the screen when the word sits near an edge.
    const box = note.current!.getBoundingClientRect();
    const overflow = Math.max(0, box.right - (document.documentElement.clientWidth - 12));
    const shift = overflow > 0 ? -overflow : Math.max(0, 12 - box.left);
    note.current!.style.translate = `${shift}px 0`;

    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <span className="term" ref={root}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{children}</button>
      <span id={id} ref={note} role="note" className="term-note" hidden={!open}><b>{of.term}:</b> {of.meaning}</span>
    </span>
  );
}
