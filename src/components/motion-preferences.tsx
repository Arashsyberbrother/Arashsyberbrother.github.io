"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export default function MotionPreferences({ children }: { children: React.ReactNode }) {
  const { reducedMotion, motionEnabled, ready } = usePerfProfile();

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.motion = reducedMotion ? "off" : "on";
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [ready, reducedMotion]);

  const configReducedMotion = reducedMotion
    ? "always"
    : motionEnabled
      ? "never"
      : "user";

  return (
    <MotionConfig
      reducedMotion={configReducedMotion}
      transition={{ ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
