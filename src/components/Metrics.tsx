"use client";

import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { metrics, type Metric } from "@/data/profile";
import { useStill } from "./MotionPreference";

const show = (m: Metric, v: number) => `${m.prefix ?? ""}${Math.round(v).toLocaleString("en-US")}${m.suffix ?? ""}`;

function Counter({ metric }: { metric: Metric }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const still = useStill();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (still) { node.textContent = show(metric, metric.to); return; }
    if (!seen) { node.textContent = show(metric, metric.from); return; }
    const run = animate(metric.from, metric.to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { node.textContent = show(metric, v); } });
    return () => { run.stop(); node.textContent = show(metric, metric.to); };
  }, [seen, still, metric]);
  return (
    <>
      <span className="sr-only">{show(metric, metric.to)}</span>
      <span ref={ref} aria-hidden>{show(metric, metric.to)}</span>
    </>
  );
}

const rise = { hide: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export function Metrics() {
  return (
    <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line min-[440px]:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m, i) => (
        <motion.div key={m.label} initial="hide" whileInView="show" viewport={{ once: true }} className="flex flex-col bg-card p-5">
          <motion.dt variants={rise} transition={{ delay: i * 0.12 + 0.1, duration: 0.5 }} className="order-2 mt-2 text-sm leading-relaxed text-soft">{m.label}</motion.dt>
          <motion.dd variants={rise} transition={{ delay: i * 0.12, duration: 0.5 }} className="font-mono text-3xl font-medium tabular-nums tracking-tight text-live"><Counter metric={m} /></motion.dd>
        </motion.div>
      ))}
    </dl>
  );
}
