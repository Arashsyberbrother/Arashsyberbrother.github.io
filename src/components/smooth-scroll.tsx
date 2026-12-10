"use client";

import React, { useEffect } from "react";
import { ReactLenis, useLenis } from "@/lib/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePerfProfile } from "@/hooks/use-perf-profile";

gsap.registerPlugin(ScrollTrigger);

interface LenisProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

function DesktopSmoothScroll({
  children,
  isInsideModal,
  reducedMotion,
}: {
  children: React.ReactNode;
  isInsideModal: boolean;
  reducedMotion: boolean;
}) {
  const lenis = useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    if (!lenis) return;
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(raf);
  }, [lenis]);

  return (
    <ReactLenis
      root
      autoRaf={false}
      options={{
        duration: reducedMotion ? 0 : 1.6,
        smoothWheel: !reducedMotion,
        prevent: (node) => {
          if (isInsideModal) return true;
          return node.classList.contains("modall");
        },
      }}
    >
      {children}
    </ReactLenis>
  );
}

function SmoothScroll({ children, isInsideModal = false }: LenisProps) {
  const { reducedMotion, isMobile } = usePerfProfile();

  // Keep native inertial touch scrolling on mobile for maximum smoothness
  if (isMobile) {
    return <>{children}</>;
  }

  return (
    <DesktopSmoothScroll
      isInsideModal={isInsideModal}
      reducedMotion={reducedMotion}
    >
      {children}
    </DesktopSmoothScroll>
  );
}

export default SmoothScroll;
