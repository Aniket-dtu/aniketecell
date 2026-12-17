"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Card({ name, title, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="summit-glass rounded-3xl p-6 w-full max-w-[300px] flex flex-col items-center text-center group"
    >
      <div className="relative w-48 h-48 rounded-2xl overflow-hidden bg-gradient-to-b from-[#153B67]/70 to-[#071426] border border-[#BFE8F2]/20 mb-5 flex items-end justify-center">
        <Image
          src={image}
          alt={name}
          width={400}
          height={400}
          className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-[#F4F8FB] font-space tracking-tight">
        {name}
      </h3>
      <p className="text-xs sm:text-sm mt-1.5 font-semibold uppercase tracking-[0.14em] text-[#F4BD43] font-inter">
        {title}
      </p>
    </motion.div>
  );
}
