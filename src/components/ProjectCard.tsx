"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { Project } from "@/data/projects";
import { FaultGrid } from "./FaultGrid";
import { SpotlightCard } from "./SpotlightCard";
import { WordingBars } from "./WordingBars";
import { Chevron, Down, Outward } from "./icons";

export function ProjectCard({ project: p, className, order }: { project: Project; className: string; order: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const drawer = p.drawer.length > 1 ? "Architecture & Evals" : "How it works";
  return (
    <motion.li className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.55, delay: (order % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}>
      <SpotlightCard className="h-full">
        <article aria-labelledby={`${p.id}-title`} className="flex h-full flex-col p-5 sm:p-7">
          <p className="font-mono text-xs text-soft">{p.kind}</p>
          <h3 id={`${p.id}-title`} className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-3 leading-relaxed text-soft">{p.summary}</p>

          <dl className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
            {p.telemetry.map((t) => (
              <div key={t.label} className="flex items-baseline gap-2 rounded-md border border-live/25 bg-live/[0.07] px-2.5 py-1.5">
                <dt className="order-2 text-soft">{t.label}</dt><dd className="font-medium text-live">{t.value}</dd>
              </div>
            ))}
          </dl>

          {p.visual && <div className="mt-5">{p.visual === "faults" ? <FaultGrid /> : <WordingBars />}</div>}

          {p.drawer.length > 0 && (
            <div className="mt-5 border-t border-line">
              <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex min-h-12 w-full items-center justify-between text-left font-medium">
                {drawer}
                <motion.span animate={{ rotate: open ? 180 : 0 }}><Chevron /></motion.span>
              </button>
              <div id={id}>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-5 pb-3">
                      {p.drawer.map((d) => (
                        <div key={d.title}>
                          {p.drawer.length > 1 && <h4 className="font-mono text-xs text-cyan">{d.title}</h4>}
                          <ul className="mt-2 space-y-2">
                            {d.points.map((x) => <li key={x} className="grid grid-cols-[1.1rem_1fr] text-[15px] leading-relaxed"><span aria-hidden className="font-mono text-live">›</span>{x}</li>)}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          <div className="mt-auto pt-5">
            <ul aria-label="Technology" className="flex flex-wrap gap-2 font-mono text-xs text-soft">
              {p.tags.map((t) => <li key={t} className="rounded border border-line px-2 py-1">{t}</li>)}
            </ul>
            <div className="mt-4 flex min-h-10 flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              {p.demo && <a href={p.demo} className="inline-flex min-h-10 items-center gap-1.5 text-live hover:underline">Live demo <Down /></a>}
              {p.source ? <a href={p.source} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-1.5 text-live hover:underline">Source <Outward /></a> : <span className="font-normal text-soft">{p.note}</span>}
            </div>
          </div>
        </article>
      </SpotlightCard>
    </motion.li>
  );
}
