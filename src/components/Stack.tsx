"use client";

import { motion } from "motion/react";
import { stack } from "@/data/stack";
import { SectionHeading } from "./SectionHeading";

const list = { show: { transition: { staggerChildren: 0.035 } } };
const pill = { hide: { opacity: 0, scale: 0.7, y: 8 }, show: { opacity: 1, scale: 1, y: 0 } };

export function Stack() {
  return (
    <section id="stack" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading number="05" title="Stack" />
      <div className="mt-10 border-b border-line">
        {stack.map((g) => (
          <div key={g.group} className="grid gap-4 border-t border-line py-6 md:grid-cols-[15rem_1fr]">
            <h3 className="pt-1.5 font-medium">{g.group}</h3>
            <motion.ul variants={list} initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }} className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <motion.li key={s} variants={pill} whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} className="rounded-md border border-line bg-card px-3 py-1.5 font-mono text-[13px] transition-colors hover:border-live/60 hover:text-live">
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  );
}
