"use client";

import { MotionConfig } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

const KEY = "motion";
const listeners = new Set<() => void>();
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(fn: () => void) {
  const media = matchMedia(QUERY);
  listeners.add(fn);
  media.addEventListener("change", fn);
  return () => { listeners.delete(fn); media.removeEventListener("change", fn); };
}
function read() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch { /* storage may be blocked */ }
  return saved ? saved === "off" : matchMedia(QUERY).matches;
}
function save(still: boolean) {
  try { localStorage.setItem(KEY, still ? "off" : "on"); } catch { /* storage may be blocked */ }
  listeners.forEach((fn) => fn());
}

const Context = createContext({ still: false, toggle: () => {} });
export const useMotionPreference = () => useContext(Context);
/** True when nothing should move. */
export const useStill = () => useContext(Context).still;

export function MotionPreference({ children }: { children: ReactNode }) {
  const still = useSyncExternalStore(subscribe, read, () => false);
  useEffect(() => { document.documentElement.toggleAttribute("data-still", still); }, [still]);
  const value = useMemo(() => ({ still, toggle: () => save(!still) }), [still]);
  // Read directly: `still` is only right after the first render, when the opening animations have already started.
  const reduce = typeof window !== "undefined" && read();
  return (
    <Context value={value}>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>{children}</MotionConfig>
    </Context>
  );
}
