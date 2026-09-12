"use client"
import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Council from './Council';
import Tech from './Tech';
import AnotherComponent from './Past';
import Image from 'next/image';
import Profile from '../../../public/images/team.png';

export default function Index() {
  const [activeButton, setActiveButton] = useState('council');

  const handleButtonClick = (button) => {
    setActiveButton(button);
  };

  return (
    <>
      <Navbar />
      <div className="w-full h-[100vh] overflow-hidden relative">
        <div className="fixed w-full h-[100vh] inset-0 z-[-1] bg-black">
          <Image
            src={Profile}
            alt="Background Image"
            layout="fill"
            objectFit="cover"
            objectPosition="center"
            priority
            className='h-[100vh]'
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <h1 className="text-white font-Montserrat text-7xl md:text-9xl text-center mt-[30vh] md:mt-[44vh] font-poppins tracking-wide hero-shadow font-semibold relative z-10">
          OUR TEAM
        </h1>
      </div>
      <div className='bg-black h-20 w-full flex justify-center items-center'>
        <button
          className={`text-violet-500 text-lg md:text-4xl uppercase mt-24 underline-offset-8 font-semibold font-Poppins mx-4 md:mx-12 ${activeButton === 'council' ? 'underline' : ''
            }`}
          onClick={() => handleButtonClick('council')}
        >
          Council
        </button>
        {/* <button
          className={`text-violet-500 text-lg md:text-4xl uppercase mt-24 underline-offset-8 font-semibold font-Poppins mx-4 md:mx-12 ${activeButton === 'tech' ? 'underline' : ''
            }`}
          onClick={() => handleButtonClick('tech')}
        >
          Patronage
        </button> */}
        <button
          className={`text-violet-500 text-lg md:text-4xl uppercase mt-24 underline-offset-8 font-semibold font-Poppins mx-4 md:mx-12 ${activeButton === 'another' ? 'underline' : ''
            }`}
          onClick={() => handleButtonClick('another')}
        >
          Past Members
        </button>
      </div>
      {activeButton === 'council' && <Council />}
      {activeButton === 'tech' && <Tech />}
      {activeButton === 'another' && <AnotherComponent />}
      <div className='bg-black h-40 w-full -mb-20'></div>
      <Footer />
    </>
  );
}
