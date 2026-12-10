import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { FileText, ArrowDownRight } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub } from "react-icons/si";
import { FolderGit2 } from "lucide-react";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) => (animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>);

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="hero"
      className={cn("relative w-full min-h-[100dvh] md:h-screen")}
    >
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-center items-center md:items-start text-center md:text-left",
            "px-5 pt-24 pb-20 sm:px-8 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col items-center md:items-start w-full max-w-xl">
            <div className="w-full">
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-2 font-medium text-sm sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400",
                    "cursor-default bg-clip-text"
                  )}
                >
                  Hi, welcome to
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "md:-ml-[4px] mt-1 leading-none text-transparent text-slate-800 text-center md:text-left",
                        "font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl break-words",
                        "cursor-default text-edge-outline font-display"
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
              </Blur>

              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-sm sm:text-base md:text-lg text-slate-500 dark:text-zinc-400",
                    "cursor-default bg-clip-text max-w-xl leading-relaxed"
                  )}
                >
                  {config.author} · {config.tagline}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-full sm:w-fit items-center md:items-start">
              <Link href="#github" className="w-full sm:w-auto">
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center justify-center gap-2 w-full">
                    <SiGithub size={20} />
                    <span>Explore GitHub Showcase</span>
                    <ArrowDownRight size={18} />
                  </Button>
                </Box>
              </Link>
              <div className="flex flex-wrap justify-center md:justify-start gap-2.5 w-full">
                <Link href="#contact">
                  <Button variant={"outline"} className="overflow-hidden">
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
                    <Button variant={"outline"} aria-label="GitHub Profile">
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
                    <Button variant={"outline"} aria-label="GitHub Repositories">
                      <FolderGit2 size={20} />
                    </Button>
                  </Link>
                  <Link href="/resume" aria-label="View CV">
                    <Button variant={"outline"} aria-label="View CV">
                      <FileText size={20} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden md:grid col-span-1"></div>
      </div>
      <div className="absolute bottom-6 md:bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
