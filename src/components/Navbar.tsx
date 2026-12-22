"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile, sections } from "@/data/profile";
import { CommandPalette } from "./CommandPalette";
import { Download, Search } from "./icons";

const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function Navbar() {
  const palette = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState("about");
  const mac = useSyncExternalStore(() => () => {}, isMac, () => false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.current?.open) palette.current.close(); else palette.current?.showModal();
      }
    };
    addEventListener("keydown", onKey);
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => { const n = document.getElementById(s.id); if (n) spy.observe(n); });
    return () => { removeEventListener("keydown", onKey); spy.disconnect(); };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <a href="#about" className="mr-auto flex items-center gap-2.5 font-mono text-sm font-medium">
          <span className="sr-only">{profile.name}, top of page</span>
          <span aria-hidden className="grid size-8 place-items-center rounded-md border border-live/40 bg-live/10 text-live">vs</span>
          <span aria-hidden className="hidden sm:inline lg:hidden xl:inline">vishal.sonwane</span>
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex font-mono text-[13px]">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={current === s.id ? "true" : undefined} className={`relative block rounded-md px-3 py-2 transition-colors hover:text-text ${current === s.id ? "text-text" : "text-soft"}`}>
                  {current === s.id && <motion.span layoutId="nav" className="absolute inset-0 -z-10 rounded-md border border-line bg-raise" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="text-live">{s.number}.</span> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={() => palette.current?.showModal()} aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" className="flex min-h-10 items-center gap-2 rounded-lg border border-line bg-card px-3 font-mono text-[13px] text-soft transition-colors hover:text-text">
          <Search />
          <span className="lg:hidden">Menu</span>
          <kbd className="hidden rounded border border-line bg-raise px-1.5 py-0.5 text-[11px] lg:block">{mac ? "⌘ K" : "Ctrl K"}</kbd>
        </button>
        <a href={profile.resume} download className="flex min-h-10 items-center gap-2 rounded-lg bg-live px-3 font-mono text-[13px] font-medium text-ink transition-opacity hover:opacity-90">
          <Download /> Resume.pdf
        </a>
      </div>
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-live to-cyan" />
      <CommandPalette ref={palette} />
    </header>
  );
}
