"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

function DesktopSectionInner({
  containerRef,
  reducedMotion,
  children,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  reducedMotion: boolean;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.88, 1, 1, 0.88]);

  return (
    <motion.div
      style={{
        opacity: reducedMotion ? 1 : opacity,
        scale: reducedMotion ? 1 : scale,
      }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}

const SectionWrapper = ({
  id,
  className,
  children,
  ...props
}: SectionWrapperProps) => {
  const { reducedMotion, isMobile } = usePerfProfile();
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative", className)}
      {...props}
    >
      {isMobile ? (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      ) : (
        <DesktopSectionInner
          containerRef={containerRef}
          reducedMotion={reducedMotion}
        >
          {children}
        </DesktopSectionInner>
      )}
    </section>
  );
};

export default SectionWrapper;
