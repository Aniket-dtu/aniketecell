'use client';

import { motion } from 'framer-motion';
import { TypingText } from '../components';

import styles from '../styles';
import { fadeIn,staggerContainer } from '../../app/utils/motion.js';
const About = () => (
  <div className='text-gray-400'>
  <section className={`${styles.paddings} relative z-10`}>
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto ${styles.flexCenter} flex-col`}
    >
      <TypingText title="| About E-CELL DTU" className='text-[5vw]' textStyles="text-center" />

      <motion.p
        variants={fadeIn('up', 'tween', 0.2, 1)}
        className="mt-[8px] font-normal sm:text-[32px] text-[20px] text-center text-secondary-white"
      >
          <span className="font-extrabold text-white">ECELL-DTU</span>The Entrepreneurship Cell of DTU, has been advocating the
          spirit of being a ‘CREATOR’ for the past 13 years by providing
          the students the right guidance and mentorship from
          venture capitalists, angel investors, top industrialists and is
          striving hard to create an entrepreneurial ecosystem<br></br>
       
          <span className="font-extrabold text-white">E-CELL</span>  is one of the largest societies of Delhi Technological
          University (Formerly Delhi College of Engineering). E-Cell DTU
          acts as an outlet for entrepreneurial thought process, zeal
          and energy in order to transform ordinary minds into
          dynamic young individuals.

       
      </motion.p>

      <motion.img
        variants={fadeIn('up', 'tween', 0.3, 1)}
        src="/elevate/arrow-down.svg"
        alt="arrow down"
        className="w-[18px] h-[28px] object-contain mt-[28px]"
      />
    </motion.div>
  </section>
  </div>
);

export default About;
