"use client";

import React, { useEffect, useRef } from "react";

/**
 * Scroll-driven cosmic cloud-vortex stage using a single passive scroll listener +
 * on-demand requestAnimationFrame updating GPU-only transforms.
 * Adapts rotation angles and bleed margins for portrait mobile vs widescreen desktop
 * so corners never clip and scrolling stays smooth across phones and PCs.
 */
export default function VortexExperience({ children }) {
  const stageRef = useRef(null);
  const outerRef = useRef(null);
  const midRef = useRef(null);
  const coreRef = useRef(null);
  const mistLeftRef = useRef(null);
  const mistRightRef = useRef(null);
  const scrimRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;

    let rafId = null;
    let stageTop = 0;
    let stageTravel = 1;
    let isMobile = window.innerWidth < 768;
    let lastClamped = -1;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      stageTravel = Math.max(stage.offsetHeight - window.innerHeight, 1);
      isMobile = window.innerWidth < 768;
    };

    const applyProgress = () => {
      rafId = null;

      const heroEl = document.getElementById("hero-stage-inner");

      if (reducedMotion) {
        if (outerRef.current) outerRef.current.style.transform = "scale(1.03)";
        if (midRef.current) {
          midRef.current.style.transform = "scale(1)";
          midRef.current.style.opacity = "0.35";
        }
        if (coreRef.current) {
          coreRef.current.style.transform = "scale(1)";
          coreRef.current.style.opacity = "0.35";
        }
        if (mistLeftRef.current) mistLeftRef.current.style.transform = "translate3d(0,0,0)";
        if (mistRightRef.current) mistRightRef.current.style.transform = "translate3d(0,0,0)";
        if (scrimRef.current) scrimRef.current.style.opacity = "0.35";
        if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
        if (heroEl) {
          heroEl.style.opacity = "1";
          heroEl.style.transform = "translate3d(0,0,0)";
        }
        return;
      }

      const raw = (window.scrollY - stageTop) / stageTravel;
      const p = Math.min(Math.max(raw, 0), 1);

      // Avoid redundant DOM writes if already clamped at 0 or 1
      if (p === lastClamped && (p === 0 || p === 1)) {
        return;
      }
      lastClamped = p;

      // Coordinated Hero exit transition as visitor enters the vortex
      if (heroEl) {
        const heroFade = Math.min(Math.max((p - 0.05) / 0.45, 0), 1);
        heroEl.style.opacity = (1 - heroFade * 0.85).toFixed(3);
        heroEl.style.transform = `translate3d(0, ${(-heroFade * 24).toFixed(1)}px, 0)`;
      }

      // Layer 1: Distant outer cloud environment (gentler angle on portrait mobile to prevent corner clipping)
      if (outerRef.current) {
        const scale = (isMobile ? 1.08 : 1.04) + p * (isMobile ? 0.34 : 0.44);
        const rotate = p * (isMobile ? 18 : 34);
        const ty = -p * 5;
        outerRef.current.style.transform = `translate3d(0, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
      }

      // Layer 2: Mid-depth counter-rotating vortex funnel
      if (midRef.current) {
        const scale = 0.98 + p * (isMobile ? 0.72 : 0.92);
        const rotate = -p * (isMobile ? 26 : 48);
        const opacity = 0.42 + Math.sin(p * Math.PI) * 0.40;
        midRef.current.style.transform = `scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
        midRef.current.style.opacity = opacity.toFixed(3);
      }

      // Layer 3: Luminous core perspective shift
      if (coreRef.current) {
        const scale = 0.88 + p * (isMobile ? 0.95 : 1.22);
        const tx = -p * 3;
        const ty = -p * 3;
        const opacity = 0.34 + Math.sin(p * Math.PI * 0.9) * 0.44;
        coreRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(3)})`;
        coreRef.current.style.opacity = opacity.toFixed(3);
      }

      // Layer 4: Foreground mist wings (desktop/tablet outward parallax)
      if (!isMobile) {
        if (mistLeftRef.current) {
          const tx = -p * 18;
          const ty = -p * 7;
          const scale = 1.0 + p * 1.05;
          mistLeftRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(3)})`;
          mistLeftRef.current.style.opacity = (0.35 + (1 - p) * 0.25).toFixed(3);
        }
        if (mistRightRef.current) {
          const tx = p * 18;
          const ty = -p * 7;
          const scale = 1.0 + p * 1.05;
          mistRightRef.current.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(3)})`;
          mistRightRef.current.style.opacity = (0.35 + (1 - p) * 0.25).toFixed(3);
        }
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = (0.20 + p * 0.36).toFixed(3);
      }

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    };

    const onResize = () => {
      lastClamped = -1;
      measure();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    };

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      lastClamped = -1;
      applyProgress();
    };

    measure();
    applyProgress();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    mediaQuery.addEventListener("change", onMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mediaQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative w-full bg-[#071426]">
      {/* Sticky 100svh Multi-Layer Vortex Viewport (avoids mobile address-bar jump) */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden pointer-events-none z-0">
        {/* Layer 1: Distant Outer Celestial Cloud Vortex */}
        <div
          ref={outerRef}
          className="absolute inset-[-22%] sm:inset-[-14%] bg-cover bg-no-repeat will-change-transform"
          style={{
            backgroundImage: "url('/images/esummit-vortex.jpg')",
            backgroundPosition: "center 48%",
          }}
        />

        {/* Layer 2: Mid-Depth Counter-Rotating Vortex Funnel */}
        <div
          ref={midRef}
          className="absolute inset-[-24%] sm:inset-[-16%] bg-cover bg-no-repeat will-change-transform"
          style={{
            backgroundImage: "url('/images/esummit-vortex.jpg')",
            backgroundPosition: "48% 48%",
            WebkitMaskImage:
              "radial-gradient(circle at 48% 48%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.62) 34%, transparent 66%)",
            maskImage:
              "radial-gradient(circle at 48% 48%, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.62) 34%, transparent 66%)",
          }}
        />

        {/* Layer 3: Luminous Gold & Cyan Vortex Core */}
        <div
          ref={coreRef}
          className="absolute inset-0 will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 48% 47%, rgba(244, 189, 67, 0.56) 0%, rgba(109, 214, 232, 0.32) 26%, rgba(28, 82, 117, 0.16) 52%, transparent 74%)",
          }}
        />

        {/* Layer 4A: Foreground Left Mist Cloud Wing */}
        <div
          ref={mistLeftRef}
          className="hidden md:block absolute -left-[12%] -bottom-[8%] w-[62%] h-[65%] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 35% 70%, rgba(191, 232, 242, 0.26) 0%, rgba(16, 45, 74, 0.42) 48%, transparent 75%)",
          }}
        />

        {/* Layer 4B: Foreground Right Mist Cloud Wing */}
        <div
          ref={mistRightRef}
          className="hidden md:block absolute -right-[12%] -bottom-[8%] w-[62%] h-[65%] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 65% 70%, rgba(191, 232, 242, 0.24) 0%, rgba(16, 45, 74, 0.42) 48%, transparent 75%)",
          }}
        />

        {/* Layer 5: Dynamic Readability Overlay */}
        <div ref={scrimRef} className="absolute inset-0 bg-[#071426]" style={{ opacity: 0.2 }} />

        {/* Top & Bottom Atmospheric Edge Blends */}
        <div
          className="absolute top-0 inset-x-0 h-28"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7, 20, 38, 0.86) 0%, rgba(7, 20, 38, 0.32) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-0 inset-x-0 h-40"
          style={{
            background:
              "linear-gradient(to top, #071426 0%, rgba(7, 20, 38, 0.65) 55%, transparent 100%)",
          }}
        />

        {/* Scroll Progress Hairline */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6DD6E8] via-[#F4BD43] to-[#BFE8F2] origin-left opacity-75 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Scrollable Foreground Narrative */}
      <div className="relative z-10 -mt-[100svh]">{children}</div>
    </div>
  );
}
