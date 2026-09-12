"use client";

import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";

export default function About() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section 
      id="about" 
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-transparent scroll-mt-20"
    >
      <motion.div
        ref={ref}
        animate={controls}
        initial="hidden"
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        variants={{
          visible: { opacity: 1, y: 0 },
          hidden: { opacity: 0, y: 30 },
        }}
        className="max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        {/* Section Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/[0.08] bg-[#080A12]/80 backdrop-blur-md mb-6 text-xs font-semibold tracking-widest uppercase text-blue-400">
          <span>Our Mission & Legacy</span>
        </div>

        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-jakarta tracking-tight text-[#F5F5F7]">
          About <span className="bg-gradient-to-r from-white via-blue-200 to-indigo-300 bg-clip-text text-transparent">E-Cell DTU</span>
        </h2>

        {/* Lead Narrative Card */}
        <div className="mt-8 sm:mt-10 p-6 sm:p-10 rounded-2xl bg-[#080A12]/50 border border-white/[0.06] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-inter leading-relaxed text-center font-normal">
            For <span className="text-white font-semibold">17 years</span>, E-Cell DTU has championed an entrepreneurial ethos, guiding students with the expertise of venture capitalists, institutional founders, and industry trailblazers. Our mission is to nurture <span className="text-blue-400 font-semibold">&apos;CREATORS&apos;</span> transcending traditional engineering boundaries by promoting bold ambition, product thinking, and independent execution.
          </p>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-zinc-400 font-inter leading-relaxed text-center font-normal">
            We inspire systemic <span className="text-indigo-400 font-semibold">&apos;CHANGE&apos;</span> by transforming nascent ideas into scalable ventures and empowering individuals to become the architects of tomorrow&apos;s technological landscape.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
