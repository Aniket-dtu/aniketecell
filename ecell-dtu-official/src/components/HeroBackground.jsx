"use client";

import React, { useEffect, useState } from "react";

/**
 * HeroBackground showcases the E-Summit '27 reference artwork as an atmospheric,
 * full-bleed universe. It adapts its framing between widescreen desktop and
 * portrait mobile so the embedded "E-SUMMIT 27 • WHERE THE KNOWN ENDS • 5–7 FEBRUARY"
 * lettering remains crisp, centered, and unclipped.
 */
export default function HeroBackground() {
  const [scrollY, setScrollY] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    media.addEventListener("change", onChange);

    const onScroll = () => {
      if (!media.matches) {
        setScrollY(Math.min(window.scrollY, 600));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      media.removeEventListener("change", onChange);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const parallaxOffset = reduceMotion ? 0 : scrollY * 0.14;

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#071426]"
      aria-hidden="true"
    >
      {/* Ambient blurred atmosphere underneath for seamless edge blending on tall/portrait viewports */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-45"
        style={{
          backgroundImage: "url('/images/esummit27-bg.jpg')",
          backgroundPosition: "center 40%",
        }}
      />

      {/* Mobile / Small-Screen Panoramic Artwork Band (preserves full width of embedded title) */}
      <div
        className="md:hidden absolute inset-x-0 top-[64px] h-[250px] xs:h-[290px] sm:h-[380px] bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/esummit27-bg.jpg')",
          backgroundPosition: "center 45%",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)",
        }}
      />

      {/* Desktop / Laptop Full-Viewport Artwork Stage */}
      <div
        className="hidden md:block absolute inset-x-0 top-0 h-[78vh] min-h-[540px] max-h-[840px] bg-cover bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/images/esummit27-bg.jpg')",
          backgroundPosition: "center 44%",
          transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.02)`,
        }}
      />

      {/* Top atmospheric vignette under fixed navbar */}
      <div
        className="absolute top-0 inset-x-0 h-32 sm:h-36"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7, 20, 38, 0.85) 0%, rgba(7, 20, 38, 0.42) 55%, transparent 100%)",
        }}
      />

      {/* Subtle lateral edge framing on ultrawide screens */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 68% at 50% 34%, transparent 45%, rgba(7, 20, 38, 0.55) 85%, #071426 100%)",
        }}
      />

      {/* Smooth cloud-to-midnight transition for lower hero text readability */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] md:h-[54%]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(7, 20, 38, 0.55) 28%, rgba(7, 20, 38, 0.88) 60%, #071426 100%)",
        }}
      />
    </div>
  );
}
