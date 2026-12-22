"use client";

import { motion } from "motion/react";

export function SectionHeading({ number, title, children }: { number: string; title: string; children?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.5, ease: "easeOut" }}>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        <span className="mr-3 font-mono text-base font-normal tracking-normal text-live">{number}.</span>
        {title}
      </h2>
      {children && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-soft">{children}</p>}
    </motion.div>
  );
}
