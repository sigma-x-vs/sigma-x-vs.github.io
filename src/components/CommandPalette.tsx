"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useState, type KeyboardEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { profile, sections } from "@/data/profile";
import { useMotionPreference } from "./MotionPreference";
import { Search } from "./icons";

type Command = { name: string; hint: string; words?: string; run: () => void | Promise<void>; stay?: boolean };

function goTo(id: string) {
  const target = document.getElementById(id);
  history.replaceState(null, "", `#${id}`);
  target?.scrollIntoView();
  target?.focus({ preventScroll: true });
}
const openTab = (href: string) => void window.open(href, "_blank", "noopener");
function download(href: string) {
  const a = Object.assign(document.createElement("a"), { href, download: "" });
  document.body.append(a);
  a.click();
  a.remove();
}

export function CommandPalette({ ref: dialog }: { ref: RefObject<HTMLDialogElement | null> }) {
  const { still, toggle } = useMotionPreference();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(0);
  const [message, setMessage] = useState("");

  const commands = useMemo<Command[]>(() => [
    ...sections.map((s) => ({ name: `Go to ${s.label}`, hint: s.number, words: "section jump", run: () => goTo(s.id) })),
    { name: "Try the Threeway demo", hint: "demo", words: "invoice project", run: () => goTo("demo") },
    {
      name: "Copy email address", hint: "copy", words: "contact mail", stay: true,
      run: () => navigator.clipboard.writeText(profile.email).then(() => setMessage("Email address copied"), () => setMessage(`Could not copy. The address is ${profile.email}`)),
    },
    { name: "Download resume", hint: "pdf", words: "cv", run: () => download(profile.resume) },
    { name: "Open GitHub", hint: "link", words: "code source", run: () => openTab(profile.github) },
    { name: "Open LinkedIn", hint: "link", words: "contact profile", run: () => openTab(profile.linkedin) },
    { name: still ? "Turn animations on" : "Turn animations off", hint: "view", words: "motion reduce", run: toggle },
  ], [still, toggle]);

  const found = commands.filter((c) => `${c.name} ${c.words ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()));
  const index = Math.min(picked, found.length - 1);

  useEffect(() => { document.getElementById(`command-${index}`)?.scrollIntoView({ block: "nearest" }); }, [index]);

  const run = (c?: Command) => {
    if (!c) return;
    // Closing first gives the focus back, so a jump can then move it.
    if (!c.stay) { dialog.current?.close(); }
    void c.run();
  };
  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && found.length) { e.preventDefault(); setPicked((index + step + found.length) % found.length); }
    if (e.key === "Enter") { e.preventDefault(); run(found[index]); }
  };

  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  // Rendered in the body: the blurred header would otherwise become its frame.
  return createPortal(
    <dialog
      ref={dialog}
      aria-label="Command palette"
      onClose={() => { setQuery(""); setPicked(0); setMessage(""); }}
      onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] bg-transparent text-text backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div
        className="animate-pop overflow-hidden rounded-xl border border-line bg-card shadow-2xl shadow-black"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 text-soft">
          <Search />
          <input
            autoFocus
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-controls="commands"
            aria-activedescendant={found.length ? `command-${index}` : undefined}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPicked(0); setMessage(""); }}
            onKeyDown={onKey}
            placeholder="Type a command"
            className="h-14 w-full bg-transparent text-base text-text outline-none placeholder:text-soft"
          />
          <button type="button" onClick={() => dialog.current?.close()} className="rounded border border-line bg-raise px-2 py-1 font-mono text-[11px] hover:text-text">Esc</button>
        </div>
        <ul id="commands" role="listbox" aria-label="Commands" className="max-h-[min(24rem,55vh)] overflow-y-auto p-2 [scrollbar-width:thin]">
          {found.map((c, i) => (
            <li
              key={c.name}
              id={`command-${i}`}
              role="option"
              aria-selected={i === index}
              onPointerMove={() => setPicked(i)}
              onClick={() => run(c)}
              className={`relative flex min-h-11 cursor-pointer items-center justify-between rounded-lg px-3 ${i === index ? "text-text" : "text-soft"}`}
            >
              {i === index && <motion.span layoutId="command" className="absolute inset-0 rounded-lg border-l-2 border-live bg-raise" transition={{ type: "spring", stiffness: 700, damping: 45 }} />}
              <span className="relative">{c.name}</span>
              <span className="relative font-mono text-xs text-soft">{c.hint}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p className="px-5 pb-6 pt-2 text-soft">No command matches. Try “projects” or “resume”.</p>}
        <p aria-live="polite" className="flex min-h-10 items-center border-t border-line px-4 font-mono text-xs text-soft">
          {message ? <span className="text-live">{message}</span> : "↑ ↓ to move, Enter to run"}
        </p>
      </div>
    </dialog>,
    document.body,
  );
}
