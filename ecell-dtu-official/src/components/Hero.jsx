"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../public/images/logo.png";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-10">
      {/* Top spacer to keep layout balanced under floating navbar */}
      <div className="h-1 sm:h-2" aria-hidden="true" />

      {/* Centered Glowing E-Cell Logo with Orbital Light Ring & Editorial Stack */}
      <div
        id="hero-stage-inner"
        className="max-w-5xl mx-auto w-full my-auto py-3 sm:py-6 z-20 flex flex-col items-center text-center will-change-transform"
      >
        <h1 className="sr-only">E-Cell — Fostering The Spirit of Entrepreneurship</h1>

        {/* Glowing Logo Stage */}
        <div className="relative flex items-center justify-center px-6 py-6 sm:px-14 sm:py-9 max-w-full">
          {/* Seamless dark midnight contrast behind logo */}
          <div
            className="pointer-events-none absolute -inset-8 sm:-inset-16"
            style={{
              background:
                "radial-gradient(closest-side, rgba(7, 20, 38, 0.72) 0%, rgba(7, 20, 38, 0.32) 52%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* Breathing GPU-composited Gold + Cyan Aura */}
          <div
            className="pointer-events-none absolute -inset-4 sm:-inset-10 animate-ecell-glow"
            style={{
              background:
                "radial-gradient(closest-side, rgba(109, 214, 232, 0.32) 0%, rgba(244, 189, 67, 0.18) 46%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* Tilted Orbital Gold-to-Cyan Light Ring framing the Logo */}
          <svg
            viewBox="0 0 760 240"
            className="pointer-events-none absolute inset-0 w-full h-full scale-[1.12] sm:scale-[1.24] animate-ecell-glow overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ecellOrbitGrad" x1="0%" y1="45%" x2="100%" y2="55%">
                <stop offset="0%" stopColor="#F4BD43" stopOpacity="0.1" />
                <stop offset="14%" stopColor="#F4BD43" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#F4F8FB" stopOpacity="0.65" />
                <stop offset="70%" stopColor="#6DD6E8" stopOpacity="0.8" />
                <stop offset="92%" stopColor="#BFE8F2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#6DD6E8" stopOpacity="0.05" />
              </linearGradient>
              <radialGradient id="goldFlare" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF7DB" stopOpacity="1" />
                <stop offset="35%" stopColor="#F4BD43" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#F4BD43" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cyanFlare" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="40%" stopColor="#6DD6E8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#6DD6E8" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Primary luminous tilted ellipse */}
            <ellipse
              cx="380"
              cy="120"
              rx="335"
              ry="72"
              transform="rotate(-5 380 120)"
              stroke="url(#ecellOrbitGrad)"
              strokeWidth="2"
            />
            {/* Soft inner orbital echo */}
            <ellipse
              cx="380"
              cy="120"
              rx="335"
              ry="72"
              transform="rotate(-5 380 120)"
              stroke="url(#ecellOrbitGrad)"
              strokeWidth="6"
              strokeOpacity="0.22"
            />

            {/* Left warm gold orbital flare */}
            <circle cx="56" cy="144" r="24" fill="url(#goldFlare)" />
            {/* Right cool cyan flare */}
            <circle cx="696" cy="108" r="18" fill="url(#cyanFlare)" />
          </svg>

          {/* Animated starlight glints on the logo & ring */}
          <span
            className="pointer-events-none absolute left-[6%] top-[54%] w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFF7DB] shadow-[0_0_16px_5px_rgba(244,189,67,0.85)] animate-ecell-sparkle"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-[24%] bottom-[34%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F4F8FB] shadow-[0_0_14px_4px_rgba(109,214,232,0.9)] animate-ecell-sparkle"
            style={{ animationDelay: "1.4s" }}
            aria-hidden="true"
          />

          {/* Base crisp logo */}
          <Image
            src={Logo}
            alt="E-Cell"
            priority
            className="relative z-10 w-[225px] xs:w-[275px] sm:w-[390px] md:w-[470px] lg:w-[530px] h-auto object-contain brightness-110"
            style={{
              filter:
                "drop-shadow(0 8px 20px rgba(7, 20, 38, 0.9)) drop-shadow(0 0 18px rgba(109, 214, 232, 0.75)) drop-shadow(0 0 42px rgba(244, 189, 67, 0.36))",
            }}
          />

          {/* Breathing glowing highlight layer (GPU opacity-only animation) */}
          <Image
            src={Logo}
            alt=""
            aria-hidden="true"
            priority
            className="pointer-events-none absolute z-10 w-[225px] xs:w-[275px] sm:w-[390px] md:w-[470px] lg:w-[530px] h-auto object-contain brightness-125 mix-blend-screen animate-ecell-glow"
            style={{
              filter: "drop-shadow(0 0 22px rgba(109, 214, 232, 0.85))",
            }}
          />
        </div>

        <p className="mt-2 text-lg sm:text-2xl md:text-[1.75rem] font-space font-semibold text-[#F4F8FB] max-w-2xl drop-shadow-[0_4px_18px_rgba(7,20,38,0.98)]">
          Fostering The Spirit of{" "}
          <span className="text-gradient-summit">Entrepreneurship</span>
        </p>

        <p className="mt-2.5 text-sm sm:text-base md:text-lg text-[#C8D5E0] max-w-2xl font-inter leading-relaxed drop-shadow-[0_3px_14px_rgba(7,20,38,0.98)]">
          Empowering the next generation of founders, disruptors, and visionary leaders.
          A catalyst for breakthrough venture ideas, angel capital mentorship, and innovation.
        </p>

        {/* Actions */}
        <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 w-full">
          <a
            href="#upcoming-events"
            className="summit-btn-primary group px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base tracking-wide"
          >
            <span>Explore E-Summit &apos;27</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          <a
            href="#about"
            className="summit-btn-secondary px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base tracking-wide"
          >
            Discover Ecosystem
          </a>

          <a
            href="#explore"
            className="summit-btn-secondary px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base tracking-wide"
          >
            What We Do
          </a>

          <Link
            href="/Events"
            className="inline-flex items-center gap-2 px-4 py-3 text-[#F4F8FB] hover:text-[#F4BD43] font-medium font-space text-sm sm:text-base transition-colors group drop-shadow-[0_2px_10px_rgba(7,20,38,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6DD6E8]"
          >
            <span>Flagship Events</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#F4BD43]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Key Metrics Strip + Scroll Indicator */}
      <div className="max-w-5xl mx-auto w-full z-20 flex flex-col items-center gap-5">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 p-2 rounded-2xl bg-[#071426]/80 border border-[#BFE8F2]/16 shadow-[0_14px_40px_rgba(4,11,22,0.65)]">
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#102D4A]/50 border border-[#BFE8F2]/10">
            <span className="text-2xl sm:text-3xl font-bold font-space text-[#F4F8FB] tracking-tight">
              17+
            </span>
            <span className="text-xs sm:text-sm text-[#C8D5E0] font-inter font-medium mt-1">
              Years of Legacy
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#102D4A]/50 border border-[#BFE8F2]/10">
            <span className="text-2xl sm:text-3xl font-bold font-space text-[#6DD6E8] tracking-tight">
              100k+
            </span>
            <span className="text-xs sm:text-sm text-[#C8D5E0] font-inter font-medium mt-1">
              Students Impacted
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#102D4A]/50 border border-[#BFE8F2]/10">
            <span className="text-2xl sm:text-3xl font-bold font-space text-[#F4F8FB] tracking-tight">
              50+
            </span>
            <span className="text-xs sm:text-sm text-[#C8D5E0] font-inter font-medium mt-1">
              Startups Incubated
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-[#102D4A]/50 border border-[#BFE8F2]/10">
            <span className="text-2xl sm:text-3xl font-bold font-space text-[#F4BD43] tracking-tight">
              ₹15Cr+
            </span>
            <span className="text-xs sm:text-sm text-[#C8D5E0] font-inter font-medium mt-1">
              Ecosystem Valuation
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5 pointer-events-none">
          <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#BFE8F2]/80 font-space">
            Scroll To Enter The Vortex
          </span>
          <svg className="w-4 h-4 text-[#F4BD43]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
