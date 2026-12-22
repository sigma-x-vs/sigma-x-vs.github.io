"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const rows = [
  { label: "Question uses the policy’s words", found: 74, of: 74, color: "bg-live" },
  { label: "Same question in other words", found: 2, of: 20, color: "bg-stop" },
];

/** Split by section, the setting the app uses. Found in the first 3 results. */
export function WordingBars() {
  // The box is watched, because a bar of width zero is never "in view".
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  return (
    <div ref={box} className="rounded-lg border border-line bg-ink p-4">
      <p className="text-sm text-soft">Passage found in the first 3 results, split by section</p>
      <ul className="mt-3 space-y-3">
        {rows.map((r, i) => (
          <li key={r.label}>
            <div className="flex justify-between gap-3 text-sm"><span>{r.label}</span> <span className="shrink-0 font-mono">{r.found} of {r.of}</span></div>
            <div aria-hidden className="mt-1.5 h-2 overflow-hidden rounded-sm bg-line">
              <motion.div className={`h-full origin-left rounded-sm ${r.color}`} initial={{ scaleX: 0 }} animate={{ scaleX: seen ? r.found / r.of : 0 }} transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
