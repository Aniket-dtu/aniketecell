"use client";

import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";

export default function About() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.02, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 scroll-mt-20 overflow-hidden"
    >
      {/* Mist White & Ice Blue Cloud-Inspired Surface Contrast Band */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#071426] via-[#F4F8FB] to-[#DCE5EC] opacity-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          animate={controls}
          initial="hidden"
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          variants={{
            visible: { opacity: 1, y: 0 },
            hidden: { opacity: 0, y: 28 },
          }}
          className="relative rounded-3xl bg-[#F4F8FB]/95 text-[#080B10] px-6 py-12 sm:px-12 sm:py-16 shadow-[0_30px_80px_-20px_rgba(4,11,22,0.75)] border border-[#BFE8F2]/50 overflow-hidden"
        >
          {/* Subtle atmospheric ice-blue & gold corner sheen */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#6DD6E8]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F4BD43]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#153B67]/15 bg-[#BFE8F2]/40 mb-6 text-xs font-space font-semibold tracking-[0.16em] uppercase text-[#153B67]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
              <span>Our Mission &amp; Legacy</span>
            </div>

            {/* Section Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space tracking-tight text-[#080B10]">
              About{" "}
              <span className="text-[#153B67] underline decoration-[#F4BD43] decoration-4 underline-offset-8">
                E-Cell DTU
              </span>
            </h2>

            {/* Lead Narrative */}
            <p className="mt-8 text-base sm:text-lg md:text-xl text-[#080B10]/85 font-inter leading-relaxed font-normal">
              For <span className="text-[#080B10] font-semibold">17 years</span>, E-Cell DTU has championed an entrepreneurial ethos, guiding students with the expertise of venture capitalists, institutional founders, and industry trailblazers. Our mission is to nurture{" "}
              <span className="text-[#153B67] font-bold">&apos;CREATORS&apos;</span> transcending traditional engineering boundaries by promoting bold ambition, product thinking, and independent execution.
            </p>
            <p className="mt-5 text-sm sm:text-base md:text-lg text-[#080B10]/70 font-inter leading-relaxed font-normal">
              We inspire systemic{" "}
              <span className="inline-block px-2 py-0.5 rounded bg-[#F4BD43]/25 text-[#080B10] font-semibold">
                &apos;CHANGE&apos;
              </span>{" "}
              by transforming nascent ideas into scalable ventures and empowering individuals to become the architects of tomorrow&apos;s technological landscape.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
