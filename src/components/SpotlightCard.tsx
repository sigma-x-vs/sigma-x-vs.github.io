"use client";

import { motion, useMotionValue } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

/** A card whose border and surface light up under the cursor. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left); y.set(e.clientY - box.top);
  };
  const light = "pointer-events-none absolute -left-56 -top-56 size-[28rem] rounded-full opacity-0 transition-opacity duration-300";
  return (
    <div onPointerMove={move} className={`group/spot relative overflow-hidden rounded-xl bg-line p-px ${className}`}>
      <motion.div aria-hidden style={{ x, y }} className={`${light} bg-[radial-gradient(closest-side,#10b981,#38bdf8_45%,transparent)] group-hover/spot:opacity-100`} />
      <div className="relative h-full overflow-hidden rounded-[11px] bg-card">
        <motion.div aria-hidden style={{ x, y }} className={`${light} bg-[radial-gradient(closest-side,#10b981,transparent)] group-hover/spot:opacity-[0.12]`} />
        <div className="relative flex h-full flex-col">{children}</div>
      </div>
    </div>
  );
}
