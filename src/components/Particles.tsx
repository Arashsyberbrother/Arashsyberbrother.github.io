"use client";

import React, { useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface ParticlesProps {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  refresh?: boolean;
  /** Device-pixel-ratio ceiling — caps fill cost on high-DPI / low-end screens. */
  maxDpr?: number;
}

type Circle = {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
};

export default function Particles({
  className = "",
  quantity = 30,
  staticity = 50,
  ease = 50,
  refresh = false,
  maxDpr = 2,
}: ParticlesProps) {
  const pathname = usePathname();
  const isBlogPost = pathname.startsWith("/blogs/") && pathname !== "/blogs";
  const { resolvedTheme } = useTheme();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const circles = useRef<Circle[]>([]);
  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastPointerAt = useRef<number>(0);
  const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const dprRef = useRef<number>(1);
  const inkRef = useRef<string>("255, 255, 255");
  const rafId = useRef<number>(0);

  useEffect(() => {
    inkRef.current =
      resolvedTheme === "light" ? "15, 23, 42" : "255, 255, 255";
  }, [resolvedTheme]);

  useEffect(() => {
    if (isBlogPost) return;
    dprRef.current = Math.min(window.devicePixelRatio || 1, maxDpr);
    inkRef.current =
      resolvedTheme === "light" ? "15, 23, 42" : "255, 255, 255";

    if (canvasRef.current) {
      context.current = canvasRef.current.getContext("2d");
    }

    const remapValue = (
      value: number,
      start1: number,
      end1: number,
      start2: number,
      end2: number
    ): number => {
      const remapped =
        ((value - start1) * (end2 - start2)) / (end1 - start1) + start2;
      return remapped > 0 ? remapped : 0;
    };

    const circleParams = (): Circle => {
      const x = Math.floor(Math.random() * canvasSize.current.w);
      const y = Math.floor(Math.random() * canvasSize.current.h);
      const size = Math.random() * 1.6 + 0.6;
      const targetAlpha = parseFloat(
        (resolvedTheme === "light"
          ? Math.random() * 0.42 + 0.16
          : Math.random() * 0.55 + 0.15
        ).toFixed(2)
      );
      const dx = (Math.random() - 0.5) * 0.28;
      const dy = (Math.random() - 0.5) * 0.28;
      const magnetism = 0.1 + Math.random() * 4;
      return {
        x,
        y,
        translateX: 0,
        translateY: 0,
        size,
        alpha: targetAlpha * 0.5,
        targetAlpha,
        dx,
        dy,
        magnetism,
      };
    };

    const drawCircle = (circle: Circle, update = false) => {
      const ctx = context.current;
      if (!ctx) return;
      const dpr = dprRef.current;
      const { x, y, translateX, translateY, size, alpha } = circle;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(translateX, translateY);
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(${inkRef.current}, ${alpha})`;
      ctx.fill();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!update) {
        circles.current.push(circle);
      }
    };

    const clearContext = () => {
      if (context.current) {
        context.current.clearRect(
          0,
          0,
          canvasSize.current.w,
          canvasSize.current.h
        );
      }
    };

    const resizeCanvas = () => {
      if (canvasContainerRef.current && canvasRef.current && context.current) {
        dprRef.current = Math.min(window.devicePixelRatio || 1, maxDpr);
        const dpr = dprRef.current;
        circles.current.length = 0;
        canvasSize.current.w = canvasContainerRef.current.offsetWidth;
        canvasSize.current.h = canvasContainerRef.current.offsetHeight;
        canvasRef.current.width = Math.max(1, Math.floor(canvasSize.current.w * dpr));
        canvasRef.current.height = Math.max(1, Math.floor(canvasSize.current.h * dpr));
        canvasRef.current.style.width = `${canvasSize.current.w}px`;
        canvasRef.current.style.height = `${canvasSize.current.h}px`;
        context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const drawParticles = () => {
      clearContext();
      for (let i = 0; i < quantity; i++) {
        drawCircle(circleParams());
      }
    };

    const initCanvas = () => {
      resizeCanvas();
      drawParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const { w, h } = canvasSize.current;
      const x = e.clientX - rect.left - w / 2;
      const y = e.clientY - rect.top - h / 2;
      if (x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2) {
        mouse.current.x = x;
        mouse.current.y = y;
        lastPointerAt.current = performance.now();
      }
    };

    const animate = (now: number) => {
      clearContext();

      // Gentle autonomous parallax drift on touch or idle screens
      if (now - lastPointerAt.current > 2000) {
        mouse.current.x = Math.sin(now * 0.00045) * 32;
        mouse.current.y = Math.cos(now * 0.00035) * 24;
      }

      for (let i = circles.current.length - 1; i >= 0; i--) {
        const circle = circles.current[i];
        const edge = [
          circle.x + circle.translateX - circle.size,
          canvasSize.current.w - circle.x - circle.translateX - circle.size,
          circle.y + circle.translateY - circle.size,
          canvasSize.current.h - circle.y - circle.translateY - circle.size,
        ];
        const closestEdge = Math.min(...edge);
        const remapClosestEdge = parseFloat(
          remapValue(closestEdge, 0, 20, 0, 1).toFixed(2)
        );
        if (remapClosestEdge > 1) {
          circle.alpha += 0.02;
          if (circle.alpha > circle.targetAlpha) {
            circle.alpha = circle.targetAlpha;
          }
        } else {
          circle.alpha = circle.targetAlpha * remapClosestEdge;
        }
        circle.x += circle.dx;
        circle.y += circle.dy;
        circle.translateX +=
          (mouse.current.x / (staticity / circle.magnetism) - circle.translateX) /
          ease;
        circle.translateY +=
          (mouse.current.y / (staticity / circle.magnetism) - circle.translateY) /
          ease;

        if (
          circle.x < -circle.size ||
          circle.x > canvasSize.current.w + circle.size ||
          circle.y < -circle.size ||
          circle.y > canvasSize.current.h + circle.size
        ) {
          circles.current.splice(i, 1);
          drawCircle(circleParams());
        } else {
          drawCircle(circle, true);
        }
      }
      rafId.current = window.requestAnimationFrame(animate);
    };

    initCanvas();
    rafId.current = window.requestAnimationFrame(animate);
    window.addEventListener("resize", initCanvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onVisibility = () => {
      cancelAnimationFrame(rafId.current);
      if (!document.hidden) {
        rafId.current = window.requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("resize", initCanvas);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isBlogPost, quantity, maxDpr, resolvedTheme, staticity, ease, refresh]);

  if (isBlogPost) return null;

  return (
    <div
      className={cn(
        className,
        "dark:bg-gradient-to-tl dark:from-black dark:via-zinc-600/20 dark:to-black"
      )}
      ref={canvasContainerRef}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
