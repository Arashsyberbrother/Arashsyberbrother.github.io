"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface HeaderProps {
  loader?: boolean;
  // server-rendered slot; client header can't fetch it itself without a mount-time shift
  githubStars?: React.ReactNode;
}

const Header = ({ loader, githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const isHome = usePathname() === "/";
  const { isMobile, reducedMotion } = usePerfProfile();
  const shouldSlideIn = Boolean(loader) && !isMobile && !reducedMotion;

  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000] max-w-full"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .8)" : "transparent",
        // backgroundImage:
        //   "linear-gradient(0deg, rgba(0, 0, 0, 0), rgb(0, 0, 0))",
      }}
      initial={shouldSlideIn ? { y: -80 } : false}
      animate={{
        y: 0,
      }}
      transition={
        shouldSlideIn
          ? {
              delay: 3.5,
              duration: 0.8,
            }
          : { duration: 0 }
      }
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between w-full gap-2")}>
        <Link href="/" className="flex items-center shrink-0 min-w-0">
          <Button variant={"link"} className="text-sm sm:text-base px-1 sm:px-3 font-display tracking-tight">
            {config.siteName}
          </Button>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <FunnyThemeToggle className="w-6 h-6 hidden md:flex" />
          {isHome && process.env.NEXT_PUBLIC_WS_URL && (
            <div className="hidden sm:flex items-center">
              <GameTrigger className="mr-3" />
              <OnlineUsers />
            </div>
          )}
          {githubStars}
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "m-0 p-0 h-6 bg-transparent flex items-center justify-center shrink-0"
            )}
          >
            <div className="relative hidden md:flex items-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ""
                }`}
            ></div>
          </Button>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
