'use client';

import { motion } from 'framer-motion';
import { fadeIn } from '../../app/utils/motion.js';

const ExploreCard = ({ id, imgUrl, title, work, index, active, handleClick }) => (
  <motion.div
    variants={fadeIn('right', 'spring', index * 0.25, 0.7)}
    className={`relative ${
      active === id ? 'lg:flex-[3.5] flex-[10]' : 'lg:flex-[0.6] flex-[2]'
    } flex items-center justify-center min-w-[160px] h-[520px] lg:h-[620px] transition-[flex] duration-[0.7s] ease-out-flex cursor-pointer rounded-[24px] overflow-hidden border ${
      active === id ? 'border-[#F4BD43]/55' : 'border-[#BFE8F2]/18'
    }`}
    onClick={() => handleClick(id)}
  >
    <img
      src={imgUrl}
      alt={title}
      className="absolute w-full h-full object-cover"
    />
    <div
      className={`absolute inset-0 ${
        active === id
          ? 'bg-gradient-to-t from-[#071426] via-[#071426]/35 to-transparent'
          : 'bg-[#071426]/60'
      }`}
    />
    {active !== id ? (
      <h3 className="font-semibold font-space sm:text-[24px] text-[18px] text-[#F4F8FB] absolute z-10 lg:bottom-20 lg:rotate-[-90deg] lg:origin-[0,0] whitespace-nowrap">
        {title}
      </h3>
    ) : (
      <div className="absolute bottom-0 p-7 sm:p-8 flex justify-start w-full flex-col bg-gradient-to-t from-[#071426]/95 via-[#0B1D35]/85 to-transparent backdrop-blur-sm border-t border-[#BFE8F2]/15">
        <div className="flex items-center justify-center w-[52px] h-[52px] rounded-2xl bg-[#153B67]/80 border border-[#6DD6E8]/35 mb-4">
          <img
            src="/elevate/headset.svg"
            alt="headset"
            className="w-1/2 h-1/2 object-contain"
          />
        </div>
        <p className="font-inter text-sm tracking-widest text-[#F4BD43] uppercase font-semibold">
          {work}
        </p>
        <h2 className="mt-2 font-bold font-space sm:text-[32px] text-[24px] text-[#F4F8FB]">
          {title}
        </h2>
      </div>
    )}
  </motion.div>
);

export default ExploreCard;
