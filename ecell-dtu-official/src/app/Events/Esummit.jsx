"use client"
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import Image from 'next/image';
import img from '../../../public/images/ayouth.jpeg';
import esummits from '../../../public/images/esummits.jpg';
import execute from '../../../public/images/execute.jpg';
import ori from '../../../public/images/ori.jpg';
import startup from '../../../public/images/startup.jpeg';


const summitData = [
  {
    title: 'E-Summit',
    description:
      'E-Summit blends informative entrepreneurship sessions with fun events like standup, improv, YouTuber meet and greet, and band nights. Gain valuable knowledge and take a break from your professional life in this all-in-one experience.',
    image: esummits,
  },
  {
    title: 'Orientation',
    description:
      "Unlock a wealth of resources and opportunities to turn your ideas into reality.Discover workshops on business planning, pitching, and marketing, and gain valuable insights from experienced mentors.Network with fellow aspiring entrepreneurs, participate in exciting competitions, and attend inspiring talks.Become part of a vibrant community and embark on your entrepreneurial journey with E - Cell DTU!",
    image: ori,
  },
  {
    title: 'Startup Weekend',
    description:
      "Startup Weekend resuscitates with the participants full of vigor and their exciting new ideas, ready to lay a foundation to their dreams – to build their own company and that too within 54 hours! Young entrepreneurs pitch their ideas, and the best make it to the top 12 resonating with the vibe of 'No Talk, All Action.'",
    image: startup,
  },
  {
    title: 'Execute Hack',
    description:
      'Unleash your coding genius at our electrifying hackathon! Join forces with fellow tech enthusiasts to tackle real-world challenges, innovate, and create solutions that will revolutionize the digital landscape. Get ready to compete, and conquer! Get ready for a brain whopping journey with',
    image: execute,
  },
];

const Esummit = ({ title, description, image }) => (
  <div className="my-12 items-start flex flex-col mx-6 md:mx-12 lg:mx-16">
    <div className="mx-6 lg:mx-0">
      <h1 className="text-white text-4xl sm:text-6xl lg:text-6xl uppercase xl:mx-24 font-Poppins">{title}</h1>
      <p className="text-white/60 text-sm md:text-base lg:text-xl my-6 md:my-8 xl:mx-24 font-OpenSans">{description}</p>
    </div>
    <Image alt="" src={image} className="scale-90 rounded-2xl w-full" />
  </div>
);

export default function App() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.01 });
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);
  return (
    <motion.div ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 1 }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 60 },
      }} >
      {summitData.map((data, index) => (
        <Esummit key={index} {...data} />
      ))}
    </motion.div>
  );
}
