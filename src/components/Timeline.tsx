"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useId, useRef, useState, type ReactNode } from "react";
import { awards, education, job, products } from "@/data/experience";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";
import { Award, Chevron } from "./icons";

/** Shows text between ** as a bright number. */
const rich = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-live">{part}</strong> : part));

const Points = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((p) => <li key={p} className="grid grid-cols-[1.1rem_1fr] leading-relaxed"><span aria-hidden className="font-mono text-live">›</span><span>{rich(p)}</span></li>)}
  </ul>
);

function Product({ product: p }: { product: (typeof products)[number] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <SpotlightCard>
      <div className="p-5 sm:p-7">
        <h4 className="text-xl font-semibold tracking-tight">{p.title}</h4>
        <p className="mt-1.5 leading-relaxed text-soft">{p.about}</p>
        <div className="mt-5"><Points items={p.points} /></div>
        <div id={id}>
          <AnimatePresence initial={false}>
            {open && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="pt-3"><Points items={p.more} /></motion.div>}
          </AnimatePresence>
        </div>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="mt-4 flex min-h-10 items-center gap-2 text-sm font-medium text-soft hover:text-text">
          {open ? "Show less" : `Show ${p.more.length} more`}<span className="sr-only"> about {p.title}</span>
          <motion.span animate={{ rotate: open ? 180 : 0 }}><Chevron /></motion.span>
        </button>
      </div>
    </SpotlightCard>
  );
}

function Stop({ when, title, place, children }: { when: string; title: string; place: string; children?: ReactNode }) {
  return (
    <li className="relative pl-9 sm:pl-14">
      <motion.span aria-hidden initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "0px 0px -30% 0px" }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className="absolute left-0 top-1.5 grid size-5 place-items-center rounded-full border border-live bg-ink sm:left-2">
        <span className="size-2 rounded-full bg-live" />
      </motion.span>
      <p className="font-mono text-sm text-live">{when}</p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 text-soft">{place}</p>
      {children}
    </li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <section id="experience" tabIndex={-1} className="border-y border-line/70 bg-ink/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading number="04" title="Experience and education" />
        <div ref={ref} className="relative mt-12">
          <div aria-hidden className="absolute bottom-0 left-[9.5px] top-3 w-px bg-line sm:left-[17.5px]" />
          <motion.div aria-hidden style={{ scaleY }} className="absolute bottom-0 left-[9.5px] top-3 w-px origin-top bg-gradient-to-b from-live to-cyan sm:left-[17.5px]" />
          <ol className="space-y-14">
            <Stop {...job}>
              <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:items-start">{products.map((p) => <Product key={p.title} product={p} />)}</div>
              <ul aria-label="Awards at Jade Global" className="mt-4 grid gap-3 sm:grid-cols-3">
                {awards.map((a, i) => (
                  <motion.li key={a.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-3 rounded-xl border border-line bg-card p-4">
                    <span className="mt-0.5 text-cyan"><Award /></span>
                    <span><span className="block font-medium leading-snug">{a.name}</span><span className="font-mono text-xs text-soft">{a.when}</span></span>
                  </motion.li>
                ))}
              </ul>
            </Stop>
            {education.map((e) => (
              <Stop key={e.title} when={e.when} title={e.title} place={e.place}>
                <p className="mt-2 font-mono text-sm">{e.grade}</p>
              </Stop>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
