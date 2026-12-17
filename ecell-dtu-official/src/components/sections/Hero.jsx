'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from '../styles';
import { slideIn, staggerContainer, textVariant } from '../../app/utils/motion.js';

const Hero = () => (
  <section className={`${styles.yPaddings} sm:pl-16 pl-6`}>
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={`${styles.innerWidth} mx-auto flex flex-col`}
    >
      <div className="flex justify-center items-center flex-col relative z-10 text-center">
        <motion.h1 variants={textVariant(0.3)} className={`${styles.heroHeading} font-space text-[#F4F8FB]`}>
          ELEVATE 24
        </motion.h1>
        <motion.div
          variants={textVariant(0.45)}
          className="flex flex-row justify-center items-center font-space font-semibold"
        >
          <h2 className="text-[9vw] text-[#F4F8FB]">E-CELL </h2>
          <div className={`${styles.heroDText} border-[#F4BD43]`} />
          <h2 className={`${styles.hero2Heading} text-[#6DD6E8]`}>TU</h2>
        </motion.div>

        <motion.div
          variants={textVariant(0.6)}
          className="flex flex-row justify-center items-center"
        >
          <p className="text-[#BFE8F2] text-base sm:text-xl md:text-2xl font-inter mb-8 mt-2">
            The Biggest Entrepreneurship Talk Show of India
          </p>
        </motion.div>
      </div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 0.9)}
        className="relative w-full mt-2"
      >
        <div className="absolute w-full h-[300px] bg-gradient-to-r from-[#153B67]/60 via-[#6DD6E8]/25 to-[#F4BD43]/25 rounded-tl-[120px] z-[0] -top-[20px] blur-xl" />

        <Image
          src="/images/g10.JPG"
          alt="hero_cover"
          className="w-full sm:h-[480px] h-[320px] object-cover rounded-tl-[120px] rounded-br-3xl border border-[#BFE8F2]/20 z-10 relative shadow-[0_24px_60px_rgba(4,11,22,0.8)]"
          width={1200}
          height={600}
        />

        <a href="#explore">
          <div className="w-full flex justify-end sm:-mt-[70px] -mt-[50px] pr-[40px] relative z-10">
            <Image
              src="/images/g37.JPG"
              alt="stamp"
              className="sm:w-[140px] w-[96px] rounded-full object-cover sm:h-[140px] h-[96px] border-2 border-[#F4BD43]/70 shadow-xl"
              width={200}
              height={200}
            />
          </div>
        </a>
      </motion.div>
    </motion.div>
  </section>
);

export default Hero;
