"use client";
import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from 'framer-motion';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// Notification Block Component
const NotificationBlock = ({ title, link, date }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ threshold: 0.01 });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <motion.div
            ref={ref}
            animate={controls}
            initial="hidden"
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={containerVariants}
            className="flex flex-col w-full my-4 md:px-12 text-white"
        >
            <motion.div
                className="flex justify-start text-start flex-col mx-2 border-2 rounded-xl border-slate-200/30 py-4 px-6"
                variants={containerVariants}
            >
                <div className="text-xl font-bold font-Poppins">{title}</div>
                <div className="flex space-x-4">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline font-NunitoSans">
                        Link
                    </a>
                    <div className="text-gray-400 font-NunitoSans">{date}</div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default function NotificationsPage() {
    const updatesData = [
        { title: "CA Program is launched", link: '/ca', date: '9th November 2025' },
        { title: 'Recruitment results are out!', link: '/Results', date: '30th September 2025' },
        { title: "CA Program is launched", link: '/ca', date: '11th November 2024' },
        { title: "Official Merch is Out", link: '/Merch',date: '14th October 2024'},
        { title: "E-Cell DTU Magazine Released", link: '/Magazine', date: '27th September 2024' },
        { title: 'Recruitment results are out!', link: '/Results', date: '21th September 2024' },
        { title: 'The recruitment forms are out', link: '/registration', date: '14th September 2024' },
    ];

    return (
        <>
            <Navbar />
            <div className="text-white my-8 md:px-12">
                <h1 className="text-3xl mx-4 md:text-5xl font-bold my-8 mt-20 md:mt-32 font-OpenSans">
                    Latest Updates in E-Cell DTU
                </h1>
                {updatesData.map((update, index) => (
                    <NotificationBlock
                        key={index}
                        title={update.title}
                        link={update.link}
                        date={update.date}
                    />
                ))}
            </div>
            <Footer />
        </>
    );
}
