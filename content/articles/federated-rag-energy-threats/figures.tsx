"use client";
import { useId } from "react";
import { StepFigure } from "@/components/Figure";

/* ---------- Figure 1: one log line, checked against every site's archive ---------- */

const SITES = [
  { x: 117, name: "Site 1", ask: "M240 118L100 232", reply: "M134 236L272 122" },
  { x: 301, name: "Site 2", ask: "M290 118V232", reply: "M312 236V122" },
  { x: 483, name: "Site 30", ask: "M360 118L500 232", reply: "M466 236L334 122" },
];

const LOOKUP_STEPS = [
  { label: "Each site fills its own archive.", text: "Past log lines, marked normal or abnormal, are indexed where they are." },
  { label: "A new log line arrives.", text: "The central AI separates its fixed wording from the parts that change." },
  { label: "Every site is asked.", text: "The server sends the tidied line to all of them: have you seen anything like this?" },
  { label: "The closest matches come back.", text: "Each site returns its five most similar lines, not its whole archive." },
  { label: "The lists are merged.", text: "The server ranks all the matches and puts the most useful first." },
  { label: "The AI decides.", text: "With the examples in view, it calls the new line normal or abnormal." },
];

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="14" className="badge" />
      <text x={x} y={y + 6} textAnchor="middle" className="badge-text">{n}</text>
    </>
  );
}

function Lookup({ step, still = false }: { step: number; still?: boolean }) {
  const id = useId();
  const at = (i: number) => (i === step && !still ? "edge now" : "edge");
  const line = (i: number, d: string) => i <= step && (
    <g className={at(i)} key={d}>
      <path d={d} pathLength={1} markerEnd={`url(#${id}${i === step && !still ? 1 : 0})`} />
      {i === step && !still && <circle r="7" className="courier" style={{ offsetPath: `path("${d}")` }} />}
    </g>
  );
  const badge = (i: number, x: number, y: number) => i <= step && <g className={at(i)}><Badge x={x} y={y} n={i + 1} /></g>;
  return (
    <svg viewBox="0 0 600 352" className="drawing">
      <defs>
        {["head", "head now"].map((name, i) => (
          <marker key={name} id={`${id}${i}`} className={name} viewBox="0 0 12 12" refX="10" refY="6" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0 0L12 6L0 12z" />
          </marker>
        ))}
      </defs>

      {/* New log line */}
      <g transform="translate(80 70)">
        <path d="M-38-44h56l20 20v68h-76z" className="paper-fill" />
        <path d="M18-44v20h20M-24-14h32M-24 2h48M-24 18h48M-24 32h30" className="line" />
        <text y="76" textAnchor="middle">New line</text>
      </g>

      {/* Central AI */}
      <g transform="translate(301 70)">
        <rect x="-71" y="-44" width="142" height="90" rx="8" className="paper-fill" />
        <circle cx="-46" cy="-4" r="8" className="line" /><circle cx="-14" cy="-4" r="8" className="line" />
        <path d="M-44 20h28" className="line" />
        <path d="M-64-44h74M-54-44c0-14 6-18 26-18s26 4 26 18z" className="ink-fill" />
        {step >= 4 && <path d="M20-20h38M20-4h30M20 12h22M20 28h14" className={step === 4 && !still ? "line picked" : "line"} />}
      </g>
      <text x="386" y="36">Central AI</text>

      {/* Verdict */}
      <g transform="translate(508 88)">
        <path d="M-20 12c7-5 7-13 7-20 0-11 6-17 13-17s13 6 13 17c0 7 0 15 7 20zM-5 18q5 6 10 0" className={step === 5 && !still ? "paper-fill picked" : "paper-fill"} />
        <text y="50" textAnchor="middle">Alarm or not?</text>
      </g>

      {/* Sites */}
      {SITES.map((s) => (
        <g key={s.name} transform={`translate(${s.x} 240)`}>
          <rect x="-44" width="88" height="70" className={step === 0 && !still ? "paper-fill picked" : "paper-fill"} />
          <path d="M-44 35h88M-10 18h20M-10 53h20" className="line" />
          <text y="98" textAnchor="middle">{s.name}</text>
        </g>
      ))}
      {[376, 392, 408].map((x) => <circle key={x} cx={x} cy="276" r="3.5" className="waiting" />)}

      {line(1, "M122 70H224")}
      {SITES.map((s) => line(2, s.ask))}
      {SITES.map((s) => line(3, s.reply))}
      {line(5, "M376 84H478")}
      {badge(0, 48, 276)}
      {badge(1, 172, 70)}
      {badge(2, 170, 175)}
      {badge(3, 400, 179)}
      {badge(4, 372, 112)}
      {badge(5, 424, 84)}
    </svg>
  );
}

export function LookupFigure() {
  return (
    <StepFigure
      number={1}
      title="How FeRAG checks one log line"
      description="Six steps. Each site keeps its own archive of labelled log lines. A new line reaches the central AI, which tidies it and asks every site for similar lines. Each site returns its five closest matches. The server merges them into one ranked list, and the AI decides whether the new line is normal or abnormal."
      steps={LOOKUP_STEPS}
      draw={(step) => <Lookup step={step} />}
      still={<Lookup step={5} still />}
      stillCaption={<>{LOOKUP_STEPS.map((s, i) => <span key={s.label}><b>{i + 1}</b> {s.label} </span>)}</>}
      note="Redrawn from the paper’s description. Three of the test’s 30 simulated sites are shown."
    />
  );
}

/* ---------- Figure 2: of every 100 alarms, how many were real ---------- */

const MODELS = [
  { name: "GPT-4o", alone: 12, helped: 76 },
  { name: "GPT-3.5 Turbo", alone: 16, helped: 33 },
];

function Bells({ real, y, now }: { real: number; y: number; now: boolean }) {
  return (
    <>
      {Array.from({ length: 100 }, (_, i) => (
        <g key={i} transform={`translate(${34 + (i % 20) * 28} ${y + Math.floor(i / 20) * 26})`}>
          <path d="M-9 6c3-2 3-6 3-9 0-5 3-7 6-7s6 2 6 7c0 3 0 7 3 9z" className={`bell${i < real ? " real" : ""}${now ? " now" : ""}`} />
        </g>
      ))}
    </>
  );
}

function Alarms({ step, still = false }: { step: number; still?: boolean }) {
  const model = MODELS[step < 2 ? 0 : 1];
  const helped = step % 2 === 1;
  return (
    <svg viewBox="0 0 600 384" className="drawing">
      <text x="22" y="24" className="small">{model.name}, out of every 100 alarms</text>
      <text x="22" y="60"><tspan className="strong">On its own:</tspan> {model.alone} real</text>
      <Bells key={`${model.name}a`} real={model.alone} y={86} now={!still && !helped} />
      {helped && (
        <>
          <text x="22" y="236"><tspan className="strong">With FeRAG:</tspan> {model.helped} real</text>
          <Bells key={`${model.name}b`} real={model.helped} y={262} now={!still} />
        </>
      )}
    </svg>
  );
}

export function AlarmsFigure() {
  return (
    <StepFigure
      number={2}
      title="How many alarms were real?"
      description="Two grids of 100 bells for each model. On its own, 12 of every 100 GPT-4o alarms were real; with FeRAG, 76 were. For GPT-3.5 Turbo the number rose from 16 to 33."
      steps={[
        { label: "GPT-4o on its own.", text: "It rings for almost anything unusual. Of every 100 alarms, 88 are false." },
        { label: "GPT-4o with FeRAG.", text: "Past examples help it recognise harmless lines. Now 24 in 100 are false." },
        { label: "GPT-3.5 Turbo on its own.", text: "The older model has the same habit: 84 false alarms in every 100." },
        { label: "GPT-3.5 Turbo with FeRAG.", text: "It improves too, but two alarms in three are still false." },
      ]}
      draw={(step) => <Alarms step={step} />}
      still={<Alarms step={1} still />}
      stillCaption={<>GPT-3.5 Turbo improved less, from 16 real alarms in 100 to 33.</>}
      note="Solid red bells are real problems; outlined bells are false alarms. Shares are the paper’s precision scores, rounded. The total number of alarms also fell."
    />
  );
}
