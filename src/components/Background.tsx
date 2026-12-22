"use client";

import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { useStill } from "./MotionPreference";

/** Dot grid with a soft light that follows the cursor and turns the dots under it green. */
export function Background() {
  const still = useStill();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 110, damping: 22 }), sy = useSpring(y, { stiffness: 110, damping: 22 });
  // The green dots move the opposite way inside the light, so they stay on the grid.
  const ix = useTransform(sx, (v) => -v), iy = useTransform(sy, (v) => -v);

  useEffect(() => {
    sx.jump(innerWidth * 0.7); sy.jump(260);
    x.set(innerWidth * 0.7); y.set(260);
    if (still) return;
    // Until a mouse moves, and always on a phone, the light wanders on its own.
    const w = innerWidth, h = innerHeight, slow = { duration: 26, repeat: Infinity, ease: "easeInOut" } as const;
    const wander = [animate(x, [w * 0.7, w * 0.25, w * 0.5, w * 0.85, w * 0.7], slow), animate(y, [260, h * 0.45, h * 0.8, h * 0.5, 260], slow)];
    const stop = () => wander.forEach((a) => a.stop());
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { stop(); x.set(e.clientX); y.set(e.clientY); } };
    addEventListener("pointermove", move, { passive: true });
    return () => { stop(); removeEventListener("pointermove", move); };
  }, [still, x, y, sx, sy]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="dots absolute inset-0" />
      <motion.div
        style={{ x: sx, y: sy }}
        className="absolute -left-80 -top-80 size-[40rem] overflow-hidden rounded-full [mask-image:radial-gradient(closest-side,#000,transparent)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,#10b981,#38bdf8_60%,transparent)] opacity-[0.13]" />
        <motion.div style={{ x: ix, y: iy }} className="dots-live absolute left-80 top-80 h-screen w-screen opacity-70" />
      </motion.div>
    </div>
  );
}
