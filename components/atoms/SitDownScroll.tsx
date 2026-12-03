"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-driven "taking a seat" animation (frames from a Google Flow clip).
 * Frames: /public/sit-cutout/portfolio-sit-frames/sit-cutout-v2/cut2/sit_001.webp ... sit_060.webp (720x1280).
 *
 * Desktop: the hero is pinned (see Hero.tsx, data-sit-track) and scroll
 * progress through that pinned stretch picks the frame.
 * Mobile: the image scrubs while it moves up through the screen.
 * Scrolling back up plays it in reverse. Reduced motion shows the seated pose.
 */

const FRAME_COUNT = 60;
const framePath = (i: number) =>
  `/sit-cutout/portfolio-sit-frames/sit-cutout-v2/cut2/sit_${String(i + 1).padStart(3, "0")}.webp`;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function SitDownScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const track = canvas.closest<HTMLElement>("[data-sit-track]");
    const pin = canvas.closest<HTMLElement>("[data-sit-pin]");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const images: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(i);
      images.push(img);
    }

    const progress = () => {
      if (reduceMotion) return 1;
      const vh = window.innerHeight;

      // Desktop: pinned hero. Progress = how far through the pinned stretch we are.
      if (track && pin) {
        const pinnedDistance = track.offsetHeight - pin.offsetHeight;
        if (pinnedDistance > 50) {
          // While pinned, the pin slides down inside the track from 0 to pinnedDistance.
          const travelled =
            pin.getBoundingClientRect().top -
            track.getBoundingClientRect().top;
          return clamp(travelled / pinnedDistance);
        }
      }

      // Mobile: scrub while the image rises from 85% to 30% of the screen.
      const rect = canvas.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.3 - rect.height * 0.5;
      return clamp((start - rect.top) / (start - end));
    };

    let current = -1;
    const draw = (index: number) => {
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      current = index;
    };

    const target = () => Math.round(progress() * (FRAME_COUNT - 1));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const t = target();
        if (t !== current) draw(t);
        ticking = false;
      });
    };

    images.forEach((img, i) => {
      img.onload = () => {
        if (i === target() || current === -1) draw(target());
      };
    });

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Maynard Cortez in a black suit taking a seat"
      className="h-[68vh] w-auto max-w-full lg:h-[calc(100svh-23rem)] lg:min-h-[400px]"
      style={{ aspectRatio: "720 / 1280" }}
    />
  );
}
