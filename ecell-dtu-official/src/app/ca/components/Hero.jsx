'use client'
import styles from "../style";
import { discount } from "../assets";
import { robot } from "../assets";
// import { friends } from "../assets";
import { heroimg } from "../assets";
import GetStarted from "./GetStarted";
import Image from "next/image";
const Hero = () => {
  return (
    <section id="home" className={`flex md:flex-row flex-col`}>
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
         {/* <div className="flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2">
          <Image src={discount} alt="discount" className="w-[32px] h-[32px]" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">20%</span> Discount For{" "}
            <span className="text-white">1 Month</span> Account
          </p>
        </div>  */}

        <div className="flex flex-row items-center w-full">
          <h1 className="flex-1 font-OpenSans font-semibold ss:text-[100px] text-[40px]  text-white ">
            <span className="text-gradient">ESUMMIT-2026</span>{" "}
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0">
            <GetStarted />
          </div>
        </div>

        <div className="md:flex md:gap-[1vw] font-poppins text-2xl md:text-4xl  text-white ss:leading-[100.8px]   w-full">
          {/* <h1>CAMPUS</h1>
          <h1 className="text-3xl">AMBASSADOR</h1> 
          <h1>PROGRAM</h1>  */}
          <h1>CAMPUS AMBASSADOR PROGRAM</h1>

        </div>
        <p className={`${styles.paragraph} mt-5 font-Poppins`}>
          Welcome to the E-Cell DTU Campus Ambassador Program! Get ready to unlock your potential.
           We are here to help you develop outstanding leadership and communication skills,
          empowering innovators in your university. Are you ready to step into the role of a campus ambassador, leading with enthusiasm and impact?

        </p>
      </div>

      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
        <Image src={heroimg} alt="billing" className="w-[100%] h-[100%] relative z-[5]" />

        {/* gradient start */}
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
        {/* gradient end */}
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;
