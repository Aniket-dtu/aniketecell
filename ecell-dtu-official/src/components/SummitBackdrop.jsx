"use client";

import React from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight static cosmic backdrop for internal routes.
 * Disabled on "/" where VortexExperience owns the full-screen scroll-driven canvas,
 * preventing duplicate full-viewport repaints during scroll.
 */
export default function SummitBackdrop() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <div
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden bg-[#071426]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-28"
        style={{
          backgroundImage: "url('/images/esummit-vortex.jpg')",
          backgroundPosition: "center 45%",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7, 20, 38, 0.78) 0%, rgba(16, 45, 74, 0.72) 45%, rgba(7, 20, 38, 0.94) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(244, 189, 67, 0.14) 0%, rgba(109, 214, 232, 0.08) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}
