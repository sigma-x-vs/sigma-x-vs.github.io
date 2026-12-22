"use client";

import { profile } from "@/data/profile";
import { useSteps } from "@/lib/useSteps";
import { Metrics } from "./Metrics";
import { ProfileTerminal } from "./ProfileTerminal";
import { Down } from "./icons";

/** Cuts text into pieces the way a language model sends it: short words whole, long words in parts. */
const cut = (text: string) => text.split(/(?<= )/).flatMap((w) => (w.trim().length > 7 ? [w.slice(0, 5), w.slice(5)] : [w]));
const roleTokens = cut(profile.role), lineTokens = cut(profile.tagline);
const total = roleTokens.length + lineTokens.length;

function Tokens({ tokens, shown, end }: { tokens: string[]; shown: number; end: boolean }) {
  return tokens.map((t, i) => (
    <span key={i} className={`relative ${i < shown ? "" : "await opacity-0"}`}>
      {t}
      {i < shown && <span aria-hidden className="absolute inset-x-0 inset-y-[0.12em] animate-token rounded-sm bg-live/45" />}
      {(i === shown - 1 && (shown < tokens.length || end)) && <span aria-hidden className="absolute left-full top-[0.14em] ml-[0.1em] h-[1em] w-[0.5em] animate-blink bg-live" />}
    </span>
  ));
}

export function Hero() {
  const { step, done, finish } = useSteps(total, 55);
  return (
    <section id="about" tabIndex={-1} aria-label="About" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
        <div>
          {profile.status && (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-live/30 bg-live/10 px-3.5 py-1.5 font-mono text-xs text-live">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 animate-ping-slow rounded-full bg-live" />
                <span className="relative size-2 rounded-full bg-live" />
              </span>
              {profile.status}
            </p>
          )}
          <h1 className="mt-6 text-[clamp(2.6rem,7.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {profile.name}
            <span className="block text-live"><Tokens tokens={roleTokens} shown={step} end={false} /></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft sm:text-xl sm:leading-relaxed">
            <Tokens tokens={lineTokens} shown={step - roleTokens.length} end />
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-text px-5 font-medium text-ink transition-transform hover:-translate-y-0.5">See projects <Down /></a>
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-12 items-center rounded-lg border border-line bg-card px-5 font-medium transition-transform hover:-translate-y-0.5">Email me</a>
            <button type="button" onClick={finish} tabIndex={done ? -1 : 0} aria-hidden={done} className={`min-h-12 px-2 font-mono text-sm text-soft transition-opacity hover:text-text ${done ? "pointer-events-none opacity-0" : ""}`}>
              Skip typing
            </button>
          </div>
        </div>
        <ProfileTerminal />
      </div>
      <div className="mt-16"><Metrics /></div>
    </section>
  );
}
