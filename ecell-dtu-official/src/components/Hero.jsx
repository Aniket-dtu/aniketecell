"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  const containerRef = useRef(null);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden pt-36 sm:pt-40 md:pt-44 pb-12 px-4 sm:px-6 lg:px-8"
    >
      {/* 3D WebGL Interactive Generative Background */}
      <HeroBackground />

      {/* Main Foreground Container */}
      <div className="max-w-6xl mx-auto text-center z-20 flex flex-col items-center relative w-full my-auto">
        {/* Elite Institutional Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/[0.08] bg-[#080A12]/80 backdrop-blur-xl mb-6 sm:mb-8 text-xs font-semibold tracking-wider uppercase text-zinc-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)] hover:border-white/20 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
          </span>
          <span>Delhi Technological University • E-Cell</span>
        </motion.div>

        {/* Main Heading with Mastered Editorial Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-[-0.03em] text-[#F5F5F7] uppercase font-jakarta leading-[1.08] max-w-5xl drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]"
        >
          Fostering The Spirit of{" "}
          <span className="inline-block relative">
            <span className="bg-gradient-to-r from-white via-sky-100 to-blue-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(56,189,248,0.5)]">
              Entrepreneurship
            </span>
          </span>
        </motion.h1>

        {/* Art-Directed Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-zinc-200/90 max-w-2xl font-inter leading-relaxed font-normal px-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
        >
          Empowering the next generation of founders, disruptors, and visionary leaders. 
          DTU&apos;s catalyst for breakthrough venture ideas, angel capital mentorship, and institutional innovation.
        </motion.p>

        {/* Redesigned Button Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 w-full"
        >
          {/* Primary CTA with sophisticated blue-to-indigo gradient and subtle glow */}
          <a
            href="#about"
            className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl text-white font-semibold font-jakarta text-sm sm:text-base tracking-wide transition-all duration-300 overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] hover:scale-[1.02] active:scale-[0.98] border border-blue-400/25"
          >
            <span className="relative z-10 flex items-center gap-2">
              Discover Ecosystem
              <svg 
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          {/* Secondary CTA: Minimal dark glass with border highlight */}
          <a
            href="#explore"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/[0.12] bg-[#080A12]/60 hover:bg-white/[0.06] text-[#F5F5F7] font-semibold font-jakarta text-sm sm:text-base tracking-wide backdrop-blur-xl transition-all duration-300 hover:border-white/25 hover:scale-[1.02] active:scale-[0.98]"
          >
            What We Do
          </a>

          {/* Tertiary CTA: Quick initiative link */}
          <Link
            href="/Events"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-zinc-400 hover:text-white font-medium font-jakarta text-sm sm:text-base transition-colors group"
          >
            <span>Flagship Events</span>
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-blue-400" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* Agency-Grade Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-14 w-full max-w-4xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-2 rounded-2xl bg-[#080A12]/40 backdrop-blur-xl border border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.08] transition-colors group">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-jakarta text-[#F5F5F7] tracking-tight group-hover:text-blue-400 transition-colors">
                17+
              </span>
              <span className="text-xs sm:text-sm text-zinc-400 font-inter font-medium mt-1">
                Years of Legacy
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.08] transition-colors group">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-jakarta text-blue-400 tracking-tight group-hover:text-blue-300 transition-colors">
                100k+
              </span>
              <span className="text-xs sm:text-sm text-zinc-400 font-inter font-medium mt-1">
                Students Impacted
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.08] transition-colors group">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-jakarta text-[#F5F5F7] tracking-tight group-hover:text-indigo-400 transition-colors">
                50+
              </span>
              <span className="text-xs sm:text-sm text-zinc-400 font-inter font-medium mt-1">
                Startups Incubated
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.03] hover:border-white/[0.08] transition-colors group">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-jakarta text-indigo-400 tracking-tight group-hover:text-indigo-300 transition-colors">
                ₹15Cr+
              </span>
              <span className="text-xs sm:text-sm text-zinc-400 font-inter font-medium mt-1">
                Ecosystem Valuation
              </span>
            </div>
          </div>
        </motion.div>

        {/* Clean Scroll Indicator positioned beneath metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 sm:mt-12 flex flex-col items-center gap-2 pointer-events-none"
        >
          <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center p-1 bg-white/[0.02]">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-blue-400"
            />
          </div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-zinc-500 font-jakarta">
            Scroll To Explore
          </span>
        </motion.div>
      </div>
    </section>
  );
}
