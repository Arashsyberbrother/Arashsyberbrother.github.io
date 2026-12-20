"use client";

import { motion, useAnimation, useInView } from "motion/react";

import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { ReactNode, useEffect, useRef } from "react";

const SOFT_EASE = [0.22, 1, 0.36, 1] as const;

interface BlurIntProps {
  children: ReactNode;
  className?: string;
  variant?: {
    hidden: { filter?: string; opacity: number; y?: number };
    visible: { filter?: string; opacity: number; y?: number };
  };
  delay?: number;
  duration?: number;
}

export const BlurIn = ({
  children,
  className,
  delay = 0,
  duration = 0.65,
}: BlurIntProps) => {
  const { reducedMotion } = usePerfProfile();

  return (
    <div
      style={
        reducedMotion
          ? { opacity: 1, filter: "none" }
          : {
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              filter: "none",
            }
      }
      className={cn(!reducedMotion && "hero-soft-rise", className)}
    >
      {children}
    </div>
  );
};

interface BoxRevealProps {
  children: React.JSX.Element;
  width?: "fit-content" | "100%";
  boxColor?: string;
  duration?: number;
  delay?: number;
  once?: boolean;
}

export const BoxReveal = ({
  children,
  width = "fit-content",
  boxColor,
  duration,
  delay = 0,
  once = true,
}: BoxRevealProps) => {
  const { reducedMotion } = usePerfProfile();
  const mainControls = useAnimation();
  const slideControls = useAnimation();

  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.05 });

  useEffect(() => {
    if (reducedMotion) {
      slideControls.stop();
      mainControls.stop();
      slideControls.set("visible");
      mainControls.set("visible");
    } else if (isInView) {
      slideControls.start("visible");
      mainControls.start("visible");
    }
  }, [isInView, mainControls, slideControls, reducedMotion]);

  const effectiveDuration = duration ?? 0.55;

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 18 },
          visible: { opacity: 1, y: 0 },
        }}
        initial={false}
        animate={mainControls}
        transition={{
          duration: reducedMotion ? 0 : effectiveDuration,
          delay: reducedMotion ? 0 : delay,
          ease: SOFT_EASE,
        }}
      >
        {children}
      </motion.div>

      {boxColor && !reducedMotion && (
        <motion.div
          variants={{
            hidden: { left: 0 },
            visible: { left: "100%" },
          }}
          initial="hidden"
          animate={slideControls}
          transition={{
            duration: effectiveDuration,
            ease: SOFT_EASE,
            delay,
          }}
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: 0,
            right: 0,
            zIndex: 20,
            background: boxColor,
          }}
        />
      )}
    </div>
  );
};

interface RevealAnimationProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export default function RevealAnimation({
  children,
  delay = 0,
  duration = 0.55,
  className,
}: RevealAnimationProps) {
  const { reducedMotion } = usePerfProfile();
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={reducedMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: SOFT_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
