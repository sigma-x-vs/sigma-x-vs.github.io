"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cases, money, problemsOf } from "@/lib/cases";
import { useSteps } from "@/lib/useSteps";
import { Replay } from "./icons";

const run = cases[0];
const wrong = new Map(problemsOf(run).map((p) => [p.line, p]));
const lines: { what: string; value: string; result: string; bad?: boolean }[] = [
  { what: "read", value: run.file, result: `${run.lines.length} lines` },
  { what: "order", value: run.order, result: "found" },
  { what: "receipt", value: run.receipt, result: "found" },
  ...run.lines.map((l) => ({
    what: `line ${l.line}`,
    value: `${l.billed} × ${money(l.billed_price)}`,
    result: wrong.has(l.line) ? `ordered at ${money(l.order_price)}` : "agrees",
    bad: wrong.has(l.line),
  })),
  { what: "decision", value: "review", result: "needs a person", bad: true },
];

/** Replays a real Threeway run, then hands the decision to the visitor. */
export function AgentRun() {
  const { step, done, restart } = useSteps(lines.length, 420);
  const [answer, setAnswer] = useState("");
  return (
    <div className="font-mono text-xs leading-7 min-[420px]:text-[13px]">
      <p className="text-soft"><span className="text-live">$</span> threeway check {run.file}</p>
      <ol className="mt-2">
        {lines.slice(0, step).map((l) => (
          <motion.li key={l.what} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="grid grid-cols-[4.2rem_1fr_auto] gap-2 min-[420px]:grid-cols-[5.2rem_1fr_auto] max-[359px]:grid-cols-[4.2rem_1fr]">
            <span className="text-cyan">{l.what}</span>
            <span>{l.value}</span>
            <span className={`max-[359px]:col-start-2 ${l.bad ? "text-stop" : "text-live"}`}>{l.result}</span>
          </motion.li>
        ))}
      </ol>
      {done && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 border-t border-line pt-4 font-sans">
          <p role="status">{answer ? `${answer} by you. The agent has no way to do this step itself.` : "The agent stops here. You decide."}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            {!answer && ["Reject", "Approve anyway"].map((b, i) => (
              <button key={b} type="button" onClick={() => setAnswer(i ? "Approved" : "Rejected")} className={`min-h-10 rounded-md px-4 font-medium ${i ? "border border-line bg-raise" : "bg-stop text-ink"}`}>{b}</button>
            ))}
            <button type="button" onClick={() => { setAnswer(""); restart(); }} className="flex min-h-10 items-center gap-2 px-2 text-soft hover:text-text"><Replay /> Run again</button>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-soft">Replay of a real Threeway run on a sample invoice. The company is invented.</p>
        </motion.div>
      )}
    </div>
  );
}
