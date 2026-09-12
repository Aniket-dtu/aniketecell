import { apple, bill, google } from "../assets";
import styles, { layout } from "../style";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);
const About = () => {
  useGSAP(()=>{
  gsap.to("#para1",{
   y:-20,
   duration:5,
   scrollTrigger:{
    trigger:"#about",
    start:'top 70%',
    scrub:3
   },
   opacity:1
  })

    gsap.to("#para2", {
      y: -20,
      duration: 5,
      scrollTrigger: {
        trigger: "#para1",
        start: 'top 50%',
        scrub: 3
      },
      opacity: 1
    })
    



    // gsap.to("#heading1", {
    //   y: -20,
    //   scale:1.5,
    //   duration: 5,
    //   scrollTrigger: {
    //     trigger: "#about",
    //     start: 'top 100%',
    //     scrub: 3
    //   },
    // })
    // gsap.to("#heading2", {
    //   y: -20,
    //   fontSize: "60px",
    //   duration: 5,
    //   scrollTrigger: {
    //     trigger: "#about",
    //     start: 'top 100%',
    //     scrub: 3
    //   },
    // })
  },[])
  return(
  <>
  <div id="about" className="  text-white font-Poppins md:text-center mb-[20vh]">
     <div className="md:flex md:justify-center md:gap-[2vw] text-center md:text-[10vh] text-[8vh] font-OpenSans text-gradient">
      <h1 id="heading1" className=" text-white">ABOUT</h1><h1 id='heading2' className="">E-SUMMIT</h1> </div>
    <p id="para1" className="opacity-0 text-xl pt-[3vh] pl-[3vw] md:pl-0 text-dimWhite md:px-[4vw] font-Poppins">
      <span className="text-white font-medium mx-[1vw]">
        E-Summit is a dynamic event filled with entrepreneurial insight and thought-provoking seminars, hosted by E-CELL DTU.
      </span>
      Picture renowned speakers from various fields coming together to share their expertise. But that is not all—it is not just about serious discussions. We also mix in a lively assortment of
      <span className="text-white font-medium mx-[1vw]">
        stand-up comedy, great performances, YouTuber meet-and-greets, and unforgettable band nights.
      </span>
      It is more than just an event; it is an experience full of inspiration and entertainment, offering a refreshing break from the routine.
    </p>
    <p id='para2' className="opacity-0 text-xl pt-[5vh]   pl-[3vw] md:pl-0 text-dimWhite md:px-[5vw]">
      E-Cell DTU has been sparking the spirit of entrepreneurship, shaping students into future innovators. We provide access to insights from
      <span className="text-white font-medium mx-[1vw]">
        venture capitalists, angel investors, and leading industry experts,
      </span>
      empowering our students with invaluable entrepreneurial knowledge.
    </p>

  </div>
  </>
  )
};

export default About;
