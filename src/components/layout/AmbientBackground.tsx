"use client";

import React, { useEffect, useRef } from "react";

/**
 * Global Deep Navy (#051424) architectural background layer:
 * - Slowly drifting fine geometric grid
 * - Subtle deep teal/emerald atmospheric depth
 * - Zero-re-render pointer-tracking Cursor Spotlight
 */
export function AmbientBackground() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    // Skip on coarse/touch pointers
    if (window.matchMedia("(hover: none)").matches) return;

    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let rafId = 0;
    let active = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        active = false;
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (currentX < -500) {
        currentX = targetX;
        currentY = targetY;
      }
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleLeave = () => {
      el.style.opacity = "0";
    };

    const handleEnter = () => {
      el.style.opacity = "1";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAFAFA] dark:bg-[#09090B] transition-colors duration-300"
    >
      {/* Adaptive Architectural Base Depth (Zero Blue) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(16,185,129,0.09),transparent_65%),linear-gradient(180deg,#FAFAFA_0%,#F4F4F5_55%,#FAFAFA_100%)] dark:bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(16,185,129,0.085),transparent_65%),linear-gradient(180deg,#09090B_0%,#0B0B0E_55%,#070709_100%)]" />

      {/* Slowly Drifting Architectural Hairline Grid */}
      <div className="absolute inset-0 bg-drifting-grid animate-grid-drift opacity-80 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_35%,#000_55%,transparent_100%)]" />

      {/* Subtle Floating Emerald & Neutral Depth Orbs */}
      <div className="absolute -top-24 start-[14%] h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.065] blur-[135px] animate-orb-float" />
      <div className="absolute top-[44%] end-[10%] h-[360px] w-[360px] rounded-full bg-zinc-400/[0.08] dark:bg-white/[0.03] blur-[140px] animate-orb-float-alt" />
      <div className="absolute -bottom-32 start-[35%] h-[360px] w-[360px] rounded-full bg-[#10B981]/[0.06] dark:bg-[#10B981]/[0.045] blur-[130px] animate-orb-float-delayed" />

      {/* Interactive Emerald Cursor Spotlight */}
      <div
        ref={spotlightRef}
        className="cursor-spotlight fixed top-0 left-0 h-[480px] w-[480px] rounded-full transition-opacity duration-300"
        style={{ transform: "translate3d(-1000px, -1000px, 0)" }}
      />
    </div>
  );
}
