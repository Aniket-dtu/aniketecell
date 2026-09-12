"use client"
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import Image from 'next/image';
import Insta from '../../../public/images/instagram.png';
import Linkedin from '../../../public/images/linkedin.png';
import Profile from '../../../public/images/igl.png';
import Blob from "../../../public/images/blob.png";

export default function Card({ name, title, image }) {
    const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.8 });
    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            animate={controls}
            initial="hidden"
            transition={{ duration: 1 }}
            variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 60 },
            }} className='flex flex-col mt-12'>
            <div>
                <Image src={Blob} alt='' className="relative m-auto bg-center custom-background" width={240} height={240} />
                <Image
                    src={image}
                    alt="Your Image Alt Text"
                    width={600}
                    height={600}
                    className='w-[240px] relative m-auto scale-[120%] -top-[264px] h-fit -mb-80'
                />
            </div>
            <details
                className="group p-6 w-fit mx-auto mt-24 xl:mt-28 md:mx-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-1.5">
                    <div className='flex flex-col'>
                        <p className="text-3xl font-bold text-white sm:text-4xl mx-4">{name}</p>
                        <p className="text-sm md:text-lg mt-1 font-semibold uppercase tracking-widest text-violet-200 mx-4">{title}</p>
                    </div>
                    <span className="shrink-0 rounded-full p-1.5 text-gray-900 sm:p-3">
                    </span>
                </summary>
            </details>
        </motion.div>
    )
}
