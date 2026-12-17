'use client';
import { motion } from 'framer-motion';
import { fadeIn } from '../app/utils/motion';
import Image from "next/image";

const ExploreCard = ({ id, imgUrl, title, index, active, handleClick, desc, live }) => (
  <motion.div
    variants={fadeIn('right', 'spring', index * 0.15, 0.65)}
    className={`relative ${
      active === id
        ? 'h-[360px] sm:h-[420px] lg:h-[580px] lg:flex-[3.5]'
        : 'h-[84px] sm:h-[96px] lg:h-[580px] lg:flex-[0.65]'
    } flex items-center justify-center min-w-[140px] transition-all duration-500 ease-out cursor-pointer rounded-3xl overflow-hidden border ${
      active === id
        ? 'border-[#F4BD43]/55 shadow-[0_24px_60px_-12px_rgba(4,11,22,0.8)]'
        : 'border-[#BFE8F2]/15 hover:border-[#6DD6E8]/40'
    }`}
    onClick={() => handleClick(id)}
  >
    <Image
      width={700}
      height={700}
      src={imgUrl}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
    />
    {/* Atmospheric ocean gradient overlay */}
    <div
      className={`absolute inset-0 transition-opacity duration-500 ${
        active === id
          ? 'bg-gradient-to-t from-[#071426] via-[#071426]/45 to-[#153B67]/20'
          : 'bg-[#071426]/65 hover:bg-[#0B1D35]/50'
      }`}
    />

    {active !== id ? (
      <h3 className="font-space font-semibold sm:text-2xl text-lg text-[#F4F8FB] absolute z-10 lg:bottom-20 lg:rotate-[-90deg] lg:origin-[0,0] tracking-wide whitespace-nowrap drop-shadow">
        {title}
      </h3>
    ) : (
      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex justify-start w-full flex-col bg-gradient-to-t from-[#071426]/95 via-[#0B1D35]/85 to-transparent backdrop-blur-[6px] border-t border-[#BFE8F2]/15">
        <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-[#153B67]/80 border border-[#6DD6E8]/30 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4BD43]" />
          <span>Flagship Initiative</span>
        </div>
        <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-[#F4F8FB] font-space flex flex-wrap items-center gap-3">
          <span>{title}</span>
          {live && (
            <a
              className="text-xs sm:text-sm px-3 py-1 rounded-full bg-[#F4BD43] text-[#080B10] font-semibold hover:bg-[#f8ca5d] transition-colors"
              href="https://startupweekend.ecelldtu.in/"
            >
              Live Now
            </a>
          )}
        </h2>
        <p className="mt-3 text-sm sm:text-base md:text-lg text-[#DCE5EC]/90 font-inter leading-relaxed max-w-2xl">
          {desc}
        </p>
      </div>
    )}
  </motion.div>
);

export default ExploreCard;
