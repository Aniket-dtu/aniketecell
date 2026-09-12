"use client"
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';

const testimonialData = [
    {
        name: 'Mr.Ashneer Grover',
        role: 'Shark, Shark Tank India',
        image: '/images/ashneer.jpeg',
        content:
            "Talking about my business journey at E-Cell DTU was really fulfilling. The vibe there, full of innovation and excellence, is something special. E-Cell DTU is doing a great job helping the next generation of entrepreneurs."
    },
    {
        name: 'Mr.Ankur Warikoo',
        role: 'Entrepreneur',
        image: '/images/ankur.jpg',
        content:
            "Hanging out with E-Cell DTU was awesome. Their events are not just interesting; they're also pretty inspiring. E-Cell DTU is creating an environment where students are encouraged to think differently and chase their dreams. It's clear they're making a positive impact on young minds."
    },
    {
        name: 'Mr.Vijay Shekhar Sharma',
        role: 'Founder & CEO, Paytm',
        image: '/images/vijay.jpg',
        content:
            "I had a great time at E-Cell DTU's event, feeling the excitement from all the young folks. It's cool to see E-Cell DTU bringing in leaders like me for chats. They're creating a space where students can have good talks and learn a lot about starting their own thing."
    },
    {
        name: 'Alakh Pandey',
        role: 'Founder & CEO, Physics Wallah',
        image: '/images/alakh.jpeg',
        content: "Speaking at E-Cell DTU was an inspiring experience. The enthusiasm and curiosity of the students were truly remarkable. I left feeling energized by their creative ideas and drive."
    },
    {
        name: 'Bipin Kaul',
        role: 'CBO, Paytm',
        image: '/images/bipin.jpeg',
        content: "E-Cell DTU's platform for young entrepreneurs is great. I was impressed by the smart ideas and active mindset of the participants. The future looks bright with such talented individuals."
    },
    {
        name: 'Manmeet Dhodhy',
        role: 'CTO, Paytm',
        image: '/images/manmeet.jpeg',
        content: "The energy was infectious! It's a privilege to support these future leaders. Their dedication and passion for making a difference are truly inspiring."
    }
];

const YourComponent = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.01 });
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
            }} >
            <div className='text-white text-4xl md:text-6xl font-semibold text-center my-12 md:mt-48 font-Poppins'>
                OUR PAST SPEAKERS
            </div>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: false,
                }}
                navigation={false}
                modules={[Autoplay]}
                className=''
            >
                {testimonialData.map((testimonial, index) => (
                    <SwiperSlide key={index}>
                        <div className='w-full h-fit flex flex-col items-center justify-center gap-8'>
                            <div className='flex flex-col items-center bg-gray-900/60 rounded-2xl py-12 mx-4 md:mx-12'>
                                <div className='flex items-center gap-4 flex-col my-4'>
                                    <div className='rounded-full w-30 h-30 bg-black overflow-hidden'>
                                        <Image
                                            width={180}
                                            height={180}
                                            src={testimonial.image}
                                            alt='Profile'
                                        />
                                    </div>
                                    <div className='flex flex-col tracking-wider'>
                                        <label className='font-bold text-xl text-violet-400 md:text-3xl font-Montserrat'>
                                            {testimonial.name}
                                        </label>
                                        <label className='text-gray-300 font-normal text-base md:text-lg mt-2 mx-auto font-Poppins'>
                                            {testimonial.role}
                                        </label>
                                    </div>
                                </div>
                                <h1 className='text-lg md:text-2xl text-white leading-relaxed text-center font-OpenSans w-4/5'>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-8 h-8 mr-auto dark:text-violet-400">
                                        <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z"></path>
                                        <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z"></path>
                                    </svg>
                                    {testimonial.content}
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-8 h-8 ml-auto dark:text-violet-400">
                                        <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z"></path>
                                        <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z"></path>
                                    </svg>
                                </h1>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </motion.div>
    );
};

export default YourComponent;
