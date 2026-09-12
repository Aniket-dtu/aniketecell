'use client';
import { motion } from 'framer-motion';
import { fadeIn } from '../app/utils/motion';
import styles from '../app/styles';
import Image from "next/image"

const ExploreCard = ({ id, imgUrl, title, index, active, handleClick, desc,live }) => (
  <motion.div
    variants={fadeIn('right', 'spring', index * 0.5, 0.75)}
    className={`relative ${active === id ? 'lg:flex-[3.5] flex-[10]' : 'lg:flex-[0.5] flex-[2]'
      } flex items-center justify-center min-w-[170px] h-[700px] transition-[flex] duration-[0.7s] ease-out-flex cursor-pointer`}
    onClick={() => handleClick(id)}
  >
    <Image width={500} height={700}
      src={imgUrl}
      alt="planet-04"
      className="absolute w-full h-full object-cover rounded-[24px]"
    />
    {active !== id ? (
      <h3 className="font-semibold sm:text-[26px] text-[18px] text-white absolute z-0 lg:bottom-20 lg:rotate-[-90deg] lg:origin-[0,0] font-Montserrat">
        {title}
      </h3>
    ) : (
      <div className="absolute bottom-0 p-8 flex justify-start w-full flex-col bg-[rgba(0,0,0,0.8)] rounded-b-[24px]">
        <div
          className={`${styles.flexCenter} w-[60px] h-full rounded-[24px] glassmorphism mb-[16px]`}
        >
        </div>
        <h2 className="mt-[24px] font-semibold text-3xl md:text-6xl text-white font-Montserrat">
          {title}
          {live && <a className='text-lg text-violet-400 underline ml-2' href="https://startupweekend.ecelldtu.in/">Live Now</a>}
        </h2>
        <h2 className="mt-4 font-semibold text-base md:text-lg text-white font-OpenSans">
          {desc}
        </h2>
      </div>
    )}
  </motion.div>
);

export default ExploreCard;