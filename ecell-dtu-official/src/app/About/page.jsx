"use client";
import React from "react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Image from "next/image";
import oat from "../../../public/images/oat.webp";
import Plan from "../../../public/images/plan.jpg";
import aim from "../../../public/images/aim.jpg";
import who from "../../../public/images/who.jpg";

const detailsArray = [
  {
    title: "WHO ARE WE",
    para: "We are a team of enthusiastic individuals striving to create a change in the society. We aim to cultivate an entrepreneurial ecosystem. We aim to bridge the gap between theoretical knowledge and practical applications of contemporary ideas. E-Cell DTU acts as an outlet for entrepreneurial thought process, zeal and energy in order to transform ordinary minds into dynamic young individuals",
    photo: who,
  },
  {
    title: "OUR AIM",
    para: "We at E-Cell DTU bring practicality into existence. We host several seminars, workshops, Techstars Startup Weekend, North India's largest entrepreneurship summit, and various online/offline initiatives such as QuarIntern, InternDTU, and DTU Connect so as to give students the right exposure to the business-related and entrepreneurial world. Our aim is to leverage and maximize the potential of young individuals and prepare them to become future leaders.",
    photo: aim,
  },
  {
    title: "ESTABLISHMENT",
    para: "E-Cell DTU was established in the year 2008 by former Chief Minister Ms. Sheila Dixit, with an attempt to foster the spirit of entrepreneurship amongst young individuals. We have come a long way and myriad milestones are yet to be achieved. ",
    photo: oat,
  },
  {
    title: "PLAN OF ACTION",
    para: "The idea behind this initiative was to become a job creator rather than a seeker. E-Cell actively hosts innumerous events and acts as a catalyst between young minds and brilliant ideas by providing an efficacious networking platform by promoting innovative and independent thinking.  ",
    photo: Plan,
  },
];

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-10 max-w-6xl mx-auto w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-24"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#BFE8F2]/20 bg-[#0B1D35]/75 text-xs font-space font-semibold tracking-[0.18em] uppercase text-[#6DD6E8] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
            E-Cell DTU
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-space text-[#F4F8FB] tracking-tight">
            Our Story &amp; <span className="text-gradient-summit">Purpose</span>
          </h1>
        </motion.div>

        {/* Alternating Narrative Sections */}
        <div className="space-y-20 sm:space-y-28">
          {detailsArray.map((item, index) => (
            <motion.section
              key={index}
              id={String(index + 1)}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
            >
              {/* Image Block */}
              <div
                className={`lg:col-span-6 ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative rounded-3xl overflow-hidden border border-[#BFE8F2]/20 bg-[#0B1D35]/70 shadow-[0_24px_60px_-15px_rgba(4,11,22,0.8)] group">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.photo}
                      alt={`Image for ${item.title}`}
                      width={720}
                      height={540}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/65 via-transparent to-[#153B67]/15"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Copy Block */}
              <div
                className={`lg:col-span-6 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="summit-glass rounded-3xl p-7 sm:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-space font-bold tracking-[0.2em] text-[#F4BD43]">
                      0{index + 1}
                    </span>
                    <span className="h-px w-10 bg-[#6DD6E8]/40" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-space text-[#F4F8FB] tracking-tight mb-5">
                    {item.title}
                  </h2>
                  <p className="text-base sm:text-lg text-[#DCE5EC]/85 font-inter leading-relaxed">
                    {item.para}
                  </p>
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
