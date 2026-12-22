"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { whoami } from "@/data/profile";
import { AgentRun } from "./AgentRun";
import { CopyButton } from "./CopyButton";
import { useStill } from "./MotionPreference";

const tabs = ["whoami.json", "agent-run.log"] as const;
const text = JSON.stringify(whoami, null, 2);

const Str = ({ children }: { children: string }) => <span className="text-live">&quot;{children}&quot;</span>;
const Mark = ({ children }: { children: ReactNode }) => <span className="text-soft">{children}</span>;

function Json() {
  const entries = Object.entries(whoami);
  const rows: ReactNode[] = [
    <Mark key="open">{"{"}</Mark>,
    ...entries.map(([key, value], i) => (
      <span key={key} className="block pl-[2ch]">
        <span className="text-cyan">&quot;{key}&quot;</span><Mark>: </Mark>
        {Array.isArray(value)
          ? <><Mark>[</Mark>{value.map((v, n) => <span key={v}><Str>{v}</Str>{n < value.length - 1 && <Mark>, </Mark>}</span>)}<Mark>]</Mark></>
          : <Str>{value}</Str>}
        {i < entries.length - 1 && <Mark>,</Mark>}
      </span>
    )),
    <Mark key="close">{"}"}</Mark>,
  ];
  return (
    <div className="font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
      {rows.map((row, i) => (
        <motion.div key={i} className="flex gap-4" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.3 }}>
          <span aria-hidden className="w-4 shrink-0 select-none text-right text-zinc-600">{i + 1}</span>
          <span className="min-w-0 flex-1">{row}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function ProfileTerminal() {
  const [tab, setTab] = useState(0);
  const still = useStill();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 }), rotateY = useSpring(ry, { stiffness: 160, damping: 18 });

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 7); rx.set(((e.clientY - b.top) / b.height - 0.5) * -7);
  };
  const flat = () => { rx.set(0); ry.set(0); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = 1 - tab;
    setTab(next); document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="min-w-0 [perspective:1100px]" onPointerMove={tilt} onPointerLeave={flat}>
      <motion.div style={{ rotateX, rotateY }} className="relative overflow-hidden rounded-xl p-px shadow-2xl shadow-black/60">
        {/* A light that runs around the border. */}
        <div aria-hidden className="absolute inset-0 bg-line" />
        <div aria-hidden className="absolute left-1/2 top-1/2 -ml-[50rem] -mt-[50rem] size-[100rem] animate-sweep bg-[conic-gradient(transparent_0_78%,#38bdf8_90%,#10b981_98%,transparent)]" />
        <div className="relative rounded-[11px] bg-card">
          <div className="flex items-center gap-1 border-b border-line px-2 pt-2" role="tablist" aria-label="Profile and agent run" onKeyDown={onKey}>
            {tabs.map((name, i) => (
              <button key={name} id={`tab-${i}`} type="button" role="tab" aria-selected={tab === i} aria-controls="terminal" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} className={`relative flex min-h-10 items-center gap-2 px-3 font-mono text-[13px] transition-colors ${tab === i ? "text-text" : "text-soft hover:text-text"}`}>
                {i === 1 && <span aria-hidden className="size-1.5 rounded-full bg-live" />}
                {name}
                {tab === i && <motion.span layoutId="tab" className="absolute inset-x-2 -bottom-px h-0.5 bg-live" />}
              </button>
            ))}
          </div>
          <div id="terminal" role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-h-[27.5rem] p-4 sm:p-5">
            {tab === 0 ? <><Json /><div className="mt-5 flex justify-end"><CopyButton text={text} label="Copy JSON" /></div></> : <AgentRun />}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
