'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

import styles from '../styles';
import { newFeatures } from '../constants';
import { NewFeatures, TitleText, TypingText } from '../components';
import { planetVariants, staggerContainer, fadeIn } from '../../app/utils/motion.js';

const WhatsNew = () => (
  <section className={`${styles.paddings} relative z-10`}>
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className={`${styles.innerWidth} mx-auto flex lg:flex-row flex-col gap-8`}
    >
      <motion.div
        variants={fadeIn('right', 'tween', 0.2, 1)}
        className="flex-[0.95] flex justify-center flex-col"
      >
        <TypingText title="Entrepreneurship" className='text-[5vw]' />
        <TitleText title={<>Talks</>} className='ml-[10vw]' />
        <div className="mt-[48px] flex flex-wrap justify-between gap-[24px]">
          
            <NewFeatures />
        
        </div>
      </motion.div>

      <motion.div
        variants={planetVariants('right')}
        className={`flex-1 ${styles.flexCenter} rounded-xl`}
      >
        <Image
          src="/images/gallery1.JPG"
          alt="get-started"
          className="w-[90%] h-[90%] object-contain rounded-xl"
          height={600}
          width={600}
        />
      </motion.div>
    </motion.div>
  </section>
);

export default WhatsNew;
