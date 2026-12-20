"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { FileText, ArrowDownRight } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub } from "react-icons/si";
import { FolderGit2 } from "lucide-react";
import { config } from "@/data/config";
import { usePerfProfile } from "@/hooks/use-perf-profile";

import SectionWrapper from "../ui/section-wrapper";

function HeroKineticBackdrop({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-testid="hero-kinetic-backdrop"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient GPU-composited gradient orbs (soft radial gradients, zero CSS blur filter) */}
      <motion.div
        className="absolute -top-20 right-[-18%] h-72 w-72 sm:h-96 sm:w-96 rounded-full opacity-70 dark:opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.24) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, -18, 8, 0],
                y: [0, 16, -10, 0],
                scale: [1, 1.07, 0.96, 1],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 12, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute bottom-10 -left-20 h-64 w-64 sm:h-80 sm:w-80 rounded-full opacity-65 dark:opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(59, 130, 246, 0.07) 48%, transparent 72%)",
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 20, -10, 0],
                y: [0, -16, 10, 0],
                scale: [1, 0.95, 1.08, 1],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
      />

      {/* Orbital rings stage (GPU transform + opacity only) */}
      <div className="absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 md:left-[74%] md:top-1/2 h-[280px] w-[280px] sm:h-[420px] sm:w-[420px]">
        <motion.div
          data-testid="hero-orbital-ring"
          className="absolute inset-0 rounded-full border border-sky-600/20 dark:border-sky-400/20"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: "linear" }
          }
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-sky-500/75 dark:bg-sky-400/80 shadow-[0_0_12px_rgba(56,189,248,0.65)]" />
        </motion.div>

        <motion.div
          className="absolute inset-8 rounded-full border border-dashed border-indigo-600/20 dark:border-indigo-400/20"
          animate={reducedMotion ? undefined : { rotate: -360 }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 18, repeat: Infinity, ease: "linear" }
          }
        >
          <span className="absolute bottom-1.5 left-6 h-2.5 w-2.5 rounded-full bg-indigo-500/75 dark:bg-indigo-300/80 shadow-[0_0_10px_rgba(129,140,248,0.65)]" />
        </motion.div>

        <motion.div
          className="absolute inset-16 rounded-full border border-slate-500/15 dark:border-slate-300/15"
          animate={
            reducedMotion
              ? undefined
              : { scale: [0.96, 1.04, 0.96], opacity: [0.45, 0.8, 0.45] }
          }
          transition={
            reducedMotion
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </div>
    </div>
  );
}

const HeroSection = () => {
  const { reducedMotion } = usePerfProfile();

  // Deterministic entrance timing across SSR and CSR
  const baseDelay = 0.02;

  return (
    <SectionWrapper
      id="hero"
      className={cn("relative w-full min-h-[100dvh] md:h-screen overflow-hidden")}
    >
      <HeroKineticBackdrop reducedMotion={reducedMotion} />

      <div className="relative z-[2] grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start text-center md:text-left",
            "px-5 pt-20 pb-16 sm:px-8 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="relative flex flex-col items-center md:items-start w-full max-w-xl">
            {/* Subtle contrast scrim so typography stays crisp over moving orbs & 3D */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9)_0%,transparent_75%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(2,8,23,0.75)_0%,transparent_75%)]"
            />
            <div className="w-full">
              <BlurIn delay={baseDelay}>
                <p
                  className={cn(
                    "md:self-start mt-2 font-medium text-sm sm:text-lg md:text-xl text-slate-600 dark:text-zinc-300",
                    "cursor-default"
                  )}
                >
                  Hi, welcome to
                </p>
              </BlurIn>

              <BlurIn delay={baseDelay + 0.1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "md:-ml-[4px] mt-1 leading-none text-slate-900 dark:text-slate-50 text-center md:text-left",
                        "font-bold text-[clamp(2.2rem,10vw,3.5rem)] md:text-6xl lg:text-7xl whitespace-nowrap",
                        "cursor-default font-display"
                      )}
                    >
                      {config.siteName}
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    @Arashsyberbrother · open DevTools for a secret
                  </TooltipContent>
                </Tooltip>
              </BlurIn>

              <BlurIn delay={baseDelay + 0.2}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-sm sm:text-base md:text-lg text-slate-600 dark:text-zinc-300",
                    "cursor-default max-w-xl leading-relaxed"
                  )}
                >
                  {config.author} · {config.tagline}
                </p>
              </BlurIn>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-full sm:w-fit items-center md:items-start">
              <Link href="#github" className="w-full sm:w-auto">
                <BoxReveal delay={baseDelay + 0.3} width="100%">
                  <Button className="flex items-center justify-center gap-2 w-full bg-slate-900 text-slate-50 hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-950 dark:hover:bg-slate-200 shadow-sm">
                    <SiGithub size={20} />
                    <span>Explore GitHub Showcase</span>
                    <ArrowDownRight size={18} />
                  </Button>
                </BoxReveal>
              </Link>
              <BlurIn delay={baseDelay + 0.4} className="w-full">
                <div className="flex flex-wrap justify-center md:justify-start gap-2.5 w-full">
                  <Link href="#contact">
                    <Button
                      variant={"outline"}
                      className="overflow-hidden bg-background/90 border-slate-300 text-slate-900 hover:bg-slate-200/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800/80"
                    >
                      Contact Me
                    </Button>
                  </Link>
                  <div className="flex items-center gap-2">
                    <Link
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="cursor-can-hover"
                    >
                      <Button
                        variant={"outline"}
                        aria-label="GitHub Profile"
                        className="bg-background/90 border-slate-300 text-slate-900 hover:bg-slate-200/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800/80"
                      >
                        <SiGithub size={20} />
                      </Button>
                    </Link>
                    <Link
                      href={`${config.social.github}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repositories"
                      className="cursor-can-hover"
                    >
                      <Button
                        variant={"outline"}
                        aria-label="GitHub Repositories"
                        className="bg-background/90 border-slate-300 text-slate-900 hover:bg-slate-200/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800/80"
                      >
                        <FolderGit2 size={20} />
                      </Button>
                    </Link>
                    <Link href="/resume" aria-label="View CV">
                      <Button
                        variant={"outline"}
                        aria-label="View CV"
                        className="bg-background/90 border-slate-300 text-slate-900 hover:bg-slate-200/70 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800/80"
                      >
                        <FileText size={20} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </BlurIn>
            </div>
          </div>
        </div>
        <div className="hidden md:grid col-span-1"></div>
      </div>
      <div className="absolute bottom-6 md:bottom-10 left-[50%] translate-x-[-50%] z-[3]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
