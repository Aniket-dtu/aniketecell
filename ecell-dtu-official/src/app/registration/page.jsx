"use client"
import React from 'react';
import "./style.css";
import Register from '../../components/Register';
import Image from "next/image";
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

const page = () => {
    return (
        <div className='w-screen'>
            {/* <App></App> */}
            <Navbar />
            <div className="flex flex-col-reverse md:flex-row-reverse md:space-x-4 rec w-screen overflow-hidden">
                <div className="w-full md:w-1/2 flex justify-center">
                    <Image src={"/images/card.png"} alt="" width={1810} height={2715} className="w-auto h-[720px]" />
                </div>
                <div className="w-full md:w-1/2">
                    <div className="relative flex w-full flex-col h-full" id="about-me">
                        <div className="hero-container h-auto m-0 mx-auto md:my-auto mt-16 mb-8">
                            <div className="environment p-0 m-0"></div>
                            <h2 className="hero glitch layers font-bold text-center hero" data-text="WELCOME"><span>WELCOME</span></h2><br></br>
                            <h2 className="hero glitch layers jersey-10 font-bold text-center hero" data-text="FRESHERS"><span>FRESHERS</span></h2>
                            <p className="jersey-10 text-white text-center font-CyberGraph mt-4 md:mt-12 north font-medium mx-4">To India&#39;s Largest Entrepreneurship Society</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* <Register></Register> */}
            <div className="flex justify-center items-center w-full h-screen">
            <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSez_wgMDcMraYIqweb5yGLhGQUO5_89nD0AR8GtwlenO2NBYA/viewform?embedded=true"
                className="w-full max-w-screen-lg h-[90vh] md:h-[80vh] rounded-md shadow-lg"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
            >
                Loading…
            </iframe>
        </div>
        </div>
    );
};

export default page;
