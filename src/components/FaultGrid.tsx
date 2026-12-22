"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

const modes = [
  { name: "Rules alone", count: 66 },
  { name: "Full checks", count: 0 },
];

/** One square per broken reading: 79 columns of 20 is 1,580. The first 66 are those the rules alone approved. */
export function FaultGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [mode, setMode] = useState(0);
  return (
    <div ref={ref} className="rounded-lg border border-line bg-ink p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-soft">
          Wrongly approved: <strong className={`font-mono text-base font-medium ${mode ? "text-live" : "text-stop"}`}>{modes[mode].count}</strong> of 1,580
        </p>
        <div role="group" aria-label="Protection" className="flex rounded-md border border-line bg-card p-0.5 font-mono text-xs">
          {modes.map((m, i) => (
            <button key={m.name} type="button" aria-pressed={mode === i} onClick={() => setMode(i)} className={`relative min-h-8 rounded px-3 ${mode === i ? "text-text" : "text-soft hover:text-text"}`}>
              {mode === i && <motion.span layoutId="protection" className="absolute inset-0 rounded bg-line" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
              <span className="relative">{m.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-4 overflow-hidden">
        <svg viewBox="0 0 79 20" className="block w-full" role="img" aria-label={`1,580 small squares, one for each broken reading. ${modes[mode].count} are red.`}>
          <defs>
            {[["quiet", "#1f2937"], ["bad", "#fb7185"]].map(([id, fill]) => (
              <pattern key={id} id={id} width="1" height="1" patternUnits="userSpaceOnUse"><rect x=".14" y=".14" width=".72" height=".72" rx=".16" fill={fill} /></pattern>
            ))}
          </defs>
          <path fill="url(#quiet)" d="M0 0h79v20H0z" />
          <motion.path fill="url(#bad)" d="M0 0h4v6H3v14H0z" initial={{ opacity: 0 }} animate={{ opacity: seen && mode === 0 ? 1 : 0 }} transition={{ duration: 0.4, delay: mode === 0 ? 0.3 : 0 }} />
        </svg>
        {seen && <motion.div key={mode} aria-hidden initial={{ x: "-100%" }} animate={{ x: "100%" }} transition={{ duration: 1.3, ease: "easeInOut" }} className={`absolute inset-0 bg-gradient-to-l to-transparent to-30% ${mode ? "from-live/60" : "from-cyan/60"}`} />}
      </div>
    </div>
  );
}
