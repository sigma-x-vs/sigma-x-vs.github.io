"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Check, Copy } from "./icons";

export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = () => navigator.clipboard.writeText(text).then(() => setState("copied"), () => setState("failed"));
  const shown = { idle: label, copied: "Copied", failed: "Could not copy" }[state];

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-9 items-center gap-2 rounded-md border border-line bg-raise px-3 font-mono text-xs text-soft transition-colors hover:text-text ${className}`}
    >
      <span className={state === "copied" ? "text-live" : ""}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={state} className="block" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.12 }}>
            {state === "copied" ? <Check /> : <Copy />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-live="polite">{shown}</span>
    </button>
  );
}
