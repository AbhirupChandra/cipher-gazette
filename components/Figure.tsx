"use client";
import { useEffect, useId, useRef, useState } from "react";

type Step = { label: string; text: string };

type Props = {
  number: number;
  title: string;
  /** What the drawing shows, for readers who can't see it. */
  description: string;
  steps: Step[];
  /** Draws the figure at a step, counting from 0. */
  draw: (step: number) => React.ReactNode;
  /** The version printed in the PDF, with its own caption. */
  still: React.ReactNode;
  stillCaption: React.ReactNode;
  note?: string;
  /** Seconds each step stays on screen while playing. */
  pace?: number;
};

/** An animated diagram the reader can play, pause or step through. It plays once when scrolled into view. */
export function StepFigure({ number, title, description, steps, draw, still, stillCaption, note, pace = 4.5 }: Props) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLElement>(null);
  const titleId = useId();
  const last = steps.length - 1;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPlaying(true);
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(root.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (step === last) { setPlaying(false); return; }
    const timer = setTimeout(() => setStep(step + 1), pace * 1000);
    return () => clearTimeout(timer);
  }, [playing, step, last, pace]);

  const go = (to: number) => { setPlaying(false); setStep(to); };
  const togglePlay = () => {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  };

  return (
    <figure className="diagram" ref={root} aria-labelledby={titleId}>
      <p className="diagram-title" id={titleId}><b>Figure {number}.</b> {title}</p>
      <div className="screen-only">
        <div role="img" aria-label={description}>{draw(step)}</div>
        <div className="diagram-steps" aria-live={playing ? "off" : "polite"}>
          {/* Every caption shares one grid cell, so the page doesn't jump as they change. */}
          {steps.map((s, i) => (
            <p key={s.label} data-current={i === step} aria-hidden={i !== step}><b>{s.label}</b> {s.text}</p>
          ))}
        </div>
        <div className="diagram-controls">
          <button type="button" onClick={togglePlay}>{playing ? "Pause" : step === last ? "Play again" : "Play"}</button>
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0}>Back</button>
          <button type="button" onClick={() => go(step + 1)} disabled={step === last}>Next</button>
          <span>Step {step + 1} of {steps.length}</span>
        </div>
      </div>
      <div className="print-only">{still}<p className="still-caption">{stillCaption}</p></div>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}
