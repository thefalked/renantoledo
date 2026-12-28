import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";

type FpsGovernorProps = {
  dprMax: number;
};

/**
 * Soft DPR governor. Avoids thrashing on the first seconds of scroll.
 * Pauses rendering only when the tab is hidden.
 */
export function FpsGovernor({ dprMax }: FpsGovernorProps) {
  const setDpr = useThree((state) => state.setDpr);
  const set = useThree((state) => state.set);
  const regress = useThree((state) => state.performance.regress);
  const level = useRef(1);
  const samples = useRef<number[]>([]);
  const coolDown = useRef(4);
  const warmedUp = useRef(false);
  const bootFrames = useRef(0);

  useEffect(() => {
    setDpr(dprMax);
    const syncLoop = () => {
      set({ frameloop: document.hidden ? "never" : "always" });
    };
    syncLoop();
    document.addEventListener("visibilitychange", syncLoop);
    return () => document.removeEventListener("visibilitychange", syncLoop);
  }, [dprMax, set, setDpr]);

  useFrame((_, delta) => {
    if (document.hidden) {
      return;
    }

    if (delta > 0.1) {
      samples.current.length = 0;
      return;
    }

    bootFrames.current += 1;
    if (!warmedUp.current) {
      if (bootFrames.current < 90) {
        return;
      }
      warmedUp.current = true;
      level.current = 1;
      coolDown.current = 3;
      return;
    }

    samples.current.push(delta);
    if (samples.current.length < 45) {
      return;
    }

    const avg = samples.current.reduce((sum, value) => sum + value, 0) / samples.current.length;
    samples.current.length = 0;
    coolDown.current = Math.max(0, coolDown.current - 1);
    if (coolDown.current > 0) {
      return;
    }

    if (avg > 0.024 && level.current > 0.6) {
      level.current = Math.max(0.6, level.current - 0.1);
      setDpr(Math.max(1, dprMax * level.current));
      regress();
      coolDown.current = 4;
      return;
    }

    if (avg < 0.012 && level.current < 1) {
      level.current = Math.min(1, level.current + 0.05);
      setDpr(Math.min(dprMax, dprMax * level.current));
      coolDown.current = 5;
    }
  });

  return null;
}
