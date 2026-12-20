"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

const ScrollDownIcon = () => {
  const [show, setShow] = useState(true);
  const { reducedMotion } = usePerfProfile();
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => setShow(window.scrollY <= 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="w-fit min-h-[50px] p-1 border-2 rounded-full border-slate-600 dark:border-white/80 bg-background/40"
        >
          <motion.div
            data-testid="scroll-down-dot"
            initial={{ y: 0, opacity: 0.95 }}
            animate={
              reducedMotion
                ? { y: 0, opacity: 0.9 }
                : { y: [0, 22, 0], opacity: [0.95, 0.35, 0.95] }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.8,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }
            }
            className="w-3 h-3 rounded-full bg-slate-700 dark:bg-white"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollDownIcon;
