"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Logo from "../../public/images/logo.png";

/**
 * Stage 2 (Entering the Vortex corridor) & Stage 3 (Upcoming Events featuring E-Summit '27).
 * Emerges directly out of the scroll-driven cosmic cloud vortex.
 */
export default function UpcomingEvents() {
  return (
    <>
      {/* Stage 2: Smooth Scroll Corridor Entering the Vortex */}
      <div className="relative h-[30vh] sm:h-[38vh] flex items-center justify-center px-4 pointer-events-none">
        <div className="text-center flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#071426]/75 border border-[#6DD6E8]/30 text-[11px] font-space font-semibold tracking-[0.24em] uppercase text-[#BFE8F2]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
            Beyond The Horizon
          </span>
          <div className="w-px h-14 sm:h-20 bg-gradient-to-b from-[#6DD6E8]/70 via-[#F4BD43]/60 to-transparent" />
        </div>
      </div>

      {/* Stage 3: Upcoming Events Editorial Stage */}
      <section
        id="upcoming-events"
        className="relative min-h-[80vh] flex items-center py-20 sm:py-28 px-4 sm:px-6 lg:px-10 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Eyebrow */}
          <motion.div
            initial={{ opacity: 0.2, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-8 sm:mb-10"
          >
            <span className="h-px w-10 bg-[#F4BD43]" />
            <h2 className="text-xs sm:text-sm font-space font-semibold tracking-[0.24em] uppercase text-[#6DD6E8]">
              Upcoming Events
            </h2>
          </motion.div>

          {/* Editorial Split Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side: Monumental E-Summit '27 Event Identity */}
            <motion.div
              initial={{ opacity: 0.25, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#102D4A]/85 border border-[#F4BD43]/40">
                <span className="w-2 h-2 rounded-full bg-[#F4BD43]" />
                <span className="text-xs font-space font-bold tracking-[0.18em] uppercase text-[#F4BD43]">
                  5–7 February
                </span>
              </div>

              <h3 className="text-5xl xs:text-6xl sm:text-7xl md:text-[5.5rem] font-bold font-space tracking-[-0.03em] leading-[0.98] text-[#F4F8FB] drop-shadow-[0_10px_35px_rgba(7,20,38,0.9)]">
                E-Summit{" "}
                <span className="text-gradient-gold">&apos;27</span>
              </h3>

              <p className="text-2xl sm:text-3xl md:text-4xl font-space font-medium text-[#BFE8F2] tracking-tight">
                Where the Known Ends
              </p>

              {/* E-Cell Logo Signature */}
              <div className="pt-3 flex items-center">
                <div className="relative h-7 w-24 opacity-90">
                  <Image src={Logo} alt="E-Cell" fill className="object-contain object-left" />
                </div>
              </div>
            </motion.div>

            {/* Right Side: Editorial Event Details & Preserved Internal Action */}
            <motion.div
              initial={{ opacity: 0.25, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-[#071426]/86 border border-[#BFE8F2]/18 p-7 sm:p-9 shadow-[0_24px_65px_-15px_rgba(4,11,22,0.85)] space-y-6">
                <div className="flex items-center justify-between border-b border-[#BFE8F2]/12 pb-4">
                  <span className="text-xs font-space font-semibold tracking-[0.18em] uppercase text-[#6DD6E8]">
                    Flagship Summit • E-Cell
                  </span>
                  <span className="text-xs font-space font-bold text-[#F4BD43]">
                    5–7 February
                  </span>
                </div>

                <p className="text-base sm:text-lg text-[#F4F8FB]/90 font-inter leading-relaxed">
                  North India&apos;s Premier Entrepreneurship Event fostering innovation and industry collaboration — blending thought-provoking seminars from venture capitalists and founders with high-stakes competitions, stand-up comedy, and unforgettable nights.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-[#102D4A]/65 border border-[#BFE8F2]/12 p-4">
                    <div className="text-xs font-space uppercase tracking-wider text-[#6DD6E8]">
                      Event Dates
                    </div>
                    <div className="mt-1 text-base sm:text-lg font-bold font-space text-[#F4F8FB]">
                      5–7 February
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#102D4A]/65 border border-[#BFE8F2]/12 p-4">
                    <div className="text-xs font-space uppercase tracking-wider text-[#6DD6E8]">
                      Tagline
                    </div>
                    <div className="mt-1 text-base sm:text-lg font-bold font-space text-[#F4F8FB]">
                      Where the Known Ends
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/Events"
                    className="summit-btn-primary w-full py-3.5 px-6 text-sm sm:text-base"
                  >
                    <span>Explore Flagship Events</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
