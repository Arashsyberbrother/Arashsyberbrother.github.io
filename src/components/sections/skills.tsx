"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS, type Skill } from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";

const SOFT_EASE = [0.22, 1, 0.36, 1] as const;

const SkillsSection = () => {
  const { disable3D, ready, reducedMotion } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={
        showGrid
          ? "flex w-full min-h-fit md:min-h-screen flex-col justify-center py-14 md:py-24"
          : "w-full h-screen md:h-[150dvh] pointer-events-none"
      }
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc={showGrid ? "Tap any tool to inspect" : "(hint: press a key)"}
        className={showGrid ? "static mb-8 md:mb-14" : undefined}
      />

      {showGrid && (
        <div className="mx-auto w-full max-w-5xl px-4 mb-6 min-h-[3.5rem]">
          <AnimatePresence mode="wait">
            {selectedSkill && (
              <motion.div
                key={selectedSkill.name}
                initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.28, ease: SOFT_EASE }}
                style={{ borderColor: selectedSkill.color }}
                className="rounded-xl border bg-secondary/40 backdrop-blur-md px-4 py-3 text-center shadow-md"
              >
                <p className="font-display text-sm font-bold text-foreground">
                  {selectedSkill.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {selectedSkill.shortDescription}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <ul
        className={
          showGrid
            ? "mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
            : "sr-only"
        }
      >
        {Object.values(SKILLS).map((skill, idx) => {
          const isSelected = selectedSkill?.name === skill.name;
          return (
            <motion.li
              key={skill.name}
              initial={
                showGrid && !reducedMotion
                  ? { opacity: 0, y: 14, scale: 0.96 }
                  : false
              }
              whileInView={
                showGrid ? { opacity: 1, y: 0, scale: 1 } : undefined
              }
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.45,
                delay: Math.min((idx % 6) * 0.04, 0.24),
                ease: SOFT_EASE,
              }}
              whileTap={showGrid && !reducedMotion ? { scale: 0.95 } : undefined}
              onClick={
                showGrid
                  ? () =>
                      setSelectedSkill((prev) =>
                        prev?.name === skill.name ? null : skill
                      )
                  : undefined
              }
              style={{ "--skill": skill.color } as CSSProperties}
              className={cn(
                "pointer-events-auto cursor-pointer select-none",
                "group relative flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl p-4 sm:p-5",
                "border bg-secondary/20 backdrop-blur-sm",
                isSelected
                  ? "border-[var(--skill)] bg-secondary/45 shadow-[0_10px_30px_-10px_var(--skill)]"
                  : "border-border/60",
                "transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out",
                "hover:-translate-y-1 hover:border-[var(--skill)] hover:bg-secondary/40",
                "hover:shadow-[0_10px_40px_-12px_var(--skill)]"
              )}
            >
              <span
                aria-hidden
                style={{ background: "var(--skill)" }}
                className="pointer-events-none absolute -top-6 h-16 w-16 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-70"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={skill.icon}
                alt={skill.label}
                width={40}
                height={40}
                loading="lazy"
                className="relative size-8 sm:size-10 object-contain drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-110"
              />
              <span className="relative text-center text-xs font-medium text-foreground/85 transition-colors group-hover:text-foreground">
                {skill.label}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </SectionWrapper>
  );
};

export default SkillsSection;
