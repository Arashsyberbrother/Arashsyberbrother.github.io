"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

// Pan speed (CSS px/sec). Higher value = faster scroll.
const PAN_SPEED = 120;

// A page only pans if it overflows the frame by at least this fraction of the
// frame height. Anything shorter (landscape/square screenshots) is shown
// "cover" instead, so any image looks right with no per-image config.
const MIN_SCROLL_OVERFLOW = 0.2;

// Neutral wallpaper when a card has no `bg` (or it fails to load), so adding a
// project with just a screenshot still looks intentional.
const FALLBACK_BG = "linear-gradient(135deg, #1e293b, #0f172a)";

/**
 * Card preview: a screenshot floating over a wallpaper. Tall landing pages pan
 * smoothly using GPU-composited translateY on hover (desktop) or while in view
 * on touch devices; normal screenshots are shown "cover", centered.
 */
const ScrollingPreview = ({
  src,
  alt,
  bg,
  isHovered = false,
}: {
  src: string;
  alt: string;
  bg?: string;
  isHovered?: boolean;
}) => {
  const { reducedMotion: reduceMotion, isMobile } = usePerfProfile();
  const viewportRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewportRef, { amount: 0.45 });
  const [scrollPx, setScrollPx] = useState(0);
  const [bgReady, setBgReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    const compute = () => {
      const vp = viewportRef.current;
      if (cancelled || !vp || !img.naturalWidth) return;
      const ratio = img.naturalHeight / img.naturalWidth;
      const displayedHeight = vp.clientWidth * ratio;
      const overflow = displayedHeight - vp.clientHeight;
      setScrollPx(overflow > vp.clientHeight * MIN_SCROLL_OVERFLOW ? overflow : 0);
    };
    img.onload = compute;
    img.src = src;
    if (img.complete) compute();
    window.addEventListener("resize", compute);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", compute);
    };
  }, [src]);

  useEffect(() => {
    if (!bg) {
      setBgReady(false);
      return;
    }
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => !cancelled && setBgReady(true);
    img.onerror = () => !cancelled && setBgReady(false);
    img.src = bg;
    return () => {
      cancelled = true;
    };
  }, [bg]);

  const scrolls = scrollPx > 0;
  const canAnimate = !reduceMotion && scrolls;
  const pan = Math.max(scrollPx / PAN_SPEED, 1.2);
  const shouldTouchPan = canAnimate && isMobile && isInView;

  return (
    <div
      className="pointer-events-none absolute inset-0"
      role="img"
      aria-label={alt}
    >
      {/* wallpaper background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#0f172a",
          backgroundImage: bgReady && bg ? `url("${bg}")` : FALLBACK_BG,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* floating screenshot panel */}
      <div
        ref={viewportRef}
        className="sp-shot"
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          top: 20,
          bottom: 0,
          overflow: "hidden",
          borderRadius: 10,
          boxShadow:
            "0 24px 50px -12px rgba(8,20,55,0.55), 0 8px 18px -8px rgba(8,20,55,0.45)",
          border: "1px solid rgba(255,255,255,0.18)",
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          className={
            scrolls
              ? "block w-full h-auto max-w-none select-none will-change-transform"
              : "block w-full h-full object-cover object-center select-none"
          }
          initial={{ y: 0 }}
          animate={
            shouldTouchPan
              ? { y: [0, -scrollPx, 0] }
              : canAnimate
                ? { y: isHovered ? -scrollPx : 0 }
                : { y: 0 }
          }
          transition={
            shouldTouchPan
              ? {
                  duration: Math.max(pan * 1.4, 3.6),
                  repeat: Infinity,
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                }
              : canAnimate
                ? {
                    duration: isHovered
                      ? pan
                      : Math.min(Math.max(pan * 0.35, 0.4), 0.75),
                    ease: isHovered ? "linear" : [0.25, 1, 0.5, 1],
                  }
                : { duration: 0 }
          }
        />
      </div>
    </div>
  );
};

export default ScrollingPreview;
