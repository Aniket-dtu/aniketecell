"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const banner = {
  animate: {
    transition: {
      delayChildren: 0.25,
      staggerChildren: 0.08,
    },
  },
};

const letterAni = {
  initial: { y: 120, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      ease: [0.16, 1, 0.3, 1],
      duration: 0.85,
    },
  },
};

const Banner = () => {
  const [playMarquee, setPlayMarquee] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPlayMarquee(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      className="events-banner-root relative h-[72vh] min-h-[460px] md:h-[82vh] flex flex-col justify-center items-center overflow-hidden pt-24 border-b border-[#BFE8F2]/12"
      variants={banner}
      initial="initial"
      animate="animate"
    >
      {/* Event backdrop blended with E-Summit '27 ocean midnight gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/images/event.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7, 20, 38, 0.82) 0%, rgba(11, 29, 53, 0.62) 50%, #071426 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#BFE8F2]/25 bg-[#071426]/70 backdrop-blur-md text-xs font-space font-semibold tracking-[0.2em] uppercase text-[#6DD6E8] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
          E-Cell DTU Flagships
        </span>
        <BannerRowTop title="E-CELL" />
        <BannerRowCenter title="EVENTS" playMarquee={playMarquee} />
      </div>
    </motion.section>
  );
};

const AnimatedLetters = ({ title, disabled }) => (
  <motion.span
    className="inline-block whitespace-nowrap font-space font-bold tracking-tight text-6xl sm:text-8xl md:text-9xl lg:text-[9.5rem] leading-none"
    variants={disabled ? undefined : banner}
    initial={disabled ? undefined : "initial"}
    animate={disabled ? undefined : "animate"}
  >
    {[...title].map((letter, idx) => (
      <motion.span
        key={`${letter}-${idx}`}
        className="inline-block"
        variants={disabled ? undefined : letterAni}
      >
        {letter}
      </motion.span>
    ))}
  </motion.span>
);

const BannerRowTop = ({ title }) => {
  return (
    <div className="overflow-hidden text-[#F4F8FB] drop-shadow-[0_10px_30px_rgba(4,11,22,0.8)]">
      <AnimatedLetters title={title} />
    </div>
  );
};

const BannerRowCenter = ({ title, playMarquee }) => {
  return (
    <div className={`w-full overflow-hidden mt-2 ${playMarquee ? "opacity-100" : "opacity-95"}`}>
      <motion.div
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.9, delay: 0.2 }}
        className="flex justify-center gap-8 text-gradient-gold"
      >
        <AnimatedLetters title={title} />
      </motion.div>
    </div>
  );
};

export default Banner;
