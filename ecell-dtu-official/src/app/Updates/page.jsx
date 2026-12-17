"use client";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useAnimation } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// Notification Block Component
const NotificationBlock = ({ title, link, date, index }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      variants={containerVariants}
      className="w-full"
    >
      <div className="summit-glass glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#F4BD43] shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold font-space text-[#F4F8FB]">
              {title}
            </h2>
          </div>
          <div className="text-xs sm:text-sm text-[#BFE8F2]/75 font-inter pl-4.5">
            {date}
          </div>
        </div>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="summit-btn-secondary px-5 py-2.5 text-sm shrink-0 w-fit"
        >
          <span>Link</span>
          <svg className="w-4 h-4 text-[#F4BD43]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </motion.div>
  );
};

export default function NotificationsPage() {
  const updatesData = [
    { title: "CA Program is launched", link: "/ca", date: "9th November 2025" },
    { title: "Recruitment results are out!", link: "/Results", date: "30th September 2025" },
    { title: "CA Program is launched", link: "/ca", date: "11th November 2024" },
    { title: "Official Merch is Out", link: "/Merch", date: "14th October 2024" },
    { title: "E-Cell DTU Magazine Released", link: "/Magazine", date: "27th September 2024" },
    { title: "Recruitment results are out!", link: "/Results", date: "21th September 2024" },
    { title: "The recruitment forms are out", link: "/registration", date: "14th September 2024" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="mb-10 sm:mb-12 text-center sm:text-left">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#BFE8F2]/20 bg-[#0B1D35]/75 text-xs font-space font-semibold tracking-[0.18em] uppercase text-[#6DD6E8] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
            Announcements
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space text-[#F4F8FB] tracking-tight">
            Latest Updates in E-Cell DTU
          </h1>
        </div>

        <div className="flex flex-col gap-4">
          {updatesData.map((update, index) => (
            <NotificationBlock
              key={index}
              index={index}
              title={update.title}
              link={update.link}
              date={update.date}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
