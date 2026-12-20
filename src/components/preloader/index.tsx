"use client";
import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
  useRef,
  useCallback,
} from "react";
import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

import Loader from "./loader";
import gsap from "gsap";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};
const INITIAL: PreloaderContextType = {
  isLoading: true,
  loadingPercent: 0,
  bypassLoading: () => {},
};
export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

type PreloaderProps = {
  children: ReactNode;
  disabled?: boolean;
};

export const usePreloader = () => {
  const context = useContext(preloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};
const LOADING_TIME = 2.5;
function Preloader({ children, disabled = false }: PreloaderProps) {
  const pathname = usePathname();
  // Skip the loading splash for the résumé route (and anywhere it's disabled).
  const skip = disabled || pathname?.startsWith("/resume");

  const [isLoading, setIsLoading] = useState(!skip);
  const [loadingPercent, setLoadingPercent] = useState(skip ? 100 : 0);
  const loadingTween = useRef<gsap.core.Tween | null>(null);

  // The splash exists only to mask desktop Chibi 3D scene loading. On mobile
  // (<= 768px), reduced-motion, or when 3D is disabled we never mount <Loader />
  // and never run the 2.5s tween so first paint is immediate and nothing can
  // overlap the header.
  const { disable3D, isMobile, reducedMotion, ready: perfReady } =
    usePerfProfile();
  const bypassed = skip || !perfReady || isMobile || reducedMotion || disable3D;
  const shouldShowLoader = isLoading && !bypassed;

  const bypassLoading = useCallback(() => {
    loadingTween.current?.progress(0.99).kill();
    loadingTween.current = null;
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!perfReady) return;
    if (skip || isMobile || reducedMotion || disable3D) {
      bypassLoading();
    }
  }, [perfReady, skip, isMobile, reducedMotion, disable3D, bypassLoading]);

  const loadingPercentRef = useRef<{ value: number }>({ value: 0 });
  useEffect(() => {
    if (bypassed || !isLoading) return;
    loadingTween.current = gsap.to(loadingPercentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "slow(0.7,0.7,false)",
      onUpdate: () => {
        setLoadingPercent(loadingPercentRef.current.value);
      },
      onComplete: () => {
        setIsLoading(false);
      },
    });
    return () => {
      loadingTween.current?.kill();
      loadingTween.current = null;
    };
  }, [bypassed, isLoading]);

  return (
    <preloaderContext.Provider
      value={{ isLoading: shouldShowLoader, bypassLoading, loadingPercent }}
    >
      <AnimatePresence mode="wait">
        {shouldShowLoader && <Loader />}
      </AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
