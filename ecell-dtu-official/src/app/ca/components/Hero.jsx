'use client'
import styles from "../style";
import { heroimg } from "../assets";
import GetStarted from "./GetStarted";
import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="flex md:flex-row flex-col items-center py-8 sm:py-12 gap-8">
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-10 px-6`}>
        <div className="flex flex-row items-center justify-between w-full gap-4">
          <h1 className="flex-1 font-space font-bold ss:text-[72px] text-[38px] text-[#F4F8FB] leading-[1.05]">
            <span className="text-gradient-summit">ESUMMIT-2026</span>
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0 shrink-0">
            <GetStarted />
          </div>
        </div>

        <div className="font-space font-semibold text-xl md:text-3xl text-[#F4BD43] mt-3 w-full">
          <h2>CAMPUS AMBASSADOR PROGRAM</h2>
        </div>
        <p className={`${styles.paragraph} mt-5`}>
          Welcome to the E-Cell DTU Campus Ambassador Program! Get ready to unlock your potential.
          We are here to help you develop outstanding leadership and communication skills,
          empowering innovators in your university. Are you ready to step into the role of a campus ambassador, leading with enthusiasm and impact?
        </p>
      </div>

      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-6 relative`}>
        <Image src={heroimg} alt="billing" className="w-full h-auto max-w-lg relative z-[5]" />
        <div className="absolute z-[0] w-[45%] h-[40%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[70%] h-[70%] rounded-full white__gradient bottom-20" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-16 bottom-16 blue__gradient" />
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;
