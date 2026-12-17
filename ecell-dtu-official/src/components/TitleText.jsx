'use client';
import { motion } from 'framer-motion';
import { textContainer, textVariant2 } from '../app/utils/motion';

export const TypingText = ({ title, textStyles }) => (
  <motion.p
    variants={textContainer}
    className={`font-space font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#6DD6E8] ${textStyles}`}
  >
    {Array.from(title).map((letter, index) => (
      <motion.span variants={textVariant2} key={index}>
        {letter === ' ' ? '\u00A0' : letter}
      </motion.span>
    ))}
  </motion.p>
);

export const TitleText = ({ title, textStyles }) => (
  <motion.h2
    variants={textVariant2}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className={`mt-3 font-space font-bold md:text-5xl text-3xl sm:text-4xl text-[#F4F8FB] tracking-tight ${textStyles}`}
  >
    {title}
  </motion.h2>
);
