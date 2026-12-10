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
  variant,
  delay = 0,
  duration = 0.75,
}: BlurIntProps) => {
  const { reducedMotion, isMobile } = usePerfProfile();
  const defaultVariants = isMobile
    ? {
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { filter: "blur(8px)", opacity: 0, y: 8 },
        visible: { filter: "blur(0px)", opacity: 1, y: 0 },
      };

  const combinedVariants = reducedMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : variant || defaultVariants;

  return (
    <motion.div
      initial={reducedMotion ? false : "hidden"}
      animate="visible"
      transition={{
        duration: reducedMotion ? 0 : isMobile ? 0.6 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: SOFT_EASE,
      }}
      variants={combinedVariants}
      className={cn(className)}
    >
      {children}
    </motion.div>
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
  const { reducedMotion, isMobile } = usePerfProfile();
  const mainControls = useAnimation();
  const slideControls = useAnimation();

  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.1 });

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

  const effectiveDuration = duration ?? (isMobile ? 0.55 : 0.6);

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : isMobile ? 20 : 48 },
          visible: { opacity: 1, y: 0 },
        }}
        initial={reducedMotion ? "visible" : "hidden"}
        animate={mainControls}
        transition={{
          duration: reducedMotion ? 0 : effectiveDuration,
          delay: reducedMotion ? 0 : delay,
          ease: SOFT_EASE,
        }}
      >
        {children}
      </motion.div>

      {!isMobile && (
        <motion.div
          variants={{
            hidden: { left: 0 },
            visible: { left: "100%" },
          }}
          initial={reducedMotion ? "visible" : "hidden"}
          animate={slideControls}
          transition={{
            duration: reducedMotion ? 0 : effectiveDuration,
            ease: SOFT_EASE,
            delay: reducedMotion ? 0 : delay,
          }}
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: 0,
            right: 0,
            zIndex: 20,
            background: boxColor ? boxColor : "#ffffff00",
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
