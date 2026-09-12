"use client"
import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image"

const Example = () => {
    return (
        <div className="bg-none">
            <HorizontalScrollCarousel />
        </div>
    );
};

const HorizontalScrollCarousel = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-none">
            <h1 className="text-center text-4xl md:text-6xl text-white mt-12 md:mt-36 font-bold -mb-32 md:-mb-12 font-Poppins">Why E-Cell DTU</h1>
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-4">
                    {cards.map((card) => {
                        return <Card card={card} key={card.id} />;
                    })}
                </motion.div>
            </div>
        </section>
    );
};

const Card = ({ card }) => {
    return (
        <div
            key={card.id}
            className="group relative h-auto w-[400px] overflow-hidden shadow-slate-900 shadow-md scale-75 md:scale-100 mx-8"
        >
            <div className="min-h-screen flex flex-col justify-center relative overflow-hidden sm:py-12 mx-2">
                <div className="max-w-7xl mx-auto">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative px-2 py-6 bg-slate-900 hover:bg-slate-800/90 ring-1 flex-col items-center ring-gray-900/5 rounded-lg leading-none flex items-top space-x-6">
                            <a href='/'><Image alt='' src={card.url} width={120} height={120} className='m-2' /></a>
                            <div className="flex flex-col text-center justify-center h-full">
                                <p className="text-white my-2 text-2xl font-Montserrat">{card.title}</p>
                                <p className="text-slate-400 text-base font-OpenSans">{card.desc}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Example;

const cards = [
    {
        url: "/images/1.svg",
        title: "Ultimate Startup Guide",
        desc: "Perceive all facets of launching a startup from the ground up.",
        id: 1,
    },
    {
        url: "/images/2.svg",
        title: "Entrepreneurial Help Desk",
        desc: "Learn proactive methods and insights from experts to materialize your ideas.",
        id: 2,
    },
    {
        url: "/images/3.svg",
        title: "Campus Leaders",
        desc: "Enhance your career path with valuable work experience and insights.",
        id: 3,
    },
    {
        url: "/images/4.svg",
        title: "Hack your Growth",
        desc: "Explore marketing strategies and uncover best practices to build your own unicorn.",
        id: 4,
    },
    {
        url: "/images/5.svg",
        title: "Discernment",
        desc: "Learn to lead change and excel in crucial decision-making.",
        id: 5,
    },
    {
        url: "/images/6.svg",
        title: "Networking",
        desc: "Grow professionally through a vast network of successful students and alumni.",
        id: 6,
    },
];
