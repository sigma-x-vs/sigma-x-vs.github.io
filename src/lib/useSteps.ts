import { useCallback, useEffect, useState } from "react";
import { useStill } from "@/components/MotionPreference";

/** Counts from 0 to `total`, one step every `ms`, while `playing`. With reduced motion it is at the end at once. */
export function useSteps(total: number, ms: number, playing = true) {
  const still = useStill();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (still) { setStep(total); return; }
    if (!playing || step >= total) return;
    const t = setTimeout(() => setStep((s) => s + 1), ms);
    return () => clearTimeout(t);
  }, [step, total, ms, playing, still]);

  const finish = useCallback(() => setStep(total), [total]);
  const restart = useCallback(() => setStep(still ? total : 0), [still, total]);
  return { step, done: step >= total, finish, restart };
}
