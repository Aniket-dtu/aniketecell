"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import esummits from "../../../public/images/esummits.jpg";
import execute from "../../../public/images/execute.jpg";
import ori from "../../../public/images/ori.jpg";
import startup from "../../../public/images/startup.jpeg";

const summitData = [
  {
    title: "E-Summit",
    description:
      "E-Summit blends informative entrepreneurship sessions with fun events like standup, improv, YouTuber meet and greet, and band nights. Gain valuable knowledge and take a break from your professional life in this all-in-one experience.",
    image: esummits,
  },
  {
    title: "Orientation",
    description:
      "Unlock a wealth of resources and opportunities to turn your ideas into reality.Discover workshops on business planning, pitching, and marketing, and gain valuable insights from experienced mentors.Network with fellow aspiring entrepreneurs, participate in exciting competitions, and attend inspiring talks.Become part of a vibrant community and embark on your entrepreneurial journey with E - Cell DTU!",
    image: ori,
  },
  {
    title: "Startup Weekend",
    description:
      "Startup Weekend resuscitates with the participants full of vigor and their exciting new ideas, ready to lay a foundation to their dreams – to build their own company and that too within 54 hours! Young entrepreneurs pitch their ideas, and the best make it to the top 12 resonating with the vibe of 'No Talk, All Action.'",
    image: startup,
  },
  {
    title: "Execute Hack",
    description:
      "Unleash your coding genius at our electrifying hackathon! Join forces with fellow tech enthusiasts to tackle real-world challenges, innovate, and create solutions that will revolutionize the digital landscape. Get ready to compete, and conquer! Get ready for a brain whopping journey with",
    image: execute,
  },
];

const Esummit = ({ title, description, image, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    className="summit-glass rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-[0_24px_60px_-18px_rgba(4,11,22,0.8)]"
  >
    <div
      className={`lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center ${
        index % 2 === 1 ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-space font-bold tracking-[0.2em] text-[#F4BD43]">
          0{index + 1}
        </span>
        <span className="h-px w-8 bg-[#6DD6E8]/40" />
      </div>
      <h2 className="text-[#F4F8FB] text-3xl sm:text-4xl lg:text-5xl font-bold font-space uppercase tracking-tight">
        {title}
      </h2>
      <p className="text-[#DCE5EC]/85 text-sm sm:text-base lg:text-lg mt-5 font-inter leading-relaxed">
        {description}
      </p>
    </div>

    <div
      className={`lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] overflow-hidden ${
        index % 2 === 1 ? "lg:order-1" : "lg:order-2"
      }`}
    >
      <Image
        alt={title}
        src={image}
        className="w-full h-full object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/55 via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  </motion.article>
);

export default function App() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-10 sm:space-y-14">
      {summitData.map((data, index) => (
        <Esummit key={data.title} index={index} {...data} />
      ))}
    </section>
  );
}
