"use client";

import { motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { stages } from "@/data/pipeline";
import { useStill } from "./MotionPreference";
import { SectionHeading } from "./SectionHeading";
import { Replay } from "./icons";

type Point = [number, number];
type Edge = { d: string; x: number[]; y: number[] };

/** A curve between two nodes, and the points along it that a pulse visits. */
function curve(a: Point, b: Point, c1: Point, c2: Point): Edge {
  const at = (t: number, i: 0 | 1) => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * c1[i] + 3 * (1 - t) * t * t * c2[i] + t ** 3 * b[i];
  const steps = Array.from({ length: 25 }, (_, n) => n / 24);
  return { d: `M${a} C${c1} ${c2} ${b}`, x: steps.map((t) => at(t, 0)), y: steps.map((t) => at(t, 1)) };
}

const wide = { width: 1100, height: 320, nodes: [[90, 190], [320, 90], [550, 190], [780, 90], [1010, 190]] as Point[] };
const tall = { width: 280, height: 440, nodes: stages.map((_, i): Point => [140, 36 + i * 92]) };

function edgesOf({ nodes }: typeof wide, vertical: boolean) {
  const forward = nodes.slice(1).map((b, i) => {
    const a = nodes[i];
    return vertical ? curve(a, b, [a[0], a[1] + 30], [b[0], b[1] - 30]) : curve(a, b, [a[0] + 120, a[1]], [b[0] - 120, b[1]]);
  });
  const [agent, guard] = [nodes[2], nodes[3]];
  // From the guardrails back to the agent.
  const back = vertical ? curve(guard, agent, [286, guard[1] + 6], [286, agent[1] - 6]) : curve(guard, agent, [guard[0], 330], [agent[0], 330]);
  return { forward, back };
}

function Pulse({ edge, delay = 0, duration = 2.4, color = "#10b981", r = 3.5, once = false }: { edge: Edge; delay?: number; duration?: number; color?: string; r?: number; once?: boolean }) {
  return (
    <motion.g
      initial={{ x: edge.x[0], y: edge.y[0], opacity: 0 }}
      animate={{ x: edge.x, y: edge.y, opacity: [0, ...Array(23).fill(1), 0] }}
      transition={{ duration, delay, ease: "linear", repeat: once ? 0 : Infinity }}
    >
      <circle r={r * 3} fill={color} opacity="0.18" />
      <circle r={r} fill={color} />
    </motion.g>
  );
}

function Graph({ layout, vertical, active, tracing, live, onPick }: { layout: typeof wide; vertical: boolean; active: number; tracing: boolean; live: boolean; onPick: (i: number) => void }) {
  const { forward, back } = edgesOf(layout, vertical);
  return (
    <div className={`relative mx-auto ${vertical ? "h-[440px] w-[280px] lg:hidden" : "hidden aspect-[1100/320] w-full lg:block"}`}>
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
        <path d={back.d} stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 7" />
        {!vertical && <text x="665" y="306" textAnchor="middle" className="fill-cyan font-mono text-[13px]">not sure? back to the agent, or to a person</text>}
        {forward.map((e, i) => (
          <g key={i}>
            <path d={e.d} stroke="#334155" strokeWidth="1.5" />
            <path d={e.d} stroke="#10b981" strokeWidth="2" className={`transition-opacity duration-500 ${active > i ? "opacity-90" : "opacity-0"}`} />
            {live && [0, 1.2].map((delay) => <Pulse key={delay} edge={e} delay={delay + i * 0.3} />)}
          </g>
        ))}
        {live && <Pulse edge={back} color="#38bdf8" delay={1} duration={3.4} r={3} />}
        {tracing && active > 0 && <Pulse key={`trace-${active}`} edge={forward[active - 1]} duration={0.6} r={7} once />}
      </svg>
      {stages.map((s, i) => {
        const on = i === active;
        return (
          <div key={s.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(layout.nodes[i][0] / layout.width) * 100}%`, top: `${(layout.nodes[i][1] / layout.height) * 100}%` }}>
            <motion.button
              type="button"
              aria-pressed={on}
              onClick={() => onPick(i)}
              animate={{ scale: on ? 1.06 : 1 }}
              whileHover={{ scale: on ? 1.06 : 1.03 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className={`relative block rounded-xl border bg-card text-left transition-colors duration-300 ${vertical ? "w-[216px] px-4 py-2.5" : "w-[166px] px-4 py-3.5"} ${on ? "border-live" : "border-line hover:border-slate-500"}`}
            >
              {on && live && <motion.span key={`ring-${active}`} aria-hidden initial={{ opacity: 0.8, scale: 1 }} animate={{ opacity: 0, scale: 1.25 }} transition={{ duration: 0.8, ease: "easeOut" }} className="absolute inset-0 rounded-xl border-2 border-live" />}
              <span className="flex items-center gap-2 text-sm font-medium leading-tight">
                <span aria-hidden className={`size-2 shrink-0 rounded-full transition-colors duration-300 ${i <= active ? "bg-live" : "bg-slate-600"}`} />
                {s.label}
              </span>
              <span className="mt-1 block font-mono text-[11px] text-soft">{s.hint}</span>
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}

export function Pipeline() {
  const section = useRef<HTMLDivElement>(null), inspector = useRef<HTMLDivElement>(null);
  const near = useInView(section, { amount: 0.25 });
  const still = useStill();
  const [active, setActive] = useState(0);
  const [tracing, setTracing] = useState(false);
  const played = useRef(false);

  const trace = useCallback(() => { setActive(0); setTracing(true); }, []);
  useEffect(() => {
    // One run when the graph is first seen. After that only the button starts it.
    if (near && !still && !played.current) { played.current = true; trace(); }
  }, [near, still, trace]);
  useEffect(() => {
    if (!tracing) return;
    if (active === stages.length - 1) { const t = setTimeout(() => setTracing(false), 800); return () => clearTimeout(t); }
    const t = setTimeout(() => setActive((a) => a + 1), 1500);
    return () => clearTimeout(t);
  }, [tracing, active]);

  const pick = (i: number) => {
    played.current = true;
    setTracing(false); setActive(i);
    if (innerWidth < 1024) inspector.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <section id="pipeline" tabIndex={-1} className="border-y border-line/70 bg-ink/40">
      <div ref={section} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading number="02" title="How my agents work">
            One request, five layers. Choose a layer to see what I used there and what I measured.
          </SectionHeading>
          <button type="button" onClick={trace} disabled={tracing} className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card px-4 font-mono text-[13px] text-text transition-opacity disabled:opacity-60">
            <Replay /> {tracing ? "Request running" : "Run a request"}
          </button>
        </div>

        <div className="mt-12">
          <Graph layout={wide} vertical={false} active={active} tracing={tracing} live={near && !still} onPick={pick} />
          <Graph layout={tall} vertical active={active} tracing={tracing} live={near && !still} onPick={pick} />
        </div>

        {/* All panels share one cell, so the box keeps the height of the tallest one. */}
        <div ref={inspector} className="mt-10 grid scroll-mb-6 overflow-hidden rounded-xl border border-line bg-card">
          {stages.map((s, i) => {
            const on = i === active;
            return (
              <motion.div
                key={s.id}
                aria-hidden={!on}
                initial={false}
                animate={on ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 14, transitionEnd: { visibility: "hidden" } }}
                transition={{ duration: on ? 0.35 : 0.12 }}
                className="col-start-1 row-start-1 grid lg:grid-cols-[1.5fr_1fr]"
              >
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-semibold">{s.label}</h3>
                  <p className="mt-2 leading-relaxed text-soft">{s.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {s.patterns.map((p) => (
                      <li key={p} className="grid grid-cols-[1.25rem_1fr] leading-relaxed"><span aria-hidden className="font-mono text-live">›</span>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-8 border-t border-line bg-raise/50 p-6 sm:p-8 lg:border-l lg:border-t-0">
                  <div>
                    <p className="font-mono text-4xl font-medium tracking-tight text-live">{s.proof.value}</p>
                    <p className="mt-2 leading-relaxed">{s.proof.label}</p>
                    <p className="mt-1 text-sm text-soft">{s.proof.source}</p>
                  </div>
                  <ul aria-label="Tools" className="flex flex-wrap gap-2">
                    {s.tools.map((t) => <li key={t} className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-xs text-cyan">{t}</li>)}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
