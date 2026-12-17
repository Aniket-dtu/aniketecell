'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../app/styles';
import { exploreWorlds } from '../app/Constants';
import { staggerContainer } from '../app/utils/motion';
import ExploreCard from './ExploreCard';
import { TypingText, TitleText } from './TitleText';

const Explore = () => {
  const [active, setActive] = useState('world-2');

  return (
    <section className={`${styles.paddings} relative z-10 scroll-mt-20`} id="explore">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        className={`${styles.innerWidth} mx-auto flex flex-col mt-10 sm:mt-14`}
      >
        <TypingText title="| The World" textStyles="text-center" />
        <TitleText
          title={<>What We Do</>}
          textStyles="text-center mb-10"
        />
        <div className="mt-4 flex lg:flex-row flex-col lg:min-h-[560px] gap-3.5 sm:gap-5">
          {exploreWorlds.map((world, index) => (
            <ExploreCard
              key={world.id}
              {...world}
              index={index}
              active={active}
              handleClick={setActive}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Explore;
