"use client"
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Image from 'next/image';
import oat from '../../../public/images/oat.webp';
import Plan from '../../../public/images/plan.jpg';
import aim from '../../../public/images/aim.jpg';
import who from '../../../public/images/who.jpg';

const detailsArray = [
  {
    title: 'WHO ARE WE',
    para:
      'We are a team of enthusiastic individuals striving to create a change in the society. We aim to cultivate an entrepreneurial ecosystem. We aim to bridge the gap between theoretical knowledge and practical applications of contemporary ideas. E-Cell DTU acts as an outlet for entrepreneurial thought process, zeal and energy in order to transform ordinary minds into dynamic young individuals',
    photo:
      who,
  },
  {
    title: 'OUR AIM',
    para:
      "We at E-Cell DTU bring practicality into existence. We host several seminars, workshops, Techstars Startup Weekend, North India's largest entrepreneurship summit, and various online/offline initiatives such as QuarIntern, InternDTU, and DTU Connect so as to give students the right exposure to the business-related and entrepreneurial world. Our aim is to leverage and maximize the potential of young individuals and prepare them to become future leaders.",
    photo:
      aim,
  },
  {
    title: 'ESTABLISHMENT',
    para:
      'E-Cell DTU was established in the year 2008 by former Chief Minister Ms. Sheila Dixit, with an attempt to foster the spirit of entrepreneurship amongst young individuals. We have come a long way and myriad milestones are yet to be achieved. ',
    photo:
      oat,
  },
  {
    title: 'PLAN OF ACTION',
    para:
      'The idea behind this initiative was to become a job creator rather than a seeker. E-Cell actively hosts innumerous events and acts as a catalyst between young minds and brilliant ideas by providing an efficacious networking platform by promoting innovative and independent thinking.  ',
    photo:
      Plan,
  },
];

export default function Index() {
  const controls = useAnimation();
  const [ref, inView] = useInView();
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <>
      <Navbar />
      <div ref={ref}></div>

      {detailsArray.map((item, index) => (
        <motion.div
          animate={controls}
          initial="hidden"
          transition={{ duration: 1 }}
          variants={{
            visible: { opacity: 1, y: 0 },
            hidden: { opacity: 0, y: 60 },
          }}
          key={index}
          className={`flex flex-col relative ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} font-lora bg-black my-16 md:my-36`}
          id={index + 1}
        >
        
          <div className="w-full lg:w-4/7 scale-90 md:scale-100 md:mx-8 rounded-2xl">
          <span class="w-full h-full bg-gradient-to-br from-[#ff8a05] via-[#ff5478] to-[#ff00c6] group-hover:from-[#ff00c6] group-hover:via-[#ff5478] group-hover:to-[#ff8a05] absolute -z-10 scale-[101%] rounded-3xl"></span>
            <Image
              src={item.photo}
              alt={`Image for ${item.title}`}
              width={720}
              height={640}
              className="rounded-3xl"
              layout="responsive"
            />
          </div>
          <div className="w-full lg:w-3/7 flex items-center justify-center my-12 md:my-0 mb-6">
            <div>
              <h1 className="text-center text-4xl mb-6 font-Poppins underline decoration-violet-400 text-white underline-offset-[12px]">
                {item.title}
              </h1>
              <p className="text-center text-lg text-slate-300 mx-8 font-OpenSans">{item.para}</p>
            </div>
          </div>
        </motion.div>
      ))}

      <Footer />
    </>
  );
}
