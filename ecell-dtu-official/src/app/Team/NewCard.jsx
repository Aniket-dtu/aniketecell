"use client"
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import Image from 'next/image';
import Insta from '../../../public/images/instagram.png';
import Linkedin from '../../../public/images/linkedin.png';
import Gmail from "../../../public/images/gmail.png"
import Blob from "../../../public/images/blob.png";

export default function Card({ name, title, instagram, linkedin, image, gmail }) {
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
                    className='w-[240px] relative m-auto -top-60 h-fit -mb-80'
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
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-12 w-12 shrink-0 transition duration-300 group-open:-rotate-45 bg-black"
                            viewBox="0 0 20 20"
                            fill="white"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </span>
                </summary>
                <div className="flex justify-between items-center transition-all">
                    <span className="flex flex-row justify-around py-4 w-full px-4">
                        <a href={instagram} target="_blank" rel="noopener noreferrer">
                            <Image alt={name} src={Insta} width={50} height={50} className='mx-auto my-1 hover:opacity-50' />
                        </a>
                        <a href={linkedin} target="_blank" rel="noopener noreferrer">
                            <Image alt={name} src={Linkedin} width={50} height={50} className='mx-auto my-1 hover:opacity-50' />
                        </a>
                        <a href={gmail} target="_blank" rel="noopener noreferrer">
                            <Image alt={name} src={Gmail} width={50} height={50} className='mx-auto my-1 hover:opacity-50' />
                        </a>
                    </span>
                </div>
            </details>
        </motion.div>
    )
}
