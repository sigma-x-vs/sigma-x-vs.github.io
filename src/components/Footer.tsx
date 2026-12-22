"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { CopyButton } from "./CopyButton";
import { useMotionPreference } from "./MotionPreference";
import { Download, Outward } from "./icons";

const link = "inline-flex min-h-9 items-center gap-1.5 break-all text-text underline decoration-line underline-offset-4 transition-colors hover:decoration-live";

export function Footer() {
  const { still, toggle } = useMotionPreference();
  const rows = [
    { name: "email", value: <><a href={`mailto:${profile.email}`} className={link}>{profile.email}</a><CopyButton text={profile.email} label="Copy" /></> },
    { name: "linkedin", value: <a href={profile.linkedin} target="_blank" rel="noopener" className={link}>in/vishal-sonwane-309a42251 <Outward /></a> },
    { name: "github", value: <a href={profile.github} target="_blank" rel="noopener" className={link}>sigma-x-vs <Outward /></a> },
    { name: "resume", value: <a href={profile.resume} download className={link}>Resume.pdf <Download /></a> },
  ];
  return (
    <footer id="contact" tabIndex={-1} className="border-t border-line bg-ink/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let’s talk</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-soft">If you are building agents that must work inside real business systems, I would like to hear about it.</p>
          </div>
          <div className="min-w-0 rounded-xl border border-line bg-card p-5 font-mono text-sm sm:p-7">
            <p><span className="text-live">$</span> contact --list</p>
            <dl className="mt-4 space-y-3">
              {rows.map((r, i) => (
                <motion.div key={r.name} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.12 }} className="grid items-center gap-x-4 sm:grid-cols-[6rem_1fr]">
                  <dt className="text-cyan">{r.name}</dt>
                  <dd className="flex flex-wrap items-center gap-x-4 gap-y-1">{r.value}</dd>
                </motion.div>
              ))}
            </dl>
            <p className="mt-5"><span className="text-live">$</span> <span aria-hidden className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-live" /></p>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-soft">
          <p>{profile.name}, Pune, India</p>
          <button type="button" onClick={toggle} className="min-h-10 hover:text-text">{still ? "Turn animations on" : "Turn animations off"}</button>
        </div>
      </div>
    </footer>
  );
}
