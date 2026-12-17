"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Insta from "../../../public/images/instagram.png";
import Linkedin from "../../../public/images/linkedin.png";
import Gmail from "../../../public/images/gmail.png";

export default function Card({ name, title, instagram, linkedin, image, gmail }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="summit-glass glass-panel-hover rounded-3xl p-6 w-full max-w-[300px] flex flex-col items-center text-center group"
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

      <div className="mt-5 pt-4 border-t border-[#BFE8F2]/12 w-full flex items-center justify-center gap-3">
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} Instagram`}
          className="p-2 rounded-xl bg-[#071426]/65 border border-[#BFE8F2]/15 hover:border-[#6DD6E8]/50 hover:bg-[#153B67]/60 transition-all"
        >
          <Image alt={name} src={Insta} width={24} height={24} className="w-5 h-5 object-contain" />
        </a>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} LinkedIn`}
          className="p-2 rounded-xl bg-[#071426]/65 border border-[#BFE8F2]/15 hover:border-[#6DD6E8]/50 hover:bg-[#153B67]/60 transition-all"
        >
          <Image alt={name} src={Linkedin} width={24} height={24} className="w-5 h-5 object-contain" />
        </a>
        <a
          href={gmail}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} Email`}
          className="p-2 rounded-xl bg-[#071426]/65 border border-[#BFE8F2]/15 hover:border-[#6DD6E8]/50 hover:bg-[#153B67]/60 transition-all"
        >
          <Image alt={name} src={Gmail} width={24} height={24} className="w-5 h-5 object-contain" />
        </a>
      </div>
    </motion.div>
  );
}
