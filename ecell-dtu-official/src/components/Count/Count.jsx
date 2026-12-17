"use client";
import CountCard from "./CountCard";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";

export const countCardData = [
  {
    title: `Social Reach`,
    count: 1000000,
    image: `/images/reach.png`,
  },
  {
    title: `Students`,
    count: 100000,
    image: `/images/student.png`,
  },
  {
    title: `Startups`,
    count: 50,
    image: `/images/startup.png`,
  },
  {
    title: `Competitions`,
    count: 10,
    image: `/images/funding.png`,
  },
];

const Count = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        ref={ref}
        animate={controls}
        initial="hidden"
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        variants={{
          visible: { opacity: 1, y: 0 },
          hidden: { opacity: 0, y: 36 },
        }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {countCardData.map((countCard, index) => (
            <CountCard countCard={countCard} key={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Count;
