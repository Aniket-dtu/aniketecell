'use client';

import { motion } from 'framer-motion';
import styles from '../styles';
import { fadeIn, staggerContainer, zoomIn } from '../../app/utils/motion.js';

const Feedback = () => (
  <section className={`${styles.paddings}`}>
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={`${styles.innerWidth} mx-auto flex lg:flex-row flex-col gap-6`}
    >
      <motion.div
        variants={fadeIn('right', 'tween', 0.2, 0.8)}
        className="flex-[0.55] lg:max-w-[400px] flex justify-end flex-col summit-glass sm:p-8 p-6 rounded-[32px] relative"
      >
        <div>
          <h4 className="font-bold font-space sm:text-[32px] text-2xl sm:leading-[40.32px] text-[#F4F8FB]">
            COMEDY EVENING
          </h4>
          <p className="mt-2 font-inter sm:text-base text-sm text-[#F4BD43] font-medium">
            laughter is indeed a medicine
          </p>
        </div>

        <p className="mt-6 font-inter font-normal sm:text-lg text-base leading-relaxed text-[#DCE5EC]/85">
          Comedy and Business? A pair unimagined? Be a
          part of this humorous evening filled with laughter
          and wit. Experience the best comedians in the
          country at the BR Auditorium of our campus and
          be thrilled by their performance.
        </p>
      </motion.div>

      <motion.div
        variants={fadeIn('left', 'tween', 0.2, 0.8)}
        className="relative flex-1 flex justify-center items-center"
      >
        <img
          src="/images/g23.JPG"
          alt="planet-09"
          className="w-full lg:h-[560px] h-auto min-h-[240px] object-cover rounded-[32px] border border-[#BFE8F2]/20"
        />

        <motion.div
          variants={zoomIn(0.3, 0.8)}
          className="lg:block hidden absolute -left-[8%] top-[4%]"
        >
          <img
            src="/elevate/comedy.jpg"
            alt="stamp"
            className="w-[140px] h-[140px] object-cover rounded-full border-2 border-[#6DD6E8]/50 shadow-xl"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  </section>
);

export default Feedback;
