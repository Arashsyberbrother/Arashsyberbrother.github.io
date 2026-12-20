"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import GithubShowcaseSection from "@/components/sections/github-showcase";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <SmoothScroll>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-slate-100 dark:bg-background pointer-events-none"
      />
      <AnimatedBackground />
      <main className={cn("relative z-[2] bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <GithubShowcaseSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
