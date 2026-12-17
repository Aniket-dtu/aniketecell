"use client";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const rowOneSponsors = [
  { src: "/images/adobe.png", alt: "Adobe" },
  { src: "/images/amar.png", alt: "Amar Ujala" },
  { src: "/images/ayouth.png", alt: "Ayouthveda" },
  { src: "/images/bombay.png", alt: "Bombay Shaving Company" },
  { src: "/images/coding.png", alt: "Coding Ninjas" },
  { src: "/images/digit.png", alt: "Digit" },
  { src: "/images/sober.png", alt: "Sober" },
  { src: "/images/haldiram.png", alt: "Haldiram's" },
  { src: "/images/paycio.png", alt: "Paycio" },
];

const rowTwoSponsors = [
  { src: "/images/havells.png", alt: "Havells" },
  { src: "/images/igl.png", alt: "IGL" },
  { src: "/images/newdelhi.jpeg", alt: "New Delhi" },
  { src: "/images/ntpc.png", alt: "NTPC" },
  { src: "/images/one.png", alt: "One" },
  { src: "/images/ongc.png", alt: "ONGC" },
  { src: "/images/unstop.png", alt: "Unstop" },
  { src: "/images/pvr.png", alt: "PVR" },
];

export default function Quotes() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 28 },
      }}
      className="relative z-10 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 text-center mb-12 sm:mb-16">
        <span className="text-xs font-space font-semibold tracking-[0.22em] uppercase text-[#6DD6E8]">
          Partners &amp; Ecosystem
        </span>
        <h2 className="mt-3 text-[#F4F8FB] text-3xl sm:text-4xl md:text-5xl font-bold font-space tracking-tight uppercase">
          Sponsors
        </h2>
      </div>

      {/* Pause marquee when outside viewport to preserve scroll performance */}
      <div className="space-y-6 py-8 bg-[#102D4A]/45 border-y border-[#BFE8F2]/12">
        <div className="w-full overflow-hidden">
          <Marquee play={inView} className="py-2" speed={95} pauseOnHover gradient gradientColor="#071426" gradientWidth={64}>
            {rowOneSponsors.map((logo) => (
              <div
                key={logo.alt}
                className="mx-5 sm:mx-8 flex items-center justify-center h-24 w-44 rounded-2xl bg-[#F4F8FB]/95 border border-[#BFE8F2]/40 px-5 py-3 shadow-[0_8px_24px_rgba(4,11,22,0.35)]"
              >
                <Image
                  alt={logo.alt}
                  src={logo.src}
                  width={140}
                  height={72}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </Marquee>
        </div>

        <div className="w-full overflow-hidden">
          <Marquee play={inView} className="py-2" speed={95} direction="right" pauseOnHover gradient gradientColor="#071426" gradientWidth={64}>
            {rowTwoSponsors.map((logo) => (
              <div
                key={logo.alt}
                className="mx-5 sm:mx-8 flex items-center justify-center h-24 w-44 rounded-2xl bg-[#F4F8FB]/95 border border-[#BFE8F2]/40 px-5 py-3 shadow-[0_8px_24px_rgba(4,11,22,0.35)]"
              >
                <Image
                  alt={logo.alt}
                  src={logo.src}
                  width={140}
                  height={72}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </motion.section>
  );
}
